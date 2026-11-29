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
