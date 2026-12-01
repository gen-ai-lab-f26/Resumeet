"""
scoring_rules.py — how resumes are scored.

This file holds ONLY data and constants. It contains no app logic. The
scanner reads these values to decide how a resume is scored.

WHAT THE SCANNER DOES
---------------------
The scanner compares a resume to a job description and gives the resume a
score from 1 to 10 on each of five criteria:

  1. Action verbs: do bullets start with strong, specific verbs?
  2. Metrics: do bullets include numbers, %, $, or multipliers?
  3. Skills match: does the resume include the hard skills the job
     description asks for?
  4. Achievements: do bullets state a result or impact, not just a task?
  5. Experience relevance: how closely do the candidate's past roles match
     the job description?

Added Nov 30 (sections 11–19 at the end of this file):

  6. Required skills: does the resume have the skills the job description
     marks as required, not just preferred?
  7. Class year: does the graduation year fit the one the job asks for?
  8. Major: does the major fit the majors the job names?
  9. GPA: does the GPA meet the job's minimum?
 10. Certifications: SIE, CFA, Bloomberg Market Concepts, and so on.
 11. Finance involvement: investment fund, finance club, stock pitch, case
     competitions.
 12. Sector fit: do the job's sectors (TMT, healthcare...) show up on the
     resume?

The 12 scores are combined into one 0–100 match score, which becomes a
label: Solid match, Potential match, or Unlikely match (section 19).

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
# 50 strong, specific verbs in 6 groups. A bullet that starts with one of
# these (in any word form) counts as starting with a strong verb.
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
# 2. MASTER VERBS (source for extra verbs taken from the job description)
# =============================================================================
# A larger set of acceptable action verbs. It is NOT used to score bullets
# directly. Instead, on each scan, verbs that appear in the job description
# AND in this set (but not already in CORE_ACTION_VERBS) can be added as
# extra strong verbs for that scan. See JD_EXTRA_VERBS_LIMIT below.
MASTER_VERBS = {
    "accounted", "adjusted", "administered", "allocated", "analyzed",
    "appraised", "approved", "assessed", "audited", "balanced", "budgeted",
    "calculated", "certified", "closed", "collected", "complied",
    "controlled", "coordinated", "corrected", "distributed", "examined",
    "financed", "forecasted", "identified", "inventoried", "investigated",
    "invoiced", "justified", "managed", "migrated", "organized", "planned",
    "prepared", "processed", "projected", "reconciled", "recorded",
    "recovered", "reported", "researched", "reviewed", "standardized",
    "traced", "tracked", "verified", "increased", "improved", "maintained",
    "achieved", "presented", "initiated", "founded", "redesigned", "built",
    "started", "performed", "created", "conducted", "evaluated", "led",
    "spearheaded", "mentored", "directed", "obtained", "grew", "refined",
    "implemented", "developed", "wrote", "trained", "oversaw",
    "collaborated", "facilitated", "recommended", "redefined", "delivered",
    "resolved", "generated", "designed", "completed", "exceeded",
    "provided", "reduced", "advised", "arbitrated", "clarified",
    "consulted", "counseled", "defined", "formulated", "influenced",
    "negotiated", "promoted", "represented", "adapted", "conceptualized",
    "integrated", "innovated", "synthesized", "compiled", "documented",
    "computed", "assigned", "delegated", "established", "prioritized",
    "produced", "chaired", "executed", "expanded", "supervised",
    "correlated", "diagnosed", "discovered", "extrapolated", "monitored",
    "surveyed", "tested", "engineered", "programmed", "solved", "coached",
    "orchestrated", "headed", "operated", "devised", "formalized",
    "instituted", "introduced", "launched", "pioneered", "proposed",
    "accelerated", "boosted", "capitalized", "consolidated", "decreased",
    "enhanced", "expedited", "gained", "maximized", "outpaced", "saved",
    "sustained", "yielded", "centralized", "converted", "customized",
    "digitized", "merged", "modernized", "overhauled", "reorganized",
    "restructured", "revamped", "simplified", "streamlined", "strengthened",
    "transformed", "upgraded", "aligned", "cultivated", "fostered",
    "guided", "hired", "mobilized", "recruited", "unified", "acquired",
    "forged", "navigated", "partnered", "pitched", "secured", "signed",
    "sourced", "upsold", "advocated", "educated", "mapped", "measured",
    "modeled", "quantified", "visualized", "authored", "briefed", "drafted",
    "edited", "persuaded", "outlined", "ensured", "inspected", "screened",
    "scrutinized", "attained", "earned", "outperformed", "overcame",
    "surpassed", "won", "traded", "priced", "hedged", "covered",
    "published", "benchmarked", "backtested", "automated", "coded",
    "simulated", "stress-tested", "retained", "onboarded", "prospected",
    "valued",
}


# =============================================================================
# 3. WEAK VERBS (partial credit, not zero)
# =============================================================================
# Junior finance resumes often use these phrases honestly, so a bullet that
# starts with one gets partial credit instead of zero.
WEAK_VERBS = [
    "responsible for",
    "helped",
    "assisted",
    "worked on",
    "participated",
    "utilized",
    "supported",
    "duties included",
]

# Credit given to a bullet that starts with a weak verb (1.0 = full credit).
WEAK_VERB_CREDIT = 0.5


# =============================================================================
# 4. JOB-DESCRIPTION VERBS
# =============================================================================
# On each scan, add up to this many extra verbs taken from the job
# description. A verb qualifies if it:
#   - appears in the job description,
#   - is in MASTER_VERBS, and
#   - is not already in CORE_ACTION_VERBS.
# Pick the most frequent ones first. For that scan only, these count as
# strong verbs, just like CORE_ACTION_VERBS.
JD_EXTRA_VERBS_LIMIT = 10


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
# 7. ACHIEVEMENT SIGNALS (criterion 4: achievements)
# =============================================================================
# A bullet that contains any of these signals counts as stating a result or
# impact, not just a task.
ACHIEVEMENT_SIGNALS = {
    # Phrases that link a task to its result.
    "result_phrases": [
        "resulting in", "leading to", "which led to", "to reduce",
        "to increase", "to improve", "so that", "enabling",
    ],
    # Verbs that describe an outcome.
    "outcome_verbs": [
        "increased", "reduced", "saved", "won", "grew", "cut", "exceeded",
        "secured", "generated", "improved",
    ],
    # Words that show outside recognition.
    "recognition_words": [
        "awarded", "selected", "ranked", "promoted",
        # Regex, not a plain word: "top N" or "top N%" (e.g. "top 10", "top 5%").
        r"\btop\s+\d+(?:\.\d+)?(?:\s?%)?",
        "first place",
        "finalist", "recognized", "honored",
    ],
}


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
# 9. EXPERIENCE RELEVANCE (criterion 5)
# =============================================================================
# For each past role, measure how many job-description (JD) keywords appear
# in that role. Job titles count most because recruiters look at them most.
#
# JD keywords =
#   FINANCE_SKILLS found in the JD
#   + the JD extra verbs (see JD_EXTRA_VERBS_LIMIT)
#   + meaningful words from the JD's job title
#     (e.g. "analyst", "investment banking", "equity research").
#
# Role score = weighted matched keywords / total JD keywords, capped at 1.0.
# Overall relevance = weighted average of the role scores of the
# RELEVANCE_TOP_ROLES most recent roles, using ROLE_POSITION_WEIGHTS.

# A JD keyword found in the role's title/company line counts 2x.
TITLE_KEYWORD_WEIGHT = 2.0

# A JD keyword found in the role's bullets counts 1x.
BULLET_KEYWORD_WEIGHT = 1.0

# Only the 3 most recent roles count toward relevance.
RELEVANCE_TOP_ROLES = 3


# =============================================================================
# 10. SCORING CONVERSION
# =============================================================================
# How each criterion is measured, then turned into a 1–10 score:
#
# - Action verbs: check only the first word(s) of each bullet, and match all
#   word forms (e.g. analyze / analyzed / analyzing).
# - Skills match: percent of FINANCE_SKILLS found in the job description
#   that also appear in the resume.
# - Every criterion's percentage (0–100) becomes a 1–10 score with:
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
    "valuation": ["valuations", "comparable companies", "comps",
                  "precedent transactions"],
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


# =============================================================================
# 12. REQUIRED VS. PREFERRED SKILLS (criterion 6: required skills)
# =============================================================================
# A job-description line counts as PREFERRED if it, or the heading above it,
# contains a preferred marker. Otherwise it counts as REQUIRED if it, or the
# heading above it, contains a required marker.
REQUIRED_MARKERS = [
    "required", "requirements", "must have", "must be", "qualifications",
    "minimum qualifications", "basic qualifications", "what you'll need",
    "what we're looking for",
]
PREFERRED_MARKERS = [
    "preferred", "a plus", "nice to have", "bonus", "ideally", "desired",
]

# Criterion 6 = percent of required skills found on the resume.
# Below this percent is a dealbreaker (see DEALBREAKER_CAPS).
REQUIRED_SKILLS_MIN_PERCENT = 50


# =============================================================================
# 13. CLASS YEAR (criterion 7)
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

# Score: 100 if the resume's graduation year is one the job wants, 0 if not
# (and a mismatch is a dealbreaker). Not applicable if the job names no year.


# =============================================================================
# 14. MAJOR (criterion 8)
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
RELATED_MAJOR_CREDIT = 0.5

# These mean any major is fine, so criterion 8 is not applicable.
ANY_MAJOR_PHRASES = ["all majors", "any major", "all academic backgrounds"]


# =============================================================================
# 15. GPA (criterion 9)
# =============================================================================
# Score: 100 if the resume GPA meets the job's minimum.
# Within this margin below the minimum: partial credit.
GPA_NEAR_MISS_MARGIN = 0.2
GPA_NEAR_MISS_CREDIT = 0.5
# The job sets a minimum but the resume shows no GPA: this much credit.
GPA_NOT_LISTED_CREDIT = 0.3
# More than the margin below the minimum is a dealbreaker.


# =============================================================================
# 16. CERTIFICATIONS (criterion 10)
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
# Score: if the job names certifications, the percent of them on the resume.
# If the job names none: 100 if the resume has at least one, otherwise not
# applicable (no penalty).


# =============================================================================
# 17. FINANCE INVOLVEMENT (criterion 11)
# =============================================================================
# Signs a student is active in finance outside of jobs.
FINANCE_INVOLVEMENT_SIGNALS = [
    "investment fund", "student investment", "student-managed",
    "investment club", "finance club", "finance society",
    "investment banking club", "finance association", "women in finance",
    "stock pitch", "case competition", "trading competition",
    "investment committee", "equity research club", "portfolio manager",
]
# Score by how many different signals the resume has: none, one, two or more.
INVOLVEMENT_CREDIT_BY_COUNT = [0, 60, 100]


# =============================================================================
# 18. SECTORS (criterion 12: sector fit)
# =============================================================================
# Sector -> words that show it. Score = percent of the job's sectors that
# appear anywhere on the resume. Not applicable if the job names no sector.
SECTORS = {
    "technology, media & telecom": ["tmt", "technology", "media", "telecom",
                                    "software", "internet"],
    "healthcare": ["healthcare", "health care", "biotech", "pharma",
                   "pharmaceutical", "medical"],
    "financial institutions": ["fig", "financial institutions", "banks",
                               "insurance", "fintech"],
    "real estate": ["real estate", "reit", "reits", "property"],
    "energy & power": ["energy", "power", "oil", "gas", "renewables",
                       "utilities"],
    "industrials": ["industrials", "manufacturing", "aerospace",
                    "transportation"],
    "consumer & retail": ["consumer", "retail", "e-commerce"],
    "fixed income & credit": ["fixed income", "credit", "bonds",
                              "leveraged finance"],
    "equities": ["equities", "equity capital markets", "ecm"],
    "restructuring": ["restructuring", "distressed"],
}


# =============================================================================
# 19. FINAL MATCH SCORE
# =============================================================================
# Final score (0–100) = weighted average of the 12 criteria's percentages,
# using only the criteria that apply. (Percentages, not the rounded 1–10
# scores, so no detail is lost.)
#
# Weights add up to 100. About 80% is fit with this job and finance
# background, 20% is resume strength.
CRITERIA_WEIGHTS = {
    # Fit with this job
    "skills_match": 20,          # criterion 3
    "experience_relevance": 15,  # criterion 5
    "required_skills": 15,       # criterion 6
    "class_year": 8,             # criterion 7
    "major": 5,                  # criterion 8
    "gpa": 4,                    # criterion 9
    "sector_fit": 3,             # criterion 12
    # Finance background
    "certifications": 3,         # criterion 10
    "finance_involvement": 7,    # criterion 11
    # Resume strength
    "action_verbs": 7,           # criterion 1
    "metrics": 6,                # criterion 2
    "achievements": 7,           # criterion 4
}

# Labels, highest first: a score at or above the number gets that label.
# The 30 line decides who is told "unlikely", which is where false negatives
# happen, so we keep it low on purpose.
MATCH_TIERS = [
    (70, "Solid match"),
    (30, "Potential match"),
    (0, "Unlikely match"),
]

# Dealbreakers: a hard mismatch caps the final score, whatever the
# criteria add up to. 69 = at most "Potential match", 29 = "Unlikely match".
DEALBREAKER_CAPS = {
    "sponsorship": 29,      # student needs sponsorship, job says it doesn't sponsor
    "required_skills": 69,  # below REQUIRED_SKILLS_MIN_PERCENT of required skills
    "class_year": 69,       # graduation year isn't one the job wants
    "gpa": 69,              # GPA more than GPA_NEAR_MISS_MARGIN below the minimum
    "role_type": 69,        # job is a different type than the student wants
    "work_style": 69,       # job's only work style isn't the student's choice
}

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

# Words in a job title that aren't useful keywords for experience relevance
# (section 9). Numbers are always skipped.
JD_TITLE_STOPWORDS = [
    "the", "and", "of", "for", "in", "at", "a", "an", "to", "with",
    "summer", "winter", "spring", "fall", "intern", "internship", "program",
    "new", "york", "ny", "nyc", "full", "time", "part",
]
