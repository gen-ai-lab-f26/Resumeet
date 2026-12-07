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
 "STRONG_VERBS": [
  "accelerated",
  "acquired",
  "advised",
  "allocated",
  "analyzed",
  "appraised",
  "assessed",
  "audited",
  "authored",
  "automated",
  "backtested",
  "benchmarked",
  "boosted",
  "briefed",
  "budgeted",
  "built",
  "capitalized",
  "centralized",
  "chaired",
  "championed",
  "closed",
  "co-founded",
  "co-led",
  "coded",
  "conceptualized",
  "consolidated",
  "converted",
  "correlated",
  "covered",
  "cultivated",
  "customized",
  "decreased",
  "designed",
  "developed",
  "devised",
  "diagnosed",
  "digitized",
  "diligenced",
  "directed",
  "discovered",
  "drafted",
  "drove",
  "earned",
  "engineered",
  "enhanced",
  "evaluated",
  "exceeded",
  "executed",
  "expanded",
  "expedited",
  "extrapolated",
  "financed",
  "forecasted",
  "forged",
  "formalized",
  "formulated",
  "founded",
  "generated",
  "grew",
  "headed",
  "hedged",
  "identified",
  "implemented",
  "improved",
  "increased",
  "initiated",
  "innovated",
  "instituted",
  "integrated",
  "introduced",
  "investigated",
  "launched",
  "led",
  "mapped",
  "maximized",
  "mentored",
  "merged",
  "migrated",
  "mobilized",
  "modeled",
  "modernized",
  "negotiated",
  "optimized",
  "orchestrated",
  "originated",
  "outpaced",
  "outperformed",
  "overhauled",
  "oversaw",
  "persuaded",
  "pioneered",
  "pitched",
  "presented",
  "priced",
  "programmed",
  "projected",
  "promoted",
  "prospected",
  "published",
  "quantified",
  "raised",
  "rebalanced",
  "recommended",
  "reconciled",
  "recovered",
  "recruited",
  "redefined",
  "redesigned",
  "reduced",
  "refined",
  "reorganized",
  "researched",
  "resolved",
  "restructured",
  "retained",
  "revamped",
  "revitalized",
  "saved",
  "scaled",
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
  "streamlined",
  "strengthened",
  "stress-tested",
  "structured",
  "supervised",
  "surpassed",
  "syndicated",
  "synthesized",
  "traded",
  "transformed",
  "underwrote",
  "unified",
  "upgraded",
  "upsold",
  "valued",
  "verified",
  "visualized",
  "won",
  "yielded"
 ],
 "NEUTRAL_VERBS": [
  "accounted",
  "achieved",
  "adapted",
  "adjusted",
  "administered",
  "advocated",
  "aligned",
  "approved",
  "arbitrated",
  "assigned",
  "attained",
  "balanced",
  "calculated",
  "certified",
  "clarified",
  "coached",
  "collaborated",
  "collected",
  "compiled",
  "completed",
  "complied",
  "computed",
  "conducted",
  "consulted",
  "controlled",
  "coordinated",
  "corrected",
  "counseled",
  "created",
  "defined",
  "delegated",
  "delivered",
  "distributed",
  "documented",
  "edited",
  "educated",
  "ensured",
  "established",
  "examined",
  "facilitated",
  "fostered",
  "gained",
  "guided",
  "hired",
  "influenced",
  "inspected",
  "inventoried",
  "invoiced",
  "justified",
  "maintained",
  "managed",
  "measured",
  "monitored",
  "navigated",
  "obtained",
  "onboarded",
  "operated",
  "organized",
  "outlined",
  "overcame",
  "partnered",
  "performed",
  "planned",
  "prepared",
  "prioritized",
  "processed",
  "produced",
  "proposed",
  "provided",
  "recorded",
  "reported",
  "represented",
  "reviewed",
  "surveyed",
  "sustained",
  "tested",
  "traced",
  "tracked",
  "trained",
  "wrote"
 ],
 "NEUTRAL_VERB_CREDIT": 0.75,
 "WEAK_VERBS": [
  "responsible for",
  "helped",
  "assisted",
  "worked on",
  "participated",
  "utilized",
  "supported",
  "duties included",
  "did",
  "made",
  "used",
  "got",
  "had",
  "took",
  "gave",
  "kept",
  "attended",
  "learned",
  "tasked",
  "worked",
  "started",
  "handled"
 ],
 "WEAK_VERB_CREDIT": 0.5,
 "REPEATED_VERB_PENALTY": 0.25,
 "LEADERSHIP_VERBS": [
  "led",
  "spearheaded",
  "directed",
  "oversaw",
  "orchestrated"
 ],
 "LEADERSHIP_BLOCKED_OPENERS": [
  "helped",
  "assisted",
  "supported"
 ],
 "IRREGULAR_VERBS": {
  "build": "built",
  "lead": "led",
  "drive": "drove",
  "grow": "grew",
  "write": "wrote",
  "underwrite": "underwrote",
  "win": "won",
  "oversee": "oversaw",
  "co-lead": "co-led",
  "sell": "sold",
  "buy": "bought",
  "teach": "taught",
  "run": "ran",
  "make": "made",
  "take": "took",
  "give": "gave",
  "get": "got",
  "keep": "kept",
  "do": "did",
  "have": "had",
  "draw": "drew",
  "seek": "sought"
 },
 "JD_EXTRA_VERBS_LIMIT": 10,
 "JD_VERB_LEADS": [
  "will",
  "you'll",
  "to",
  "responsible for",
  "help"
 ],
 "JD_VERB_STOPWORDS": [
  "a",
  "an",
  "the",
  "we",
  "our",
  "you",
  "your",
  "this",
  "these",
  "that",
  "all",
  "other",
  "at",
  "in",
  "on",
  "for",
  "with",
  "as",
  "or",
  "and",
  "of",
  "be",
  "is",
  "are",
  "have",
  "has",
  "work",
  "join",
  "apply",
  "learn",
  "help",
  "support",
  "assist",
  "ensure",
  "include",
  "includes",
  "including",
  "receive",
  "become",
  "gain",
  "meet",
  "start",
  "begin",
  "continue",
  "strong",
  "excellent",
  "exceptional",
  "outstanding",
  "ability",
  "experience",
  "knowledge",
  "proficiency",
  "proficient",
  "familiarity",
  "interest",
  "demonstrated",
  "bachelor",
  "bachelors",
  "currently",
  "must",
  "minimum",
  "preferred",
  "required",
  "requirements",
  "qualifications",
  "responsibilities",
  "candidates",
  "students",
  "applicants",
  "high",
  "solid",
  "prior",
  "previous",
  "basic",
  "advanced",
  "superior",
  "effective",
  "attention",
  "detail",
  "self",
  "team",
  "intellectual",
  "genuine",
  "able",
  "willing",
  "eligible",
  "who",
  "what",
  "about",
  "location",
  "salary",
  "pay",
  "compensation",
  "benefits",
  "summer",
  "full-time",
  "part-time",
  "internship",
  "analyst",
  "analysts",
  "new",
  "york",
  "please",
  "us",
  "if",
  "any",
  "each",
  "both",
  "provide",
  "grow",
  "get",
  "take",
  "make",
  "do",
  "use",
  "develop",
  "word",
  "year",
  "not",
  "find",
  "relevant",
  "fast",
  "gpa",
  "resume",
  "microsoft",
  "train",
  "excel",
  "minimum",
  "proven",
  "prefer"
 ],
 "VERB_SUGGESTIONS": {
  "modeling_valuation": {
   "words": [
    "model",
    "models",
    "dcf",
    "lbo",
    "valuation",
    "comps",
    "comparable",
    "forecast",
    "projections",
    "merger model",
    "sensitivity",
    "wacc",
    "irr",
    "three-statement"
   ],
   "verbs": [
    "built",
    "modeled",
    "valued",
    "forecasted",
    "benchmarked",
    "projected"
   ]
  },
  "research_analysis": {
   "words": [
    "research",
    "analysis",
    "industry",
    "market",
    "markets",
    "companies",
    "sector",
    "data",
    "trends",
    "filings",
    "earnings",
    "competitors",
    "comps",
    "comparables"
   ],
   "verbs": [
    "analyzed",
    "researched",
    "evaluated",
    "assessed",
    "benchmarked",
    "synthesized"
   ]
  },
  "investing_trading": {
   "words": [
    "portfolio",
    "stock",
    "stocks",
    "equity",
    "equities",
    "position",
    "positions",
    "trade",
    "trades",
    "trading",
    "fund",
    "investment",
    "investments",
    "thesis",
    "options",
    "bonds",
    "securities"
   ],
   "verbs": [
    "pitched",
    "allocated",
    "traded",
    "rebalanced",
    "hedged",
    "recommended"
   ]
  },
  "clients_deals": {
   "words": [
    "client",
    "clients",
    "deal",
    "deals",
    "pitch",
    "pitches",
    "pitch book",
    "pitchbook",
    "transaction",
    "transactions",
    "m&a",
    "acquisition",
    "acquisitions",
    "due diligence",
    "buyers",
    "target",
    "targets",
    "ipo",
    "financing",
    "loan",
    "loans",
    "credit",
    "cim",
    "teaser"
   ],
   "verbs": [
    "pitched",
    "advised",
    "executed",
    "sourced",
    "negotiated",
    "diligenced",
    "structured",
    "underwrote"
   ]
  },
  "presenting_writing": {
   "words": [
    "presentation",
    "presentations",
    "deck",
    "decks",
    "memo",
    "memos",
    "committee",
    "slides",
    "newsletter",
    "article",
    "management"
   ],
   "verbs": [
    "presented",
    "drafted",
    "authored",
    "briefed",
    "pitched",
    "advised"
   ]
  },
  "leading_organizing": {
   "words": [
    "team",
    "members",
    "club",
    "event",
    "events",
    "chapter",
    "students",
    "volunteers",
    "organization",
    "board",
    "workshop",
    "workshops",
    "conference"
   ],
   "verbs": [
    "led",
    "directed",
    "mentored",
    "recruited",
    "chaired",
    "spearheaded"
   ]
  },
  "process_efficiency": {
   "words": [
    "process",
    "processes",
    "workflow",
    "report",
    "reports",
    "reporting",
    "template",
    "templates",
    "system",
    "operations",
    "procedure",
    "schedule",
    "database",
    "tracker"
   ],
   "verbs": [
    "streamlined",
    "automated",
    "standardized",
    "redesigned",
    "simplified",
    "overhauled"
   ]
  },
  "accounting_budgeting": {
   "words": [
    "budget",
    "budgets",
    "expenses",
    "ledger",
    "invoice",
    "invoices",
    "reconciliation",
    "accounts",
    "audit",
    "payroll",
    "journal entries",
    "financial statements",
    "tax"
   ],
   "verbs": [
    "reconciled",
    "audited",
    "budgeted",
    "forecasted",
    "consolidated",
    "verified"
   ]
  },
  "sales_fundraising": {
   "words": [
    "sales",
    "customers",
    "clients",
    "sponsors",
    "sponsorships",
    "donors",
    "fundraising",
    "revenue",
    "partnerships",
    "leads",
    "outreach"
   ],
   "verbs": [
    "secured",
    "generated",
    "negotiated",
    "raised",
    "sourced",
    "cultivated"
   ]
  },
  "tech_data": {
   "words": [
    "python",
    "sql",
    "vba",
    "code",
    "script",
    "scripts",
    "dashboard",
    "dashboards",
    "tableau",
    "power bi",
    "algorithm",
    "backtest",
    "app",
    "website",
    "machine learning"
   ],
   "verbs": [
    "built",
    "automated",
    "coded",
    "developed",
    "engineered",
    "visualized"
   ]
  }
 },
 "VERB_SUGGESTIONS_GENERAL": [
  "built",
  "analyzed",
  "developed",
  "improved",
  "launched",
  "designed",
  "led",
  "identified"
 ],
 "VERB_SUGGESTIONS_PER_BULLET": 5,
 "ROLE_VERBS": {
  "Investment banking": [
   "modeled",
   "valued",
   "executed",
   "pitched",
   "diligenced",
   "structured",
   "drafted",
   "benchmarked"
  ],
  "Sales & trading": [
   "traded",
   "priced",
   "hedged",
   "executed",
   "covered",
   "pitched",
   "rebalanced",
   "quantified"
  ],
  "Asset management": [
   "allocated",
   "rebalanced",
   "researched",
   "screened",
   "benchmarked",
   "recommended",
   "evaluated",
   "valued"
  ],
  "Private equity": [
   "sourced",
   "diligenced",
   "modeled",
   "valued",
   "structured",
   "screened",
   "underwrote",
   "evaluated"
  ],
  "Venture capital": [
   "sourced",
   "screened",
   "evaluated",
   "diligenced",
   "researched",
   "pitched",
   "advised",
   "mapped"
  ],
  "Hedge funds": [
   "backtested",
   "traded",
   "hedged",
   "modeled",
   "pitched",
   "quantified",
   "researched",
   "stress-tested"
  ],
  "Equity research": [
   "researched",
   "forecasted",
   "modeled",
   "valued",
   "authored",
   "published",
   "benchmarked",
   "recommended"
  ],
  "Corporate finance": [
   "forecasted",
   "budgeted",
   "modeled",
   "consolidated",
   "reconciled",
   "streamlined",
   "presented",
   "evaluated"
  ],
  "Wealth management": [
   "advised",
   "allocated",
   "rebalanced",
   "prospected",
   "upsold",
   "retained",
   "cultivated",
   "presented"
  ],
  "Commercial banking": [
   "underwrote",
   "originated",
   "structured",
   "assessed",
   "evaluated",
   "screened",
   "negotiated",
   "secured"
  ],
  "Risk & compliance": [
   "assessed",
   "audited",
   "scrutinized",
   "stress-tested",
   "investigated",
   "verified",
   "standardized",
   "diagnosed"
  ],
  "Fintech": [
   "built",
   "automated",
   "launched",
   "engineered",
   "scaled",
   "optimized",
   "developed",
   "analyzed"
  ],
  "Real estate finance": [
   "underwrote",
   "valued",
   "modeled",
   "sourced",
   "negotiated",
   "structured",
   "appraised",
   "diligenced"
  ]
 },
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
 "ACHIEVEMENT_CREDIT": {
  "quantified": 1.0,
  "recognition": 1.0,
  "outcome": 0.75,
  "scope": 0.5
 },
 "ACHIEVEMENT_SIGNALS": {
  "result_phrases": [
   "resulting in",
   "leading to",
   "which led to",
   "to reduce",
   "to increase",
   "to improve",
   "so that",
   "enabling",
   "adopted by",
   "added to the portfolio",
   "added to the fund",
   "approved by",
   "invested in by",
   "outperformed",
   "outperforming",
   "added to the club's portfolio",
   "added to the club’s portfolio",
   "added to the club portfolio",
   "added to our portfolio",
   "added to its portfolio",
   "added to the team's portfolio",
   "added to the team’s portfolio"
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
   "improved",
   "boosted",
   "doubled",
   "tripled",
   "raised",
   "drove",
   "achieved",
   "delivered",
   "accelerated",
   "expanded",
   "lowered",
   "decreased",
   "eliminated",
   "outperformed",
   "beat",
   "closed",
   "earned",
   "captured",
   "returned"
  ],
  "creation_verbs": [
   "founded",
   "co-founded",
   "cofounded",
   "launched",
   "established",
   "introduced",
   "published",
   "pioneered",
   "instituted",
   "started",
   "signed",
   "landed",
   "originated",
   "rolled out",
   "went live"
  ],
  "delivery_phrases": [
   ",\\s*(?:supporting|informing|contributing to|shaping)\\b",
   "used by",
   "used in",
   "\\b(?:presented|pitched|delivered)\\b[^,;.]{0,40}?\\bto\\b",
   "chosen by",
   "implemented by",
   "put into production",
   "featured in",
   "\\b(?:organized|hosted|ran|planned|executed)\\s+\\d"
  ],
  "scope_openers": [
   "led",
   "co-led",
   "spearheaded",
   "directed",
   "oversaw",
   "orchestrated",
   "managed",
   "supervised",
   "headed",
   "chaired",
   "captained",
   "owned"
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
   "honored",
   "\\b(?:1st|2nd|3rd|second|third)\\s+place",
   "winner",
   "winning",
   "champion",
   "semifinalist",
   "semi-finalist",
   "award",
   "scholarship"
  ]
 },
 "QUANTIFIED_RESULT_PATTERNS": [
  "\\d[\\d,.]*\\s*(?:%|percent|x|k|m|mm|bn|b)?\\s*(?:faster|quicker|higher|lower|more|fewer|less|greater|better|cheaper|shorter|increase|decrease|reduction|growth|improvement|savings|uplift|return)\\b",
  "\\bby\\s+(?:\\$\\s?\\d[\\d,.]*\\s*(?:k|m|mm|bn|b|million|billion)?|\\d[\\d,.]*\\s*(?:%|percent|x|bps|basis points))",
  "\\bfrom\\s+\\$?\\d[\\d,.]*\\s*(?:%|k|m|b|[a-z]+)?\\s+to\\s+\\$?\\d",
  "\\b(?:saving|savings of|growth of|increase of|reduction of|decrease of|return of)\\s+\\$?\\d",
  "\\$\\s?\\d[\\d,.]*\\s*(?:k|m|mm|bn|b|million|billion)?\\s+(?:in|of)\\s+(?:savings|cost savings|revenue|profit|sales|funding|capital|new business|aum)",
  "\\d[\\d,.]*\\s*%\\)?\\s*(?:upside|downside|irr|return|returns|alpha|yield)\\b",
  "\\(\\s*[-+]\\s?\\d[\\d,.]*\\s*%\\s*\\)"
 ],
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
 "RELEVANCE_LEVEL_SCORES": {
  "direct": 100,
  "related": 70,
  "some": 40,
  "none": 0
 },
 "RELEVANCE_EXTRA_ENTRY_BONUS": 10,
 "RELATED_TITLE_TERMS": 1,
 "RELATED_BULLET_TERMS": 2,
 "RELEVANCE_GENERIC_TERMS": [
  "excel",
  "powerpoint",
  "sql",
  "python",
  "tableau",
  "vba",
  "java",
  "javascript",
  "c++",
  "matlab",
  "sas",
  "r",
  "numpy",
  "pandas",
  "aws",
  "azure",
  "gcp",
  "jira",
  "agile",
  "salesforce",
  "crm",
  "snowflake",
  "dbt",
  "looker",
  "sap",
  "oracle",
  "workday",
  "apis",
  "netsuite",
  "quickbooks",
  "power bi",
  "alteryx",
  "accounting",
  "budgeting",
  "forecasting",
  "churn",
  "options",
  "bond duration",
  "guidance",
  "runway",
  "alpha",
  "absorption",
  "affinity",
  "catalysts",
  "trusts",
  "repo",
  "vesting",
  "dilution",
  "appraisal",
  "suitability",
  "futures",
  "swift",
  "payments",
  "esg",
  "gdpr",
  "blockchain",
  "stripe"
 ],
 "ROLE_TITLE_KEYWORDS": {
  "investment banking": [
   "investment banking",
   "investment bank",
   "ib analyst",
   "ib intern"
  ],
  "private equity": [
   "private equity",
   "pe analyst",
   "pe intern"
  ],
  "venture capital": [
   "venture capital",
   "vc analyst",
   "vc intern"
  ],
  "equity research": [
   "equity research"
  ],
  "sales & trading": [
   "sales & trading",
   "sales and trading",
   "s&t",
   "trading",
   "trader"
  ],
  "capital markets": [
   "capital markets",
   "ecm",
   "dcm"
  ],
  "m&a": [
   "m&a",
   "mergers and acquisitions",
   "mergers & acquisitions"
  ],
  "leveraged finance": [
   "leveraged finance",
   "levfin"
  ],
  "restructuring": [
   "restructuring"
  ],
  "asset management": [
   "asset management",
   "investment management",
   "portfolio management"
  ],
  "wealth management": [
   "wealth management",
   "private wealth",
   "private banking",
   "financial advisor"
  ],
  "hedge fund": [
   "hedge fund"
  ],
  "corporate finance": [
   "corporate finance",
   "fp&a",
   "financial planning"
  ],
  "real estate": [
   "real estate",
   "reit"
  ],
  "credit": [
   "credit analyst",
   "credit research",
   "private credit"
  ],
  "risk": [
   "risk management",
   "risk analyst"
  ],
  "commercial banking": [
   "commercial banking",
   "commercial bank",
   "corporate banking",
   "commercial lending"
  ],
  "fintech": [
   "fintech",
   "financial technology",
   "payments"
  ]
 },
 "PAST_TITLE_MARKERS": [
  "prior experience",
  "previous experience",
  "experience in",
  "experience as",
  "background in",
  "prior internship",
  "previous internship",
  "internship experience"
 ],
 "FINANCE_NAME_ROOTS": [
  "invest",
  "ventur",
  "capital",
  "fund",
  "equit",
  "credit",
  "distress",
  "securit",
  "market",
  "trad",
  "asset",
  "wealth",
  "financ",
  "bank",
  "portfolio",
  "valuat",
  "deal",
  "treasur",
  "fintech",
  "quant",
  "hedge",
  "acquisition"
 ],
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
   "precedent transactions",
   "dcf",
   "discounted cash flow"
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
 "RELATED_SKILL_CREDIT": 0.5,
 "RELATED_SKILL_GROUPS": [
  [
   "data analysis",
   "data analytics",
   "data mining",
   "web scraping",
   "data collection",
   "data cleaning",
   "data wrangling"
  ],
  [
   "sql",
   "snowflake",
   "bigquery",
   "mysql",
   "postgresql",
   "databases"
  ],
  [
   "python",
   "matlab",
   "stata",
   "vba",
   "java",
   "c++"
  ],
  [
   "tableau",
   "power bi",
   "looker",
   "data visualization",
   "dashboards"
  ],
  [
   "excel",
   "google sheets"
  ],
  [
   "powerpoint",
   "google slides",
   "pitch materials"
  ],
  [
   "bloomberg",
   "capital iq",
   "factset",
   "pitchbook",
   "refinitiv"
  ],
  [
   "accounting",
   "financial statements",
   "gaap",
   "ifrs",
   "financial reporting",
   "bookkeeping"
  ],
  [
   "financial modeling",
   "three-statement model",
   "merger model",
   "lbo"
  ],
  [
   "valuation",
   "dcf",
   "comparable company analysis",
   "precedent transactions"
  ],
  [
   "kyc",
   "aml",
   "sanctions screening",
   "transaction monitoring",
   "bank secrecy act",
   "enhanced due diligence"
  ],
  [
   "internal controls",
   "internal audit",
   "sox",
   "key risk indicators"
  ],
  [
   "fp&a",
   "forecasting",
   "budgeting",
   "variance analysis"
  ],
  [
   "credit analysis",
   "underwriting",
   "credit metrics"
  ],
  [
   "payments",
   "ach",
   "swift",
   "wire transfers"
  ],
  [
   "machine learning",
   "statistics",
   "regression",
   "data science"
  ],
  [
   "equity research",
   "stock pitch",
   "investment thesis"
  ]
 ],
 "REQUIRED_MARKERS": [
  "required",
  "requirements",
  "must have",
  "must be",
  "minimum qualifications",
  "basic qualifications",
  "what you'll need",
  "what we're looking for"
 ],
 "PREFERRED_MARKERS": [
  "preferred",
  "preferably",
  "a plus",
  "nice to have",
  "bonus",
  "ideally",
  "desired",
  "nice to haves",
  "nice-to-have",
  "nice-to-haves",
  "good to have",
  "pluses",
  "sets you apart",
  "set you apart",
  "stand out",
  "optional",
  "helpful",
  "not required",
  "isn't required",
  "isn’t required",
  "aren't required",
  "aren’t required",
  "not necessary",
  "not a requirement"
 ],
 "INTEREST_MARKERS": [
  "interest in",
  "interested in",
  "passion for",
  "curiosity about"
 ],
 "SKILL_IMPORTANCE_WEIGHTS": {
  "required": 3,
  "preferred": 2,
  "mentioned": 1
 },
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
 "GRAD_SEASON_MONTHS": {
  "spring": [
   1,
   6
  ],
  "summer": [
   6,
   8
  ],
  "fall": [
   9,
   12
  ],
  "autumn": [
   9,
   12
  ]
 },
 "GRAD_OPEN_ENDED": [
  "or later",
  "and later",
  "or after",
  "and after",
  "or beyond"
 ],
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
 "ANY_MAJOR_PHRASES": [
  "all majors",
  "any major",
  "all academic backgrounds"
 ],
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
 "SECTORS": {
  "technology, media & telecom": [
   "tmt",
   "technology, media",
   "technology group",
   "technology investment banking",
   "telecom",
   "media & telecom",
   "software companies",
   "internet companies"
  ],
  "healthcare": [
   "healthcare",
   "health care",
   "biotech",
   "pharma",
   "pharmaceutical",
   "medical device",
   "medtech"
  ],
  "financial institutions": [
   "fig",
   "financial institutions group",
   "financial institutions",
   "insurance companies",
   "insurers",
   "banks"
  ],
  "real estate": [
   "real estate",
   "reit",
   "reits"
  ],
  "energy & power": [
   "energy",
   "power & utilities",
   "power and utilities",
   "oil",
   "natural gas",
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
   "consumer & retail",
   "consumer and retail",
   "consumer products",
   "consumer goods",
   "retail",
   "e-commerce"
  ],
  "fixed income & credit": [
   "fixed income",
   "credit markets",
   "credit research",
   "credit trading",
   "private credit",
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
 "SECTOR_SKIP_LINE_MARKERS": [
  "benefit",
  "insurance plan",
  "medical, dental",
  "dental",
  "401(k)",
  "401k",
  "paid time off",
  "pto",
  "parental leave",
  "wellness",
  "perks",
  "equal opportunity",
  "equal employment",
  "reasonable accommodation",
  "compensation range",
  "salary range",
  "pay range"
 ],
 "CRITERIA_WEIGHTS": {
  "action_verbs": 15,
  "metrics": 15,
  "skills_match": 25,
  "achievements": 20,
  "experience_relevance": 25
 },
 "MATCH_TIERS": [
  [
   70,
   "It's a match"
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
 "DEALBREAKER_SCORE": 0,
 "FLAG_NOT_DEALBREAKER": [
  "gpa",
  "certifications",
  "required_skills",
  "class_year",
  "availability",
  "sponsorship",
  "role_type",
  "work_style",
  "major"
 ],
 "CHECK_FIRST_LABEL": "Check first",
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
 ],
 "POSTING_SKILLS_SHARE": 0.9,
 "WORD_BANK_SHARE": 0.1,
 "WORD_BANK_FULL_CREDIT_AT": 10,
 "ROLE_AREA_TO_BANK": {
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
  "real estate": "real estate finance"
 },
 "INTEREST_TO_BANK": {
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
  "Real estate finance": "real estate finance"
 },
 "ROLE_SKILL_BANKS": {
  "investment banking": {
   "financial modeling": [
    "financial model",
    "financial models"
   ],
   "three-statement model": [
    "3-statement model",
    "three statement model",
    "three-statement modeling"
   ],
   "dcf": [
    "discounted cash flow"
   ],
   "comparable company analysis": [
    "trading comps",
    "comparable companies",
    "comps"
   ],
   "precedent transactions": [
    "precedent transaction analysis",
    "transaction comps"
   ],
   "lbo": [
    "leveraged buyout",
    "lbo model"
   ],
   "merger model": [
    "accretion/dilution",
    "accretion dilution",
    "accretion-dilution"
   ],
   "sum-of-the-parts": [
    "sum of the parts",
    "sotp"
   ],
   "sensitivity analysis": [
    "sensitivity tables"
   ],
   "scenario analysis": [],
   "wacc": [
    "weighted average cost of capital"
   ],
   "terminal value": [],
   "enterprise value": [
    "ev/ebitda"
   ],
   "ebitda": [],
   "free cash flow": [
    "unlevered free cash flow",
    "fcf"
   ],
   "working capital": [],
   "capital structure": [],
   "debt schedule": [],
   "irr": [
    "internal rate of return"
   ],
   "moic": [],
   "football field": [],
   "synergy analysis": [
    "synergies"
   ],
   "purchase price allocation": [],
   "net debt": [],
   "credit metrics": [
    "leverage ratio"
   ],
   "dividend discount model": [
    "ddm"
   ],
   "pitch materials": [
    "pitch book",
    "pitch books",
    "pitch deck",
    "pitch decks"
   ],
   "confidential information memorandum": [
    "cim",
    "cims"
   ],
   "teaser": [
    "teasers"
   ],
   "management presentation": [],
   "buyer list": [
    "buyers list"
   ],
   "data room": [
    "virtual data room",
    "vdr"
   ],
   "due diligence": [
    "diligence"
   ],
   "fairness opinion": [],
   "m&a": [
    "mergers and acquisitions",
    "mergers & acquisitions"
   ],
   "ipo": [
    "initial public offering"
   ],
   "follow-on offering": [],
   "equity capital markets": [
    "ecm"
   ],
   "debt capital markets": [
    "dcm"
   ],
   "leveraged finance": [],
   "high yield": [
    "high-yield bonds"
   ],
   "restructuring": [],
   "spin-off": [
    "spinoff"
   ],
   "roadshow": [],
   "bookbuilding": [
    "book building"
   ],
   "underwriting": [],
   "credit analysis": [],
   "financial statements": [
    "income statement",
    "balance sheet",
    "cash flow statement"
   ],
   "accounting": [],
   "gaap": [],
   "ifrs": [],
   "sec filings": [
    "10-k",
    "10-q",
    "8-k"
   ],
   "excel": [
    "microsoft excel"
   ],
   "powerpoint": [],
   "vba": [],
   "capital iq": [
    "capiq",
    "s&p capital iq"
   ],
   "factset": [],
   "bloomberg": [
    "bloomberg terminal"
   ],
   "pitchbook": [],
   "dealogic": [],
   "refinitiv": [
    "thomson reuters eikon",
    "lseg workspace"
   ]
  },
  "sales & trading": {
   "fixed income": [],
   "equities": [],
   "derivatives": [],
   "options": [
    "options trading"
   ],
   "futures": [],
   "forwards": [],
   "swaps": [
    "interest rate swaps"
   ],
   "credit default swaps": [
    "cds"
   ],
   "swaptions": [],
   "caps and floors": [],
   "fx": [
    "foreign exchange"
   ],
   "commodities": [],
   "rates trading": [],
   "treasuries": [
    "us treasuries",
    "treasury bonds"
   ],
   "corporate bonds": [],
   "municipal bonds": [
    "munis"
   ],
   "mortgage-backed securities": [
    "mbs"
   ],
   "asset-backed securities": [],
   "structured products": [],
   "convertible bonds": [
    "convertibles"
   ],
   "etfs": [
    "etf",
    "exchange-traded funds"
   ],
   "option greeks": [
    "greeks"
   ],
   "delta hedging": [],
   "black-scholes": [
    "black scholes"
   ],
   "binomial model": [
    "binomial tree",
    "binomial trees"
   ],
   "monte carlo simulation": [
    "monte carlo"
   ],
   "implied volatility": [
    "volatility surface",
    "vol surface"
   ],
   "volatility trading": [],
   "bond duration": [
    "modified duration",
    "macaulay duration",
    "effective duration",
    "key rate duration",
    "portfolio duration",
    "duration risk",
    "duration and convexity",
    "duration management"
   ],
   "convexity": [],
   "yield curve": [],
   "bond pricing": [],
   "dv01": [
    "pv01"
   ],
   "relative value": [],
   "market making": [],
   "market microstructure": [],
   "algorithmic trading": [
    "algo trading"
   ],
   "electronic trading": [],
   "p&l attribution": [
    "pnl attribution"
   ],
   "value at risk": [
    "var"
   ],
   "stress testing": [],
   "hedging": [],
   "arbitrage": [],
   "repo": [
    "repurchase agreements"
   ],
   "securities lending": [],
   "prime brokerage": [],
   "macroeconomics": [
    "macro analysis",
    "macroeconomic analysis"
   ],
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
   "excel": [
    "microsoft excel"
   ],
   "bloomberg": [
    "bloomberg terminal"
   ],
   "tradeweb": [],
   "series 7": [],
   "series 63": [],
   "series 57": []
  },
  "asset management": {
   "portfolio construction": [],
   "portfolio management": [],
   "asset allocation": [
    "strategic asset allocation",
    "tactical asset allocation"
   ],
   "performance attribution": [
    "brinson attribution",
    "attribution analysis"
   ],
   "performance measurement": [],
   "tracking error": [],
   "information ratio": [],
   "sharpe ratio": [],
   "sortino ratio": [],
   "alpha": [],
   "factor investing": [
    "factor models",
    "factor analysis",
    "factor exposure"
   ],
   "risk-adjusted returns": [],
   "benchmarking": [
    "benchmark analysis"
   ],
   "gips": [],
   "modern portfolio theory": [
    "mean-variance optimization",
    "efficient frontier"
   ],
   "capm": [],
   "fixed income analysis": [],
   "credit research": [],
   "equity research": [],
   "fundamental analysis": [],
   "security selection": [],
   "due diligence": [
    "diligence"
   ],
   "manager research": [
    "manager selection"
   ],
   "esg": [
    "esg integration",
    "sustainable investing"
   ],
   "etfs": [
    "etf",
    "exchange-traded funds"
   ],
   "mutual funds": [],
   "separately managed accounts": [],
   "alternative investments": [
    "alternatives"
   ],
   "liability-driven investing": [
    "ldi"
   ],
   "multi-asset": [],
   "rebalancing": [],
   "currency hedging": [],
   "bond duration": [
    "modified duration",
    "macaulay duration",
    "effective duration",
    "key rate duration",
    "portfolio duration",
    "duration risk",
    "duration and convexity",
    "duration management"
   ],
   "yield curve": [],
   "quantitative analysis": [],
   "backtesting": [],
   "monte carlo simulation": [
    "monte carlo"
   ],
   "scenario analysis": [],
   "stress testing": [],
   "drawdown analysis": [],
   "value at risk": [
    "var"
   ],
   "dcf": [
    "discounted cash flow"
   ],
   "valuation": [
    "valuations"
   ],
   "financial modeling": [
    "financial model",
    "financial models"
   ],
   "three-statement model": [
    "3-statement model",
    "three statement model"
   ],
   "comparable company analysis": [
    "trading comps",
    "comparable companies",
    "comps"
   ],
   "investment memo": [
    "investment memos"
   ],
   "macroeconomics": [
    "macro analysis",
    "macroeconomic analysis"
   ],
   "bloomberg": [
    "bloomberg terminal"
   ],
   "factset": [],
   "morningstar direct": [
    "morningstar"
   ],
   "aladdin": [
    "blackrock aladdin"
   ],
   "charles river": [
    "charles river ims"
   ],
   "msci barra": [
    "barra"
   ],
   "axioma": [],
   "python": [],
   "r programming": [
    "rstudio"
   ],
   "sql": [],
   "excel": [
    "microsoft excel"
   ],
   "vba": [],
   "tableau": [],
   "power bi": [],
   "cfa": [],
   "caia": []
  },
  "private equity": {
   "lbo": [
    "leveraged buyout",
    "lbo model"
   ],
   "paper lbo": [],
   "three-statement model": [
    "3-statement model",
    "three statement model"
   ],
   "operating model": [],
   "dcf": [
    "discounted cash flow"
   ],
   "comparable company analysis": [
    "trading comps",
    "comparable companies",
    "comps"
   ],
   "precedent transactions": [
    "precedent transaction analysis",
    "transaction comps"
   ],
   "returns analysis": [],
   "irr": [
    "internal rate of return"
   ],
   "moic": [],
   "value creation plan": [
    "value creation"
   ],
   "due diligence": [
    "diligence"
   ],
   "commercial due diligence": [],
   "financial due diligence": [],
   "quality of earnings": [
    "qoe"
   ],
   "investment committee memo": [
    "ic memo",
    "investment memo"
   ],
   "deal sourcing": [],
   "add-on acquisitions": [
    "add-ons",
    "bolt-on acquisitions"
   ],
   "buy-and-build": [],
   "portfolio monitoring": [
    "portfolio company monitoring"
   ],
   "kpi tracking": [
    "kpi dashboards"
   ],
   "exit analysis": [
    "exit strategy"
   ],
   "dividend recapitalization": [
    "dividend recap"
   ],
   "capital structure": [],
   "debt schedule": [],
   "senior debt": [],
   "mezzanine debt": [
    "mezzanine"
   ],
   "unitranche": [],
   "covenants": [],
   "working capital": [],
   "ebitda": [],
   "adjusted ebitda": [],
   "free cash flow": [
    "unlevered free cash flow",
    "fcf"
   ],
   "sensitivity analysis": [
    "sensitivity tables"
   ],
   "scenario analysis": [],
   "confidential information memorandum": [
    "cim",
    "cims"
   ],
   "data room": [
    "virtual data room",
    "vdr"
   ],
   "letter of intent": [
    "loi"
   ],
   "term sheet": [
    "term sheets"
   ],
   "purchase agreement": [
    "stock purchase agreement",
    "spa"
   ],
   "industry research": [],
   "market sizing": [
    "tam"
   ],
   "carve-outs": [
    "carve-out"
   ],
   "growth equity": [],
   "secondaries": [
    "secondary transactions"
   ],
   "fund of funds": [],
   "lp reporting": [
    "limited partner reporting",
    "investor reporting"
   ],
   "distribution waterfall": [
    "carried interest"
   ],
   "j-curve": [],
   "capital calls": [],
   "net asset value": [
    "nav"
   ],
   "valuation": [
    "valuations"
   ],
   "financial modeling": [
    "financial model",
    "financial models"
   ],
   "accounting": [],
   "m&a": [
    "mergers and acquisitions",
    "mergers & acquisitions"
   ],
   "pitchbook": [],
   "capital iq": [
    "capiq",
    "s&p capital iq"
   ],
   "bloomberg": [
    "bloomberg terminal"
   ],
   "preqin": [],
   "factset": [],
   "excel": [
    "microsoft excel"
   ],
   "powerpoint": [],
   "vba": []
  },
  "venture capital": {
   "cap table": [
    "cap tables",
    "capitalization table"
   ],
   "term sheet": [
    "term sheets"
   ],
   "pre-money valuation": [
    "pre-money"
   ],
   "post-money valuation": [
    "post-money"
   ],
   "dilution": [],
   "liquidation preference": [
    "liquidation preferences"
   ],
   "pro rata rights": [],
   "convertible notes": [
    "convertible note"
   ],
   "simple agreement for future equity": [
    "safe notes"
   ],
   "anti-dilution": [],
   "option pool": [],
   "vesting": [],
   "unit economics": [],
   "customer acquisition cost": [
    "cac"
   ],
   "lifetime value": [
    "ltv/cac",
    "customer lifetime value",
    "clv"
   ],
   "churn": [
    "churn rate"
   ],
   "arr": [
    "annual recurring revenue"
   ],
   "mrr": [
    "monthly recurring revenue"
   ],
   "burn rate": [],
   "runway": [],
   "gross margin": [],
   "cohort analysis": [],
   "saas metrics": [],
   "net revenue retention": [
    "nrr",
    "net dollar retention"
   ],
   "market sizing": [
    "tam",
    "sam",
    "som",
    "total addressable market"
   ],
   "market mapping": [],
   "competitive analysis": [
    "competitive landscape"
   ],
   "deal sourcing": [],
   "due diligence": [
    "diligence"
   ],
   "investment memo": [
    "investment memos"
   ],
   "portfolio monitoring": [],
   "product-market fit": [],
   "go-to-market": [
    "gtm"
   ],
   "business model analysis": [],
   "revenue forecasting": [],
   "seed rounds": [
    "seed round",
    "seed-stage"
   ],
   "series a": [],
   "venture debt": [],
   "exit analysis": [],
   "ipo": [
    "initial public offering"
   ],
   "m&a": [
    "mergers and acquisitions",
    "mergers & acquisitions"
   ],
   "comparable company analysis": [
    "trading comps",
    "comparable companies",
    "comps"
   ],
   "valuation": [
    "valuations"
   ],
   "financial modeling": [
    "financial model",
    "financial models"
   ],
   "pitchbook": [],
   "crunchbase": [],
   "cb insights": [],
   "carta": [],
   "affinity": [],
   "excel": [
    "microsoft excel"
   ],
   "google sheets": [],
   "sql": [],
   "python": [],
   "tableau": []
  },
  "hedge funds": {
   "long/short equity": [
    "long short equity",
    "long-short equity"
   ],
   "short selling": [
    "short thesis",
    "short-side analysis"
   ],
   "event-driven": [],
   "merger arbitrage": [
    "risk arbitrage"
   ],
   "distressed debt": [
    "distressed investing"
   ],
   "global macro": [],
   "relative value": [],
   "statistical arbitrage": [
    "stat arb"
   ],
   "convertible arbitrage": [],
   "systematic trading": [],
   "backtesting": [],
   "alpha": [],
   "factor models": [],
   "risk models": [],
   "portfolio construction": [],
   "position sizing": [],
   "value at risk": [
    "var"
   ],
   "stress testing": [],
   "drawdown analysis": [],
   "sharpe ratio": [],
   "three-statement model": [
    "3-statement model",
    "three statement model"
   ],
   "dcf": [
    "discounted cash flow"
   ],
   "sum-of-the-parts": [
    "sum of the parts",
    "sotp"
   ],
   "comparable company analysis": [
    "trading comps",
    "comparable companies",
    "comps"
   ],
   "earnings model": [
    "earnings models"
   ],
   "channel checks": [],
   "expert networks": [
    "expert calls"
   ],
   "alternative data": [],
   "sentiment analysis": [],
   "catalysts": [
    "catalyst analysis"
   ],
   "forensic accounting": [],
   "investment thesis": [],
   "fundamental analysis": [],
   "options": [],
   "derivatives": [],
   "futures": [],
   "credit default swaps": [
    "cds"
   ],
   "volatility trading": [],
   "fixed income": [],
   "credit analysis": [],
   "macroeconomics": [
    "macro analysis",
    "macroeconomic analysis"
   ],
   "technical analysis": [],
   "prime brokerage": [],
   "securities lending": [],
   "machine learning": [],
   "time series analysis": [],
   "regression analysis": [],
   "monte carlo simulation": [
    "monte carlo"
   ],
   "python": [],
   "pandas": [],
   "numpy": [],
   "r programming": [
    "rstudio"
   ],
   "sql": [],
   "matlab": [],
   "c++": [],
   "quantconnect": [],
   "bloomberg": [
    "bloomberg terminal"
   ],
   "factset": [],
   "capital iq": [
    "capiq",
    "s&p capital iq"
   ],
   "excel": [
    "microsoft excel"
   ],
   "vba": []
  },
  "equity research": {
   "earnings model": [
    "earnings models"
   ],
   "three-statement model": [
    "3-statement model",
    "three statement model"
   ],
   "dcf": [
    "discounted cash flow"
   ],
   "comparable company analysis": [
    "trading comps",
    "comparable companies",
    "comps"
   ],
   "sum-of-the-parts": [
    "sum of the parts",
    "sotp"
   ],
   "multiples analysis": [
    "trading multiples",
    "valuation multiples"
   ],
   "price target": [
    "price targets"
   ],
   "initiating coverage": [
    "initiation report",
    "initiations"
   ],
   "earnings preview": [
    "earnings previews"
   ],
   "earnings notes": [],
   "research report": [
    "research reports",
    "equity research reports"
   ],
   "industry analysis": [
    "industry research"
   ],
   "sector coverage": [],
   "valuation": [
    "valuations"
   ],
   "financial modeling": [
    "financial model",
    "financial models"
   ],
   "financial statements": [
    "income statement",
    "balance sheet",
    "cash flow statement"
   ],
   "accounting": [],
   "gaap": [],
   "sec filings": [
    "10-k",
    "10-q",
    "8-k"
   ],
   "consensus estimates": [
    "street estimates"
   ],
   "guidance": [],
   "channel checks": [],
   "expert networks": [
    "expert calls"
   ],
   "ratio analysis": [],
   "p/e ratio": [
    "price-to-earnings"
   ],
   "peg ratio": [],
   "dividend discount model": [
    "ddm"
   ],
   "free cash flow": [
    "fcf"
   ],
   "ebitda": [],
   "margin analysis": [],
   "revenue build": [
    "revenue model"
   ],
   "unit economics": [],
   "competitive analysis": [
    "competitive landscape"
   ],
   "swot analysis": [],
   "porter's five forces": [
    "porters five forces"
   ],
   "thematic research": [],
   "stock screening": [
    "quantitative screening"
   ],
   "fundamental analysis": [],
   "macroeconomics": [
    "macro analysis",
    "macroeconomic analysis"
   ],
   "esg": [],
   "investment thesis": [],
   "bloomberg": [
    "bloomberg terminal"
   ],
   "factset": [],
   "capital iq": [
    "capiq",
    "s&p capital iq"
   ],
   "refinitiv": [
    "thomson reuters eikon",
    "lseg workspace"
   ],
   "visible alpha": [],
   "excel": [
    "microsoft excel"
   ],
   "powerpoint": [],
   "vba": [],
   "python": [],
   "sql": [],
   "cfa": [],
   "series 86": [
    "series 87"
   ]
  },
  "corporate finance": {
   "fp&a": [
    "financial planning and analysis"
   ],
   "budgeting": [
    "budget",
    "budgets"
   ],
   "forecasting": [
    "rolling forecast",
    "rolling forecasts",
    "forecast"
   ],
   "variance analysis": [
    "budget vs actual",
    "budget vs. actual"
   ],
   "financial modeling": [
    "financial model",
    "financial models"
   ],
   "three-statement model": [
    "3-statement model",
    "three statement model"
   ],
   "driver-based forecasting": [
    "driver-based modeling"
   ],
   "scenario analysis": [],
   "sensitivity analysis": [],
   "capital budgeting": [
    "capex analysis"
   ],
   "npv": [
    "net present value"
   ],
   "irr": [
    "internal rate of return"
   ],
   "payback period": [],
   "wacc": [
    "weighted average cost of capital"
   ],
   "dcf": [
    "discounted cash flow"
   ],
   "working capital management": [
    "working capital"
   ],
   "cash flow forecasting": [
    "cash forecasting"
   ],
   "treasury management": [
    "treasury"
   ],
   "liquidity management": [],
   "capital allocation": [],
   "cost accounting": [
    "cost analysis"
   ],
   "unit economics": [],
   "kpi reporting": [
    "kpi dashboards"
   ],
   "management reporting": [],
   "month-end close": [
    "month end close"
   ],
   "account reconciliation": [
    "reconciliations"
   ],
   "general ledger": [],
   "gaap": [],
   "ifrs": [],
   "accounting": [],
   "financial statements": [
    "income statement",
    "balance sheet",
    "cash flow statement"
   ],
   "revenue recognition": [
    "asc 606"
   ],
   "pricing analysis": [],
   "profitability analysis": [],
   "investor relations": [],
   "post-merger integration": [],
   "excel": [
    "microsoft excel"
   ],
   "powerpoint": [],
   "sap": [],
   "oracle": [
    "oracle financials"
   ],
   "hyperion": [
    "oracle hyperion"
   ],
   "netsuite": [],
   "anaplan": [],
   "adaptive insights": [
    "workday adaptive planning"
   ],
   "workday": [],
   "essbase": [],
   "power bi": [],
   "tableau": [],
   "sql": [],
   "python": [],
   "vba": [],
   "alteryx": [],
   "quickbooks": [],
   "cpa": []
  },
  "wealth management": {
   "financial planning": [],
   "retirement planning": [],
   "estate planning": [],
   "tax planning": [],
   "tax-loss harvesting": [],
   "asset allocation": [],
   "portfolio management": [],
   "rebalancing": [
    "portfolio rebalancing"
   ],
   "risk profiling": [
    "risk tolerance assessment"
   ],
   "investment policy statement": [],
   "insurance planning": [],
   "trusts": [],
   "philanthropic planning": [
    "charitable giving"
   ],
   "annuities": [],
   "401(k)": [
    "401k"
   ],
   "ira": [
    "roth ira"
   ],
   "529 plans": [
    "529 plan",
    "education planning"
   ],
   "high-net-worth": [
    "hnw",
    "uhnw",
    "ultra-high-net-worth"
   ],
   "client onboarding": [],
   "kyc": [
    "know your customer"
   ],
   "suitability": [],
   "fiduciary": [],
   "mutual funds": [],
   "etfs": [
    "etf",
    "exchange-traded funds"
   ],
   "fixed income": [],
   "equities": [],
   "alternative investments": [
    "alternatives"
   ],
   "structured products": [],
   "municipal bonds": [
    "munis"
   ],
   "separately managed accounts": [],
   "modern portfolio theory": [],
   "monte carlo simulation": [
    "monte carlo"
   ],
   "performance reporting": [],
   "salesforce": [],
   "crm": [],
   "emoney": [
    "emoney advisor"
   ],
   "moneyguidepro": [],
   "morningstar": [],
   "orion": [],
   "envestnet": [],
   "black diamond": [],
   "bloomberg": [
    "bloomberg terminal"
   ],
   "excel": [
    "microsoft excel"
   ],
   "powerpoint": [],
   "series 7": [],
   "series 66": [],
   "series 65": [],
   "series 63": [],
   "sie": [],
   "cfp": [
    "certified financial planner"
   ],
   "chfc": [],
   "cpwa": [],
   "cfa": []
  },
  "commercial banking": {
   "credit analysis": [],
   "underwriting": [],
   "financial statement spreading": [
    "spreading financials",
    "financial spreading"
   ],
   "cash flow analysis": [],
   "global cash flow": [],
   "debt service coverage ratio": [
    "dscr",
    "debt service coverage"
   ],
   "leverage ratio": [],
   "ratio analysis": [],
   "covenant analysis": [
    "covenant testing",
    "covenants"
   ],
   "risk rating": [
    "risk ratings",
    "risk rating scorecard"
   ],
   "loan structuring": [],
   "term loans": [
    "term loan"
   ],
   "revolving credit facility": [
    "revolver",
    "line of credit"
   ],
   "asset-based lending": [
    "abl"
   ],
   "commercial real estate lending": [
    "cre lending"
   ],
   "sba lending": [
    "sba 7(a)",
    "sba 504"
   ],
   "collateral analysis": [
    "collateral valuation"
   ],
   "borrowing base": [],
   "credit memo": [
    "credit memos",
    "credit approval memo"
   ],
   "annual credit reviews": [],
   "loan documentation": [],
   "syndicated loans": [
    "loan syndication"
   ],
   "kyc": [
    "know your customer"
   ],
   "aml": [
    "anti-money laundering"
   ],
   "cecl": [],
   "allowance for loan losses": [
    "alll"
   ],
   "probability of default": [],
   "loss given default": [],
   "expected loss": [],
   "treasury management": [
    "cash management"
   ],
   "trade finance": [],
   "letters of credit": [
    "letter of credit"
   ],
   "industry research": [],
   "financial statements": [
    "income statement",
    "balance sheet",
    "cash flow statement"
   ],
   "accounting": [],
   "gaap": [],
   "tax return analysis": [],
   "sensitivity analysis": [],
   "stress testing": [],
   "financial modeling": [
    "financial model",
    "financial models"
   ],
   "ncino": [],
   "abrigo": [
    "sageworks"
   ],
   "moody's": [
    "moody's analytics"
   ],
   "excel": [
    "microsoft excel"
   ],
   "rma credit risk certification": [
    "crc"
   ],
   "commercial lending": [],
   "middle market lending": [],
   "credit risk": [],
   "loan pricing": [],
   "portfolio monitoring": [],
   "equipment financing": [
    "equipment finance"
   ],
   "working capital": [],
   "ebitda": []
  },
  "risk & compliance": {
   "market risk": [],
   "credit risk": [],
   "operational risk": [],
   "liquidity risk": [],
   "model risk": [
    "model validation"
   ],
   "value at risk": [
    "var"
   ],
   "expected shortfall": [
    "cvar"
   ],
   "stress testing": [],
   "scenario analysis": [],
   "monte carlo simulation": [
    "monte carlo"
   ],
   "basel iii": [
    "basel"
   ],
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
   "key risk indicators": [
    "kris"
   ],
   "rcsa": [
    "risk and control self-assessment"
   ],
   "internal controls": [],
   "sox": [
    "sarbanes-oxley"
   ],
   "aml": [
    "anti-money laundering"
   ],
   "kyc": [
    "know your customer"
   ],
   "customer due diligence": [
    "cdd"
   ],
   "enhanced due diligence": [
    "edd"
   ],
   "sanctions screening": [
    "ofac"
   ],
   "transaction monitoring": [],
   "fraud detection": [],
   "bank secrecy act": [
    "bsa"
   ],
   "regulatory reporting": [],
   "compliance testing": [],
   "internal audit": [],
   "finra": [],
   "dodd-frank": [],
   "mifid ii": [],
   "gdpr": [],
   "python": [],
   "r programming": [
    "rstudio"
   ],
   "sql": [],
   "sas": [],
   "matlab": [],
   "excel": [
    "microsoft excel"
   ],
   "vba": [],
   "tableau": [],
   "power bi": [],
   "actimize": [
    "nice actimize"
   ],
   "world-check": [],
   "frm": [
    "financial risk manager"
   ],
   "prm": [],
   "cams": []
  },
  "fintech": {
   "payments": [
    "payment processing"
   ],
   "card networks": [],
   "ach": [],
   "wire transfers": [],
   "real-time payments": [
    "rtp",
    "fednow"
   ],
   "swift": [],
   "iso 20022": [],
   "open banking": [],
   "apis": [
    "api",
    "rest api",
    "rest apis"
   ],
   "blockchain": [],
   "cryptocurrency": [
    "crypto"
   ],
   "defi": [
    "decentralized finance"
   ],
   "stablecoins": [
    "stablecoin"
   ],
   "smart contracts": [],
   "solidity": [],
   "digital wallets": [
    "mobile payments"
   ],
   "digital lending": [],
   "credit scoring": [],
   "fraud detection": [],
   "kyc": [
    "know your customer"
   ],
   "aml": [
    "anti-money laundering"
   ],
   "regtech": [],
   "robo-advisors": [
    "robo-advisor"
   ],
   "embedded finance": [],
   "banking-as-a-service": [
    "baas"
   ],
   "payment reconciliation": [
    "reconciliation"
   ],
   "pci dss": [
    "pci"
   ],
   "data analysis": [],
   "sql": [],
   "python": [],
   "pandas": [],
   "r programming": [
    "rstudio"
   ],
   "javascript": [],
   "java": [],
   "tableau": [],
   "power bi": [],
   "looker": [],
   "excel": [
    "microsoft excel"
   ],
   "machine learning": [],
   "a/b testing": [
    "ab testing"
   ],
   "product analytics": [],
   "cohort analysis": [],
   "unit economics": [],
   "customer acquisition cost": [
    "cac"
   ],
   "lifetime value": [
    "ltv/cac",
    "customer lifetime value"
   ],
   "churn": [
    "churn rate"
   ],
   "aws": [
    "amazon web services"
   ],
   "gcp": [
    "google cloud"
   ],
   "azure": [],
   "stripe": [],
   "plaid": [],
   "snowflake": [],
   "dbt": [],
   "jira": [],
   "agile": [],
   "product management": []
  },
  "real estate finance": {
   "argus": [
    "argus enterprise"
   ],
   "real estate financial modeling": [],
   "pro forma": [
    "pro formas"
   ],
   "underwriting": [],
   "acquisition underwriting": [],
   "cap rate": [
    "capitalization rate",
    "cap rates"
   ],
   "noi": [
    "net operating income"
   ],
   "irr": [
    "internal rate of return"
   ],
   "npv": [
    "net present value"
   ],
   "cash-on-cash return": [
    "cash on cash"
   ],
   "equity multiple": [],
   "debt service coverage ratio": [
    "dscr"
   ],
   "loan-to-value": [],
   "debt yield": [],
   "rent roll": [
    "rent rolls"
   ],
   "lease analysis": [
    "lease abstracts"
   ],
   "net effective rent": [],
   "tenant improvements": [],
   "absorption": [],
   "vacancy analysis": [],
   "lease-up analysis": [],
   "dcf": [
    "discounted cash flow"
   ],
   "sensitivity analysis": [],
   "distribution waterfall": [
    "waterfall",
    "jv waterfall"
   ],
   "joint venture structuring": [],
   "development modeling": [],
   "construction loans": [
    "construction lending"
   ],
   "dispositions": [],
   "refinancing": [],
   "bridge loans": [],
   "loan sizing": [],
   "sources and uses": [],
   "capital stack": [],
   "mezzanine debt": [
    "mezzanine"
   ],
   "preferred equity": [],
   "cmbs": [],
   "reits": [
    "reit"
   ],
   "1031 exchange": [],
   "comparable sales analysis": [
    "sales comps"
   ],
   "rent comps": [],
   "appraisal": [],
   "valuation": [
    "valuations"
   ],
   "gross rent multiplier": [],
   "financial modeling": [
    "financial model",
    "financial models"
   ],
   "costar": [],
   "real capital analytics": [],
   "yardi": [],
   "excel": [
    "microsoft excel"
   ],
   "powerpoint": [],
   "operating budgets": [],
   "capex budgeting": [],
   "property valuation": []
  }
 },
 "NOT_RESUME_MAX_OVERLAP": 0.8,
 "NOT_RESUME_MIN_POSTING_PHRASES": 3,
 "NOT_RESUME_POSTING_PHRASES": [
  "about the role",
  "about the job",
  "about the position",
  "job description",
  "you will",
  "you'll",
  "what you'll do",
  "what you will do",
  "we are looking for",
  "we're looking for",
  "the ideal candidate",
  "candidates must",
  "applicants must",
  "who you are",
  "what we offer",
  "equal opportunity employer",
  "salary range",
  "pay range",
  "program dates",
  "minimum gpa",
  "how to apply",
  "apply now"
 ],
 "FIX_MINUTES": {
  "verb": 1,
  "number": 2,
  "result": 3,
  "skill": 1
 },
 "FIX_PLAN_MAX": 6,
 "FIX_PLAN_MAX_MINUTES": 10
};
