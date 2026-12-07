"""
scoring_rules.py — how resumes are scored.

This file holds ONLY data and constants. It contains no app logic. The
scanner reads these values to decide how a resume is scored.

WHAT THE SCANNER DOES
---------------------
The scanner compares a resume to a job description in two steps
(rebuilt Dec 5, see section 19):

Step 1: dealbreakers, checked first, with no weight. GPA minimum, required
certifications, required skills (even one missing), graduation year,
availability, visa sponsorship, job type, work style, and major only when the
posting lists it as required. If any fails, the match is 0% and the student
is told exactly what failed.

Step 2: five criteria, 20 points each:

  1. Action verbs: do bullets start with strong, specific verbs?
  2. Metrics ("Measurable results"): do bullets include numbers, %, $, or
     multipliers?
  3. Skills match: does the resume include the hard skills (and sectors)
     the job description asks for? (sections 6, 11, 12, 18, 20)
  4. Achievements: do bullets state a result or impact, not just a task?
  5. Experience relevance: how closely do the candidate's jobs, clubs,
     competitions and projects fit this job? (section 9)

Bullets from jobs and from clubs, competitions and projects all count.
The total (0–100) becomes a label: It's a match, Potential match, or Unlikely
match (section 19).

RECRUITER-SKIM WEIGHTING
------------------------
Recruiters first skim a resume very quickly, in an F-shaped pattern.
Attention is highest on:
  - the candidate's name,
  - the most recent role's title and company, and its first bullets,
  - the name of the school in the education section.
Attention fades for older roles and further down the page. The left side of
each line is read more than the right side.

So job titles, recent roles, and the first bullets under each role count
more toward the scores than older roles and later bullets.

STARTER VALUES
--------------
Every list and weight in this file is a starter value. Our team will tune
them through testing.
"""


# =============================================================================
# 1. CORE ACTION VERBS (criterion 1: action verbs)
# =============================================================================
# 50 strong, specific verbs in 6 groups. All of them are also in
# STRONG_VERBS (section 2); the groups are kept for the verb bank.
CORE_ACTION_VERBS = {
    "analysis_modeling": [
        "analyzed", "modeled", "forecasted", "projected", "appraised",
        "assessed", "evaluated", "quantified", "synthesized", "identified",
    ],
    "finance_accounting": [
        "audited", "reconciled", "allocated", "budgeted", "verified",
        "standardized", "consolidated",
    ],
    "building_creating": [
        "built", "designed", "developed", "engineered", "launched",
        "founded", "implemented", "pioneered",
    ],
    "leadership": [
        "led", "spearheaded", "directed", "orchestrated", "oversaw",
        "executed", "mentored",
    ],
    "impact_improvement": [
        "increased", "reduced", "saved", "generated", "accelerated",
        "maximized", "exceeded", "streamlined", "restructured",
        "transformed", "improved",
    ],
    "deals_clients_communication": [
        "negotiated", "secured", "pitched", "sourced", "presented",
        "advised", "recommended",
    ],
}


# =============================================================================
# 2. VERB TIERS (rebuilt Dec 6, team-approved)
# =============================================================================
# Every bullet's first verb (any word form) falls in one of three tiers:
#   STRONG_VERBS   credit 1.0: names a specific skill or result
#                  ("benchmarked", "underwrote", "hedged", "valued").
#   NEUTRAL_VERBS  credit NEUTRAL_VERB_CREDIT: generic verbs that say what
#                  happened but not the skill ("managed", "prepared").
#   WEAK_VERBS     credit WEAK_VERB_CREDIT (section 3): "helped",
#                  "responsible for", plain verbs like "did" or "used".
# A verb the job posting uses counts as strong for that scan, even if it's
# not on any list here (section 4). Anything else scores 0.
# CORE_ACTION_VERBS (section 1) are all strong; they stay as groups for the
# verb bank on the fix screen.
STRONG_VERBS = [
    "accelerated", "acquired", "advised", "allocated", "analyzed",
    "appraised", "assessed", "audited", "authored", "automated",
    "backtested", "benchmarked", "boosted", "briefed", "budgeted",
    "built", "capitalized", "centralized", "chaired", "championed",
    "closed", "co-founded", "co-led", "coded", "conceptualized",
    "consolidated", "converted", "correlated", "covered", "cultivated",
    "customized", "decreased", "designed", "developed", "devised",
    "diagnosed", "digitized", "diligenced", "directed", "discovered",
    "drafted", "drove", "earned", "engineered", "enhanced", "evaluated",
    "exceeded", "executed", "expanded", "expedited", "extrapolated",
    "financed", "forecasted", "forged", "formalized", "formulated",
    "founded", "generated", "grew", "headed", "hedged", "identified",
    "implemented", "improved", "increased", "initiated", "innovated",
    "instituted", "integrated", "introduced", "investigated", "launched",
    "led", "mapped", "maximized", "mentored", "merged", "migrated",
    "mobilized", "modeled", "modernized", "negotiated", "optimized",
    "orchestrated", "originated", "outpaced", "outperformed",
    "overhauled", "oversaw", "persuaded", "pioneered", "pitched",
    "presented", "priced", "programmed", "projected", "promoted",
    "prospected", "published", "quantified", "raised", "rebalanced",
    "recommended", "reconciled", "recovered", "recruited", "redefined",
    "redesigned", "reduced", "refined", "reorganized", "researched",
    "resolved", "restructured", "retained", "revamped", "revitalized",
    "saved", "scaled", "screened", "scrutinized", "secured", "signed",
    "simplified", "simulated", "solved", "sourced", "spearheaded",
    "standardized", "streamlined", "strengthened", "stress-tested",
    "structured", "supervised", "surpassed", "syndicated", "synthesized",
    "traded", "transformed", "underwrote", "unified", "upgraded",
    "upsold", "valued", "verified", "visualized", "won", "yielded",
]

NEUTRAL_VERBS = [
    "accounted", "achieved", "adapted", "adjusted", "administered",
    "advocated", "aligned", "approved", "arbitrated", "assigned",
    "attained", "balanced", "calculated", "certified", "clarified",
    "coached", "collaborated", "collected", "compiled", "completed",
    "complied", "computed", "conducted", "consulted", "controlled",
    "coordinated", "corrected", "counseled", "created", "defined",
    "delegated", "delivered", "distributed", "documented", "edited",
    "educated", "ensured", "established", "examined", "facilitated",
    "fostered", "gained", "guided", "hired", "influenced", "inspected",
    "inventoried", "invoiced", "justified", "maintained", "managed",
    "measured", "monitored", "navigated", "obtained", "onboarded",
    "operated", "organized", "outlined", "overcame", "partnered",
    "performed", "planned", "prepared", "prioritized", "processed",
    "produced", "proposed", "provided", "recorded", "reported",
    "represented", "reviewed", "surveyed", "sustained", "tested",
    "traced", "tracked", "trained", "wrote",
]

# Credit for a bullet that starts with a neutral verb (1.0 = full credit).
NEUTRAL_VERB_CREDIT = 0.75


# =============================================================================
# 3. WEAK VERBS (partial credit, not zero)
# =============================================================================
# Junior finance resumes often use these honestly, so a bullet that starts
# with one gets partial credit instead of zero. Phrases match the start of
# the bullet; single words match in any word form.
WEAK_VERBS = [
    "responsible for", "helped", "assisted", "worked on", "participated",
    "utilized", "supported", "duties included",
    # Plain verbs (moved here from SIMPLE_VERBS, Dec 6).
    "did", "made", "used", "got", "had", "took", "gave", "kept", "attended",
    "learned", "tasked", "worked", "started", "handled",
]

# Credit given to a bullet that starts with a weak verb (1.0 = full credit).
WEAK_VERB_CREDIT = 0.5

# Repeated verbs. When the same verb (any word form) starts more than one
# bullet, EVERY bullet that uses it gets less credit, more so the more it's
# used:   credit = tier credit - REPEATED_VERB_PENALTY x (times used - 1)
# never below WEAK_VERB_CREDIT. A strong verb used twice = 0.75 each, three
# times = 0.5 each; a neutral verb used twice = 0.5 each.
# Starter value: Anna and Anthony to tune.
REPEATED_VERB_PENALTY = 0.25

# Verbs that claim you were in charge. Never suggested for a bullet that
# starts with "helped", "assisted" or "supported" (LEADERSHIP_BLOCKED_OPENERS),
# so a fix never turns helping into leading.
LEADERSHIP_VERBS = ["led", "spearheaded", "directed", "oversaw", "orchestrated"]
LEADERSHIP_BLOCKED_OPENERS = ["helped", "assisted", "supported"]

# Irregular verbs: present form -> past form, so "build" in a posting
# matches "Built" on a resume (regular verbs match by word stem).
IRREGULAR_VERBS = {
    "build": "built", "lead": "led", "drive": "drove", "grow": "grew",
    "write": "wrote", "underwrite": "underwrote", "win": "won",
    "oversee": "oversaw", "co-lead": "co-led", "sell": "sold",
    "buy": "bought", "teach": "taught", "run": "ran", "make": "made",
    "take": "took", "give": "gave", "get": "got", "keep": "kept",
    "do": "did", "have": "had", "draw": "drew", "seek": "sought",
}


# =============================================================================
# 4. JOB-DESCRIPTION VERBS (tailoring to the role)
# =============================================================================
# On each scan, verbs the posting itself uses count as strong for that scan,
# even ones on no list above (or on NEUTRAL_VERBS). This is how the score
# tailors to the role: if the posting says "underwrite" or "prepare", a
# bullet that starts with that verb gets full credit.
# A word counts as a posting verb if it:
#   - starts a bullet in the posting ("• Build models..."), or
#   - comes right after one of JD_VERB_LEADS ("you will collaborate..."), or
#   - starts a later item of a list in either of those ("build models,
#     conduct research and prepare pitch books" gives conduct, prepare);
#     later items count only if they're on our verb lists, so "pitch books
#     and client presentations" doesn't make "client" a verb, or
#   - is on STRONG_VERBS / NEUTRAL_VERBS and starts any other line,
# and it is not a weak verb, a skill word, in JD_VERB_STOPWORDS, or shaped
# like a noun, adjective or adverb (-tion, -ment, -ity, -ing, -ly, plural
# -s, ... unless it's on our verb lists). Lines under a requirements
# heading are skipped: they describe the candidate, not the job.
# The most frequent ones are kept, up to JD_EXTRA_VERBS_LIMIT.
JD_EXTRA_VERBS_LIMIT = 10

JD_VERB_LEADS = ["will", "you'll", "to", "responsible for", "help"]

# Words that start posting lines or follow "to"/"will" but aren't real job
# actions ("Strong Excel skills", "to be", "will have").
JD_VERB_STOPWORDS = [
    "a", "an", "the", "we", "our", "you", "your", "this", "these", "that",
    "all", "other", "at", "in", "on", "for", "with", "as", "or", "and", "of",
    "be", "is", "are", "have", "has", "work", "join", "apply", "learn",
    "help", "support", "assist", "ensure", "include", "includes",
    "including", "receive", "become", "gain", "meet", "start", "begin",
    "continue", "strong", "excellent", "exceptional", "outstanding",
    "ability", "experience", "knowledge", "proficiency", "proficient",
    "familiarity", "interest", "demonstrated", "bachelor", "bachelors",
    "currently", "must", "minimum", "preferred", "required", "requirements",
    "qualifications", "responsibilities", "candidates", "students",
    "applicants", "high", "solid", "prior", "previous", "basic", "advanced",
    "superior", "effective", "attention", "detail", "self", "team",
    "intellectual", "genuine", "able", "willing", "eligible", "who", "what",
    "about", "location", "salary", "pay", "compensation", "benefits",
    "summer", "full-time", "part-time", "internship", "analyst", "analysts",
    "new", "york", "please", "us", "if", "any", "each", "both",
    "provide", "grow", "get", "take", "make", "do", "use", "develop",
    "word", "year", "not", "find", "relevant", "fast", "gpa", "resume",
    "microsoft", "train", "excel", "minimum", "proven", "prefer",
]


# =============================================================================
# 4b. VERB SUGGESTIONS (the "Start with a strong verb" fix, added Dec 6)
# =============================================================================
# Before, every weak bullet got the same 4 verbs ("analyzed, modeled,
# forecasted, projected"), even when they didn't fit the line. Now the
# scanner reads what the bullet is about and suggests verbs that fit it:
#   1. A strong verb already inside the bullet ("Helped ANALYZE 20 deals")
#      comes first, as "Analyzed".
#   2. Each topic below whose words appear in the bullet adds its verbs,
#      the topic with the most words found first (topics tied on words take
#      turns). Verbs the posting uses (section 4) go first.
#   3. Verbs for the roles the student picked (ROLE_VERBS) go first among
#      topic verbs that fit equally well; if no topic fits the line, the
#      role verbs are suggested instead.
#   4. VERB_SUGGESTIONS_GENERAL, only when fewer than 2 verbs fit.
# The fix screen also shows a verb bank to browse: ROLE_VERBS for the
# student's roles, then every CORE_ACTION_VERBS group, then MASTER_VERBS.
# Verbs that already start another bullet are never suggested, so the fix
# doesn't create a repeated verb. Every verb here is in STRONG_VERBS, and a
# "helped / assisted / supported" bullet never gets LEADERSHIP_VERBS.
VERB_SUGGESTIONS = {
    "modeling_valuation": {
        "words": ["model", "models", "dcf", "lbo", "valuation", "comps",
                  "comparable", "forecast", "projections", "merger model",
                  "sensitivity", "wacc", "irr", "three-statement"],
        "verbs": ["built", "modeled", "valued", "forecasted", "benchmarked",
                  "projected"],
    },
    "research_analysis": {
        "words": ["research", "analysis", "industry", "market", "markets",
                  "companies", "sector", "data", "trends", "filings",
                  "earnings", "competitors", "comps", "comparables"],
        "verbs": ["analyzed", "researched", "evaluated", "assessed",
                  "benchmarked", "synthesized"],
    },
    "investing_trading": {
        "words": ["portfolio", "stock", "stocks", "equity", "equities",
                  "position", "positions", "trade", "trades", "trading",
                  "fund", "investment", "investments", "thesis", "options",
                  "bonds", "securities"],
        "verbs": ["pitched", "allocated", "traded", "rebalanced", "hedged",
                  "recommended"],
    },
    "clients_deals": {
        "words": ["client", "clients", "deal", "deals", "pitch", "pitches",
                  "pitch book", "pitchbook", "transaction", "transactions",
                  "m&a", "acquisition", "acquisitions", "due diligence",
                  "buyers", "target", "targets", "ipo", "financing", "loan",
                  "loans", "credit", "cim", "teaser"],
        "verbs": ["pitched", "advised", "executed", "sourced", "negotiated",
                  "diligenced", "structured", "underwrote"],
    },
    "presenting_writing": {
        "words": ["presentation", "presentations", "deck", "decks", "memo",
                  "memos", "committee", "slides", "newsletter", "article",
                  "management"],
        "verbs": ["presented", "drafted", "authored", "briefed", "pitched",
                  "advised"],
    },
    "leading_organizing": {
        "words": ["team", "members", "club", "event", "events", "chapter",
                  "students", "volunteers", "organization", "board",
                  "workshop", "workshops", "conference"],
        "verbs": ["led", "directed", "mentored", "recruited", "chaired",
                  "spearheaded"],
    },
    "process_efficiency": {
        "words": ["process", "processes", "workflow", "report", "reports",
                  "reporting", "template", "templates", "system",
                  "operations", "procedure", "schedule", "database",
                  "tracker"],
        "verbs": ["streamlined", "automated", "standardized", "redesigned",
                  "simplified", "overhauled"],
    },
    "accounting_budgeting": {
        "words": ["budget", "budgets", "expenses", "ledger", "invoice",
                  "invoices", "reconciliation", "accounts", "audit",
                  "payroll", "journal entries", "financial statements", "tax"],
        "verbs": ["reconciled", "audited", "budgeted", "forecasted",
                  "consolidated", "verified"],
    },
    "sales_fundraising": {
        "words": ["sales", "customers", "clients", "sponsors", "sponsorships",
                  "donors", "fundraising", "revenue", "partnerships", "leads",
                  "outreach"],
        "verbs": ["secured", "generated", "negotiated", "raised", "sourced",
                  "cultivated"],
    },
    "tech_data": {
        "words": ["python", "sql", "vba", "code", "script", "scripts",
                  "dashboard", "dashboards", "tableau", "power bi",
                  "algorithm", "backtest", "app", "website",
                  "machine learning"],
        "verbs": ["built", "automated", "coded", "developed", "engineered",
                  "visualized"],
    },
}

# Used when fewer than 2 topic or role verbs fit the bullet.
VERB_SUGGESTIONS_GENERAL = [
    "built", "analyzed", "developed", "improved", "launched", "designed",
    "led", "identified",
]

# How many verbs to suggest for one bullet (display only, not scoring).
VERB_SUGGESTIONS_PER_BULLET = 5

# Added Dec 6: strong verbs for each field the student can pick at the start
# ("What fields interest you?"). Keys match those options exactly. Used to
# tailor verb suggestions and the verb bank. Every verb here is in
# STRONG_VERBS.
ROLE_VERBS = {
    "Investment banking": ["modeled", "valued", "executed", "pitched",
                           "diligenced", "structured", "drafted", "benchmarked"],
    "Sales & trading": ["traded", "priced", "hedged", "executed", "covered",
                        "pitched", "rebalanced", "quantified"],
    "Asset management": ["allocated", "rebalanced", "researched", "screened",
                         "benchmarked", "recommended", "evaluated", "valued"],
    "Private equity": ["sourced", "diligenced", "modeled", "valued",
                       "structured", "screened", "underwrote", "evaluated"],
    "Venture capital": ["sourced", "screened", "evaluated", "diligenced",
                        "researched", "pitched", "advised", "mapped"],
    "Hedge funds": ["backtested", "traded", "hedged", "modeled", "pitched",
                    "quantified", "researched", "stress-tested"],
    "Equity research": ["researched", "forecasted", "modeled", "valued",
                        "authored", "published", "benchmarked", "recommended"],
    "Corporate finance": ["forecasted", "budgeted", "modeled", "consolidated",
                          "reconciled", "streamlined", "presented", "evaluated"],
    "Wealth management": ["advised", "allocated", "rebalanced", "prospected",
                          "upsold", "retained", "cultivated", "presented"],
    "Commercial banking": ["underwrote", "originated", "structured", "assessed",
                           "evaluated", "screened", "negotiated", "secured"],
    "Risk & compliance": ["assessed", "audited", "scrutinized", "stress-tested",
                          "investigated", "verified", "standardized", "diagnosed"],
    "Fintech": ["built", "automated", "launched", "engineered", "scaled",
                "optimized", "developed", "analyzed"],
    "Real estate finance": ["underwrote", "valued", "modeled", "sourced",
                            "negotiated", "structured", "appraised", "diligenced"],
}



# =============================================================================
# 5. METRIC PATTERNS (criterion 2: metrics)
# =============================================================================
# Regular expressions that detect a metric in a bullet. A bullet with at
# least one match counts as containing a metric. They are listed from most
# specific to least specific.
# Note: the plain-number pattern also matches years (e.g. 2024); the team
# may want to exclude dates when testing.
METRIC_PATTERNS = [
    # Dollar amounts: $500, $1,200, $5M, $200K, $1.2B, $3 million, $10MM
    r"\$\s?\d[\d,]*(?:\.\d+)?(?:\s?(?:[KkMmBb]{1,2}|thousand|million|billion)\b)?",
    # Percentages: 15%, 2.5%, 15 %
    r"\b\d+(?:\.\d+)?\s?%",
    # Multipliers: 3x, 2.5x, 10X
    r"\b\d+(?:\.\d+)?\s?[xX]\b",
    # Ranges: 10-20, 10–20, 10—20, 10 to 20
    r"\b\d+(?:\.\d+)?\s?(?:-|–|—|to)\s?\d+(?:\.\d+)?\b",
    # Plain numbers: 5, 120, 1,500, 3.75
    r"\b\d[\d,]*(?:\.\d+)?\b",
]

# Matches 4-digit years from 1950 to 2039 (e.g. 1999, 2024).
# The scanner should remove years from a bullet BEFORE checking
# METRIC_PATTERNS, so dates don't count as metrics.
YEAR_PATTERN = r"\b(?:19[5-9]\d|20[0-3]\d)\b"


# =============================================================================
# 6. FINANCE SKILLS (criterion 3: skills match)
# =============================================================================
# Starter list of hard skills and tools. All lowercase; matching should
# ignore case.
FINANCE_SKILLS = [
    "excel",
    "financial modeling",
    "dcf",
    "valuation",
    "lbo",
    "m&a",
    "accounting",
    "gaap",
    "financial statements",
    "due diligence",
    "sql",
    "python",
    "tableau",
    "powerpoint",
    "bloomberg",
    "capital iq",
    "factset",
    "vba",
    "forecasting",
    "budgeting",
    "variance analysis",
]


# =============================================================================
# 7. IMPACT SIGNALS (criterion 4, key "achievements", shown as "Impact")
# =============================================================================
# Rebuilt Dec 6 (Anthony). Impact doesn't need a number going up or down:
# founding a club, launching a product or closing a deal is a real outcome
# from day one. Each bullet gets credit in steps:
#
#   1.0   a quantified result: a result word (below) plus a number, or a
#         number with a direction (QUANTIFIED_RESULT_PATTERNS, e.g. "20%
#         faster", "by $2M", "from 5 hours to 2", "21% upside");
#   1.0   outside recognition (recognition_words, e.g. "won 1st place");
#   0.75  a tangible outcome with no number: a result word ("improved the
#         process"), something created or launched (creation_verbs, e.g.
#         "Founded", "Launched"), or work that was used or delivered
#         (delivery_phrases, e.g. ", supporting the client's final bid",
#         "presented to", "organized 12 events");
#   0.5   scope or ownership: a number with no result ("for a $500M deal",
#         "analyzed 40 companies"), or a bullet that opens with a scope
#         verb ("Led", "Managed");
#   0     a bare task ("prepared weekly reports").
#
# Numbers are found with METRIC_PATTERNS (section 5), years removed first.
# Before Dec 6 only the 1.0 steps and a 0.5 for result words counted, so most
# student bullets scored 0 and capped the match.
ACHIEVEMENT_CREDIT = {
    "quantified": 1.0,
    "recognition": 1.0,
    "outcome": 0.75,
    "scope": 0.5,
}

ACHIEVEMENT_SIGNALS = {
    # Phrases that link a task to its result.
    "result_phrases": [
        "resulting in", "leading to", "which led to", "to reduce",
        "to increase", "to improve", "so that", "enabling",
        # Finance results (added Dec 5).
        "adopted by", "added to the portfolio", "added to the fund",
        "approved by", "invested in by", "outperformed", "outperforming",
        # Club and team portfolios (added Dec 6, Anna, after test check 1).
        "added to the club's portfolio", "added to the club’s portfolio",
        "added to the club portfolio", "added to our portfolio",
        "added to its portfolio", "added to the team's portfolio",
        "added to the team’s portfolio",
    ],
    # Verbs that describe an outcome. They count as written here ("raised"),
    # or as an -ing word right after a comma (", increasing sales"), so nouns
    # like "a financing raise" or "earning drivers" don't count.
    "outcome_verbs": [
        "increased", "reduced", "saved", "won", "grew", "cut", "exceeded",
        "secured", "generated", "improved",
        # Added Dec 5.
        "boosted", "doubled", "tripled", "raised", "drove", "achieved",
        "delivered", "accelerated", "expanded", "lowered", "decreased",
        "eliminated", "outperformed", "beat", "closed", "earned", "captured",
        "returned",
    ],
    # Something new now exists (0.75 with no number, added Dec 6).
    "creation_verbs": [
        "founded", "co-founded", "cofounded", "launched", "established",
        "introduced", "published", "pioneered", "instituted", "started",
        "signed", "landed", "originated", "rolled out", "went live",
    ],
    # The work was used or delivered (0.75 with no number, added Dec 6).
    # Regex entries contain a backslash.
    "delivery_phrases": [
        r",\s*(?:supporting|informing|contributing to|shaping)\b",
        "used by", "used in",
        r"\b(?:presented|pitched|delivered)\b[^,;.]{0,40}?\bto\b",
        "chosen by", "implemented by", "put into production", "featured in",
        r"\b(?:organized|hosted|ran|planned|executed)\s+\d",
    ],
    # A bullet that opens with one of these shows ownership (0.5).
    "scope_openers": [
        "led", "co-led", "spearheaded", "directed", "oversaw", "orchestrated",
        "managed", "supervised", "headed", "chaired", "captained", "owned",
    ],
    # Words that show outside recognition.
    "recognition_words": [
        "awarded", "selected", "ranked", "promoted",
        # Regex, not a plain word: "top N" or "top N%" (e.g. "top 10", "top 5%").
        r"\btop\s+\d+(?:\.\d+)?(?:\s?%)?",
        "first place",
        "finalist", "recognized", "honored",
        # Added Dec 5.
        r"\b(?:1st|2nd|3rd|second|third)\s+place",
        "winner", "winning", "champion", "semifinalist", "semi-finalist",
        "award", "scholarship",
    ],
}

# A number with a direction counts as a quantified result on its own
# (regular expressions, matched in lowercase with years removed).
QUANTIFIED_RESULT_PATTERNS = [
    # "20% faster", "3x more", "$2m higher"
    r"\d[\d,.]*\s*(?:%|percent|x|k|m|mm|bn|b)?\s*(?:faster|quicker|higher|lower|more|fewer|less|greater|better|cheaper|shorter|increase|decrease|reduction|growth|improvement|savings|uplift|return)\b",
    # "by 15%", "by $2m", "by 3x", "by 50 bps"
    r"\bby\s+(?:\$\s?\d[\d,.]*\s*(?:k|m|mm|bn|b|million|billion)?|\d[\d,.]*\s*(?:%|percent|x|bps|basis points))",
    # "from 5 to 12", "from $1m to $3m", "from 5 hours to 2" (unit word
    # allowed since Dec 6)
    r"\bfrom\s+\$?\d[\d,.]*\s*(?:%|k|m|b|[a-z]+)?\s+to\s+\$?\d",
    # "saving $10k", "growth of 20%", "$50k in savings"
    r"\b(?:saving|savings of|growth of|increase of|reduction of|decrease of|return of)\s+\$?\d",
    r"\$\s?\d[\d,.]*\s*(?:k|m|mm|bn|b|million|billion)?\s+(?:in|of)\s+(?:savings|cost savings|revenue|profit|sales|funding|capital|new business|aum)",
    # Investment pitches: "21% upside", "(-46%) downside", "12% irr"
    r"\d[\d,.]*\s*%\)?\s*(?:upside|downside|irr|return|returns|alpha|yield)\b",
    r"\(\s*[-+]\s?\d[\d,.]*\s*%\s*\)",
]


# =============================================================================
# 8. RECRUITER SKIM WEIGHTING
# =============================================================================
# A bullet's final weight = its bullet weight x its role's position weight.
#   Example: first bullet of the most recent role = 1.5 x 1.5 = 2.25.
#
# Apply this weighting to criteria 1 (action verbs), 2 (metrics), and
# 4 (achievements):
#   score = weighted passing bullets / weighted total bullets

# The first 2 bullets under each role are in the "skim zone".
FIRST_BULLETS_PER_ROLE = 2

# Skim-zone bullets count 1.5x.
SKIM_BULLET_WEIGHT = 1.5

# All other bullets count 1x.
OTHER_BULLET_WEIGHT = 1.0

# Weight by role position: most recent role 1.5x, second most recent 1.25x,
# all older roles 1.0x (the last value applies to every older role).
ROLE_POSITION_WEIGHTS = [1.5, 1.25, 1.0]

# How many words at the start of a bullet count as its "left side".
FIRST_WORDS_TO_CHECK = 6

# Small bonus when a metric or result phrase appears in the first
# FIRST_WORDS_TO_CHECK words of a bullet, because the left side of each line
# is read most.
EARLY_SIGNAL_BONUS = 0.25

# Pass/fail "recruiter skim" checklist shown in the UI.
# This is NOT one of the 5 scores.
SKIM_CHECKLIST = [
    "name clearly at top",
    "most recent title and company clearly visible",
    "previous titles and companies clearly visible",
    "start/end dates for each role",
    "education section with school name",
    "clear section headers",
]


# =============================================================================
# 9. EXPERIENCE RELEVANCE (criterion 5, rebuilt Dec 5: levels, 0–100)
# =============================================================================
# Every entry counts: jobs, plus clubs, competitions and projects from the
# Leadership / Activities / Extracurricular / Projects sections. Each entry
# gets one level:
#
#   Direct (100):  its title line names an area of finance the posting's job
#                  title names, or a preferred past title (ROLE_TITLE_KEYWORDS
#                  + PAST_TITLE_MARKERS). "Private Equity Intern" for a
#                  private equity job.
#   Related (70):  it is clearly finance, found by:
#                  A. finance terms (the role word banks in section 20,
#                     FINANCE_SKILLS, every ROLE_TITLE_KEYWORDS area,
#                     FINANCE_INVOLVEMENT_SIGNALS, and the skills the posting
#                     itself names): RELATED_TITLE_TERMS or more in the title
#                     line, or RELATED_BULLET_TERMS or more in its bullets;
#                  B. a finance word root in the title line (FINANCE_NAME_ROOTS,
#                     e.g. "Strategic Ventures") plus at least one finance term
#                     in its bullets.
#                  C. or the student said "Yes, it's finance-related".
#   Some overlap (40): only one weak signal (a word root in the title alone,
#                  or a single finance term in the bullets). The app asks the
#                  student "Is 'Strategic Ventures' finance-related?" (C).
#                  Yes -> Related, No -> None. Unanswered stays Some overlap.
#   None (0):      no finance signal.
#
# Score = the best entry's level
#         + RELEVANCE_EXTRA_ENTRY_BONUS for each other Related-or-better entry,
#         capped at 100. No recency weighting.
# Placeholder values (Dec 5), Anna and Anthony to tune on the labeled pairs.
RELEVANCE_LEVEL_SCORES = {"direct": 100, "related": 70, "some": 40, "none": 0}
RELEVANCE_EXTRA_ENTRY_BONUS = 10
RELATED_TITLE_TERMS = 1
RELATED_BULLET_TERMS = 2

# Word-bank entries that aren't a sign of finance on their own (general
# tools, and everyday words like "options" or "bond duration"), so they don't make
# a café or tech job count as finance. They still count in skills match.
# Draft list (Dec 5), Anna and Anthony to review.
RELEVANCE_GENERIC_TERMS = [
    "excel", "powerpoint", "sql", "python", "tableau", "vba", "java",
    "javascript", "c++", "matlab", "sas", "r", "numpy", "pandas", "aws",
    "azure", "gcp", "jira", "agile", "salesforce", "crm", "snowflake", "dbt",
    "looker", "sap", "oracle", "workday", "apis", "netsuite", "quickbooks",
    "power bi", "alteryx", "accounting", "budgeting", "forecasting", "churn",
    "options", "bond duration", "guidance", "runway", "alpha", "absorption",
    "affinity", "catalysts", "trusts", "repo", "vesting", "dilution",
    "appraisal", "suitability", "futures", "swift", "payments", "esg",
    "gdpr", "blockchain", "stripe",
]

# Areas of finance a job title can name, with other ways to write them.
# Draft list, Anna and Anthony to review.
ROLE_TITLE_KEYWORDS = {
    "investment banking": ["investment banking", "investment bank", "ib analyst", "ib intern"],
    "private equity": ["private equity", "pe analyst", "pe intern"],
    "venture capital": ["venture capital", "vc analyst", "vc intern"],
    "equity research": ["equity research"],
    "sales & trading": ["sales & trading", "sales and trading", "s&t", "trading", "trader"],
    "capital markets": ["capital markets", "ecm", "dcm"],
    "m&a": ["m&a", "mergers and acquisitions", "mergers & acquisitions"],
    "leveraged finance": ["leveraged finance", "levfin"],
    "restructuring": ["restructuring"],
    "asset management": ["asset management", "investment management", "portfolio management"],
    "wealth management": ["wealth management", "private wealth", "private banking", "financial advisor"],
    "hedge fund": ["hedge fund"],
    "corporate finance": ["corporate finance", "fp&a", "financial planning"],
    "real estate": ["real estate", "reit"],
    "credit": ["credit analyst", "credit research", "private credit"],
    "risk": ["risk management", "risk analyst"],
    # Added Dec 5 so every role in the sign-up question has a title match.
    "commercial banking": ["commercial banking", "commercial bank", "corporate banking", "commercial lending"],
    "fintech": ["fintech", "financial technology", "payments"],
}

# Posting sentences with one of these phrases can name preferred past titles.
PAST_TITLE_MARKERS = [
    "prior experience", "previous experience", "experience in", "experience as",
    "background in", "prior internship", "previous internship",
    "internship experience",
]

# B. Finance word roots, matched at the start of a word in an entry's title
# line ("ventur" matches "Ventures", "trad" matches "Trading"). They catch
# group names no phrase list covers; one alone is only "Some overlap" (the
# student confirms), since "Venture for America" isn't finance.
FINANCE_NAME_ROOTS = [
    "invest", "ventur", "capital", "fund", "equit", "credit", "distress",
    "securit", "market", "trad", "asset", "wealth", "financ", "bank",
    "portfolio", "valuat", "deal", "treasur", "fintech", "quant", "hedge",
    "acquisition",
]


# =============================================================================
# 10. SCORING CONVERSION
# =============================================================================
# How each criterion is measured:
#
# - Action verbs: check only the first word(s) of each bullet, and match all
#   word forms (e.g. analyze / analyzed / analyzing).
# - Skills match: percent of FINANCE_SKILLS found in the job description
#   that also appear in the resume.
# Note (Dec 6): the app shows every criterion as 0–100 and does not use the
# 1–10 conversion below (MIN_SCORE, MAX_SCORE, PERCENT_TO_SCORE_DIVISOR).
# The values are kept in case the team wants it back:
#       score = max(1, min(10, round(percent / 10)))

# Lowest and highest possible score for each criterion.
MIN_SCORE = 1
MAX_SCORE = 10

# Divide a 0–100 percentage by this before rounding to get the 1–10 score.
PERCENT_TO_SCORE_DIVISOR = 10


# =============================================================================
# =============================================================================
# ADDED NOV 30: CRITERIA 6–12 AND THE FINAL MATCH SCORE
# Starter values from the team's brainstorm. Anna to review before tuning.
# Sections 1–10 above are unchanged.
# =============================================================================
# =============================================================================
#
# "Not applicable" rule: if the job description doesn't mention something
# (no GPA minimum, no class year, no sectors...), that criterion is left out
# and the other weights are scaled up to fill the gap. A student is never
# marked down for something the job didn't ask for.


# =============================================================================
# 11. SKILL SYNONYMS (used by every skill match: criteria 3, 5 and 6)
# =============================================================================
# Other ways a resume or job description may write a FINANCE_SKILLS entry.
# Matching any of them counts as matching the skill. This cuts false
# negatives: a resume that says "discounted cash flow" now matches a job
# that asks for "DCF". All lowercase; matching ignores case.
SKILL_SYNONYMS = {
    "excel": ["microsoft excel", "ms excel", "spreadsheets"],
    "financial modeling": ["financial modelling", "financial model",
                           "financial models", "three-statement model",
                           "3-statement model"],
    "dcf": ["discounted cash flow"],
    # DCF is a valuation method, so DCF work counts as valuation (added
    # Dec 6, Anna, after test check 4).
    "valuation": ["valuations", "comparable companies", "comps",
                  "precedent transactions", "dcf", "discounted cash flow"],
    "lbo": ["leveraged buyout", "leveraged buyouts"],
    "m&a": ["mergers and acquisitions", "mergers & acquisitions"],
    "financial statements": ["income statement", "balance sheet",
                             "cash flow statement"],
    "due diligence": ["diligence"],
    "powerpoint": ["power point", "pitch deck", "pitch decks"],
    "capital iq": ["capiq", "s&p capital iq"],
    "vba": ["visual basic", "excel macros", "macros"],
    "forecasting": ["forecast", "forecasts"],
    "budgeting": ["budget", "budgets"],
    "variance analysis": ["budget vs. actual", "budget vs actual"],
}

# Related skills (added Dec 6, Anthony). Different words for close skills:
# "data mining" and "web scraping" share no words, but either shows the
# other's ability. When the posting names a skill the resume doesn't have,
# but the resume has another skill from the same group, that skill gets
# RELATED_SKILL_CREDIT instead of 0. An exact match still gets full credit,
# and a missing required skill is still a dealbreaker. Terms here also count
# as skills when a posting names them. Draft groups, team to review.
RELATED_SKILL_CREDIT = 0.5

RELATED_SKILL_GROUPS = [
    ["data analysis", "data analytics", "data mining", "web scraping",
     "data collection", "data cleaning", "data wrangling"],
    ["sql", "snowflake", "bigquery", "mysql", "postgresql", "databases"],
    ["python", "matlab", "stata", "vba", "java", "c++"],
    ["tableau", "power bi", "looker", "data visualization", "dashboards"],
    ["excel", "google sheets"],
    ["powerpoint", "google slides", "pitch materials"],
    ["bloomberg", "capital iq", "factset", "pitchbook", "refinitiv"],
    ["accounting", "financial statements", "gaap", "ifrs",
     "financial reporting", "bookkeeping"],
    ["financial modeling", "three-statement model", "merger model", "lbo"],
    ["valuation", "dcf", "comparable company analysis",
     "precedent transactions"],
    ["kyc", "aml", "sanctions screening", "transaction monitoring",
     "bank secrecy act", "enhanced due diligence"],
    ["internal controls", "internal audit", "sox", "key risk indicators"],
    ["fp&a", "forecasting", "budgeting", "variance analysis"],
    ["credit analysis", "underwriting", "credit metrics"],
    ["payments", "ach", "swift", "wire transfers"],
    ["machine learning", "statistics", "regression", "data science"],
    ["equity research", "stock pitch", "investment thesis"],
]


# =============================================================================
# 12. REQUIRED VS. PREFERRED SKILLS (skills match + required-skills dealbreaker)
# =============================================================================
# A job-description line counts as PREFERRED if it, or the heading above it,
# contains a preferred marker. Otherwise it counts as REQUIRED if it, or the
# heading above it, contains a required marker.
# A line with semicolons is split there and each part is sorted on its own
# (since Dec 5): in "Excel and PowerPoint; modeling experience is preferred",
# only modeling is preferred, and Excel and PowerPoint follow the heading.
# A plain "Qualifications" heading is NOT a required marker (changed Dec 5,
# Anna): many postings use it for a general wish list, and a missing required
# skill is a dealbreaker. "Minimum/basic qualifications" still count.
REQUIRED_MARKERS = [
    "required", "requirements", "must have", "must be",
    "minimum qualifications", "basic qualifications", "what you'll need",
    "what we're looking for",
]
PREFERRED_MARKERS = [
    "preferred", "preferably", "a plus", "nice to have", "bonus", "ideally", "desired",
    # Added Dec 6 (Anna): headings and lines that tests showed were being read
    # as required. A preferred marker wins over a required one on the same
    # line, so "not required" counts as preferred.
    "nice to haves", "nice-to-have", "nice-to-haves", "good to have", "pluses",
    "sets you apart", "set you apart", "stand out", "optional", "helpful",
    "not required", "isn't required", "isn’t required", "aren't required",
    "aren’t required", "not necessary", "not a requirement",
]

# A line that asks for an interest, not a skill ("Demonstrated interest in
# private markets, growth equity or secondaries"), is treated as PREFERRED even
# under a requirements heading (added Dec 5, Anna): an interest can't be
# checked on a resume, so its skills are never a dealbreaker. Lines that ask
# for knowledge ("Familiarity with estate planning") stay required.
INTEREST_MARKERS = [
    "interest in", "interested in", "passion for", "curiosity about",
]

# Skills match (criterion 3) weights each skill by how the posting asks for it:
# score = weight of skills found / weight of all skills the posting names.
# A posting with no required/preferred headings marks every skill
# "mentioned", which works like an unweighted count.
# Placeholder values (Dec 5), Anna and Anthony to tune on the labeled pairs.
SKILL_IMPORTANCE_WEIGHTS = {"required": 3, "preferred": 2, "mentioned": 1}

# Required skills check (since Dec 5): if a skill on a required line is
# missing from the resume, the student is told. Since Dec 6 this is a "Check
# this" flag, not a 0% dealbreaker (FLAG_NOT_DEALBREAKER, section 19).
# Degree lines don't count here (changed Dec 5, Anna): on a line with a
# MAJOR_CONTEXT_WORDS word ("Bachelor's in Accounting, Finance, Economics…"),
# names from MAJORS are majors, not skills, so they never become required
# skills. The major check reads that line as "any one of" instead. Other
# skills on the same line ("…with strong Excel skills") still count.


# =============================================================================
# 13. CLASS YEAR (dealbreaker since Dec 5)
# =============================================================================
# A year (2020–2039) in the same sentence as one of these phrases sets the
# graduation year(s) the job wants.
CLASS_YEAR_PHRASES = [
    "class of", "graduating", "graduation", "graduate in",
    "expected to graduate", "degree by",
]

# For internships: how many years after the internship year a student with
# this standing graduates. Example: a rising senior interning in summer 2027
# graduates in 2028.
CLASS_STANDING_YEARS = {
    "rising senior": 1,
    "rising junior": 2,
    "rising sophomore": 3,
    "penultimate year": 1,
}

# Dealbreaker (section 19) if the job names a year and the resume's graduation
# year isn't one of them, or the resume shows no graduation year.
# If the job gives months ("graduating from December 2028 to June 2029"), the
# resume's graduation month and year must fall inside that window
# (e.g. May 2028 fails). Without a month on the resume, the year is compared.
#
# How graduation dates are read (fixed Dec 5, Anna):
#   - Only dates AFTER the graduation phrase on a line count, so in "Available
#     to start in August 2028 (graduating in 2028)" August is the start date,
#     not the graduation date.
#   - The window runs from the earliest to the latest date named, whatever
#     joins them ("to", "and", "or", a dash): "December 2027 or spring 2028"
#     means December 2027 to June 2028.
#   - "May/June 2029" counts as May to June 2029.
#   - A season counts as the months below (first and last month).
#   - With a GRAD_OPEN_ENDED phrase ("December 2027 or later", "class of 2027
#     or later") the window has no end: any later graduation passes.
GRAD_SEASON_MONTHS = {
    "spring": [1, 6],
    "summer": [6, 8],
    "fall": [9, 12],
    "autumn": [9, 12],
}
GRAD_OPEN_ENDED = [
    "or later", "and later", "or after", "and after", "or beyond",
]


# =============================================================================
# 14. MAJOR (dealbreaker only when listed as required, since Dec 5)
# =============================================================================
# Majors the scanner recognizes, with other ways to write them.
MAJORS = {
    "finance": ["finance"],
    "economics": ["economics", "econ"],
    "accounting": ["accounting"],
    "business": ["business", "business administration"],
    "mathematics": ["mathematics", "math", "applied math"],
    "statistics": ["statistics"],
    "computer science": ["computer science"],
    "data science": ["data science"],
    "engineering": ["engineering"],
    "physics": ["physics"],
}

# The job description only names majors in sentences with one of these words
# (so "risk management" in a duty doesn't count as a major).
MAJOR_CONTEXT_WORDS = [
    "major", "majors", "degree", "bachelor", "bachelor's", "field of study",
    "concentration", "studying", "pursuing",
]

# "Finance, economics or a related field": a student whose major isn't
# listed still gets this much credit (1.0 = full credit).
RELATED_FIELD_PHRASES = [
    "related field", "related major", "or related", "quantitative field",
    "quantitative discipline",
]
# Major is not scored. It is a dealbreaker only when a REQUIRED line of the
# posting names majors (section 12) and the resume's major isn't one of them.
# If that line also allows a related field, any major we recognize passes.
# A missing major on the resume fails, with a tip to add it.

# These mean any major is fine, so there is no major check.
ANY_MAJOR_PHRASES = ["all majors", "any major", "all academic backgrounds"]


# =============================================================================
# 15. GPA (dealbreaker since Dec 5)
# =============================================================================
# Not scored. If the job sets a minimum GPA, the resume's GPA only has to meet
# it. Below the minimum, or no GPA on the resume, is a dealbreaker (section 19).


# =============================================================================
# 16. CERTIFICATIONS (dealbreaker when required, since Dec 5)
# =============================================================================
# Certification name -> ways it may be written. All lowercase.
CERTIFICATIONS = {
    "SIE": ["sie", "securities industry essentials"],
    "Series 7": ["series 7"],
    "Series 63": ["series 63"],
    "Series 79": ["series 79"],
    "CFA": ["cfa", "chartered financial analyst"],
    "CPA": ["cpa", "certified public accountant"],
    "Bloomberg Market Concepts": ["bloomberg market concepts", "bmc"],
    "FMVA": ["fmva", "financial modeling & valuation analyst"],
    "Wall Street Prep": ["wall street prep", "wsp"],
    "Breaking Into Wall Street": ["breaking into wall street", "biws"],
    "Microsoft Office Specialist": ["microsoft office specialist"],
}
# A certification on a REQUIRED line of the posting is a dealbreaker if it
# isn't on the resume. Certifications named elsewhere in the posting count as
# skills in skills match.


# =============================================================================
# 17. FINANCE INVOLVEMENT (finance terms for experience relevance, section 9)
# =============================================================================
# Signs a student is active in finance outside of jobs.
FINANCE_INVOLVEMENT_SIGNALS = [
    "investment fund", "student investment", "student-managed",
    "investment club", "finance club", "finance society",
    "investment banking club", "finance association", "women in finance",
    "stock pitch", "case competition", "trading competition",
    "investment committee", "equity research club", "portfolio manager",
]
# No longer a separate score (Dec 5): clubs and competitions are entries in
# experience relevance, and these phrases count as finance terms there.


# =============================================================================
# 18. SECTORS (part of skills match since Dec 5)
# =============================================================================
# Sector -> words that show it. Each sector the posting names is one more
# item in skills match, weighted like a "mentioned" skill.
SECTORS = {
    # Words tightened Dec 6: bare "technology", "media", "power", "credit",
    # "consumer" and "insurance" turned up in almost every fintech posting
    # ("power our platform", "credit card", "health insurance"), adding sectors
    # the job isn't in.
    "technology, media & telecom": ["tmt", "technology, media", "technology group",
                                    "technology investment banking", "telecom",
                                    "media & telecom", "software companies",
                                    "internet companies"],
    "healthcare": ["healthcare", "health care", "biotech", "pharma",
                   "pharmaceutical", "medical device", "medtech"],
    "financial institutions": ["fig", "financial institutions group",
                               "financial institutions", "insurance companies",
                               "insurers", "banks"],
    "real estate": ["real estate", "reit", "reits"],
    "energy & power": ["energy", "power & utilities", "power and utilities",
                       "oil", "natural gas", "renewables", "utilities"],
    "industrials": ["industrials", "manufacturing", "aerospace",
                    "transportation"],
    "consumer & retail": ["consumer & retail", "consumer and retail",
                          "consumer products", "consumer goods", "retail",
                          "e-commerce"],
    "fixed income & credit": ["fixed income", "credit markets", "credit research",
                              "credit trading", "private credit", "bonds",
                              "leveraged finance"],
    "equities": ["equities", "equity capital markets", "ecm"],
    "restructuring": ["restructuring", "distressed"],
}

# Posting lines with any of these words are benefits, perks or legal text,
# so they're skipped when looking for sectors (added Dec 6): "health care
# benefits" doesn't make a job a healthcare job.
SECTOR_SKIP_LINE_MARKERS = [
    "benefit", "insurance plan", "medical, dental", "dental", "401(k)", "401k",
    "paid time off", "pto", "parental leave", "wellness", "perks",
    "equal opportunity", "equal employment", "reasonable accommodation",
    "compensation range", "salary range", "pay range",
]


# =============================================================================
# 19. FINAL MATCH SCORE
# =============================================================================
# Rebuilt Dec 5.
#
# Step 1, dealbreakers (no weight, checked first). If any fails, the match is
# DEALBREAKER_SCORE, and the student sees exactly what failed plus the score
# they'd get if it were met:
#   - GPA below the posting's minimum, or no GPA on the resume (section 15)
#   - a required certification missing (section 16)
#   - a required skill missing, even one (section 12); a flag since Dec 6
#   - graduation year not one the posting wants, or none on the resume (13)
#   - availability: the posting's term (e.g. "Summer 2028") isn't exactly the
#     start term the student picked; "As soon as possible" always passes
#   - the student needs sponsorship and the posting won't sponsor
#   - the job type or only work style isn't what the student picked
#   - a major listed under requirements that the resume doesn't have (14);
#     a flag since Dec 6
#
# Step 2, if every dealbreaker passes: the weighted average of the criteria
# that apply. Changed Dec 6 (Anthony): fit with the job and resume strength
# each count for half. Equal 20s let three criteria that ignore the posting
# (verbs, numbers, impact) decide 60% of a "match", and a strong IB resume
# topped out near 72 on a perfect-fit IB job. Fit now leads, but bullet fixes
# can still move a weak resume about 30 points.
CRITERIA_WEIGHTS = {
    "action_verbs": 15,          # criterion 1
    "metrics": 15,               # criterion 2 (shown as "Measurable results")
    "skills_match": 25,          # criterion 3 (sector fit folded in)
    "achievements": 20,          # criterion 4 (shown as "Impact" since Dec 6)
    "experience_relevance": 25,  # criterion 5 (section 9)
}

# Labels, highest first: a score at or above the number gets that label.
# The 30 line decides who is told "unlikely", which is where false negatives
# happen, so we keep it low on purpose.
# The top label was "Solid match" until Dec 6 (Anna: say it's a match).
MATCH_TIERS = [
    (70, "It's a match"),
    (30, "Potential match"),
    (0, "Unlikely match"),
]

# Score when any dealbreaker fails.
DEALBREAKER_SCORE = 0

# Checks that are shown as a warning instead of a dealbreaker (changed Dec 6,
# Anna). Reading a posting can go wrong (e.g. "preferred" read as
# "required"), so no check sets the match to 0%: the student sees "You might
# not be a good fit for this job" with the reasons, checks the posting
# themselves, and sees the score they'd get if it isn't a problem. A missing
# required skill still lowers skills match (it weighs 3, section 12).
# Take a key out of this list to make it a dealbreaker (0%) again.
FLAG_NOT_DEALBREAKER = [
    "gpa", "certifications", "required_skills", "class_year", "availability",
    "sponsorship", "role_type", "work_style", "major",
]

# Label shown instead of the match tier while any warning hasn't been checked
# off by the student (added Dec 6, Anna). Once every warning is checked off,
# the normal label from MATCH_TIERS shows.
CHECK_FIRST_LABEL = "Check first"

# Phrases that mean the job won't sponsor a visa.
NO_SPONSORSHIP_PHRASES = [
    "unable to sponsor", "not able to sponsor", "will not sponsor",
    "does not sponsor", "cannot sponsor", "no sponsorship",
    "without sponsorship", "without the need for sponsorship",
    "without requiring sponsorship", "not provide sponsorship",
    "not offer sponsorship",
]

# How the scanner tells the job's type and work style. Internship phrases
# win over "full-time" (many internships say "full-time summer internship").
ROLE_TYPE_PHRASES = {
    "Internship": ["intern", "internship", "summer analyst",
                   "summer associate", "co-op"],
    "Full-time": ["full-time", "full time"],
    "Part-time": ["part-time", "part time"],
}
WORK_STYLE_PHRASES = {
    "Remote": ["remote", "work from home"],
    "Hybrid": ["hybrid"],
    "On-site": ["on-site", "onsite", "in-office", "in office", "in-person",
                "in person"],
}

# Words in a job title that aren't useful keywords. No longer used by
# experience relevance (section 9 uses ROLE_TITLE_KEYWORDS since Dec 4).
# Numbers are always skipped.
JD_TITLE_STOPWORDS = [
    "the", "and", "of", "for", "in", "at", "a", "an", "to", "with",
    "summer", "winter", "spring", "fall", "intern", "internship", "program",
    "new", "york", "ny", "nyc", "full", "time", "part",
]


# =============================================================================
# 20. ROLE SKILL WORD BANKS (criterion 3: skills match, added Dec 5)
# =============================================================================
# One word bank of technical skills per finance role in the app's sign-up
# question. Each entry: skill -> other ways to write it (all lowercase).
#
# How skills match uses them:
#   1. Pick the posting's role: the area its job title names (via
#      ROLE_AREA_TO_BANK). If the title names none, the closest role is the
#      bank with the most skills mentioned in the posting; ties go to the
#      student's chosen interests.
#   2. Posting part (POSTING_SKILLS_SHARE): skills the posting names, from
#      FINANCE_SKILLS + that role's bank, weighted by SKILL_IMPORTANCE_WEIGHTS.
#   3. Word bank part (WORD_BANK_SHARE): other skills from that role's bank
#      on the resume that the posting didn't name. Full credit at
#      WORD_BANK_FULL_CREDIT_AT skills.
#
# Compiled Dec 5 from career guides and job postings (CFI, CFA Institute,
# Wall Street Prep, eFinancialCareers, FE Training, AFP, MuchSkills,
# jobdescription.org, bank and fund postings), plus standard terms for each
# role. Draft lists, Anna and Anthony to review.

POSTING_SKILLS_SHARE = 0.9
WORD_BANK_SHARE = 0.1
WORD_BANK_FULL_CREDIT_AT = 10   # placeholder: extra word-bank skills for full credit

# Job-title areas (section 9) -> word bank.
ROLE_AREA_TO_BANK = {
    "investment banking": "investment banking",
    "capital markets": "investment banking",
    "m&a": "investment banking",
    "leveraged finance": "investment banking",
    "restructuring": "investment banking",
    "sales & trading": "sales & trading",
    "asset management": "asset management",
    "private equity": "private equity",
    "venture capital": "venture capital",
    "hedge fund": "hedge funds",
    "equity research": "equity research",
    "corporate finance": "corporate finance",
    "wealth management": "wealth management",
    "commercial banking": "commercial banking",
    "credit": "commercial banking",
    "risk": "risk & compliance",
    "fintech": "fintech",
    "real estate": "real estate finance",
}

# Sign-up interest -> word bank (used to break ties).
INTEREST_TO_BANK = {
    "Investment banking": "investment banking",
    "Sales & trading": "sales & trading",
    "Asset management": "asset management",
    "Private equity": "private equity",
    "Venture capital": "venture capital",
    "Hedge funds": "hedge funds",
    "Equity research": "equity research",
    "Corporate finance": "corporate finance",
    "Wealth management": "wealth management",
    "Commercial banking": "commercial banking",
    "Risk & compliance": "risk & compliance",
    "Fintech": "fintech",
    "Real estate finance": "real estate finance",
}

ROLE_SKILL_BANKS = {
    "investment banking": {
        "financial modeling": ["financial model", "financial models"],
        "three-statement model": ["3-statement model", "three statement model", "three-statement modeling"],
        "dcf": ["discounted cash flow"],
        "comparable company analysis": ["trading comps", "comparable companies", "comps"],
        "precedent transactions": ["precedent transaction analysis", "transaction comps"],
        "lbo": ["leveraged buyout", "lbo model"],
        "merger model": ["accretion/dilution", "accretion dilution", "accretion-dilution"],
        "sum-of-the-parts": ["sum of the parts", "sotp"],
        "sensitivity analysis": ["sensitivity tables"],
        "scenario analysis": [],
        "wacc": ["weighted average cost of capital"],
        "terminal value": [],
        "enterprise value": ["ev/ebitda"],
        "ebitda": [],
        "free cash flow": ["unlevered free cash flow", "fcf"],
        "working capital": [],
        "capital structure": [],
        "debt schedule": [],
        "irr": ["internal rate of return"],
        "moic": [],
        "football field": [],
        "synergy analysis": ["synergies"],
        "purchase price allocation": [],
        "net debt": [],
        "credit metrics": ["leverage ratio"],
        "dividend discount model": ["ddm"],
        "pitch materials": ["pitch book", "pitch books", "pitch deck", "pitch decks"],
        "confidential information memorandum": ["cim", "cims"],
        "teaser": ["teasers"],
        "management presentation": [],
        "buyer list": ["buyers list"],
        "data room": ["virtual data room", "vdr"],
        "due diligence": ["diligence"],
        "fairness opinion": [],
        "m&a": ["mergers and acquisitions", "mergers & acquisitions"],
        "ipo": ["initial public offering"],
        "follow-on offering": [],
        "equity capital markets": ["ecm"],
        "debt capital markets": ["dcm"],
        "leveraged finance": [],
        "high yield": ["high-yield bonds"],
        "restructuring": [],
        "spin-off": ["spinoff"],
        "roadshow": [],
        "bookbuilding": ["book building"],
        "underwriting": [],
        "credit analysis": [],
        "financial statements": ["income statement", "balance sheet", "cash flow statement"],
        "accounting": [],
        "gaap": [],
        "ifrs": [],
        "sec filings": ["10-k", "10-q", "8-k"],
        "excel": ["microsoft excel"],
        "powerpoint": [],
        "vba": [],
        "capital iq": ["capiq", "s&p capital iq"],
        "factset": [],
        "bloomberg": ["bloomberg terminal"],
        "pitchbook": [],
        "dealogic": [],
        "refinitiv": ["thomson reuters eikon", "lseg workspace"],
    },
    "sales & trading": {
        "fixed income": [],
        "equities": [],
        "derivatives": [],
        "options": ["options trading"],
        "futures": [],
        "forwards": [],
        "swaps": ["interest rate swaps"],
        "credit default swaps": ["cds"],
        "swaptions": [],
        "caps and floors": [],
        "fx": ["foreign exchange"],
        "commodities": [],
        "rates trading": [],
        "treasuries": ["us treasuries", "treasury bonds"],
        "corporate bonds": [],
        "municipal bonds": ["munis"],
        "mortgage-backed securities": ["mbs"],
        "asset-backed securities": [],
        "structured products": [],
        "convertible bonds": ["convertibles"],
        "etfs": ["etf", "exchange-traded funds"],
        "option greeks": ["greeks"],
        "delta hedging": [],
        "black-scholes": ["black scholes"],
        "binomial model": ["binomial tree", "binomial trees"],
        "monte carlo simulation": ["monte carlo"],
        "implied volatility": ["volatility surface", "vol surface"],
        "volatility trading": [],
        # Bond duration, not an internship's length: plain "duration" matched
        # "Duration: 10 weeks" (changed Dec 6, Anna).
        "bond duration": ["modified duration", "macaulay duration", "effective duration",
                          "key rate duration", "portfolio duration", "duration risk",
                          "duration and convexity", "duration management"],
        "convexity": [],
        "yield curve": [],
        "bond pricing": [],
        "dv01": ["pv01"],
        "relative value": [],
        "market making": [],
        "market microstructure": [],
        "algorithmic trading": ["algo trading"],
        "electronic trading": [],
        "p&l attribution": ["pnl attribution"],
        "value at risk": ["var"],
        "stress testing": [],
        "hedging": [],
        "arbitrage": [],
        "repo": ["repurchase agreements"],
        "securities lending": [],
        "prime brokerage": [],
        "macroeconomics": ["macro analysis", "macroeconomic analysis"],
        "technical analysis": [],
        "hull-white": [],
        "sabr": [],
        "heston model": [],
        "python": [],
        "pandas": [],
        "numpy": [],
        "sql": [],
        "matlab": [],
        "c++": [],
        "kdb+": [],
        "vba": [],
        "excel": ["microsoft excel"],
        "bloomberg": ["bloomberg terminal"],
        "tradeweb": [],
        "series 7": [],
        "series 63": [],
        "series 57": [],
    },
    "asset management": {
        "portfolio construction": [],
        "portfolio management": [],
        "asset allocation": ["strategic asset allocation", "tactical asset allocation"],
        "performance attribution": ["brinson attribution", "attribution analysis"],
        "performance measurement": [],
        "tracking error": [],
        "information ratio": [],
        "sharpe ratio": [],
        "sortino ratio": [],
        "alpha": [],
        "factor investing": ["factor models", "factor analysis", "factor exposure"],
        "risk-adjusted returns": [],
        "benchmarking": ["benchmark analysis"],
        "gips": [],
        "modern portfolio theory": ["mean-variance optimization", "efficient frontier"],
        "capm": [],
        "fixed income analysis": [],
        "credit research": [],
        "equity research": [],
        "fundamental analysis": [],
        "security selection": [],
        "due diligence": ["diligence"],
        "manager research": ["manager selection"],
        "esg": ["esg integration", "sustainable investing"],
        "etfs": ["etf", "exchange-traded funds"],
        "mutual funds": [],
        "separately managed accounts": [],
        "alternative investments": ["alternatives"],
        "liability-driven investing": ["ldi"],
        "multi-asset": [],
        "rebalancing": [],
        "currency hedging": [],
        # Bond duration, not an internship's length: plain "duration" matched
        # "Duration: 10 weeks" (changed Dec 6, Anna).
        "bond duration": ["modified duration", "macaulay duration", "effective duration",
                          "key rate duration", "portfolio duration", "duration risk",
                          "duration and convexity", "duration management"],
        "yield curve": [],
        "quantitative analysis": [],
        "backtesting": [],
        "monte carlo simulation": ["monte carlo"],
        "scenario analysis": [],
        "stress testing": [],
        "drawdown analysis": [],
        "value at risk": ["var"],
        "dcf": ["discounted cash flow"],
        "valuation": ["valuations"],
        "financial modeling": ["financial model", "financial models"],
        "three-statement model": ["3-statement model", "three statement model"],
        "comparable company analysis": ["trading comps", "comparable companies", "comps"],
        "investment memo": ["investment memos"],
        "macroeconomics": ["macro analysis", "macroeconomic analysis"],
        "bloomberg": ["bloomberg terminal"],
        "factset": [],
        "morningstar direct": ["morningstar"],
        "aladdin": ["blackrock aladdin"],
        "charles river": ["charles river ims"],
        "msci barra": ["barra"],
        "axioma": [],
        "python": [],
        "r programming": ["rstudio"],
        "sql": [],
        "excel": ["microsoft excel"],
        "vba": [],
        "tableau": [],
        "power bi": [],
        "cfa": [],
        "caia": [],
    },
    "private equity": {
        "lbo": ["leveraged buyout", "lbo model"],
        "paper lbo": [],
        "three-statement model": ["3-statement model", "three statement model"],
        "operating model": [],
        "dcf": ["discounted cash flow"],
        "comparable company analysis": ["trading comps", "comparable companies", "comps"],
        "precedent transactions": ["precedent transaction analysis", "transaction comps"],
        "returns analysis": [],
        "irr": ["internal rate of return"],
        "moic": [],
        "value creation plan": ["value creation"],
        "due diligence": ["diligence"],
        "commercial due diligence": [],
        "financial due diligence": [],
        "quality of earnings": ["qoe"],
        "investment committee memo": ["ic memo", "investment memo"],
        "deal sourcing": [],
        "add-on acquisitions": ["add-ons", "bolt-on acquisitions"],
        "buy-and-build": [],
        "portfolio monitoring": ["portfolio company monitoring"],
        "kpi tracking": ["kpi dashboards"],
        "exit analysis": ["exit strategy"],
        "dividend recapitalization": ["dividend recap"],
        "capital structure": [],
        "debt schedule": [],
        "senior debt": [],
        "mezzanine debt": ["mezzanine"],
        "unitranche": [],
        "covenants": [],
        "working capital": [],
        "ebitda": [],
        "adjusted ebitda": [],
        "free cash flow": ["unlevered free cash flow", "fcf"],
        "sensitivity analysis": ["sensitivity tables"],
        "scenario analysis": [],
        "confidential information memorandum": ["cim", "cims"],
        "data room": ["virtual data room", "vdr"],
        "letter of intent": ["loi"],
        "term sheet": ["term sheets"],
        "purchase agreement": ["stock purchase agreement", "spa"],
        "industry research": [],
        "market sizing": ["tam"],
        "carve-outs": ["carve-out"],
        "growth equity": [],
        "secondaries": ["secondary transactions"],
        "fund of funds": [],
        "lp reporting": ["limited partner reporting", "investor reporting"],
        "distribution waterfall": ["carried interest"],
        "j-curve": [],
        "capital calls": [],
        "net asset value": ["nav"],
        "valuation": ["valuations"],
        "financial modeling": ["financial model", "financial models"],
        "accounting": [],
        "m&a": ["mergers and acquisitions", "mergers & acquisitions"],
        "pitchbook": [],
        "capital iq": ["capiq", "s&p capital iq"],
        "bloomberg": ["bloomberg terminal"],
        "preqin": [],
        "factset": [],
        "excel": ["microsoft excel"],
        "powerpoint": [],
        "vba": [],
    },
    "venture capital": {
        "cap table": ["cap tables", "capitalization table"],
        "term sheet": ["term sheets"],
        "pre-money valuation": ["pre-money"],
        "post-money valuation": ["post-money"],
        "dilution": [],
        "liquidation preference": ["liquidation preferences"],
        "pro rata rights": [],
        "convertible notes": ["convertible note"],
        "simple agreement for future equity": ["safe notes"],
        "anti-dilution": [],
        "option pool": [],
        "vesting": [],
        "unit economics": [],
        "customer acquisition cost": ["cac"],
        "lifetime value": ["ltv/cac", "customer lifetime value", "clv"],
        "churn": ["churn rate"],
        "arr": ["annual recurring revenue"],
        "mrr": ["monthly recurring revenue"],
        "burn rate": [],
        "runway": [],
        "gross margin": [],
        "cohort analysis": [],
        "saas metrics": [],
        "net revenue retention": ["nrr", "net dollar retention"],
        "market sizing": ["tam", "sam", "som", "total addressable market"],
        "market mapping": [],
        "competitive analysis": ["competitive landscape"],
        "deal sourcing": [],
        "due diligence": ["diligence"],
        "investment memo": ["investment memos"],
        "portfolio monitoring": [],
        "product-market fit": [],
        "go-to-market": ["gtm"],
        "business model analysis": [],
        "revenue forecasting": [],
        "seed rounds": ["seed round", "seed-stage"],
        "series a": [],
        "venture debt": [],
        "exit analysis": [],
        "ipo": ["initial public offering"],
        "m&a": ["mergers and acquisitions", "mergers & acquisitions"],
        "comparable company analysis": ["trading comps", "comparable companies", "comps"],
        "valuation": ["valuations"],
        "financial modeling": ["financial model", "financial models"],
        "pitchbook": [],
        "crunchbase": [],
        "cb insights": [],
        "carta": [],
        "affinity": [],
        "excel": ["microsoft excel"],
        "google sheets": [],
        "sql": [],
        "python": [],
        "tableau": [],
    },
    "hedge funds": {
        "long/short equity": ["long short equity", "long-short equity"],
        "short selling": ["short thesis", "short-side analysis"],
        "event-driven": [],
        "merger arbitrage": ["risk arbitrage"],
        "distressed debt": ["distressed investing"],
        "global macro": [],
        "relative value": [],
        "statistical arbitrage": ["stat arb"],
        "convertible arbitrage": [],
        "systematic trading": [],
        "backtesting": [],
        "alpha": [],
        "factor models": [],
        "risk models": [],
        "portfolio construction": [],
        "position sizing": [],
        "value at risk": ["var"],
        "stress testing": [],
        "drawdown analysis": [],
        "sharpe ratio": [],
        "three-statement model": ["3-statement model", "three statement model"],
        "dcf": ["discounted cash flow"],
        "sum-of-the-parts": ["sum of the parts", "sotp"],
        "comparable company analysis": ["trading comps", "comparable companies", "comps"],
        "earnings model": ["earnings models"],
        "channel checks": [],
        "expert networks": ["expert calls"],
        "alternative data": [],
        "sentiment analysis": [],
        "catalysts": ["catalyst analysis"],
        "forensic accounting": [],
        "investment thesis": [],
        "fundamental analysis": [],
        "options": [],
        "derivatives": [],
        "futures": [],
        "credit default swaps": ["cds"],
        "volatility trading": [],
        "fixed income": [],
        "credit analysis": [],
        "macroeconomics": ["macro analysis", "macroeconomic analysis"],
        "technical analysis": [],
        "prime brokerage": [],
        "securities lending": [],
        "machine learning": [],
        "time series analysis": [],
        "regression analysis": [],
        "monte carlo simulation": ["monte carlo"],
        "python": [],
        "pandas": [],
        "numpy": [],
        "r programming": ["rstudio"],
        "sql": [],
        "matlab": [],
        "c++": [],
        "quantconnect": [],
        "bloomberg": ["bloomberg terminal"],
        "factset": [],
        "capital iq": ["capiq", "s&p capital iq"],
        "excel": ["microsoft excel"],
        "vba": [],
    },
    "equity research": {
        "earnings model": ["earnings models"],
        "three-statement model": ["3-statement model", "three statement model"],
        "dcf": ["discounted cash flow"],
        "comparable company analysis": ["trading comps", "comparable companies", "comps"],
        "sum-of-the-parts": ["sum of the parts", "sotp"],
        "multiples analysis": ["trading multiples", "valuation multiples"],
        "price target": ["price targets"],
        "initiating coverage": ["initiation report", "initiations"],
        "earnings preview": ["earnings previews"],
        "earnings notes": [],
        "research report": ["research reports", "equity research reports"],
        "industry analysis": ["industry research"],
        "sector coverage": [],
        "valuation": ["valuations"],
        "financial modeling": ["financial model", "financial models"],
        "financial statements": ["income statement", "balance sheet", "cash flow statement"],
        "accounting": [],
        "gaap": [],
        "sec filings": ["10-k", "10-q", "8-k"],
        "consensus estimates": ["street estimates"],
        "guidance": [],
        "channel checks": [],
        "expert networks": ["expert calls"],
        "ratio analysis": [],
        "p/e ratio": ["price-to-earnings"],
        "peg ratio": [],
        "dividend discount model": ["ddm"],
        "free cash flow": ["fcf"],
        "ebitda": [],
        "margin analysis": [],
        "revenue build": ["revenue model"],
        "unit economics": [],
        "competitive analysis": ["competitive landscape"],
        "swot analysis": [],
        "porter's five forces": ["porters five forces"],
        "thematic research": [],
        "stock screening": ["quantitative screening"],
        "fundamental analysis": [],
        "macroeconomics": ["macro analysis", "macroeconomic analysis"],
        "esg": [],
        "investment thesis": [],
        "bloomberg": ["bloomberg terminal"],
        "factset": [],
        "capital iq": ["capiq", "s&p capital iq"],
        "refinitiv": ["thomson reuters eikon", "lseg workspace"],
        "visible alpha": [],
        "excel": ["microsoft excel"],
        "powerpoint": [],
        "vba": [],
        "python": [],
        "sql": [],
        "cfa": [],
        "series 86": ["series 87"],
    },
    "corporate finance": {
        "fp&a": ["financial planning and analysis"],
        "budgeting": ["budget", "budgets"],
        "forecasting": ["rolling forecast", "rolling forecasts", "forecast"],
        "variance analysis": ["budget vs actual", "budget vs. actual"],
        "financial modeling": ["financial model", "financial models"],
        "three-statement model": ["3-statement model", "three statement model"],
        "driver-based forecasting": ["driver-based modeling"],
        "scenario analysis": [],
        "sensitivity analysis": [],
        "capital budgeting": ["capex analysis"],
        "npv": ["net present value"],
        "irr": ["internal rate of return"],
        "payback period": [],
        "wacc": ["weighted average cost of capital"],
        "dcf": ["discounted cash flow"],
        "working capital management": ["working capital"],
        "cash flow forecasting": ["cash forecasting"],
        "treasury management": ["treasury"],
        "liquidity management": [],
        "capital allocation": [],
        "cost accounting": ["cost analysis"],
        "unit economics": [],
        "kpi reporting": ["kpi dashboards"],
        "management reporting": [],
        "month-end close": ["month end close"],
        "account reconciliation": ["reconciliations"],
        "general ledger": [],
        "gaap": [],
        "ifrs": [],
        "accounting": [],
        "financial statements": ["income statement", "balance sheet", "cash flow statement"],
        "revenue recognition": ["asc 606"],
        "pricing analysis": [],
        "profitability analysis": [],
        "investor relations": [],
        "post-merger integration": [],
        "excel": ["microsoft excel"],
        "powerpoint": [],
        "sap": [],
        "oracle": ["oracle financials"],
        "hyperion": ["oracle hyperion"],
        "netsuite": [],
        "anaplan": [],
        "adaptive insights": ["workday adaptive planning"],
        "workday": [],
        "essbase": [],
        "power bi": [],
        "tableau": [],
        "sql": [],
        "python": [],
        "vba": [],
        "alteryx": [],
        "quickbooks": [],
        "cpa": [],
    },
    "wealth management": {
        "financial planning": [],
        "retirement planning": [],
        "estate planning": [],
        "tax planning": [],
        "tax-loss harvesting": [],
        "asset allocation": [],
        "portfolio management": [],
        "rebalancing": ["portfolio rebalancing"],
        "risk profiling": ["risk tolerance assessment"],
        "investment policy statement": [],
        "insurance planning": [],
        "trusts": [],
        "philanthropic planning": ["charitable giving"],
        "annuities": [],
        "401(k)": ["401k"],
        "ira": ["roth ira"],
        "529 plans": ["529 plan", "education planning"],
        "high-net-worth": ["hnw", "uhnw", "ultra-high-net-worth"],
        "client onboarding": [],
        "kyc": ["know your customer"],
        "suitability": [],
        "fiduciary": [],
        "mutual funds": [],
        "etfs": ["etf", "exchange-traded funds"],
        "fixed income": [],
        "equities": [],
        "alternative investments": ["alternatives"],
        "structured products": [],
        "municipal bonds": ["munis"],
        "separately managed accounts": [],
        "modern portfolio theory": [],
        "monte carlo simulation": ["monte carlo"],
        "performance reporting": [],
        "salesforce": [],
        "crm": [],
        "emoney": ["emoney advisor"],
        "moneyguidepro": [],
        "morningstar": [],
        "orion": [],
        "envestnet": [],
        "black diamond": [],
        "bloomberg": ["bloomberg terminal"],
        "excel": ["microsoft excel"],
        "powerpoint": [],
        "series 7": [],
        "series 66": [],
        "series 65": [],
        "series 63": [],
        "sie": [],
        "cfp": ["certified financial planner"],
        "chfc": [],
        "cpwa": [],
        "cfa": [],
    },
    "commercial banking": {
        "credit analysis": [],
        "underwriting": [],
        "financial statement spreading": ["spreading financials", "financial spreading"],
        "cash flow analysis": [],
        "global cash flow": [],
        "debt service coverage ratio": ["dscr", "debt service coverage"],
        "leverage ratio": [],
        "ratio analysis": [],
        "covenant analysis": ["covenant testing", "covenants"],
        "risk rating": ["risk ratings", "risk rating scorecard"],
        "loan structuring": [],
        "term loans": ["term loan"],
        "revolving credit facility": ["revolver", "line of credit"],
        "asset-based lending": ["abl"],
        "commercial real estate lending": ["cre lending"],
        "sba lending": ["sba 7(a)", "sba 504"],
        "collateral analysis": ["collateral valuation"],
        "borrowing base": [],
        "credit memo": ["credit memos", "credit approval memo"],
        "annual credit reviews": [],
        "loan documentation": [],
        "syndicated loans": ["loan syndication"],
        "kyc": ["know your customer"],
        "aml": ["anti-money laundering"],
        "cecl": [],
        "allowance for loan losses": ["alll"],
        "probability of default": [],
        "loss given default": [],
        "expected loss": [],
        "treasury management": ["cash management"],
        "trade finance": [],
        "letters of credit": ["letter of credit"],
        "industry research": [],
        "financial statements": ["income statement", "balance sheet", "cash flow statement"],
        "accounting": [],
        "gaap": [],
        "tax return analysis": [],
        "sensitivity analysis": [],
        "stress testing": [],
        "financial modeling": ["financial model", "financial models"],
        "ncino": [],
        "abrigo": ["sageworks"],
        "moody's": ["moody's analytics"],
        "excel": ["microsoft excel"],
        "rma credit risk certification": ["crc"],
        "commercial lending": [],
        "middle market lending": [],
        "credit risk": [],
        "loan pricing": [],
        "portfolio monitoring": [],
        "equipment financing": ["equipment finance"],
        "working capital": [],
        "ebitda": [],
    },
    "risk & compliance": {
        "market risk": [],
        "credit risk": [],
        "operational risk": [],
        "liquidity risk": [],
        "model risk": ["model validation"],
        "value at risk": ["var"],
        "expected shortfall": ["cvar"],
        "stress testing": [],
        "scenario analysis": [],
        "monte carlo simulation": ["monte carlo"],
        "basel iii": ["basel"],
        "ccar": [],
        "dfast": [],
        "frtb": [],
        "cecl": [],
        "ifrs 9": [],
        "probability of default": [],
        "loss given default": [],
        "exposure at default": [],
        "credit scoring": [],
        "counterparty credit risk": [],
        "risk appetite framework": [],
        "key risk indicators": ["kris"],
        "rcsa": ["risk and control self-assessment"],
        "internal controls": [],
        "sox": ["sarbanes-oxley"],
        "aml": ["anti-money laundering"],
        "kyc": ["know your customer"],
        "customer due diligence": ["cdd"],
        "enhanced due diligence": ["edd"],
        "sanctions screening": ["ofac"],
        "transaction monitoring": [],
        "fraud detection": [],
        "bank secrecy act": ["bsa"],
        "regulatory reporting": [],
        "compliance testing": [],
        "internal audit": [],
        "finra": [],
        "dodd-frank": [],
        "mifid ii": [],
        "gdpr": [],
        "python": [],
        "r programming": ["rstudio"],
        "sql": [],
        "sas": [],
        "matlab": [],
        "excel": ["microsoft excel"],
        "vba": [],
        "tableau": [],
        "power bi": [],
        "actimize": ["nice actimize"],
        "world-check": [],
        "frm": ["financial risk manager"],
        "prm": [],
        "cams": [],
    },
    "fintech": {
        "payments": ["payment processing"],
        "card networks": [],
        "ach": [],
        "wire transfers": [],
        "real-time payments": ["rtp", "fednow"],
        "swift": [],
        "iso 20022": [],
        "open banking": [],
        "apis": ["api", "rest api", "rest apis"],
        "blockchain": [],
        "cryptocurrency": ["crypto"],
        "defi": ["decentralized finance"],
        "stablecoins": ["stablecoin"],
        "smart contracts": [],
        "solidity": [],
        "digital wallets": ["mobile payments"],
        "digital lending": [],
        "credit scoring": [],
        "fraud detection": [],
        "kyc": ["know your customer"],
        "aml": ["anti-money laundering"],
        "regtech": [],
        "robo-advisors": ["robo-advisor"],
        "embedded finance": [],
        "banking-as-a-service": ["baas"],
        "payment reconciliation": ["reconciliation"],
        "pci dss": ["pci"],
        "data analysis": [],
        "sql": [],
        "python": [],
        "pandas": [],
        "r programming": ["rstudio"],
        "javascript": [],
        "java": [],
        "tableau": [],
        "power bi": [],
        "looker": [],
        "excel": ["microsoft excel"],
        "machine learning": [],
        "a/b testing": ["ab testing"],
        "product analytics": [],
        "cohort analysis": [],
        "unit economics": [],
        "customer acquisition cost": ["cac"],
        "lifetime value": ["ltv/cac", "customer lifetime value"],
        "churn": ["churn rate"],
        "aws": ["amazon web services"],
        "gcp": ["google cloud"],
        "azure": [],
        "stripe": [],
        "plaid": [],
        "snowflake": [],
        "dbt": [],
        "jira": [],
        "agile": [],
        "product management": [],
    },
    "real estate finance": {
        "argus": ["argus enterprise"],
        "real estate financial modeling": [],
        "pro forma": ["pro formas"],
        "underwriting": [],
        "acquisition underwriting": [],
        "cap rate": ["capitalization rate", "cap rates"],
        "noi": ["net operating income"],
        "irr": ["internal rate of return"],
        "npv": ["net present value"],
        "cash-on-cash return": ["cash on cash"],
        "equity multiple": [],
        "debt service coverage ratio": ["dscr"],
        "loan-to-value": [],
        "debt yield": [],
        "rent roll": ["rent rolls"],
        "lease analysis": ["lease abstracts"],
        "net effective rent": [],
        "tenant improvements": [],
        "absorption": [],
        "vacancy analysis": [],
        "lease-up analysis": [],
        "dcf": ["discounted cash flow"],
        "sensitivity analysis": [],
        "distribution waterfall": ["waterfall", "jv waterfall"],
        "joint venture structuring": [],
        "development modeling": [],
        "construction loans": ["construction lending"],
        "dispositions": [],
        "refinancing": [],
        "bridge loans": [],
        "loan sizing": [],
        "sources and uses": [],
        "capital stack": [],
        "mezzanine debt": ["mezzanine"],
        "preferred equity": [],
        "cmbs": [],
        "reits": ["reit"],
        "1031 exchange": [],
        "comparable sales analysis": ["sales comps"],
        "rent comps": [],
        "appraisal": [],
        "valuation": ["valuations"],
        "gross rent multiplier": [],
        "financial modeling": ["financial model", "financial models"],
        "costar": [],
        "real capital analytics": [],
        "yardi": [],
        "excel": ["microsoft excel"],
        "powerpoint": [],
        "operating budgets": [],
        "capex budgeting": [],
        "property valuation": [],
    },
}


# =============================================================================
# 21. NOT A RESUME (added Dec 6, Anna, after test check 6)
# =============================================================================
# Before scoring, the app refuses text that isn't a resume:
#   - it shares NOT_RESUME_MAX_OVERLAP or more of its words with the posting
#     being scored (the posting was pasted in as the resume), or
#   - no school was found AND it has NOT_RESUME_MIN_POSTING_PHRASES or more
#     of the phrases below, which job postings use and resumes don't.
NOT_RESUME_MAX_OVERLAP = 0.8
NOT_RESUME_MIN_POSTING_PHRASES = 3
NOT_RESUME_POSTING_PHRASES = [
    "about the role", "about the job", "about the position", "job description",
    "you will", "you'll", "what you'll do", "what you will do",
    "we are looking for", "we're looking for", "the ideal candidate",
    "candidates must", "applicants must", "who you are", "what we offer",
    "equal opportunity employer", "salary range", "pay range",
    "program dates", "minimum gpa", "how to apply", "apply now",
]


# =============================================================================
# 22. QUICK FIXES: "Do these N fixes in about X minutes" (added Dec 6, after
#     the first real-user test)
# =============================================================================
# Below the match line, each card says which fixes would raise the score
# most, how long they take, and the score they would reach. The app tries
# each fix on a copy of the resume and rescores it (it never saves those
# copies, and never fills in numbers for the student).
#
# PLACEHOLDERS: the minutes below are rough first guesses, not measured.
# TEAM TO SET: time a few students doing each fix and put the real numbers here.
FIX_MINUTES = {
    "verb": 1,    # swap a bullet's first word for a stronger verb
    "number": 2,  # add a number (how many, how much, what %)
    "result": 3,  # add what changed because of the work
    "skill": 1,   # add a skill the student has used to the skills line
}
# Show at most this many fixes in the line, so it stays short.
FIX_PLAN_MAX = 6
# One round of quick fixes takes at most this many minutes in total
# (Anna, Dec 6). Fixes that would go over it are left for the next round.
FIX_PLAN_MAX_MINUTES = 10
