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
The total (0–100) becomes a label: Solid match, Potential match, or Unlikely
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
# Each bullet gets credit by how strongly it states a result (rebuilt Dec 5):
#
#   1.0  a quantified result: a result word (below) plus a number, or a
#        number with a direction (QUANTIFIED_RESULT_PATTERNS, e.g. "20% faster",
#        "by $2M", "from 5 to 12", "21% upside") even with no result word;
#   1.0  outside recognition (recognition_words, e.g. "won 1st place");
#   0.5  a result word with no number ("improved the reporting process");
#   0    a task only ("responsible for weekly reports").
#
# Numbers are found with METRIC_PATTERNS (section 5), years removed first.
# Plain scope numbers ("analyzed 40 companies") have no direction, so they
# don't count here; they count under Measurable results.
# Placeholder credits (Dec 5), Anna and Anthony to tune on the labeled pairs.
ACHIEVEMENT_CREDIT = {
    "quantified": 1.0,
    "recognition": 1.0,
    "unquantified": 0.5,
}

ACHIEVEMENT_SIGNALS = {
    # Phrases that link a task to its result.
    "result_phrases": [
        "resulting in", "leading to", "which led to", "to reduce",
        "to increase", "to improve", "so that", "enabling",
        # Finance results (added Dec 5).
        "adopted by", "added to the portfolio", "added to the fund",
        "approved by", "invested in by", "outperformed", "outperforming",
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
    # "from 5 to 12", "from $1m to $3m"
    r"\bfrom\s+\$?\d[\d,.]*\s*(?:%|k|m|b)?\s+to\s+\$?\d",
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
# tools, and everyday words like "options" or "duration"), so they don't make
# a café or tech job count as finance. They still count in skills match.
# Draft list (Dec 5), Anna and Anthony to review.
RELEVANCE_GENERIC_TERMS = [
    "excel", "powerpoint", "sql", "python", "tableau", "vba", "java",
    "javascript", "c++", "matlab", "sas", "r", "numpy", "pandas", "aws",
    "azure", "gcp", "jira", "agile", "salesforce", "crm", "snowflake", "dbt",
    "looker", "sap", "oracle", "workday", "apis", "netsuite", "quickbooks",
    "power bi", "alteryx", "accounting", "budgeting", "forecasting", "churn",
    "options", "duration", "guidance", "runway", "alpha", "absorption",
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
]

# Skills match (criterion 3) weights each skill by how the posting asks for it:
# score = weight of skills found / weight of all skills the posting names.
# A posting with no required/preferred headings marks every skill
# "mentioned", which works like an unweighted count.
# Placeholder values (Dec 5), Anna and Anthony to tune on the labeled pairs.
SKILL_IMPORTANCE_WEIGHTS = {"required": 3, "preferred": 2, "mentioned": 1}

# Required skills dealbreaker (since Dec 5): if even one skill on a required
# line is missing from the resume, the match is 0% (section 19).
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
# Rebuilt Dec 5.
#
# Step 1, dealbreakers (no weight, checked first). If any fails, the match is
# DEALBREAKER_SCORE, and the student sees exactly what failed plus the score
# they'd get if it were met:
#   - GPA below the posting's minimum, or no GPA on the resume (section 15)
#   - a required certification missing (section 16)
#   - a required skill missing, even one (section 12)
#   - graduation year not one the posting wants, or none on the resume (13)
#   - availability: the posting's term (e.g. "Summer 2028") isn't exactly the
#     start term the student picked; "As soon as possible" always passes
#   - the student needs sponsorship and the posting won't sponsor
#   - the job type or only work style isn't what the student picked
#   - a major listed under requirements that the resume doesn't have (14)
#
# Step 2, if every dealbreaker passes: the average of the criteria that apply,
# using these equal weights (20 points each, 100 in all).
CRITERIA_WEIGHTS = {
    "action_verbs": 20,          # criterion 1
    "metrics": 20,               # criterion 2 (shown as "Measurable results")
    "skills_match": 20,          # criterion 3 (sector fit folded in)
    "achievements": 20,          # criterion 4
    "experience_relevance": 20,  # criterion 5 (section 9)
}

# Labels, highest first: a score at or above the number gets that label.
# The 30 line decides who is told "unlikely", which is where false negatives
# happen, so we keep it low on purpose.
MATCH_TIERS = [
    (70, "Solid match"),
    (30, "Potential match"),
    (0, "Unlikely match"),
]

# Score when any dealbreaker fails.
DEALBREAKER_SCORE = 0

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
        "duration": ["modified duration"],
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
        "duration": ["modified duration"],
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
