// scanner.js: reads a resume and a job posting and scores the match.
//
// Every list, weight and threshold comes from scoring_rules.py (exported to
// scoring_rules.js as window.SCORING_RULES). This file only holds the logic
// that applies them, plus the patterns used to find sections and dates.
(function (global) {
  "use strict";

  const rules = () => {
    if (!global.SCORING_RULES) throw new Error("scoring_rules.js didn't load.");
    return global.SCORING_RULES;
  };

  // ---------------------------------------------------------------------------
  // Text helpers
  // ---------------------------------------------------------------------------
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const reCache = new Map();
  // Whole-word, case-insensitive phrase match ("m&a", "series 7", "excel").
  function phraseRe(phrase, flags = "i") {
    const key = phrase + "/" + flags;
    if (!reCache.has(key)) {
      reCache.set(key, new RegExp("(?<![a-z0-9])" + escapeRe(phrase.toLowerCase()) + "(?![a-z0-9])", flags));
    }
    return reCache.get(key);
  }
  const has = (text, phrase) => phraseRe(phrase).test(text);
  // Entries written as regular expressions in scoring_rules.py contain a backslash.
  const matchesEntry = (text, entry) => (entry.includes("\\") ? new RegExp(entry, "i").test(text) : has(text, entry));

  // Rough word stem so analyze / analyzed / analyzing / analyzes all match.
  const stem = (w) => w.toLowerCase().replace(/[^a-z-]/g, "").replace(/(ing|ed|es|s|e)$/, "");
  // Verb key: like stem, but irregular verbs map to one key, so "build" in a
  // posting matches "Built" on a resume (IRREGULAR_VERBS, section 3).
  const verbKey = (w) => {
    const low = (w || "").toLowerCase().replace(/[^a-z-]/g, "");
    return stem(((rules().IRREGULAR_VERBS || {})[low]) || low);
  };
  const words = (text) => text.toLowerCase().match(/[a-z][a-z-]*/g) || [];
  const firstWords = (text, n) => text.split(/\s+/).slice(0, n).join(" ");
  const unique = (arr) => [...new Set(arr)];

  // How to show a skill to the student (display only; matching ignores case).
  const SKILL_DISPLAY = {
    excel: "Excel", powerpoint: "PowerPoint", bloomberg: "Bloomberg", "capital iq": "Capital IQ",
    factset: "FactSet", tableau: "Tableau", python: "Python", sql: "SQL", vba: "VBA",
    dcf: "DCF", lbo: "LBO", "m&a": "M&A", gaap: "GAAP",
    pitchbook: "PitchBook", ebitda: "EBITDA", irr: "IRR", moic: "MOIC", wacc: "WACC", npv: "NPV",
    ifrs: "IFRS", ipo: "IPO", "fp&a": "FP&A", noi: "NOI", argus: "ARGUS", arr: "ARR", mrr: "MRR",
    kyc: "KYC", aml: "AML", cecl: "CECL", sap: "SAP", "power bi": "Power BI", fx: "FX", etfs: "ETFs",
    "sec filings": "SEC filings", "c++": "C++", r: "R",
  };
  const show = (skill) => SKILL_DISPLAY[skill] || skill;

  // Other wordings of a skill: SKILL_SYNONYMS plus the role word banks
  // (section 20), merged once.
  let bankSynonyms = null;
  function skillVariants(skill) {
    if (!bankSynonyms) {
      bankSynonyms = {};
      Object.values(rules().ROLE_SKILL_BANKS || {}).forEach((bank) => {
        Object.entries(bank).forEach(([k, vs]) => { bankSynonyms[k] = unique([...(bankSynonyms[k] || []), ...vs]); });
      });
    }
    return unique([skill, ...((rules().SKILL_SYNONYMS || {})[skill] || []), ...(bankSynonyms[skill] || [])]);
  }
  const hasSkill = (text, skill) => skillVariants(skill).some((v) => has(text, v));

  // The line of the resume where a phrase first shows up, for "because" quotes.
  function quoteFor(lines, test) {
    const line = lines.find((l) => test(l.toLowerCase()));
    if (!line) return "";
    return line.length > 140 ? line.slice(0, 137) + "…" : line;
  }

  // ---------------------------------------------------------------------------
  // Reading the resume
  // ---------------------------------------------------------------------------
  const MONTH = "(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\\.?";
  const YEAR = "(?:19|20)\\d{2}";
  const DATE_RANGE = new RegExp(
    `(?:${MONTH}\\s*)?${YEAR}\\s*(?:-|–|—|to)\\s*(?:(?:${MONTH}\\s*)?${YEAR}|present|current|now)`, "i");
  const SEASON_DATE = new RegExp(`(?:summer|fall|spring|winter)\\s+${YEAR}`, "i");
  // Bullet marks, including the big dot (⚫), arrows, checks, and the
  // private-use symbols Word's Symbol/Wingdings fonts turn into in PDFs.
  const BULLET = /^(?:[•·▪◦●■►\-–*⚫⚬○◆◇❖➢➤→✓✔▸▹‣⁃∙\uf0b7\uf0a7\uf076\uf0d8\uf0fc\uf02d]|o(?=\s+[A-Z]))\s*/;

  const HEADERS = {
    experience: /^((work|professional|relevant|internship|finance|industry) )?experiences?$|^employment( history)?$|^internships?$/,
    education: /^education( and honors| & honors)?$|^academic background$/,
    // Clubs, competitions and projects: read as entries like jobs (Dec 5).
    activities: /^(activities.*|leadership.*|extracurricular.*|(relevant |selected |academic |finance |personal )?projects?|involvement|campus involvement|organizations|clubs.*|competitions?|leadership & activities)$/,
    other: /^(skills.*|technical skills|languages?|profile|summary|professional summary|objective|contact( info)?|references?|interests|awards.*|honors.*|certifications?.*|additional.*|volunteer.*|publications?)$/,
  };

  const isDateLine = (l) => DATE_RANGE.test(l) || SEASON_DATE.test(l);
  // Month number (1–12) from a month word ("Dec", "December", "sept.").
  const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const monthNum = (w) => MONTHS.indexOf(w.toLowerCase().slice(0, 3)) + 1;
  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const monthLabel = (n) => MONTH_NAMES[(n - 1) % 12] + " " + Math.floor((n - 1) / 12);

  function splitLines(text) {
    return text
      .split(/\r?\n/)
      .flatMap((l) => l.split(/\s{3,}|\t+/)) // wide gaps usually mean two columns
      .map((l) => l.replace(/\s+/g, " ").trim())
      .filter(Boolean);
  }

  function headerKind(line) {
    if (line.length > 45) return null;
    const h = line.toLowerCase().replace(/[^a-z& ]/g, " ").replace(/\s+/g, " ").trim();
    if (!h) return null;
    for (const kind of ["experience", "education", "activities", "other"]) if (HEADERS[kind].test(h)) return kind;
    return null;
  }

  // Splits an experience section into roles: a title line or two, then bullets.
  // With newEntries (clubs and projects, which often have no dates), a plain
  // capitalized line right after a bullet starts a new entry, and bullets
  // under an undated name line belong to that name.
  function parseRoles(lines, newEntries = false) {
    const roles = [];
    let cur = null;
    let prev = null; // what the previous line turned out to be
    for (const raw of lines) {
      if (isDateLine(raw)) {
        const rest = raw.replace(DATE_RANGE, " ").replace(SEASON_DATE, " ").replace(/[|,–—-]\s*$/, "").replace(/\s+/g, " ").trim();
        const title = [];
        // The line just before a date is usually the company or title.
        if (prev && prev.kind === "newentry" && cur && !cur.bullets.length) {
          if (rest) cur.title.push(rest);
          prev = { kind: "date" };
          continue;
        }
        if (prev && prev.kind === "loose") title.push(prev.line);
        if (prev && prev.kind === "noglyph" && cur) { cur.bullets.pop(); title.push(prev.line); }
        if (prev && prev.kind === "cont" && cur) { cur.bullets[cur.bullets.length - 1] = prev.before; title.push(prev.line); }
        if (rest) title.push(rest);
        cur = { title, bullets: [] };
        roles.push(cur);
        prev = { kind: "date" };
        continue;
      }
      const glyph = BULLET.test(raw);
      const line = raw.replace(BULLET, "").trim();
      if (!line) continue;
      if (!cur && glyph && newEntries && prev && prev.kind === "loose") {
        cur = { title: [prev.line], bullets: [line] };
        roles.push(cur);
        prev = { kind: "bullet", line };
        continue;
      }
      if (!cur) { prev = { kind: "loose", line }; continue; }
      if (glyph) { cur.bullets.push(line); prev = { kind: "bullet", line }; continue; }
      if (newEntries && prev && prev.kind === "bullet" && /^[A-Z0-9]/.test(line) && line.length < 90) {
        cur = { title: [line], bullets: [] };
        roles.push(cur);
        prev = { kind: "newentry", line };
        continue;
      }
      if (!cur.bullets.length && cur.title.length < 3) { cur.title.push(line); prev = { kind: "title", line }; continue; }
      const last = cur.bullets[cur.bullets.length - 1];
      if (last !== undefined && (/^[a-z(&,]/.test(line) || !/[.!?;:]$/.test(last))) {
        cur.bullets[cur.bullets.length - 1] = last + " " + line;
        prev = { kind: "cont", line, before: last };
        continue;
      }
      cur.bullets.push(line);
      prev = { kind: "noglyph", line };
    }
    return roles;
  }

  function parseResume(text) {
    const R = rules();
    const lines = splitLines(text);
    const sections = { top: [], experience: [], education: [], activities: [], other: [] };
    let section = "top";
    let sawHeader = false;
    for (const l of lines) {
      const kind = headerKind(l);
      if (kind) { section = kind; sawHeader = true; continue; }
      sections[section].push(l);
    }
    // No experience heading found (or it was garbled when reading an image):
    // look for dated roles everywhere except the education section.
    const expLines = sections.experience.length
      ? sections.experience
      : sawHeader ? [...sections.top, ...sections.other] : lines;
    const jobs = parseRoles(expLines).map((r) => ({ ...r, kind: "job" }));
    const activities = parseRoles(sections.activities, true).map((r) => ({ ...r, kind: "activity" }));
    const roles = [...jobs, ...activities].filter((r) => r.title.length || r.bullets.length);

    const lower = text.toLowerCase();
    const eduLines = sections.education.length ? sections.education : lines;
    const eduText = eduLines.join(" ").toLowerCase();

    // Graduation year: the latest year in the education section. With no
    // Education heading (e.g. the school sits under the name), use only lines
    // that clearly describe a degree, so "Research Assistant, NYU, 2025" isn't
    // read as graduating in 2025.
    const yearsIn = (t) => (t.match(/\b(?:19|20)\d{2}\b/g) || []).map(Number).filter((y) => y <= 2039);
    const eduYears = yearsIn(eduText);
    let gradYear = eduYears.length && sections.education.length ? Math.max(...eduYears) : null;
    if (!sections.education.length) {
      const GRAD_WORDS = /\b(class of|expected|anticipated|graduation|graduating)\b/i;
      const SCHOOL = /\b(university|college|institute)\b/i;
      const DEGREE = /\b(b\.?\s?s\.?|b\.?\s?a\.?|bba|bachelor'?s?|degree)(?=\W|$)/i;
      const degreeYears = yearsIn(lines.filter((l) => GRAD_WORDS.test(l) || (SCHOOL.test(l) && DEGREE.test(l))).join(" "));
      if (degreeYears.length) gradYear = Math.max(...degreeYears);
    }

    // Graduation month, when written next to the graduation year
    // ("Expected May 2028"). As a month count: year * 12 + month.
    let gradDate = null;
    if (gradYear) {
      const src = (sections.education.length ? eduText : lines.join(" ").toLowerCase());
      const mm = [...src.matchAll(new RegExp(`(${MONTH})\\s*,?\\s*${gradYear}\\b`, "gi"))];
      if (mm.length) gradDate = gradYear * 12 + monthNum(mm[mm.length - 1][1]);
    }

    // Skip lines that state a requirement ("Minimum GPA of 3.5"), so a
    // pasted posting's cutoff isn't read as the student's own GPA.
    const gpaText = lower.split(/\r?\n/).filter((l) => !/\b(?:minimum|min\.|required|requirement|at least|or higher|or above)/.test(l)).join("\n");
    const gpaMatch = gpaText.match(/gpa[^0-9]{0,12}([0-4]\.\d{1,2})/) || gpaText.match(/([0-4]\.\d{1,2})\s*(?:\/\s*4(?:\.0+)?)?\s*gpa/);
    const gpa = gpaMatch ? parseFloat(gpaMatch[1]) : null;

    // Majors: read from degree lines ("B.S. in Finance"), not school names
    // ("Stern School of Business").
    const degreeLines = eduLines.filter((l) => /\b(b\.?\s?s\.?|b\.?\s?a\.?|bachelor|major|minor|degree|concentration|m\.?\s?s\.?|master)\b/i.test(l));
    const majorText = (degreeLines.length ? degreeLines : eduLines).join(" ").toLowerCase();
    const majors = Object.entries(R.MAJORS)
      .filter(([, variants]) => variants.some((v) => has(majorText, v)))
      .map(([name]) => name);
    // Majors written after "in" on a degree line ("Double Major in Economics and
    // International Studies") that aren't in MAJORS. Shown to the student only;
    // scoring still uses `majors`, so the rules are unchanged.
    const otherMajors = [];
    degreeLines.forEach((l) => {
      const m = l.match(/\b(?:majors?|concentrations?|degree|b\.?\s?[as]\.?|bba|bachelor(?:'?s)?(?: of (?:arts|science|business administration))?)\s*,?\s+in\s+([A-Za-z&,' ]+)/i);
      if (!m) return;
      m[1].split(/\s*(?:,|&|\band\b|\bwith\b)\s*/i).map((x) => x.trim().toLowerCase())
        .filter((x) => x.length > 2 && x.length < 40 && !/expected|graduat|minor|gpa|honors|\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b|\b(?:spring|summer|fall|winter)\b/.test(x))
        .forEach((x) => {
          const known = Object.values(R.MAJORS).some((vs) => vs.some((v) => has(x, v)));
          if (!known && !otherMajors.includes(x)) otherMajors.push(x);
        });
    });

    const schoolLine = (sections.education.length ? sections.education : [])
      .find((l) => /university|college|school|institute/i.test(l));
    // Drops dates and a trailing "City, ST" ("Emory University Atlanta, GA").
    // Tries the longest city first (up to 3 words) but never leaves the name
    // ending in "of" / "at" ("University of Michigan Ann Arbor, MI").
    const dropCity = (name) => {
      for (let k = 2; k >= 0; k--) {
        const re = new RegExp(`[\\s,|–-]+(?:(?!(?:University|College|School|Institute|of)\\b)[A-Z][a-z]+\\.?\\s){${k}}(?!(?:University|College|School|Institute)\\b)[A-Z][a-z]+,\\s*[A-Z]{2}\\.?$`);
        const left = name.replace(re, "").trim();
        if (left !== name && left && !/\b(?:of|at|in|the|and|&)$/i.test(left)) return left;
      }
      return name;
    };
    const school = schoolLine ? dropCity(schoolLine.replace(DATE_RANGE, "").replace(/\b(?:19|20)\d{2}\b/g, "").replace(/\s+/g, " ").trim()) : null;

    const certifications = Object.entries(R.CERTIFICATIONS)
      .filter(([, variants]) => variants.some((v) => has(lower, v)))
      .map(([name]) => name);

    const involvement = R.FINANCE_INVOLVEMENT_SIGNALS.filter((s) => has(lower, s));

    return {
      text, lower, lines, roles,
      bulletCount: roles.reduce((n, r) => n + r.bullets.length, 0),
      jobCount: roles.filter((r) => r.kind === "job").length,
      activityCount: roles.filter((r) => r.kind === "activity").length,
      school, majors, otherMajors, gradYear, gradDate, gpa, certifications, involvement,
    };
  }

  // ---------------------------------------------------------------------------
  // Reading the job posting
  // ---------------------------------------------------------------------------
  const HEADING_WORDS = /responsibilit|about|what you('|’)ll do|overview|benefits|compensation|salary|who we are|the role|description|location|qualifications/i;

  // meta: { title, company } from the boxes on the job screen (optional).
  function parseJD(text, answers, meta) {
    const R = rules();
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const lower = text.toLowerCase();
    const title = (meta && meta.title && meta.title.trim()) || lines[0] || "";
    const company = (meta && meta.company && meta.company.trim()) || "";

    // Sort each line into required / preferred / neutral.
    const required = [], preferred = [];
    let mode = "neutral";
    for (const l of lines) {
      const low = l.toLowerCase();
      const isPref = R.PREFERRED_MARKERS.some((m) => has(low, m));
      const isReq = R.REQUIRED_MARKERS.some((m) => has(low, m));
      // A bulleted line ("- LBO modeling and Bloomberg required") is a
      // requirement, not a heading, unless it ends with a colon.
      const bulleted = /^[-•*–·▪●◦‣]/.test(l);
      const isHeading = l.length < 70 && (/:$/.test(l) || (!bulleted && (isPref || isReq || HEADING_WORDS.test(l)) && !/[.]$/.test(l) && l.split(/\s+/).length <= 7));
      if (isHeading) {
        mode = isPref ? "preferred" : isReq ? "required" : "neutral";
        continue;
      }
      // Each part of a line split at ";" is sorted on its own, so "Excel and
      // PowerPoint; modeling is preferred" makes only modeling preferred.
      for (const part of low.split(/\s*;\s*/).filter(Boolean)) {
        const pPref = R.PREFERRED_MARKERS.some((m) => has(part, m));
        const pReq = R.REQUIRED_MARKERS.some((m) => has(part, m));
        // An interest ("interest in growth equity") can't be checked on a
        // resume, so it is preferred even under a requirements heading.
        const pInterest = (R.INTEREST_MARKERS || []).some((m) => has(part, m));
        const kind = pPref || pInterest ? "preferred" : pReq ? "required" : mode;
        if (kind === "preferred") preferred.push(part);
        else if (kind === "required") required.push(part);
      }
    }
    const reqText = required.join("\n");
    const prefText = preferred.join("\n");

    // Areas of finance named in the job title, plus preferred past titles
    // (experience relevance multiplier, section 9).
    const sentences = text.split(/[.\n;]/).map((s) => s.toLowerCase());
    const areasIn = (t) => Object.entries(R.ROLE_TITLE_KEYWORDS || {})
      .filter(([, vs]) => vs.some((v) => has(t, v))).map(([area]) => area);
    const titleAreas = areasIn(title.toLowerCase());
    const pastText = sentences.filter((s) => (R.PAST_TITLE_MARKERS || []).some((m) => s.includes(m))).join(" ");
    const pastTitleAreas = areasIn(pastText).filter((a) => !titleAreas.includes(a));

    // The posting's role word bank (section 20): the area its title names;
    // otherwise the bank with the most skills in the posting (ties go to the
    // student's interests, in the order they picked them).
    const banks = R.ROLE_SKILL_BANKS || {};
    let bank = titleAreas.map((a) => (R.ROLE_AREA_TO_BANK || {})[a]).find((b) => banks[b]) || null;
    let bankPicked = bank ? "title" : null;
    if (!bank) {
      const interestBanks = ((answers && answers.fields) || []).map((f) => (R.INTEREST_TO_BANK || {})[f]).filter(Boolean);
      const hits = Object.entries(banks).map(([name, b]) => [name, Object.keys(b).filter((k) => hasSkill(lower, k)).length]);
      const best = Math.max(0, ...hits.map(([, n]) => n));
      if (best > 0) {
        const tied = hits.filter(([, n]) => n === best).map(([name]) => name);
        bank = interestBanks.find((b) => tied.includes(b)) || tied[0];
        bankPicked = "closest";
      } else if (interestBanks.length) {
        bank = interestBanks[0];
        bankPicked = "interests";
      }
    }
    const bankSkills = bank ? Object.keys(banks[bank]) : [];

    // On a degree line ("Bachelor's in Accounting, Finance, Economics…") the
    // subject names are majors, not skills: the major check handles them as
    // "any one of". So major names are taken out of degree lines before
    // looking for skills; other skills on the line ("…and strong Excel") stay.
    const majorWords = Object.values(R.MAJORS).flat().sort((a, b) => b.length - a.length)
      .map((v) => new RegExp(`\\b${v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi"));
    const skillText = (t) => R.MAJOR_CONTEXT_WORDS.some((w) => has(t, w)) ? majorWords.reduce((x, re) => x.replace(re, " "), t) : t;
    const skillLower = lines.flatMap((l) => l.toLowerCase().split(/\s*;\s*/)).map(skillText).join("\n");
    const reqSkillText = required.map(skillText).join("\n");
    const prefSkillText = preferred.map(skillText).join("\n");

    const groupSkills = (R.RELATED_SKILL_GROUPS || []).flat();
    const skills = unique([...R.FINANCE_SKILLS, ...bankSkills, ...groupSkills]).filter((s) => hasSkill(skillLower, s));
    const requiredSkills = skills.filter((s) => hasSkill(reqSkillText, s));
    const preferredSkills = skills.filter((s) => !requiredSkills.includes(s) && hasSkill(prefSkillText, s));

    // Verbs the posting uses (section 4). They count as strong for this
    // scan, even ones on no list: that's how the score tailors to the role.
    const listed = new Map([...(R.STRONG_VERBS || []), ...(R.NEUTRAL_VERBS || [])].map((v) => [verbKey(v), v]));
    const weakKeys = new Set((R.WEAK_VERBS || []).filter((w) => !w.includes(" ")).map(verbKey));
    const strongKeys = new Set((R.STRONG_VERBS || []).map(verbKey));
    const skillWords = new Set([...R.FINANCE_SKILLS, ...bankSkills].flatMap((s) => words(s)));
    const stopJD = new Set(R.JD_VERB_STOPWORDS || []);
    const NOUNISH = /(tion|sion|ment|ity|ness|ance|ence|ship|ism|ist|ing|al|ive|ous|ic|ful|less|able|ible|ary|ory|ics|ers|or|er|ly|ate|work|s)$/;
    const okVerb = (w, mustBeListed) => {
      if (!w || w.length < 3 || stopJD.has(w) || skillWords.has(w) || weakKeys.has(verbKey(w))) return false;
      if (listed.has(verbKey(w))) return true;
      return !mustBeListed && !NOUNISH.test(w);
    };
    const verbCandidates = [];
    // A list of actions: the first item's verb may be any verb shape; later
    // items ("…models AND conduct research") count only if on our lists.
    const listVerbs = (clause, firstMustBeListed) => clause.split(/,\s*(?:and\s+|or\s+)?|\s+(?:and|or)\s+/).forEach((piece, i) => {
      const w = words(piece)[0];
      if (okVerb(w, i > 0 || firstMustBeListed)) verbCandidates.push(w);
    });
    // Requirement lines ("• Minimum 3.5 GPA", "• Coursework in finance")
    // describe the candidate, not the job, so they're skipped.
    const reqParts = [...required, ...preferred];
    lines.forEach((l) => {
      if (reqParts.some((p) => p && l.toLowerCase().includes(p))) return;
      // A bullet starts with a verb unless it looks like a noun; any other
      // line's first word only counts if it's on our lists.
      const body = l.replace(BULLET, "").split(/[.;:]/)[0];
      if (BULLET.test(l)) listVerbs(body.toLowerCase(), false);
      else { const first = words(body)[0]; if (okVerb(first, true)) verbCandidates.push(first); }
    });
    // After "will", "to", ... and each item of a list that follows.
    const leads = (R.JD_VERB_LEADS || []).map(escapeRe).join("|");
    if (leads) {
      const low = text.toLowerCase();
      for (const m of low.matchAll(new RegExp(`(?:^|[^a-z'])(?:${leads})\\s+([^.;:\\n]+)`, "g"))) {
        listVerbs(m[1], false);
      }
    }
    const counts = new Map(), shown = new Map();
    for (const w of verbCandidates) {
      const k = verbKey(w);
      if (strongKeys.has(k)) continue; // already strong everywhere
      counts.set(k, (counts.get(k) || 0) + 1);
      if (!shown.has(k)) shown.set(k, listed.get(k) || w);
    }
    const extraVerbs = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, R.JD_EXTRA_VERBS_LIMIT)
      .map(([k]) => shown.get(k));
    // Strong verbs the posting uses, for ordering suggestions (section 4b).
    const postingStrong = unique(verbCandidates.filter((w) => strongKeys.has(verbKey(w))).map((w) => listed.get(verbKey(w))));

    const stop = new Set(R.JD_TITLE_STOPWORDS);
    const titleWords = unique(
      title.toLowerCase().split(/[^a-z&]+/).filter((t) => t.length > 1 && !stop.has(t)));

    // Class year.
    const classYears = new Set();
    for (const s of sentences) {
      if (R.CLASS_YEAR_PHRASES.some((p) => s.includes(p))) {
        (s.match(/\b20[2-3]\d\b/g) || []).forEach((y) => classYears.add(Number(y)));
      }
    }
    // A graduation window with months, e.g. "graduating from December 2028
    // to June 2029", "December 2027 or spring 2028" or "May 2029". As month
    // counts. Only dates after the graduation phrase count, so a start date
    // earlier on the line ("start in August 2028 (graduating in 2028)") is
    // skipped. The window runs from the earliest to the latest date named;
    // "or later" leaves it open-ended (scoring_rules.py section 13).
    let gradWindow = null;
    const seasons = R.GRAD_SEASON_MONTHS || {};
    const seasonWords = Object.keys(seasons).join("|");
    const dateRe = new RegExp(`\\b((?:${MONTH}\\s*/\\s*)*${MONTH}${seasonWords ? `|${seasonWords}` : ""})\\s*,?\\s*(?:of\\s+)?(20[2-3]\\d)\\b`, "gi");
    const openEnded = (t) => (R.GRAD_OPEN_ENDED || []).some((p) => t.includes(p));
    for (const l of lines.map((x) => x.toLowerCase())) {
      const at = R.CLASS_YEAR_PHRASES.map((p) => l.indexOf(p)).filter((i) => i >= 0);
      if (!at.length) continue;
      const tail = l.slice(Math.min(...at));
      const spans = [...tail.matchAll(dateRe)].map((m) => {
        const y = Number(m[2]) * 12;
        const s = seasons[m[1].toLowerCase()];
        if (s) return [y + s[0], y + s[1]];
        const months = m[1].split("/").map((x) => monthNum(x.trim())); // "May/June" -> May to June
        return [y + Math.min(...months), y + Math.max(...months)];
      });
      if (!spans.length) continue;
      gradWindow = { start: Math.min(...spans.map((s) => s[0])), end: Math.max(...spans.map((s) => s[1])) };
      // A far-off end month, not Infinity, so the window survives being saved as JSON.
      if (openEnded(tail)) { gradWindow.end = 9999 * 12; gradWindow.orLater = true; }
      break;
    }
    if (gradWindow) {
      gradWindow.label = gradWindow.orLater ? `${monthLabel(gradWindow.start)} or later`
        : gradWindow.start === gradWindow.end ? monthLabel(gradWindow.start)
        : `${monthLabel(gradWindow.start)} to ${monthLabel(gradWindow.end)}`;
    }
    // "Class of 2027, 2028, 2029 or later": any later year passes too.
    const classYearsOrLater = sentences.some((s) => R.CLASS_YEAR_PHRASES.some((p) => s.includes(p)) && openEnded(s));

    // The internship's year: from the job title; else, if the student picked
    // one start date, its year; else the first "summer 2028" in the posting
    // (since Dec 6 a student can pick several start dates).
    const titleYear = (title.match(/\b20[2-3]\d\b/) || [])[0];
    const pickYears = [].concat((answers && answers.start) || []).map((p) => (String(p).match(/\b20\d{2}\b/) || [])[0]).filter(Boolean);
    const postingYear = (lower.match(/\b(?:spring|summer|fall|autumn|winter)\s+(20[2-3]\d)\b/) || lower.match(/\b(20[2-3]\d)\s+(?:spring|summer|fall|autumn|winter)\b/) || [])[1];
    const internYear = Number(titleYear || (pickYears.length === 1 ? pickYears[0] : postingYear) || 0);
    if (internYear) {
      for (const [phrase, add] of Object.entries(R.CLASS_STANDING_YEARS)) {
        if (lower.includes(phrase)) classYears.add(internYear + add);
      }
    }

    // GPA minimum.
    const gpaMins = [];
    const gpaRes = [
      /([0-4]\.\d{1,2})\s*(?:\/\s*4(?:\.0+)?)?\s*(?:\+|or (?:higher|above|better))?\s*(?:cumulative |minimum |overall )?gpa/g,
      /gpa\s*(?:of\s*)?(?:at least\s*|minimum(?:\s*of)?\s*|above\s*)?([0-4]\.\d{1,2})/g,
    ];
    for (const re of gpaRes) for (const m of lower.matchAll(re)) gpaMins.push(parseFloat(m[1]));
    const minGpa = gpaMins.length ? Math.min(...gpaMins) : null;

    // Majors, only from sentences about degrees.
    const degreeSentences = sentences.filter((s) => R.MAJOR_CONTEXT_WORDS.some((w) => has(s, w))).join(" ");
    const majors = Object.entries(R.MAJORS)
      .filter(([, variants]) => variants.some((v) => has(degreeSentences, v)))
      .map(([name]) => name);
    const relatedOk = R.RELATED_FIELD_PHRASES.some((p) => lower.includes(p));
    const anyMajor = R.ANY_MAJOR_PHRASES.some((p) => lower.includes(p));
    // Majors on a required line only (the major dealbreaker, section 14).
    const reqDegreeText = required.filter((l) => R.MAJOR_CONTEXT_WORDS.some((w) => has(l, w))).join(" ");
    const requiredMajors = anyMajor ? [] : Object.entries(R.MAJORS)
      .filter(([, variants]) => variants.some((v) => has(reqDegreeText, v)))
      .map(([name]) => name);
    const requiredRelatedOk = R.RELATED_FIELD_PHRASES.some((p) => reqDegreeText.includes(p));

    const certifications = Object.entries(R.CERTIFICATIONS)
      .filter(([, variants]) => variants.some((v) => has(lower, v)))
      .map(([name]) => name);
    const requiredCerts = certifications.filter((c) => R.CERTIFICATIONS[c].some((v) => has(reqText, v)));

    // The term the job runs, e.g. "Summer 2027": from the title first
    // ("2027 Summer Analyst"), else the first "summer 2027" in the posting.
    const SEASONS = ["spring", "summer", "fall", "winter"];
    let term = null;
    const tl = title.toLowerCase();
    const tSeason = (tl.match(/\b(spring|summer|fall|autumn|winter)\b/) || [])[1];
    const tYear = (tl.match(/\b(20[2-3]\d)\b/) || [])[1];
    const m1 = lower.match(/\b(spring|summer|fall|autumn|winter)\s+(20[2-3]\d)\b/);
    const m2 = lower.match(/\b(20[2-3]\d)\s+(spring|summer|fall|autumn|winter)\b/);
    let season = null, year = null;
    if (tSeason && tYear) { season = tSeason; year = tYear; }
    else if (m1 || m2) {
      const first = !m2 || (m1 && m1.index < m2.index) ? [m1[1], m1[2]] : [m2[2], m2[1]];
      [season, year] = first;
    }
    // No season named: use the job's own dates by month and year
    // ("June 2, 2028 – August 8, 2028"), from lines about when the job runs,
    // never graduation or application-deadline lines.
    let startMonth = null;
    if (!season) {
      const when = /\b(start|starts|starting|begin|begins|beginning|run|runs|program|internship|dates?|from|through|duration|period|commence)\b/;
      const notWhen = /(apply|application|deadline|posted|closes|submit|due)/;
      const dateRe = new RegExp(`(${MONTH})(?:\\s+\\d{1,2})?,?\\s+(20[2-3]\\d)`, "i");
      for (const l of lines.map((x) => x.toLowerCase())) {
        if (R.CLASS_YEAR_PHRASES.some((p) => l.includes(p)) || !when.test(l) || notWhen.test(l)) continue;
        const d = l.match(dateRe);
        if (!d) continue;
        const mo = monthNum(d[1]);
        year = d[2];
        season = mo >= 3 && mo <= 5 ? "spring" : mo <= 8 && mo >= 6 ? "summer" : mo >= 9 && mo <= 11 ? "fall" : "winter";
        if (mo <= 2) year = String(Number(year) - 1); // Jan/Feb belong to the winter that began in December
        startMonth = MONTH_NAMES[mo - 1] + " " + d[2];
        break;
      }
    }
    if (season) {
      season = season === "autumn" ? "fall" : season;
      const lbl = season[0].toUpperCase() + season.slice(1) + " " + year;
      term = { label: startMonth ? `${startMonth} (${lbl})` : lbl, index: Number(year) * 4 + SEASONS.indexOf(season) };
    }

    const skipMarks = R.SECTOR_SKIP_LINE_MARKERS || [];
    const sectorText = lower.split("\n").filter((l) => !skipMarks.some((m) => l.includes(m))).join("\n");
    const sectors = Object.entries(R.SECTORS)
      .filter(([, kws]) => kws.some((k) => has(sectorText, k)))
      .map(([name]) => name);

    const noSponsorship = R.NO_SPONSORSHIP_PHRASES.some((p) => lower.includes(p));

    let roleType = null;
    for (const type of ["Internship", "Full-time", "Part-time"]) {
      if (R.ROLE_TYPE_PHRASES[type].some((p) => has(lower, p))) { roleType = type; break; }
    }
    const workStyles = Object.entries(R.WORK_STYLE_PHRASES)
      .filter(([, ps]) => ps.some((p) => has(lower, p)))
      .map(([style]) => style);

    return {
      text, lower, title, company, skills, requiredSkills, preferredSkills, extraVerbs, postingStrong, titleWords, titleAreas, pastTitleAreas,
      bank, bankPicked, bankSkills,
      classYears: [...classYears].sort(), classYearsOrLater, gradWindow, minGpa, majors, relatedOk, anyMajor, requiredMajors, requiredRelatedOk, requiredMajorText: reqDegreeText,
      certifications, requiredCerts, term, sectors, noSponsorship, roleType, workStyles,
      wordCount: (text.match(/\S+/g) || []).length,
    };
  }

  // ---------------------------------------------------------------------------
  // Scoring
  // ---------------------------------------------------------------------------
  const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);

  function bulletList(resume) {
    const R = rules();
    const roleW = R.ROLE_POSITION_WEIGHTS;
    return resume.roles.flatMap((role, ri) =>
      role.bullets.map((text, bi) => ({
        text,
        role: ri,
        weight: roleW[Math.min(ri, roleW.length - 1)] *
          (bi < R.FIRST_BULLETS_PER_ROLE ? R.SKIM_BULLET_WEIGHT : R.OTHER_BULLET_WEIGHT),
      })));
  }

  function weighted(bullets, passFn) {
    const total = bullets.reduce((n, b) => n + b.weight, 0);
    if (!total) return 0;
    const got = bullets.reduce((n, b) => n + b.weight * passFn(b), 0);
    return Math.min(100, Math.round((got / total) * 100));
  }

  // ---------------------------------------------------------------------------
  // Experience relevance (section 9): one level per job, club or project.
  // ---------------------------------------------------------------------------
  // Finance terms (option A): word banks, FINANCE_SKILLS, every area's title
  // keywords and FINANCE_INVOLVEMENT_SIGNALS, minus RELEVANCE_GENERIC_TERMS.
  // Each phrase maps to a group, so "DCF" and "discounted cash flow" count once.
  let baseTerms = null;
  function financeTermGroups(extraSkills) {
    const R = rules();
    // A generic term's other wordings ("budget", "spreadsheets") are generic too.
    const generic = new Set((R.RELEVANCE_GENERIC_TERMS || []).flatMap((g) => skillVariants(g)));
    if (!baseTerms) {
      baseTerms = new Map();
      const add = (phrase, group) => { if (!generic.has(phrase) && !baseTerms.has(phrase)) baseTerms.set(phrase, group); };
      const skillKeys = unique([...R.FINANCE_SKILLS, ...Object.values(R.ROLE_SKILL_BANKS || {}).flatMap((b) => Object.keys(b))]);
      skillKeys.filter((k) => !generic.has(k)).forEach((k) => skillVariants(k).forEach((v) => add(v, k)));
      Object.entries(R.ROLE_TITLE_KEYWORDS).forEach(([area, vs]) => vs.forEach((v) => add(v, area)));
      (R.FINANCE_INVOLVEMENT_SIGNALS || []).forEach((v) => add(v, v));
    }
    const all = new Map(baseTerms);
    // Keywords from this posting (its skills) count too.
    (extraSkills || []).filter((k) => !generic.has(k)).forEach((k) => skillVariants(k).forEach((v) => { if (!generic.has(v) && !all.has(v)) all.set(v, k); }));
    return all;
  }
  const groupsIn = (text, terms) => {
    const found = new Map();
    terms.forEach((group, phrase) => { if (!found.has(group) && has(text, phrase)) found.set(group, phrase); });
    return [...found.values()];
  };
  const rootsIn = (text) => (rules().FINANCE_NAME_ROOTS || []).filter((r) => new RegExp("(?<![a-z])" + escapeRe(r), "i").test(text));
  // The word in the title a root matched, e.g. "Ventures" for "ventur".
  const rootWord = (title, root) => (title.match(new RegExp("(?<![A-Za-z])" + escapeRe(root) + "[A-Za-z]*", "i")) || [root])[0];
  const entryKey = (role) => role.title.join(" · ").toLowerCase().replace(/\s+/g, " ").trim();
  const titleCase = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase());

  function relevanceFor(resume, jd, answers) {
    const R = rules();
    const L = R.RELEVANCE_LEVEL_SCORES;
    const areas = unique([...jd.titleAreas, ...jd.pastTitleAreas]);
    const terms = financeTermGroups(jd.skills);
    const confirmed = (answers && answers.confirmed) || {};
    const entries = resume.roles.map((role) => {
      const title = role.title.join(" · ");
      const tl = title.toLowerCase();
      const bl = role.bullets.join(" \n ").toLowerCase();
      const directAreas = areas.filter((ar) => R.ROLE_TITLE_KEYWORDS[ar].some((v) => has(tl, v)));
      const titleTerms = groupsIn(tl, terms);
      const bulletTerms = groupsIn(bl, terms).filter((t) => !titleTerms.includes(t));
      const roots = rootsIn(tl);
      const key = entryKey(role);
      const answer = confirmed[key];
      const signals = [];
      let level, ask = false;
      if (directAreas.length) {
        level = "direct";
        signals.push(`Names ${directAreas.join(" / ")}, which this job is in`);
      } else if (titleTerms.length >= R.RELATED_TITLE_TERMS || bulletTerms.length >= R.RELATED_BULLET_TERMS || (roots.length && bulletTerms.length >= 1)) {
        level = "related";
      } else if (roots.length || bulletTerms.length === 1) {
        level = answer === true ? "related" : answer === false ? "none" : "some";
        ask = true;
        if (answer === true) signals.push("You said it's finance-related");
        if (answer === false) signals.push("You said it isn't finance-related");
      } else {
        level = "none";
      }
      if (level !== "direct") {
        if (titleTerms.length) signals.push(`Finance terms in the name: ${titleTerms.map(show).join(", ")}`);
        if (bulletTerms.length) signals.push(`Finance terms in the bullets: ${bulletTerms.slice(0, 5).map(show).join(", ")}`);
        if (roots.length && !titleTerms.length) signals.push(`Finance word in the name: ${unique(roots.map((r) => rootWord(title, r))).join(", ")}`);
      }
      // Rewording tip for this entry.
      let tip = null;
      if (level === "some") tip = `If "${title}" was finance work, add a bullet that says what you analyzed, valued or pitched (e.g. "Built a DCF model to value…"), so it reads as finance without anyone asking.`;
      else if (level === "related" && areas.length) tip = `If "${title}" touched ${areas[0]}, say so in its name or first bullet (e.g. "${titleCase(areas[0])} team" or "pitched ${/^[aeiou]/i.test(areas[0]) ? "an" : "a"} ${areas[0]} idea").`;
      else if (level === "related" && roots.length && !titleTerms.length) tip = `Recruiters skim names: make "${title}" show the finance work in its first bullet.`;
      return { title, kind: role.kind, key, level, points: L[level], ask, answer, signals, tip };
    });
    const relatedOrBetter = entries.filter((e) => L[e.level] >= L.related);
    const best = Math.max(0, ...entries.map((e) => L[e.level]));
    const extra = Math.max(0, relatedOrBetter.length - (best >= L.related ? 1 : 0));
    const scoreVal = Math.min(100, best + R.RELEVANCE_EXTRA_ENTRY_BONUS * extra);
    const counts = ["direct", "related", "some"].map((lv) => [lv, entries.filter((e) => e.level === lv).length]).filter(([, n]) => n);
    const NAMES = { direct: "direct", related: "finance-related", some: "possibly finance" };
    return {
      label: "Experience relevance",
      score: entries.length ? scoreVal : 0,
      entries, areas,
      note: !entries.length ? "We couldn't find any jobs, clubs or projects on your resume"
        : counts.length ? counts.map(([lv, n]) => `${n} ${NAMES[lv]}`).join(", ") + ` of ${entries.length} entries`
        : `None of your ${entries.length} entries show finance work yet`,
    };
  }

  function score(resume, jd, answers) {
    const R = rules();
    answers = answers || {};
    const bullets = bulletList(resume);
    const out = {}; // criterion key -> { label, score (0–100) or null if not applicable, note }

    // ---- Step 1: dealbreakers (section 19), checked first, no weight ----
    const dealbreakers = [];
    const ADD = "Add it to your resume and rescan.";
    if (jd.minGpa) {
      if (resume.gpa === null) dealbreakers.push({ key: "gpa", reason: `This posting requires a ${jd.minGpa}+ GPA, and your resume doesn't list one.`, tip: ADD });
      else if (resume.gpa < jd.minGpa) dealbreakers.push({ key: "gpa", reason: `Your GPA (${resume.gpa}) is below this posting's minimum of ${jd.minGpa}.` });
    }
    const missingCerts = (jd.requiredCerts || []).filter((c) => !resume.certifications.includes(c));
    if (missingCerts.length) dealbreakers.push({ key: "certifications", reason: `This posting requires ${missingCerts.join(" and ")}, and we didn't find ${missingCerts.length > 1 ? "them" : "it"} on your resume.`, tip: "If you have it, add it to your resume and rescan." });
    const foundReq = jd.requiredSkills.filter((s) => hasSkill(resume.lower, s));
    const missingReq = jd.requiredSkills.filter((s) => !foundReq.includes(s));
    if (missingReq.length) {
      const names = missingReq.map(show);
      const list = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0];
      dealbreakers.push({ key: "required_skills", reason: `This posting requires ${list}, and we didn't find ${names.length > 1 ? "them" : "it"} on your resume.`, tip: "If you've used it, add it to a bullet or your skills section and rescan." });
    }
    if (jd.gradWindow) {
      // Month-level window. Without a month on the resume, compare years.
      const w = jd.gradWindow;
      const inWindow = resume.gradDate ? resume.gradDate >= w.start && resume.gradDate <= w.end
        : resume.gradYear && resume.gradYear >= Math.floor((w.start - 1) / 12) && resume.gradYear <= Math.floor((w.end - 1) / 12);
      const yours = resume.gradDate ? monthLabel(resume.gradDate) : resume.gradYear;
      if (!resume.gradYear) dealbreakers.push({ key: "class_year", reason: `This posting is for students graduating ${w.label}, and your resume doesn't show a graduation date.`, tip: ADD });
      else if (!inWindow) dealbreakers.push({ key: "class_year", reason: `This posting is for students graduating ${w.label}; you graduate ${yours}.` });
    } else if (jd.classYears.length) {
      const years = `${jd.classYears.join(" or ")}${jd.classYearsOrLater ? " or later" : ""}`;
      const yearOk = jd.classYears.includes(resume.gradYear) || (jd.classYearsOrLater && resume.gradYear > Math.max(...jd.classYears));
      if (!resume.gradYear) dealbreakers.push({ key: "class_year", reason: `This posting is for the class of ${years}, and your resume doesn't show a graduation year.`, tip: ADD });
      else if (!yearOk) dealbreakers.push({ key: "class_year", reason: `This posting is for the class of ${years}; you graduate in ${resume.gradYear}.` });
    }
    // Start dates (section 19): the student can pick several, or type their
    // own. The job's term must be one of them. "As soon as possible" always
    // passes, and a typed date we can't read means we can't check, so no
    // warning.
    const picks = [].concat(answers.start || []).filter(Boolean);
    if (jd.term && picks.length && !picks.includes("As soon as possible")) {
      const SEASON_ORDER = ["spring", "summer", "fall", "winter"];
      const termIndex = (p) => {
        const t = String(p).toLowerCase().replace("autumn", "fall");
        const m = t.match(/\b(spring|summer|fall|winter)\s+(20\d{2})\b/) || t.match(/\b(20\d{2})\s+(spring|summer|fall|winter)\b/);
        if (!m) return null;
        const [season, year] = /^\d/.test(m[1]) ? [m[2], m[1]] : [m[1], m[2]];
        return Number(year) * 4 + SEASON_ORDER.indexOf(season);
      };
      const idx = picks.map(termIndex);
      if (idx.every((x) => x !== null) && !idx.includes(jd.term.index)) {
        const list = picks.length > 1 ? picks.slice(0, -1).join(", ") + " or " + picks[picks.length - 1] : picks[0];
        dealbreakers.push({ key: "availability", reason: `This job is for ${jd.term.label}, and you said you could start ${list}.`, tip: "If you're open to that term, add it to your start dates in your profile." });
      }
    }
    if (answers.sponsorship === "Yes" && jd.noSponsorship) {
      dealbreakers.push({ key: "sponsorship", reason: "You need visa sponsorship, and this posting says it doesn't sponsor." });
    }
    // Several picks are allowed (Dec 7, Anna): a job is flagged only if it
    // matches none of them. An old single answer (a string) still works.
    const listOf = (v) => [].concat(v || []).filter(Boolean);
    const orList = (xs) => (xs.length > 1 ? xs.slice(0, -1).join(", ") + " or " + xs[xs.length - 1] : xs[0]).toLowerCase();
    const roles = listOf(answers.role);
    if (jd.roleType && roles.length && !roles.includes(jd.roleType)) {
      dealbreakers.push({ key: "role_type", reason: `This is ${/^[aeiou]/i.test(jd.roleType) ? "an" : "a"} ${jd.roleType.toLowerCase()} role; you're looking for ${orList(roles)}.` });
    }
    const styles = listOf(answers.workStyle);
    if (styles.length && !styles.includes("No preference") && jd.workStyles.length === 1 && !styles.includes(jd.workStyles[0])) {
      dealbreakers.push({ key: "work_style", reason: `This role is ${jd.workStyles[0].toLowerCase()}; you want ${orList(styles)}.` });
    }
    if ((jd.requiredMajors || []).length) {
      const names = jd.requiredMajors.join(", ");
      // Every major the student lists counts: the ones in the rule list and
      // any other major read from the degree line (e.g. "International Studies"),
      // which counts if the posting's required-degree text names it.
      const other = resume.otherMajors || [];
      const all = [...resume.majors, ...other];
      const reqText = (jd.requiredMajorText || "").toLowerCase();
      const otherMatch = other.some((m) => m && new RegExp(`\\b${m.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(reqText));
      if (!all.length) dealbreakers.push({ key: "major", reason: `This posting requires a major in ${names}, and we couldn't find your major on your resume.`, tip: ADD });
      else if (!resume.majors.some((m) => jd.requiredMajors.includes(m)) && !otherMatch && !jd.requiredRelatedOk) dealbreakers.push({ key: "major", reason: `This posting requires a major in ${names}; you study ${all.join(" / ")}.` });
    }

    // Checks listed in FLAG_NOT_DEALBREAKER (section 19) are warnings, not
    // dealbreakers: reading a posting can go wrong, so the student is told to
    // check the posting, but the match isn't set to 0%. jd.checkedWarnings
    // holds the warnings the student checked off for this posting.
    const flagKeys = R.FLAG_NOT_DEALBREAKER || [];
    const checkedKeys = jd.checkedWarnings || [];
    const flags = dealbreakers.filter((d) => flagKeys.includes(d.key))
      .map((d) => Object.assign({}, d, {
        reason: d.reason.replace(/^This posting requires\b/, "This posting seems to require"),
        checked: checkedKeys.includes(d.key),
      }));
    for (let i = dealbreakers.length - 1; i >= 0; i--) if (flagKeys.includes(dealbreakers[i].key)) dealbreakers.splice(i, 1);

    // ---- Step 2: the 5 criteria ----
    // 1. Action verbs (sections 2–4). Each bullet's first verb has a tier:
    // strong (STRONG_VERBS or a verb the posting uses) = 1.0, NEUTRAL_VERBS =
    // NEUTRAL_VERB_CREDIT, WEAK_VERBS = WEAK_VERB_CREDIT, anything else 0.
    // A verb used on more than one bullet loses credit on EVERY bullet that
    // uses it: tier credit - REPEATED_VERB_PENALTY x (uses - 1), never below
    // WEAK_VERB_CREDIT.
    const strongList = unique([...(R.STRONG_VERBS || []), ...jd.extraVerbs]);
    const strong = new Set(strongList.map(verbKey));
    const neutral = new Set((R.NEUTRAL_VERBS || []).map(verbKey));
    const weakWords = new Set(R.WEAK_VERBS.filter((w) => !w.includes(" ")).map(verbKey));
    const weakPhrases = R.WEAK_VERBS.filter((w) => w.includes(" "));
    const firstWord = (b) => (b.text.trim().split(/\s+/)[0] || "").replace(/[^A-Za-z-]/g, "");
    const firstStem = (b) => verbKey(firstWord(b));
    const tierOf = (b) => {
      const k = firstStem(b), low = b.text.trim().toLowerCase();
      if (weakPhrases.some((w) => low.startsWith(w + " "))) return "weak";
      if (k && strong.has(k)) return "strong";
      if (k && neutral.has(k)) return "neutral";
      if (k && weakWords.has(k)) return "weak";
      return null;
    };
    const TIER_CREDIT = { strong: 1, neutral: R.NEUTRAL_VERB_CREDIT ?? 0.75, weak: R.WEAK_VERB_CREDIT };
    const verbUses = new Map(); // verb key -> { word as first written, n }
    bullets.forEach((b) => {
      b.verbTier = tierOf(b);
      if (b.verbTier === "strong" || b.verbTier === "neutral") {
        const k = firstStem(b);
        const u = verbUses.get(k) || { word: firstWord(b), n: 0 };
        u.n++;
        verbUses.set(k, u);
      }
    });
    bullets.forEach((b) => {
      b.verbRepeat = null;
      b.verbUses = 0;
      if (!b.verbTier) { b.verb = 0; return; }
      b.verb = TIER_CREDIT[b.verbTier];
      if (b.verbTier === "weak") return;
      const u = verbUses.get(firstStem(b));
      b.verbUses = u.n;
      if (u.n > 1) {
        b.verbRepeat = u.word;
        b.verb = Math.max(R.WEAK_VERB_CREDIT, b.verb - (R.REPEATED_VERB_PENALTY || 0) * (u.n - 1));
      }
    });
    out.action_verbs = { label: "Action verbs", score: weighted(bullets, (b) => b.verb) };

    // 2. Measurable results (years removed first)
    const yearRe = new RegExp(R.YEAR_PATTERN, "g");
    const metricRes = R.METRIC_PATTERNS.map((p) => new RegExp(p));
    bullets.forEach((b) => {
      const t = b.text.replace(yearRe, " ");
      b.metric = metricRes.some((re) => re.test(t));
      b.metricEarly = b.metric && metricRes.some((re) => re.test(firstWords(t, R.FIRST_WORDS_TO_CHECK)));
    });
    out.metrics = {
      label: "Measurable results",
      score: weighted(bullets, (b) => (b.metric ? 1 + (b.metricEarly ? R.EARLY_SIGNAL_BONUS : 0) : 0)),
    };

    // 3. Skills match: skills, certifications that aren't required, and
    // sectors the posting names, weighted by SKILL_IMPORTANCE_WEIGHTS.
    const imp = R.SKILL_IMPORTANCE_WEIGHTS || { required: 1, preferred: 1, mentioned: 1 };
    const kindOf = (s) => (jd.requiredSkills.includes(s) ? "required" : jd.preferredSkills.includes(s) ? "preferred" : "mentioned");
    const items = [
      ...jd.skills.map((s) => ({ key: s, label: show(s), type: "skill", kind: kindOf(s), found: hasSkill(resume.lower, s) })),
      ...jd.certifications.filter((c) => !(jd.requiredCerts || []).includes(c))
        .map((c) => ({ key: c, label: c, type: "certification", kind: "mentioned", found: resume.certifications.includes(c) })),
      ...jd.sectors.map((sec) => ({ key: sec, label: sec, type: "sector", kind: "mentioned", found: R.SECTORS[sec].some((k) => has(resume.lower, k)) })),
    ];
    // A skill the resume lacks gets RELATED_SKILL_CREDIT when the resume has
    // another skill from the same RELATED_SKILL_GROUPS group (section 11).
    const groups = R.RELATED_SKILL_GROUPS || [];
    const relCredit = R.RELATED_SKILL_CREDIT ?? 0;
    items.forEach((it) => {
      it.related = null;
      if (it.found || it.type !== "skill") return;
      for (const g of groups.filter((g) => g.includes(it.key))) {
        const alt = g.find((t) => t !== it.key && hasSkill(resume.lower, t));
        if (alt) { it.related = show(alt); break; }
      }
    });
    const creditOf = (it) => (it.found ? 1 : it.related ? relCredit : 0);
    const weightOf = (list) => list.reduce((n, it) => n + imp[it.kind], 0);
    const earnedOf = (list) => list.reduce((n, it) => n + imp[it.kind] * creditOf(it), 0);
    const bankExtra = (jd.bankSkills || []).filter((s) => !jd.skills.includes(s) && hasSkill(resume.lower, s));
    const postingPart = items.length ? earnedOf(items) / weightOf(items) : 0;
    const bankPart = Math.min(1, bankExtra.length / (R.WORD_BANK_FULL_CREDIT_AT || 10));
    const mix = jd.bank ? R.POSTING_SKILLS_SHARE * postingPart + R.WORD_BANK_SHARE * bankPart : postingPart;
    const foundN = items.filter((it) => it.found).length;
    const relatedN = items.filter((it) => it.related).length;
    out.skills_match = {
      label: "Skills match",
      score: items.length ? Math.round(mix * 100) : null,
      note: items.length
        ? `${foundN} of ${items.length} skills and sectors the posting names` + (relatedN ? `, plus ${relatedN} related skill${relatedN === 1 ? "" : "s"} for half credit` : "") + (jd.bank ? `, plus ${bankExtra.length} other ${jd.bank} skill${bankExtra.length === 1 ? "" : "s"} on your resume` : "")
        : "The posting names none of the skills we look for",
      items, bank: jd.bank, bankExtra,
    };

    // 4. Impact (key "achievements"; section 7)
    const sig = R.ACHIEVEMENT_SIGNALS;
    // Credit in steps: quantified result or recognition = 1, a tangible
    // outcome with no number = 0.75, scope or ownership = 0.5, a task = 0.
    const C = R.ACHIEVEMENT_CREDIT || { quantified: 1, recognition: 1, outcome: 0.75, scope: 0.5 };
    const quantRes = (R.QUANTIFIED_RESULT_PATTERNS || []).map((p) => new RegExp(p, "i"));
    // Outcome verbs as -ing words ("cutting", "growing"): their stems, plus
    // the present form of irregular ones (grew -> grow), with doubled final
    // letters undone ("cutt" -> "cut").
    const irregularPresent = Object.fromEntries(Object.entries(R.IRREGULAR_VERBS || {}).map(([pres, past]) => [past, pres]));
    const outcomeStems = new Set(sig.outcome_verbs.flatMap((v) => [stem(v), stem(irregularPresent[v] || v)]));
    const ingStem = (w) => { const s0 = stem(w); return /([b-df-hj-np-tv-z])\1$/.test(s0) ? s0.slice(0, -1) : s0; };
    const scopeOpeners = new Set((sig.scope_openers || []).map(verbKey));
    const achieveKind = (t) => {
      const low = t.toLowerCase().replace(yearRe, " ");
      if (sig.recognition_words.some((e) => matchesEntry(low, e))) return "recognition";
      if (quantRes.some((re) => re.test(low))) return "quantified";
      // Outcome verbs in their listed form ("raised"), or as an -ing word
      // right after a comma (", increasing sales"), so nouns like "a
      // financing raise" or "earning drivers" don't count.
      const outcomeWord = sig.outcome_verbs.some((v) => has(low, v)) ||
        [...low.matchAll(/[,;]\s*([a-z]+ing)\b/g)].some((m) => outcomeStems.has(ingStem(m[1])));
      const number = metricRes.some((re) => re.test(low));
      if (sig.result_phrases.some((p) => has(low, p)) || outcomeWord) return number ? "quantified" : "outcome";
      if ((sig.creation_verbs || []).some((v) => has(low, v)) ||
        (sig.delivery_phrases || []).some((e) => matchesEntry(low, e))) return "outcome";
      if (number) return "scope";
      const first = (low.trim().split(/\s+/)[0] || "").replace(/[^a-z-]/g, "");
      return scopeOpeners.has(verbKey(first)) ? "scope" : null;
    };
    bullets.forEach((b) => {
      b.achieveKind = achieveKind(b.text);
      b.achieve = b.achieveKind ? C[b.achieveKind] : 0;
      b.achieveEarly = b.achieve > 0 && !!achieveKind(firstWords(b.text, R.FIRST_WORDS_TO_CHECK));
    });
    out.achievements = {
      label: "Impact",
      score: weighted(bullets, (b) => (b.achieve ? b.achieve + (b.achieveEarly ? R.EARLY_SIGNAL_BONUS : 0) : 0)),
    };

    // 5. Experience relevance
    out.experience_relevance = relevanceFor(resume, jd, answers);
    const rel = out.experience_relevance;

    const noBullets = !bullets.length;
    const NB = "We couldn't find bullet points under your jobs, clubs or projects";
    const repeats = [...verbUses.values()].filter((u) => u.n > 1);
    const strongN = bullets.filter((b) => b.verbTier === "strong").length;
    const neutralN = bullets.filter((b) => b.verbTier === "neutral").length;
    const capW = (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    out.action_verbs.note = noBullets ? NB : `${strongN} of ${bullets.length} bullets start with a strong verb` +
      (neutralN ? `, ${neutralN} with a generic one` : "") +
      (repeats.length ? `; ${repeats.map((u) => `"${capW(u.word)}" is used ${u.n} times`).join(", ")}, so ${repeats.length === 1 && repeats[0].n === 2 ? "both count" : "each counts"} less` : "");
    out.metrics.note = noBullets ? NB : `${bullets.filter((b) => b.metric).length} of ${bullets.length} bullets have a number`;
    const kindN = (k) => bullets.filter((b) => b.achieveKind === k).length;
    const fullA = kindN("quantified") + kindN("recognition"), outA = kindN("outcome"), scopeA = kindN("scope");
    out.achievements.note = noBullets ? NB : `${fullA} of ${bullets.length} bullets show a result with a number or award` +
      (outA ? `, ${outA} show${outA === 1 ? "s" : ""} an outcome without a number` : "") + (scopeA ? `, ${scopeA} show${scopeA === 1 ? "s" : ""} scope but no result` : "");

    // ---- Final score ----
    let sum = 0, wsum = 0;
    for (const [key, w] of Object.entries(R.CRITERIA_WEIGHTS)) {
      if (out[key] && out[key].score !== null) { sum += w * out[key].score; wsum += w; }
    }
    const ifMet = Math.round(wsum ? sum / wsum : 0);
    const failed = dealbreakers.length > 0;
    const final = failed ? R.DEALBREAKER_SCORE : ifMet;
    // While any warning isn't checked off, the label is "Check first".
    const toCheck = flags.filter((f) => !f.checked).length;
    const tier = toCheck && R.CHECK_FIRST_LABEL ? R.CHECK_FIRST_LABEL : R.MATCH_TIERS.find(([min]) => final >= min)[1];

    // ---- "You matched because…" with quotes from the resume ----
    const because = [];
    items.filter((it) => it.found && it.type === "skill").slice(0, 4).forEach((it) => {
      because.push({ text: `The posting asks for ${it.label}, and your resume shows it`, quote: quoteFor(resume.lines, (l) => hasSkill(l, it.key)) });
    });
    rel.entries.filter((e) => e.level === "direct").slice(0, 2).forEach((e) =>
      because.push({ text: `Your experience is in ${rel.areas.filter((a) => R.ROLE_TITLE_KEYWORDS[a].some((v) => has(e.title.toLowerCase(), v))).join(" / ")}, which this job is in`, quote: e.title }));
    rel.entries.filter((e) => e.level === "related").slice(0, 2).forEach((e) =>
      because.push({ text: `Your ${e.kind === "activity" ? "club or project" : "role"} shows finance work`, quote: e.title }));
    if (jd.minGpa && resume.gpa >= jd.minGpa) because.push({ text: `Your ${resume.gpa} GPA meets the ${jd.minGpa} minimum` });
    if (![...dealbreakers, ...flags].some((d) => d.key === "class_year") && (jd.gradWindow || jd.classYears.includes(resume.gradYear) || (jd.classYearsOrLater && resume.gradYear > Math.max(...jd.classYears)))) because.push({ text: `You graduate in ${resume.gradYear}, which the posting wants` });

    const missing = [];
    items.filter((it) => !it.found).forEach((it) => missing.push(
      `${it.kind === "required" ? "Required" : it.kind === "preferred" ? "Preferred" : "Mentioned"}: ${it.type === "sector" ? titleCase(it.label) + " experience" : it.label}${it.related ? ` (you have ${it.related}, a related skill)` : ""}`));
    missingReq.filter((s) => !jd.skills.includes(s)).forEach((s) => missing.unshift(`Required: ${show(s)}`));
    missingCerts.forEach((c) => missing.unshift(`Required: ${c}`));

    // ---- "Work on it" fixes ----
    const fixes = [];
    dealbreakers.filter((d) => d.tip).forEach((d) => fixes.push({ kind: "Dealbreaker", detail: `${d.reason} ${d.tip}` }));
    flags.filter((d) => d.tip).forEach((d) => fixes.push({ kind: "Check this", detail: `${d.reason} ${d.tip}` }));
    const byWeight = [...bullets].sort((a, b) => b.weight - a.weight);
    // Verbs that fit what each bullet is about (section 4b), never one that
    // already starts another bullet.
    // Candidates come from STRONG_VERBS only (in past form, ready to use).
    const verbByStem = new Map((R.STRONG_VERBS || []).map((v) => [verbKey(v), v]));
    const leaderKeys = new Set((R.LEADERSHIP_VERBS || []).map(verbKey));
    const blockedOpeners = R.LEADERSHIP_BLOCKED_OPENERS || [];
    const usedStems = new Set(bullets.map(firstStem));
    const jdStems = new Set([...(jd.postingStrong || []), ...jd.extraVerbs].map(verbKey));
    const roleVerbs = unique((answers.fields || []).flatMap((f) => (R.ROLE_VERBS || {})[f] || []));
    const roleStems = new Set(roleVerbs.map(verbKey));
    const FILLER = new Set(["with", "on", "in", "to", "the", "a", "an", "and", "of"]);
    const suggestVerbsFor = (b) => {
      const low = b.text.toLowerCase();
      const list = [];
      // A "helped / assisted / supported" bullet never gets a leadership verb.
      const noLead = blockedOpeners.some((w) => low.startsWith(w));
      const add = (v) => {
        const st = verbKey(v);
        if (!verbByStem.has(st) || usedStems.has(st) || (noLead && leaderKeys.has(st)) || list.some((x) => verbKey(x) === st)) return;
        list.push(verbByStem.get(st));
      };
      // 1. A strong verb inside a weak or plain opener: "Helped analyze 20 deals".
      const weak = R.WEAK_VERBS.find((w) => low.startsWith(w));
      if (weak || b.verbTier === "weak" || b.verbTier === "neutral") {
        const after = words(weak ? low.slice(weak.length) : low).slice(weak ? 0 : 1).filter((w) => !FILLER.has(w));
        const inner = after[0] && verbByStem.get(verbKey(after[0]));
        if (inner) add(inner);
      }
      // 2. Topics this bullet is about, most words found first; topics tied on
      // words take turns, so one doesn't crowd out the others. Within a level,
      // verbs for the student's roles go first. The posting's verbs first of all.
      const topics = Object.values(R.VERB_SUGGESTIONS || {})
        .map((t) => ({ verbs: t.verbs, hits: t.words.filter((w) => has(low, w)).length }))
        .filter((t) => t.hits);
      const topicVerbs = [];
      [...new Set(topics.map((t) => t.hits))].sort((x, y) => y - x).forEach((h) => {
        const tied = topics.filter((t) => t.hits === h);
        const level = [];
        for (let i = 0; i < Math.max(...tied.map((t) => t.verbs.length)); i++) tied.forEach((t) => { if (t.verbs[i]) level.push(t.verbs[i]); });
        topicVerbs.push(...level.filter((v) => roleStems.has(verbKey(v))), ...level.filter((v) => !roleStems.has(verbKey(v))));
      });
      topicVerbs.filter((v) => jdStems.has(verbKey(v))).forEach(add);
      topicVerbs.forEach(add);
      // 3. No topic fits this line: verbs for the student's roles.
      if (!topics.length) roleVerbs.forEach(add);
      // 4. General verbs only when nothing else fits.
      if (list.length < 2) (R.VERB_SUGGESTIONS_GENERAL || []).forEach(add);
      return list.slice(0, R.VERB_SUGGESTIONS_PER_BULLET || 5);
    };
    const capWord = (w) => w.charAt(0).toUpperCase() + w.slice(1);
    byWeight.filter((b) => b.verb < 1 && !b.verbRepeat).slice(0, 2).forEach((b) => {
      const verbs = suggestVerbsFor(b);
      fixes.push({ kind: "Start with a strong verb", detail: `Try one that fits this line: ${verbs.map(capWord).join(", ")}.`, verbs, quote: b.text });
    });
    // Repeated verbs: the most-read bullet keeps the verb; suggest new ones for the rest.
    const keepVerb = new Set();
    byWeight.filter((b) => b.verbRepeat).filter((b) => {
      const st = firstStem(b);
      if (keepVerb.has(st)) return true;
      keepVerb.add(st);
      return false;
    }).slice(0, 3).forEach((b) => {
      const verbs = suggestVerbsFor(b);
      fixes.push({ kind: "Use a different verb", detail: `"${capWord(b.verbRepeat.toLowerCase())}" starts ${b.verbUses} of your bullets, so each counts less. Try: ${verbs.map(capWord).join(", ")}.`, verbs, quote: b.text });
    });
    byWeight.filter((b) => !b.metric).slice(0, 2).forEach((b) =>
      fixes.push({ kind: "Add a number", detail: "How many, how much, or by what %?", quote: b.text }));
    byWeight.filter((b) => b.achieveKind === "outcome").slice(0, 2).forEach((b) =>
      fixes.push({ kind: "Add how much", detail: "This bullet shows a result. Say by how much: what %, $ or how many?", quote: b.text }));
    byWeight.filter((b) => !b.achieve || b.achieveKind === "scope").slice(0, 2).forEach((b) =>
      fixes.push({ kind: "Show the result", detail: "End with what changed, e.g. \"…, resulting in [number] [outcome]\".", quote: b.text }));
    items.filter((it) => !it.found && it.type !== "sector").slice(0, 4).forEach((it) =>
      fixes.push({ kind: `Mention ${it.label}, if you've used it`, detail: (it.related ? `You have ${it.related}, which is related, so this counts for half. ` : "") + "Add it to a bullet that shows how you used it, or to your skills section." }));
    rel.entries.filter((e) => e.tip).slice(0, 3).forEach((e) =>
      fixes.push({ kind: "Reword this entry", detail: e.tip, quote: e.title }));
    if (rel.entries.length && !rel.entries.some((e) => R.RELEVANCE_LEVEL_SCORES[e.level] >= R.RELEVANCE_LEVEL_SCORES.related)) {
      fixes.push({ kind: "Show finance experience", detail: "Add finance clubs, case or stock-pitch competitions, or projects (e.g. a valuation you built) under a Leadership or Projects heading." });
    }

    return { v: 6, final, ifMet, failed, tier, toCheck, dealbreakers, flags, criteria: out, because, missing, fixes, bullets };
  }

  // ---------------------------------------------------------------------------
  // Is it a resume at all? (A job posting pasted in as the resume.)
  // ---------------------------------------------------------------------------
  // Returns why the text can't be scored as a resume, or "" if it's fine.
  // With jdText, a resume that is nearly the same text as the posting is
  // refused too. Lists and cutoffs come from scoring_rules.py (section 21).
  function notResumeReason(resumeText, jdText) {
    const R = rules();
    const text = (resumeText || "").trim();
    if (!text) return "";
    const low = text.toLowerCase();
    const words = (s) => new Set(s.toLowerCase().match(/[a-z][a-z'&-]{2,}/g) || []);
    if (jdText && jdText.trim()) {
      const mine = words(low), theirs = words(jdText);
      let shared = 0;
      mine.forEach((w) => { if (theirs.has(w)) shared++; });
      if (mine.size && shared / mine.size >= (R.NOT_RESUME_MAX_OVERLAP || 0.8)) {
        return "Your resume text is almost the same as this job posting. Add your own resume to your profile to get a match.";
      }
    }
    const postingPhrases = (R.NOT_RESUME_POSTING_PHRASES || []).filter((p) => has(low, p));
    if (!parseResume(text).school && postingPhrases.length >= (R.NOT_RESUME_MIN_POSTING_PHRASES || 3)) {
      return "This looks like a job posting, not a resume. Paste or upload your own resume to get a match.";
    }
    return "";
  }

  // ---------------------------------------------------------------------------
  // Quick wins: which bullets to rewrite first, and the score you'd reach.
  // Only the three resume-strength criteria count here (verbs, numbers,
  // impact): we can't add skills or experience for a student, but they can
  // rewrite a bullet with real facts. A fixed bullet is assumed to reach full
  // credit on each part it misses. Uses the same weighted() and
  // CRITERIA_WEIGHTS as score(), so the estimate matches a rescore.
  // ---------------------------------------------------------------------------
  function quickWins(res, limit) {
    const R = rules();
    const bullets = res.bullets || [];
    if (!bullets.length) return { from: res.ifMet, to: res.ifMet, fixes: [] };
    const bonus = R.EARLY_SIGNAL_BONUS || 0;
    const pass = {
      action_verbs: (b) => b.verb,
      metrics: (b) => (b.metric ? 1 + (b.metricEarly ? bonus : 0) : 0),
      achievements: (b) => (b.achieve ? b.achieve + (b.achieveEarly ? bonus : 0) : 0),
    };
    const finalWith = (fixed) => {
      let sum = 0, wsum = 0;
      for (const [key, w] of Object.entries(R.CRITERIA_WEIGHTS)) {
        const c = res.criteria[key];
        if (!c || c.score === null) continue;
        const sc = pass[key] ? weighted(bullets, (b) => (fixed.has(b) ? Math.max(1, pass[key](b)) : pass[key](b))) : c.score;
        sum += w * sc; wsum += w;
      }
      return wsum ? sum / wsum : 0;
    };
    const base = finalWith(new Set());
    const fixes = bullets.map((b) => {
      const todo = [];
      if (b.verb < 1) todo.push(b.verbRepeat ? `a new verb ("${b.verbRepeat}" is used ${b.verbUses}×)` : "a strong verb");
      if (!b.metric) todo.push("a real number");
      if (b.achieve < 1) todo.push(b.achieveKind === "outcome" ? "how much it changed" : "what happened because of it");
      return { bullet: b, text: b.text.replace(/^[•·▪◦●■►\-–*]\s*/, ""), todo, gain: finalWith(new Set([b])) - base };
    }).filter((f) => f.todo.length && f.gain >= 0.5)
      .sort((a, b) => b.gain - a.gain)
      .slice(0, limit);
    const to = Math.round(finalWith(new Set(fixes.map((f) => f.bullet))));
    const tier = R.MATCH_TIERS.find(([min]) => to >= min)[1];
    return { from: res.ifMet, to: Math.max(res.ifMet, to), tier, fixes: fixes.map(({ text, todo, gain }) => ({ text, todo, points: Math.max(1, Math.round(gain)) })) };
  }

  global.Scanner = { parseResume, parseJD, score, quickWins, show, entryKey, stem, verbKey, notResumeReason };
})(typeof window !== "undefined" ? window : globalThis);
