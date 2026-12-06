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
  const words = (text) => text.toLowerCase().match(/[a-z][a-z-]*/g) || [];
  const firstWords = (text, n) => text.split(/\s+/).slice(0, n).join(" ");
  const unique = (arr) => [...new Set(arr)];

  // How to show a skill to the student (display only; matching ignores case).
  const SKILL_DISPLAY = {
    excel: "Excel", powerpoint: "PowerPoint", bloomberg: "Bloomberg", "capital iq": "Capital IQ",
    factset: "FactSet", tableau: "Tableau", python: "Python", sql: "SQL", vba: "VBA",
    dcf: "DCF", lbo: "LBO", "m&a": "M&A", gaap: "GAAP",
  };
  const show = (skill) => SKILL_DISPLAY[skill] || skill;

  function skillVariants(skill) {
    return [skill, ...((rules().SKILL_SYNONYMS || {})[skill] || [])];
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
  const BULLET = /^(?:[•·▪◦●■►\-–*]|o(?=\s+[A-Z]))\s*/;

  const HEADERS = {
    experience: /^((work|professional|relevant|internship|finance|industry) )?experiences?$|^employment( history)?$|^internships?$/,
    education: /^education( and honors| & honors)?$|^academic background$/,
    other: /^(skills.*|technical skills|languages?|profile|summary|professional summary|objective|contact( info)?|references?|interests|awards.*|honors.*|activities|leadership.*|extracurricular.*|projects?|certifications?.*|additional.*|volunteer.*|publications?)$/,
  };

  const isDateLine = (l) => DATE_RANGE.test(l) || SEASON_DATE.test(l);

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
    for (const kind of ["experience", "education", "other"]) if (HEADERS[kind].test(h)) return kind;
    return null;
  }

  // A line that starts with a capitalized action verb ("Built", "Helped") is a
  // new bullet even when the bullet symbol was lost (many PDFs drop it).
  // Short lines are job titles ("Finance Intern"), not bullets.
  function startsWithVerb(line) {
    if (!/^[A-Z]/.test(line) || line.split(/\s+/).length < 4) return false;
    const R = rules();
    if (!startsWithVerb.stems) {
      startsWithVerb.stems = new Set([
        ...Object.values(R.CORE_ACTION_VERBS).flat(),
        ...R.MASTER_VERBS,
        ...R.WEAK_VERBS.map((w) => w.split(" ")[0]),
      ].map(stem));
    }
    return startsWithVerb.stems.has(stem(line.split(/\s+/)[0]));
  }

  // Splits an experience section into roles: a title line or two, then bullets.
  function parseRoles(lines) {
    const roles = [];
    let cur = null;
    let prev = null; // what the previous line turned out to be
    for (const raw of lines) {
      if (isDateLine(raw)) {
        const rest = raw.replace(DATE_RANGE, " ").replace(SEASON_DATE, " ").replace(/[|,–—-]\s*$/, "").replace(/\s+/g, " ").trim();
        const title = [];
        // The line just before a date is usually the company or title.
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
      if (!cur) { prev = { kind: "loose", line }; continue; }
      if (glyph) { cur.bullets.push(line); prev = { kind: "bullet", line }; continue; }
      const verb = startsWithVerb(line);
      if (!cur.bullets.length && cur.title.length < 3 && !(verb && cur.title.length)) {
        cur.title.push(line); prev = { kind: "title", line }; continue;
      }
      const last = cur.bullets[cur.bullets.length - 1];
      if (last !== undefined && !verb && (/^[a-z(&,]/.test(line) || !/[.!?;:]$/.test(last))) {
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
    const sections = { top: [], experience: [], education: [], other: [] };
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
    const roles = parseRoles(expLines);

    const lower = text.toLowerCase();
    const eduLines = sections.education.length ? sections.education : lines;
    const eduText = eduLines.join(" ").toLowerCase();

    // Graduation year: the latest year in the education section.
    const eduYears = (eduText.match(/\b(?:19|20)\d{2}\b/g) || []).map(Number).filter((y) => y <= 2039);
    const gradYear = eduYears.length && sections.education.length ? Math.max(...eduYears) : null;

    const gpaMatch = lower.match(/gpa[^0-9]{0,12}([0-4]\.\d{1,2})/) || lower.match(/([0-4]\.\d{1,2})\s*(?:\/\s*4(?:\.0+)?)?\s*gpa/);
    const gpa = gpaMatch ? parseFloat(gpaMatch[1]) : null;

    // Majors: read from degree lines ("B.S. in Finance"), not school names
    // ("Stern School of Business").
    const degreeLines = eduLines.filter((l) => /\b(b\.?\s?s\.?|b\.?\s?a\.?|bachelor|major|minor|degree|concentration|m\.?\s?s\.?|master)\b/i.test(l));
    const majorText = (degreeLines.length ? degreeLines : eduLines).join(" ").toLowerCase();
    const majors = Object.entries(R.MAJORS)
      .filter(([, variants]) => variants.some((v) => has(majorText, v)))
      .map(([name]) => name);

    const schoolLine = (sections.education.length ? sections.education : [])
      .find((l) => /university|college|school|institute/i.test(l));
    const school = schoolLine ? schoolLine.replace(DATE_RANGE, "").replace(/\b(?:19|20)\d{2}\b/g, "").replace(/\s+/g, " ").trim() : null;

    const certifications = Object.entries(R.CERTIFICATIONS)
      .filter(([, variants]) => variants.some((v) => has(lower, v)))
      .map(([name]) => name);

    const involvement = R.FINANCE_INVOLVEMENT_SIGNALS.filter((s) => has(lower, s));

    return {
      text, lower, lines, roles,
      bulletCount: roles.reduce((n, r) => n + r.bullets.length, 0),
      school, majors, gradYear, gpa, certifications, involvement,
    };
  }

  // ---------------------------------------------------------------------------
  // Reading the job posting
  // ---------------------------------------------------------------------------
  const HEADING_WORDS = /responsibilit|about|what you('|’)ll do|overview|benefits|compensation|salary|who we are|the role|description|location/i;

  function parseJD(text, answers) {
    const R = rules();
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const lower = text.toLowerCase();
    const title = lines[0] || "";

    // Sort each line into required / preferred / neutral.
    const required = [], preferred = [];
    let mode = "neutral";
    for (const l of lines) {
      const low = l.toLowerCase();
      const isPref = R.PREFERRED_MARKERS.some((m) => has(low, m));
      const isReq = R.REQUIRED_MARKERS.some((m) => has(low, m));
      const isHeading = l.length < 70 && (/:$/.test(l) || ((isPref || isReq || HEADING_WORDS.test(l)) && !/[.]$/.test(l) && l.split(/\s+/).length <= 7));
      if (isHeading) {
        mode = isPref ? "preferred" : isReq ? "required" : "neutral";
        continue;
      }
      const kind = isPref ? "preferred" : isReq ? "required" : mode;
      if (kind === "preferred") preferred.push(low);
      else if (kind === "required") required.push(low);
    }
    const reqText = required.join("\n");
    const prefText = preferred.join("\n");

    const skills = R.FINANCE_SKILLS.filter((s) => hasSkill(lower, s));
    const requiredSkills = skills.filter((s) => hasSkill(reqText, s));
    const preferredSkills = skills.filter((s) => !requiredSkills.includes(s) && hasSkill(prefText, s));

    // Extra strong verbs taken from the posting (section 4).
    const coreStems = new Set(Object.values(R.CORE_ACTION_VERBS).flat().map(stem));
    const masterByStem = new Map([...R.MASTER_VERBS].map((v) => [stem(v), v]));
    // Only words used as verbs: the first word of a line or bullet, or an
    // -ed / -ing form. Words inside a skill ("accounting") don't count.
    const skillWords = new Set(R.FINANCE_SKILLS.flatMap((s) => words(s)));
    const verbCandidates = [
      ...lines.map((l) => words(l.replace(BULLET, ""))[0]).filter(Boolean),
      ...words(text).filter((w) => /(ed|ing)$/.test(w)),
    ].filter((w) => !skillWords.has(w));
    const counts = new Map();
    for (const w of verbCandidates) {
      const s = stem(w);
      if (masterByStem.has(s) && !coreStems.has(s)) counts.set(s, (counts.get(s) || 0) + 1);
    }
    const extraVerbs = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, R.JD_EXTRA_VERBS_LIMIT)
      .map(([s]) => masterByStem.get(s));

    const stop = new Set(R.JD_TITLE_STOPWORDS);
    const titleWords = unique(
      title.toLowerCase().split(/[^a-z&]+/).filter((t) => t.length > 1 && !stop.has(t)));

    // Class year.
    const sentences = text.split(/[.\n;]/).map((s) => s.toLowerCase());
    const classYears = new Set();
    for (const s of sentences) {
      if (R.CLASS_YEAR_PHRASES.some((p) => s.includes(p))) {
        (s.match(/\b20[2-3]\d\b/g) || []).forEach((y) => classYears.add(Number(y)));
      }
    }
    const titleYear = (title.match(/\b20[2-3]\d\b/) || [])[0];
    const startYear = ((answers && answers.start) || "").match(/\b20\d{2}\b/);
    const internYear = Number(titleYear || (startYear && startYear[0]) || 0);
    if (internYear) {
      for (const [phrase, add] of Object.entries(R.CLASS_STANDING_YEARS)) {
        if (lower.includes(phrase)) classYears.add(internYear + add);
      }
    }

    // GPA minimum. A GPA on a "preferred" line ("3.5 preferred, open to all")
    // is not a cutoff, so skip those lines.
    const prefSet = new Set(preferred);
    const gpaText = lines.map((l) => l.toLowerCase())
      .filter((l) => !prefSet.has(l) && !R.PREFERRED_MARKERS.some((m) => has(l, m)))
      .join("\n");
    const gpaMins = [];
    const gpaRes = [
      /([0-4]\.\d{1,2})\s*(?:\/\s*4(?:\.0+)?)?\s*(?:\+|or (?:higher|above|better))?\s*(?:cumulative |minimum |overall )?gpa/g,
      /gpa\s*(?:of\s*)?(?:at least\s*|minimum(?:\s*of)?\s*|above\s*)?([0-4]\.\d{1,2})/g,
    ];
    for (const re of gpaRes) for (const m of gpaText.matchAll(re)) gpaMins.push(parseFloat(m[1]));
    const minGpa = gpaMins.length ? Math.min(...gpaMins) : null;

    // Majors, only from sentences about degrees.
    const degreeSentences = sentences.filter((s) => R.MAJOR_CONTEXT_WORDS.some((w) => has(s, w))).join(" ");
    const majors = Object.entries(R.MAJORS)
      .filter(([, variants]) => variants.some((v) => has(degreeSentences, v)))
      .map(([name]) => name);
    const relatedOk = R.RELATED_FIELD_PHRASES.some((p) => lower.includes(p));
    const anyMajor = R.ANY_MAJOR_PHRASES.some((p) => lower.includes(p));

    const certifications = Object.entries(R.CERTIFICATIONS)
      .filter(([, variants]) => variants.some((v) => has(lower, v)))
      .map(([name]) => name);

    const sectors = Object.entries(R.SECTORS)
      .filter(([, kws]) => kws.some((k) => has(lower, k)))
      .map(([name]) => name);

    const noSponsorship = R.NO_SPONSORSHIP_PHRASES.some((p) => lower.includes(p));

    // Check the job title first: a full-time posting can still ask for a
    // "prior internship" further down.
    const findRoleType = (txt) => ["Internship", "Full-time", "Part-time"]
      .find((type) => R.ROLE_TYPE_PHRASES[type].some((p) => has(txt, p))) || null;
    const roleType = findRoleType(title.toLowerCase()) || findRoleType(lower);
    const workStyles = Object.entries(R.WORK_STYLE_PHRASES)
      .filter(([, ps]) => ps.some((p) => has(lower, p)))
      .map(([style]) => style);

    return {
      text, lower, title, skills, requiredSkills, preferredSkills, extraVerbs, titleWords,
      classYears: [...classYears].sort(), minGpa, majors, relatedOk, anyMajor,
      certifications, sectors, noSponsorship, roleType, workStyles,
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

  function score(resume, jd, answers) {
    const R = rules();
    const bullets = bulletList(resume);
    const out = {}; // criterion key -> { label, score (0–100) or null if not applicable, note }

    // 1. Action verbs
    const strong = new Set([...Object.values(R.CORE_ACTION_VERBS).flat(), ...jd.extraVerbs].map(stem));
    const verbPass = (b) => {
      const low = b.text.toLowerCase();
      if (strong.has(stem(low.split(/\s+/)[0] || ""))) return 1;
      if (R.WEAK_VERBS.some((w) => low.startsWith(w))) return R.WEAK_VERB_CREDIT;
      return 0;
    };
    bullets.forEach((b) => { b.verb = verbPass(b); });
    out.action_verbs = { label: "Action verbs", score: weighted(bullets, (b) => b.verb) };

    // 2. Metrics (years removed first)
    const yearRe = new RegExp(R.YEAR_PATTERN, "g");
    const metricRes = R.METRIC_PATTERNS.map((p) => new RegExp(p));
    bullets.forEach((b) => {
      const t = b.text.replace(yearRe, " ");
      b.metric = metricRes.some((re) => re.test(t));
      b.metricEarly = b.metric && metricRes.some((re) => re.test(firstWords(t, R.FIRST_WORDS_TO_CHECK)));
    });
    out.metrics = {
      label: "Metrics",
      score: weighted(bullets, (b) => (b.metric ? 1 + (b.metricEarly ? R.EARLY_SIGNAL_BONUS : 0) : 0)),
    };

    // 4. Achievements
    const sig = R.ACHIEVEMENT_SIGNALS;
    const outcomeStems = new Set(sig.outcome_verbs.map(stem));
    const achieves = (t) => {
      const low = t.toLowerCase();
      return sig.result_phrases.some((p) => has(low, p)) ||
        words(low).some((w) => outcomeStems.has(stem(w))) ||
        sig.recognition_words.some((e) => matchesEntry(low, e));
    };
    bullets.forEach((b) => {
      b.achieve = achieves(b.text);
      b.achieveEarly = b.achieve && achieves(firstWords(b.text, R.FIRST_WORDS_TO_CHECK));
    });
    out.achievements = {
      label: "Achievements",
      score: weighted(bullets, (b) => (b.achieve ? 1 + (b.achieveEarly ? R.EARLY_SIGNAL_BONUS : 0) : 0)),
    };

    // 3. Skills match
    const foundSkills = jd.skills.filter((s) => hasSkill(resume.lower, s));
    const missingSkills = jd.skills.filter((s) => !foundSkills.includes(s));
    out.skills_match = {
      label: "Skills match",
      score: jd.skills.length ? pct(foundSkills.length, jd.skills.length) : null,
      note: jd.skills.length ? `${foundSkills.length} of ${jd.skills.length} skills the posting asks for` : "The posting names none of our finance skills",
    };

    // 6. Required skills
    const foundReq = jd.requiredSkills.filter((s) => hasSkill(resume.lower, s));
    const missingReq = jd.requiredSkills.filter((s) => !foundReq.includes(s));
    out.required_skills = {
      label: "Required skills",
      score: jd.requiredSkills.length ? pct(foundReq.length, jd.requiredSkills.length) : null,
      note: jd.requiredSkills.length ? `${foundReq.length} of ${jd.requiredSkills.length} required skills` : "The posting doesn't mark skills as required",
    };

    // 5. Experience relevance
    const verbStems = new Set(jd.extraVerbs.map(stem));
    const keywords = [
      ...jd.skills.map((s) => ({ label: s, test: (t) => hasSkill(t, s) })),
      ...jd.extraVerbs.map((v) => ({ label: v, test: (t) => words(t).some((w) => stem(w) === stem(v)) })),
      ...jd.titleWords.filter((w) => !verbStems.has(stem(w))).map((w) => ({ label: w, test: (t) => has(t, w) })),
    ];
    let relevance = null;
    const titleHits = [];
    if (keywords.length) {
      const roleW = R.ROLE_POSITION_WEIGHTS;
      const top = resume.roles.slice(0, R.RELEVANCE_TOP_ROLES);
      let sum = 0, wsum = 0;
      top.forEach((role, ri) => {
        const titleText = role.title.join(" ").toLowerCase();
        const bulletText = role.bullets.join(" ").toLowerCase();
        let got = 0;
        keywords.forEach((k) => {
          if (k.test(titleText)) { got += R.TITLE_KEYWORD_WEIGHT; titleHits.push({ role: role.title.join(" · "), word: k.label }); }
          else if (k.test(bulletText)) got += R.BULLET_KEYWORD_WEIGHT;
        });
        const w = roleW[Math.min(ri, roleW.length - 1)];
        sum += w * Math.min(1, got / keywords.length);
        wsum += w;
      });
      relevance = wsum ? Math.round((sum / wsum) * 100) : 0;
    }
    out.experience_relevance = {
      label: "Experience relevance",
      score: relevance,
      note: resume.roles.length ? `Your ${Math.min(resume.roles.length, R.RELEVANCE_TOP_ROLES)} most recent roles vs. ${keywords.length} keywords from the posting` : "We couldn't find any roles with dates on your resume",
    };

    // 7. Class year
    const dealbreakers = [];
    let classScore = null, classNote = "The posting doesn't name a graduation year";
    if (jd.classYears.length) {
      if (resume.gradYear && jd.classYears.includes(resume.gradYear)) { classScore = 100; classNote = `You graduate in ${resume.gradYear}, which the posting wants`; }
      else if (resume.gradYear) {
        classScore = 0;
        classNote = `The posting wants ${jd.classYears.join(" or ")}; you graduate in ${resume.gradYear}`;
        dealbreakers.push({ key: "class_year", reason: classNote });
      } else { classScore = 0; classNote = `The posting wants ${jd.classYears.join(" or ")}, and your resume doesn't show a graduation year`; }
    }
    out.class_year = { label: "Class year", score: classScore, note: classNote };

    // 8. Major
    let majorScore = null, majorNote = "The posting doesn't name majors";
    if (jd.majors.length && !jd.anyMajor) {
      const overlap = resume.majors.filter((m) => jd.majors.includes(m));
      if (overlap.length) { majorScore = 100; majorNote = `Your ${overlap.join(" / ")} major is one the posting names`; }
      else if (jd.relatedOk && resume.majors.length) { majorScore = Math.round(R.RELATED_MAJOR_CREDIT * 100); majorNote = `The posting accepts related fields; you study ${resume.majors.join(" / ")}`; }
      else { majorScore = 0; majorNote = resume.majors.length ? `The posting names ${jd.majors.join(", ")}` : "We couldn't find your major on your resume"; }
    }
    out.major = { label: "Major", score: majorScore, note: majorNote };

    // 9. GPA
    let gpaScore = null, gpaNote = "The posting doesn't set a GPA minimum";
    if (jd.minGpa) {
      if (resume.gpa === null) { gpaScore = Math.round(R.GPA_NOT_LISTED_CREDIT * 100); gpaNote = `The posting wants a ${jd.minGpa}+ GPA, and your resume doesn't list one`; }
      else if (resume.gpa >= jd.minGpa) { gpaScore = 100; gpaNote = `Your ${resume.gpa} GPA meets the ${jd.minGpa} minimum`; }
      else if (resume.gpa >= jd.minGpa - R.GPA_NEAR_MISS_MARGIN) { gpaScore = Math.round(R.GPA_NEAR_MISS_CREDIT * 100); gpaNote = `Your ${resume.gpa} GPA is just under the ${jd.minGpa} minimum`; }
      else { gpaScore = 0; gpaNote = `Your ${resume.gpa} GPA is below the ${jd.minGpa} minimum`; dealbreakers.push({ key: "gpa", reason: gpaNote }); }
    }
    out.gpa = { label: "GPA", score: gpaScore, note: gpaNote };

    // 10. Certifications
    let certScore = null, certNote = "No certifications on your resume or in the posting";
    if (jd.certifications.length) {
      const got = jd.certifications.filter((c) => resume.certifications.includes(c));
      certScore = pct(got.length, jd.certifications.length);
      certNote = `${got.length} of ${jd.certifications.length} certifications the posting names`;
    } else if (resume.certifications.length) {
      certScore = 100;
      certNote = `You have ${resume.certifications.join(", ")}`;
    }
    out.certifications = { label: "Certifications", score: certScore, note: certNote };

    // 11. Finance involvement
    const credit = R.INVOLVEMENT_CREDIT_BY_COUNT;
    out.finance_involvement = {
      label: "Finance involvement",
      score: credit[Math.min(resume.involvement.length, credit.length - 1)],
      note: resume.involvement.length ? `Found: ${resume.involvement.join(", ")}` : "No finance clubs, funds or competitions found",
    };

    // 12. Sector fit
    let sectorScore = null, sectorNote = "The posting doesn't name a sector";
    const sectorHits = [];
    if (jd.sectors.length) {
      jd.sectors.forEach((s) => { if (R.SECTORS[s].some((k) => has(resume.lower, k))) sectorHits.push(s); });
      sectorScore = pct(sectorHits.length, jd.sectors.length);
      sectorNote = `${sectorHits.length} of ${jd.sectors.length} sectors in the posting show up on your resume`;
    }
    out.sector_fit = { label: "Sector fit", score: sectorScore, note: sectorNote };

    // Notes for the resume-strength criteria
    const noBullets = !bullets.length;
    out.action_verbs.note = noBullets ? "We couldn't find bullet points under your roles" : `${bullets.filter((b) => b.verb === 1).length} of ${bullets.length} bullets start with a strong verb`;
    out.metrics.note = noBullets ? "We couldn't find bullet points under your roles" : `${bullets.filter((b) => b.metric).length} of ${bullets.length} bullets have a number`;
    out.achievements.note = noBullets ? "We couldn't find bullet points under your roles" : `${bullets.filter((b) => b.achieve).length} of ${bullets.length} bullets show a result`;

    // ---- Final score ----
    let sum = 0, wsum = 0;
    for (const [key, w] of Object.entries(R.CRITERIA_WEIGHTS)) {
      if (out[key] && out[key].score !== null) { sum += w * out[key].score; wsum += w; }
    }
    const raw = wsum ? Math.round(sum / wsum) : 0;

    // ---- Dealbreakers ----
    if (answers.sponsorship === "Yes" && jd.noSponsorship) {
      dealbreakers.push({ key: "sponsorship", reason: "You need visa sponsorship, and the posting says it doesn't sponsor" });
    }
    if (jd.requiredSkills.length && out.required_skills.score < R.REQUIRED_SKILLS_MIN_PERCENT) {
      dealbreakers.push({ key: "required_skills", reason: `Missing required skills: ${missingReq.map(show).join(", ")}` });
    }
    if (jd.roleType && answers.role && jd.roleType !== answers.role) {
      dealbreakers.push({ key: "role_type", reason: `This is a ${jd.roleType.toLowerCase()} role; you're looking for ${answers.role.toLowerCase()}` });
    }
    if (answers.workStyle && answers.workStyle !== "No preference" && jd.workStyles.length === 1 && jd.workStyles[0] !== answers.workStyle) {
      dealbreakers.push({ key: "work_style", reason: `This role is ${jd.workStyles[0].toLowerCase()}; you want ${answers.workStyle.toLowerCase()}` });
    }
    const cap = dealbreakers.reduce((c, d) => Math.min(c, R.DEALBREAKER_CAPS[d.key] ?? 100), 100);
    const final = Math.min(raw, cap);
    const tier = R.MATCH_TIERS.find(([min]) => final >= min)[1];

    // ---- "You matched because…" with quotes from the resume ----
    const because = [];
    foundSkills.slice(0, 4).forEach((s) => {
      because.push({ text: `The posting asks for ${show(s)}, and your resume shows it`, quote: quoteFor(resume.lines, (l) => hasSkill(l, s)) });
    });
    unique(titleHits.map((h) => h.role)).slice(0, 2).forEach((role) => {
      const ws = unique(titleHits.filter((h) => h.role === role).map((h) => h.word));
      because.push({ text: `Your role shares "${ws.join(", ")}" with the job title`, quote: role });
    });
    if (classScore === 100) because.push({ text: classNote });
    if (majorScore === 100) because.push({ text: majorNote });
    if (gpaScore === 100) because.push({ text: gpaNote });
    if (sectorHits.length) because.push({ text: `You have ${sectorHits.join(", ")} experience the posting mentions` });
    if (resume.involvement.length) because.push({ text: `You're active in finance: ${resume.involvement.join(", ")}` });

    const missing = [];
    missingReq.forEach((s) => missing.push(`Required: ${show(s)}`));
    missingSkills.filter((s) => !missingReq.includes(s)).forEach((s) => missing.push(jd.preferredSkills.includes(s) ? `Preferred: ${show(s)}` : `Mentioned: ${show(s)}`));

    // ---- "Work on it" fixes ----
    const byWeight = [...bullets].sort((a, b) => b.weight - a.weight);
    const suggestVerbs = unique([...jd.extraVerbs, ...Object.values(R.CORE_ACTION_VERBS).flat()]).slice(0, 4);
    const fixes = [];
    byWeight.filter((b) => b.verb < 1).slice(0, 2).forEach((b) =>
      fixes.push({ kind: "Start with a strong verb", detail: `Try one like ${suggestVerbs.join(", ")}.`, quote: b.text }));
    byWeight.filter((b) => !b.metric).slice(0, 2).forEach((b) =>
      fixes.push({ kind: "Add a number", detail: "How many, how much, or by what %?", quote: b.text }));
    byWeight.filter((b) => !b.achieve).slice(0, 2).forEach((b) =>
      fixes.push({ kind: "Show the result", detail: "End with what changed, e.g. \"…, resulting in…\".", quote: b.text }));
    missingReq.concat(missingSkills.filter((s) => !missingReq.includes(s))).slice(0, 4).forEach((s) =>
      fixes.push({ kind: `Mention ${show(s)}, if you've used it`, detail: "Add it to a bullet that shows how you used it, or to your skills section." }));
    if (jd.classYears.length && !resume.gradYear) fixes.push({ kind: "Add your graduation year", detail: "The posting screens by class year." });
    if (jd.minGpa && resume.gpa === null) fixes.push({ kind: "Add your GPA", detail: `The posting asks for ${jd.minGpa}+.` });

    return { final, raw, tier, capped: final < raw, dealbreakers, criteria: out, because, missing, fixes, bullets };
  }

  global.Scanner = { parseResume, parseJD, score };
})(typeof window !== "undefined" ? window : globalThis);
