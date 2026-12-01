// Generated from scoring_rules.py by tools/export_rules.py. Don't edit by hand.
window.SCORING_RULES = {
 "CORE_ACTION_VERBS": {
  "analysis_modeling": [
   "analyzed",
   "modeled",
   "forecasted",
   "projected",
   "appraised",
   "assessed",
   "evaluated",
   "quantified",
   "synthesized",
   "identified"
  ],
  "finance_accounting": [
   "audited",
   "reconciled",
   "allocated",
   "budgeted",
   "verified",
   "standardized",
   "consolidated"
  ],
  "building_creating": [
   "built",
   "designed",
   "developed",
   "engineered",
   "launched",
   "founded",
   "implemented",
   "pioneered"
  ],
  "leadership": [
   "led",
   "spearheaded",
   "directed",
   "orchestrated",
   "oversaw",
   "executed",
   "mentored"
  ],
  "impact_improvement": [
   "increased",
   "reduced",
   "saved",
   "generated",
   "accelerated",
   "maximized",
   "exceeded",
   "streamlined",
   "restructured",
   "transformed",
   "improved"
  ],
  "deals_clients_communication": [
   "negotiated",
   "secured",
   "pitched",
   "sourced",
   "presented",
   "advised",
   "recommended"
  ]
 },
 "MASTER_VERBS": [
  "accelerated",
  "accounted",
  "achieved",
  "acquired",
  "adapted",
  "adjusted",
  "administered",
  "advised",
  "advocated",
  "aligned",
  "allocated",
  "analyzed",
  "appraised",
  "approved",
  "arbitrated",
  "assessed",
  "assigned",
  "attained",
  "audited",
  "authored",
  "automated",
  "backtested",
  "balanced",
  "benchmarked",
  "boosted",
  "briefed",
  "budgeted",
  "built",
  "calculated",
  "capitalized",
  "centralized",
  "certified",
  "chaired",
  "clarified",
  "closed",
  "coached",
  "coded",
  "collaborated",
  "collected",
  "compiled",
  "completed",
  "complied",
  "computed",
  "conceptualized",
  "conducted",
  "consolidated",
  "consulted",
  "controlled",
  "converted",
  "coordinated",
  "corrected",
  "correlated",
  "counseled",
  "covered",
  "created",
  "cultivated",
  "customized",
  "decreased",
  "defined",
  "delegated",
  "delivered",
  "designed",
  "developed",
  "devised",
  "diagnosed",
  "digitized",
  "directed",
  "discovered",
  "distributed",
  "documented",
  "drafted",
  "earned",
  "edited",
  "educated",
  "engineered",
  "enhanced",
  "ensured",
  "established",
  "evaluated",
  "examined",
  "exceeded",
  "executed",
  "expanded",
  "expedited",
  "extrapolated",
  "facilitated",
  "financed",
  "forecasted",
  "forged",
  "formalized",
  "formulated",
  "fostered",
  "founded",
  "gained",
  "generated",
  "grew",
  "guided",
  "headed",
  "hedged",
  "hired",
  "identified",
  "implemented",
  "improved",
  "increased",
  "influenced",
  "initiated",
  "innovated",
  "inspected",
  "instituted",
  "integrated",
  "introduced",
  "inventoried",
  "investigated",
  "invoiced",
  "justified",
  "launched",
  "led",
  "maintained",
  "managed",
  "mapped",
  "maximized",
  "measured",
  "mentored",
  "merged",
  "migrated",
  "mobilized",
  "modeled",
  "modernized",
  "monitored",
  "navigated",
  "negotiated",
  "obtained",
  "onboarded",
  "operated",
  "orchestrated",
  "organized",
  "outlined",
  "outpaced",
  "outperformed",
  "overcame",
  "overhauled",
  "oversaw",
  "partnered",
  "performed",
  "persuaded",
  "pioneered",
  "pitched",
  "planned",
  "prepared",
  "presented",
  "priced",
  "prioritized",
  "processed",
  "produced",
  "programmed",
  "projected",
  "promoted",
  "proposed",
  "prospected",
  "provided",
  "published",
  "quantified",
  "recommended",
  "reconciled",
  "recorded",
  "recovered",
  "recruited",
  "redefined",
  "redesigned",
  "reduced",
  "refined",
  "reorganized",
  "reported",
  "represented",
  "researched",
  "resolved",
  "restructured",
  "retained",
  "revamped",
  "reviewed",
  "saved",
  "screened",
  "scrutinized",
  "secured",
  "signed",
  "simplified",
  "simulated",
  "solved",
  "sourced",
  "spearheaded",
  "standardized",
  "started",
  "streamlined",
  "strengthened",
  "stress-tested",
  "supervised",
  "surpassed",
  "surveyed",
  "sustained",
  "synthesized",
  "tested",
  "traced",
  "tracked",
  "traded",
  "trained",
  "transformed",
  "unified",
  "upgraded",
  "upsold",
  "valued",
  "verified",
  "visualized",
  "won",
  "wrote",
  "yielded"
 ],
 "WEAK_VERBS": [
  "responsible for",
  "helped",
  "assisted",
  "worked on",
  "participated",
  "utilized",
  "supported",
  "duties included"
 ],
 "WEAK_VERB_CREDIT": 0.5,
 "JD_EXTRA_VERBS_LIMIT": 10,
 "METRIC_PATTERNS": [
  "\\$\\s?\\d[\\d,]*(?:\\.\\d+)?(?:\\s?(?:[KkMmBb]{1,2}|thousand|million|billion)\\b)?",
  "\\b\\d+(?:\\.\\d+)?\\s?%",
  "\\b\\d+(?:\\.\\d+)?\\s?[xX]\\b",
  "\\b\\d+(?:\\.\\d+)?\\s?(?:-|–|—|to)\\s?\\d+(?:\\.\\d+)?\\b",
  "\\b\\d[\\d,]*(?:\\.\\d+)?\\b"
 ],
 "YEAR_PATTERN": "\\b(?:19[5-9]\\d|20[0-3]\\d)\\b",
 "FINANCE_SKILLS": [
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
  "variance analysis"
 ],
 "ACHIEVEMENT_SIGNALS": {
  "result_phrases": [
   "resulting in",
   "leading to",
   "which led to",
   "to reduce",
   "to increase",
   "to improve",
   "so that",
   "enabling"
  ],
  "outcome_verbs": [
   "increased",
   "reduced",
   "saved",
   "won",
   "grew",
   "cut",
   "exceeded",
   "secured",
   "generated",
   "improved"
  ],
  "recognition_words": [
   "awarded",
   "selected",
   "ranked",
   "promoted",
   "\\btop\\s+\\d+(?:\\.\\d+)?(?:\\s?%)?",
   "first place",
   "finalist",
   "recognized",
   "honored"
  ]
 },
 "FIRST_BULLETS_PER_ROLE": 2,
 "SKIM_BULLET_WEIGHT": 1.5,
 "OTHER_BULLET_WEIGHT": 1.0,
 "ROLE_POSITION_WEIGHTS": [
  1.5,
  1.25,
  1.0
 ],
 "FIRST_WORDS_TO_CHECK": 6,
 "EARLY_SIGNAL_BONUS": 0.25,
 "SKIM_CHECKLIST": [
  "name clearly at top",
  "most recent title and company clearly visible",
  "previous titles and companies clearly visible",
  "start/end dates for each role",
  "education section with school name",
  "clear section headers"
 ],
 "TITLE_KEYWORD_WEIGHT": 2.0,
 "BULLET_KEYWORD_WEIGHT": 1.0,
 "RELEVANCE_TOP_ROLES": 3,
 "MIN_SCORE": 1,
 "MAX_SCORE": 10,
 "PERCENT_TO_SCORE_DIVISOR": 10,
 "SKILL_SYNONYMS": {
  "excel": [
   "microsoft excel",
   "ms excel",
   "spreadsheets"
  ],
  "financial modeling": [
   "financial modelling",
   "financial model",
   "financial models",
   "three-statement model",
   "3-statement model"
  ],
  "dcf": [
   "discounted cash flow"
  ],
  "valuation": [
   "valuations",
   "comparable companies",
   "comps",
   "precedent transactions"
  ],
  "lbo": [
   "leveraged buyout",
   "leveraged buyouts"
  ],
  "m&a": [
   "mergers and acquisitions",
   "mergers & acquisitions"
  ],
  "financial statements": [
   "income statement",
   "balance sheet",
   "cash flow statement"
  ],
  "due diligence": [
   "diligence"
  ],
  "powerpoint": [
   "power point",
   "pitch deck",
   "pitch decks"
  ],
  "capital iq": [
   "capiq",
   "s&p capital iq"
  ],
  "vba": [
   "visual basic",
   "excel macros",
   "macros"
  ],
  "forecasting": [
   "forecast",
   "forecasts"
  ],
  "budgeting": [
   "budget",
   "budgets"
  ],
  "variance analysis": [
   "budget vs. actual",
   "budget vs actual"
  ]
 },
 "REQUIRED_MARKERS": [
  "required",
  "requirements",
  "must have",
  "must be",
  "qualifications",
  "minimum qualifications",
  "basic qualifications",
  "what you'll need",
  "what we're looking for"
 ],
 "PREFERRED_MARKERS": [
  "preferred",
  "a plus",
  "nice to have",
  "bonus",
  "ideally",
  "desired"
 ],
 "REQUIRED_SKILLS_MIN_PERCENT": 50,
 "CLASS_YEAR_PHRASES": [
  "class of",
  "graduating",
  "graduation",
  "graduate in",
  "expected to graduate",
  "degree by"
 ],
 "CLASS_STANDING_YEARS": {
  "rising senior": 1,
  "rising junior": 2,
  "rising sophomore": 3,
  "penultimate year": 1
 },
 "MAJORS": {
  "finance": [
   "finance"
  ],
  "economics": [
   "economics",
   "econ"
  ],
  "accounting": [
   "accounting"
  ],
  "business": [
   "business",
   "business administration"
  ],
  "mathematics": [
   "mathematics",
   "math",
   "applied math"
  ],
  "statistics": [
   "statistics"
  ],
  "computer science": [
   "computer science"
  ],
  "data science": [
   "data science"
  ],
  "engineering": [
   "engineering"
  ],
  "physics": [
   "physics"
  ]
 },
 "MAJOR_CONTEXT_WORDS": [
  "major",
  "majors",
  "degree",
  "bachelor",
  "bachelor's",
  "field of study",
  "concentration",
  "studying",
  "pursuing"
 ],
 "RELATED_FIELD_PHRASES": [
  "related field",
  "related major",
  "or related",
  "quantitative field",
  "quantitative discipline"
 ],
 "RELATED_MAJOR_CREDIT": 0.5,
 "ANY_MAJOR_PHRASES": [
  "all majors",
  "any major",
  "all academic backgrounds"
 ],
 "GPA_NEAR_MISS_MARGIN": 0.2,
 "GPA_NEAR_MISS_CREDIT": 0.5,
 "GPA_NOT_LISTED_CREDIT": 0.3,
 "CERTIFICATIONS": {
  "SIE": [
   "sie",
   "securities industry essentials"
  ],
  "Series 7": [
   "series 7"
  ],
  "Series 63": [
   "series 63"
  ],
  "Series 79": [
   "series 79"
  ],
  "CFA": [
   "cfa",
   "chartered financial analyst"
  ],
  "CPA": [
   "cpa",
   "certified public accountant"
  ],
  "Bloomberg Market Concepts": [
   "bloomberg market concepts",
   "bmc"
  ],
  "FMVA": [
   "fmva",
   "financial modeling & valuation analyst"
  ],
  "Wall Street Prep": [
   "wall street prep",
   "wsp"
  ],
  "Breaking Into Wall Street": [
   "breaking into wall street",
   "biws"
  ],
  "Microsoft Office Specialist": [
   "microsoft office specialist"
  ]
 },
 "FINANCE_INVOLVEMENT_SIGNALS": [
  "investment fund",
  "student investment",
  "student-managed",
  "investment club",
  "finance club",
  "finance society",
  "investment banking club",
  "finance association",
  "women in finance",
  "stock pitch",
  "case competition",
  "trading competition",
  "investment committee",
  "equity research club",
  "portfolio manager"
 ],
 "INVOLVEMENT_CREDIT_BY_COUNT": [
  0,
  60,
  100
 ],
 "SECTORS": {
  "technology, media & telecom": [
   "tmt",
   "technology",
   "media",
   "telecom",
   "software",
   "internet"
  ],
  "healthcare": [
   "healthcare",
   "health care",
   "biotech",
   "pharma",
   "pharmaceutical",
   "medical"
  ],
  "financial institutions": [
   "fig",
   "financial institutions",
   "banks",
   "insurance",
   "fintech"
  ],
  "real estate": [
   "real estate",
   "reit",
   "reits",
   "property"
  ],
  "energy & power": [
   "energy",
   "power",
   "oil",
   "gas",
   "renewables",
   "utilities"
  ],
  "industrials": [
   "industrials",
   "manufacturing",
   "aerospace",
   "transportation"
  ],
  "consumer & retail": [
   "consumer",
   "retail",
   "e-commerce"
  ],
  "fixed income & credit": [
   "fixed income",
   "credit",
   "bonds",
   "leveraged finance"
  ],
  "equities": [
   "equities",
   "equity capital markets",
   "ecm"
  ],
  "restructuring": [
   "restructuring",
   "distressed"
  ]
 },
 "CRITERIA_WEIGHTS": {
  "skills_match": 20,
  "experience_relevance": 15,
  "required_skills": 15,
  "class_year": 8,
  "major": 5,
  "gpa": 4,
  "sector_fit": 3,
  "certifications": 3,
  "finance_involvement": 7,
  "action_verbs": 7,
  "metrics": 6,
  "achievements": 7
 },
 "MATCH_TIERS": [
  [
   70,
   "Solid match"
  ],
  [
   30,
   "Potential match"
  ],
  [
   0,
   "Unlikely match"
  ]
 ],
 "DEALBREAKER_CAPS": {
  "sponsorship": 29,
  "required_skills": 69,
  "class_year": 69,
  "gpa": 69,
  "role_type": 69,
  "work_style": 69
 },
 "NO_SPONSORSHIP_PHRASES": [
  "unable to sponsor",
  "not able to sponsor",
  "will not sponsor",
  "does not sponsor",
  "cannot sponsor",
  "no sponsorship",
  "without sponsorship",
  "without the need for sponsorship",
  "without requiring sponsorship",
  "not provide sponsorship",
  "not offer sponsorship"
 ],
 "ROLE_TYPE_PHRASES": {
  "Internship": [
   "intern",
   "internship",
   "summer analyst",
   "summer associate",
   "co-op"
  ],
  "Full-time": [
   "full-time",
   "full time"
  ],
  "Part-time": [
   "part-time",
   "part time"
  ]
 },
 "WORK_STYLE_PHRASES": {
  "Remote": [
   "remote",
   "work from home"
  ],
  "Hybrid": [
   "hybrid"
  ],
  "On-site": [
   "on-site",
   "onsite",
   "in-office",
   "in office",
   "in-person",
   "in person"
  ]
 },
 "JD_TITLE_STOPWORDS": [
  "the",
  "and",
  "of",
  "for",
  "in",
  "at",
  "a",
  "an",
  "to",
  "with",
  "summer",
  "winter",
  "spring",
  "fall",
  "intern",
  "internship",
  "program",
  "new",
  "york",
  "ny",
  "nyc",
  "full",
  "time",
  "part"
 ]
};
