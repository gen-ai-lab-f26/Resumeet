// jobs.js: real NYC finance postings for the "Swipe jobs" mode.
//
// Each job was open on the firm's own careers site (or the applicant system
// that site links to) when we checked it on Dec 4, 2026. Postings close, so
// re-check the links before a demo and swap out any that are gone.
//
// `text` is our own short summary of the posting, not a copy of it. The
// scanner scores this summary, so keep the facts the scanner reads: title on
// the first line, requirements and "preferred" items under their own
// headings, class years, GPA, majors, work style and sponsorship.
// `url` is the official posting; the card links to it so students apply there.
window.SAMPLE_JOBS = [
  {
    company: "Piper Sandler",
    field: "Investment banking",
    title: "2028 Investment Banking Summer Analyst – New York",
    location: "New York, NY",
    workStyle: "In office",
    type: "Summer internship",
    start: "Summer 2028 · 10 weeks",
    salary: "$110K annualized",
    color: "#2f4858",
    posted: "Posted Dec 1, 2026 · apply by Dec 31",
    url: "https://pipersandler.wd501.myworkdayjobs.com/Piper_Sandler_Careers/job/New-York-NY/Campus-Recruiting---2028-Investment-Banking-Summer-Analyst---New-York--NY_R-100785",
    text: `2028 Investment Banking Summer Analyst – New York
About the role
A 10-week summer internship in an investment banking industry or product group, starting with a week of training near the Minneapolis headquarters. New York groups include capital advisory, chemicals, equity capital markets, financial services, financial sponsors, healthcare and restructuring.
Responsibilities:
- Learn financial modeling and analysis of companies and industries
- Build an understanding of how capital markets work
Qualifications:
- Graduating in December 2028 or May/June 2029
- Pursuing a bachelor's degree in accounting, finance, economics or another business-related field
- Word, Excel and PowerPoint skills
- Leadership and teamwork
Preferred:
- Finance and accounting coursework or self-study before the internship
This is an in-office role in New York; applications close December 31, 2026.
Applicants must be authorized to work in the US without the need for sponsorship now or in the future.`,
  },
  {
    company: "William Blair",
    field: "Investment banking",
    title: "2028 Investment Banking Summer Analyst",
    location: "New York, NY (and 6 other US offices)",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer 2028 · 9 weeks",
    salary: "$110K annualized",
    color: "#4a5a2f",
    posted: "Apply by Jan 3",
    url: "https://www.williamblair.com/Careers/job-description?gh_jid=5279333007",
    text: `2028 Investment Banking Summer Analyst
About the role
A 9-week summer program on a sector coverage team, doing the work of a full-time analyst with direct client exposure. Offices include New York, Atlanta, Boston, Charlotte, Chicago, Los Angeles and San Francisco.
Responsibilities:
- Research industries and help senior bankers create pitch materials
- Build financial models to value potential clients
- Support live deals
Qualifications:
- Pursuing a bachelor's degree, graduating between December 2028 and June 2029
- All majors considered
- General understanding of accounting and finance
- Strong analytical and quantitative skills
- Strong Excel, Word and PowerPoint skills
Preferred:
- Cumulative GPA of 3.5 or above preferred, but all applicants are considered
This role does not offer sponsorship for employment visas now or in the future.`,
  },
  {
    company: "General Atlantic",
    field: "Private equity",
    title: "2027 Summer Analyst, Class of 2028 – Wavebreak",
    location: "Midtown Manhattan, NY",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "June 2027 · 10 weeks",
    salary: "$4,580 per pay period",
    color: "#5b3a6b",
    posted: "Posted Nov 30, 2026",
    url: "https://job-boards.greenhouse.io/generalatlantic/jobs/6274493004",
    text: `2027 Summer Analyst, Class of 2028 – Wavebreak
About the role
Support growth equity and venture capital secondary investments: buying limited partner interests, GP-led continuation funds and related co-investments. Based in the New York office for 10 weeks starting June 2027.
Responsibilities:
- Screen and evaluate potential investments
- Build financial models and valuation analyses, including cash flow projections, purchase pricing and return sensitivities
- Conduct due diligence on funds, managers, portfolio companies and industries
- Prepare investment memos and investment committee materials
- Support transaction execution and portfolio monitoring
Requirements:
- Graduating in December 2027 or spring 2028 from a US undergraduate school
- Demonstrated interest in private markets, growth equity, venture capital or secondaries
- Strong quantitative skills and written and verbal communication
Preferred:
- Prior experience in investments, investment banking, transaction advisory, valuation or consulting`,
  },
  {
    company: "JLL",
    field: "Real estate finance",
    title: "Analyst (entry level)",
    location: "New York, NY",
    workStyle: "On-site",
    type: "Full-time",
    start: "June 2027",
    salary: "$75K per year",
    color: "#8a3b2e",
    posted: "Posted Nov 30, 2026",
    url: "https://jll.wd1.myworkdayjobs.com/jllcareers/job/New-York-NY/Analyst_REQ542619",
    text: `Analyst (entry level)
About the role
An entry-level, full-time commercial real estate role starting June 2027, supporting transaction management or brokerage (leasing) teams.
Responsibilities:
- Support transaction reporting, budgets and cash flow forecasts
- Run financial analysis in Excel-based models, including macro-enabled models
- Prepare presentation and pitch materials for new business
- Gather market data for client deliverables and valuation models
- Review leases, appraisals and other real estate documents for due diligence
Requirements:
- 0–3 years of experience in commercial real estate
- Proficiency with Excel, PowerPoint and Word
- Strong written and verbal communication
Preferred:
- Bachelor's degree in business, finance, real estate or a related field
This is an on-site role in New York. No sponsorship: candidates must be authorized to work in the US.`,
  },
  {
    company: "Ramp",
    field: "Fintech",
    title: "Risk Strategy Intern",
    location: "New York, NY (HQ)",
    workStyle: "Hybrid",
    type: "Summer internship",
    start: "Summer · 12 weeks",
    salary: "$8K per month",
    color: "#6b5b2e",
    posted: "Posted Nov 13, 2026",
    url: "https://jobs.ashbyhq.com/ramp/b87e898f-8d8b-447d-b3d5-9073ccf7d109",
    text: `Risk Strategy Intern
About the role
A 12-week summer internship in New York on the Fraud Strategy, Onboarding Risk or Portfolio Risk team, using data and AI to build risk strategies.
Responsibilities:
- Analyze data to find trends and recommend better risk strategies
- Use SQL and AI tools to investigate business problems
- Help develop risk policies for fraud prevention, onboarding and portfolio management
- Present findings to stakeholders
Requirements:
- Pursuing a B.S. or higher in computer science or a related technical field
- Graduating December 2027 or later (class of 2027, 2028, 2029 or later)
- Coursework or projects in data science, business analytics, machine learning or AI
- SQL for data analysis
- Hands-on experience using AI or LLMs to solve problems
Nice to have:
- Python or other data analysis tools
- Internship or project experience in data analysis, modeling or business strategy
- Interest in fintech, fraud prevention or credit risk
This is a hybrid internship based in New York.`,
  },
  {
    company: "Jane Street",
    field: "Hedge funds",
    title: "Fundamental Research Analyst Internship",
    location: "New York, NY",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer · May–August",
    salary: "$250K annualized base",
    color: "#2e5e6b",
    posted: "Open on Dec 4, 2026",
    url: "https://www.janestreet.com/join-jane-street/position/8347286002/",
    text: `Fundamental Research Analyst Internship
About the role
A May–August internship on the fundamental research teams in equities and commodities, combining in-depth research with the firm's quantitative trading strategies.
Responsibilities:
- Find and analyze fundamental trade ideas and develop investment theses
- Prepare for market catalysts
- Build financial and statistical models across asset classes and time horizons
- Work with internal teams to gather information and feedback
Requirements:
- Available to start full-time in August 2028 (graduating in 2028)
- Strong communicator
- Highly analytical and comfortable working with numbers
- Curious about financial markets
- Organized with strong attention to detail
Preferred:
- Studying business, economics or a quantitative field
- Accounting, financial statement analysis and financial modeling are a plus, not required
- Python is a plus, not required`,
  },
  {
    company: "Goldman Sachs",
    field: "Corporate finance",
    title: "2027 Controllers Summer Analyst – New York",
    location: "New York, NY",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer 2027 · 9–10 weeks",
    salary: "$65K–$95K range",
    color: "#3d4a6b",
    posted: "Open on Dec 4, 2026",
    url: "https://higher.gs.com/roles/164002",
    text: `2027 Controllers Summer Analyst – New York
About the team
Controllers keeps the firm's financial and regulatory information accurate, manages internal and external financial reporting, and advises the business on accounting, valuation, capital, liquidity and regulatory questions.
What interns do:
- Attend orientation and training
- Take on real responsibilities alongside other interns and full-time staff
Requirements:
- Pursuing a bachelor's or graduate degree
- Each applicant can apply to up to 4 business and location combinations per recruiting year`,
  },
  {
    company: "Goldman Sachs",
    field: "Sales & trading",
    title: "2027 Sales & Trading Quantitative Strats Summer Analyst – New York",
    location: "New York, NY",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer 2027 · 9–10 weeks",
    salary: "$110K–$115K range",
    color: "#3d4a6b",
    posted: "Open on Dec 4, 2026",
    url: "https://higher.gs.com/roles/171563",
    text: `2027 Sales & Trading Quantitative Strats Summer Analyst – New York
About the role
A 9–10 week summer internship as a quantitative strategist in FICC and Equities, the sales and trading business that makes markets in fixed income, equities, currencies and commodities.
Responsibilities:
- Build quantitative models that drive trading in global markets
- Use mathematics, programming and logical thinking to solve real problems
- Research and analyze a broad range of problems
Requirements:
- Pursuing a bachelor's or graduate degree
- Advanced training in mathematics and programming`,
  },
  {
    company: "Corient",
    field: "Wealth management",
    title: "Wealth Management Intern (Summer 2027, New York City)",
    location: "Midtown Manhattan, NY",
    workStyle: "On-site",
    type: "Summer internship",
    start: "June–August 2027 · 40 hrs/week",
    salary: "$38.45/hour",
    color: "#2f6b4a",
    posted: "Posted Aug 27, 2026 · still open",
    url: "https://ci.wd3.myworkdayjobs.com/CORIENT_EXTERNAL_CAREER-SITE/job/US-NY-Midtown-101-Park-Ave-3100/Wealth-Management-Intern--Summer-2027--New-York-City-_JR6165",
    text: `Wealth Management Intern (Summer 2027, New York City)
About the role
A full-time summer internship (June–August 2027, 40 hours a week) helping advisors serve high- and ultra-high-net-worth families. On-site in the Midtown office at least 4 days a week.
Responsibilities:
- Prepare client presentation materials: financial projections, net worth statements, cash flow reports, budgets and estate planning summaries
- Analyze clients' retirement, tax, insurance, estate and education planning
- Build financial planning templates for client meetings
- Research financial planning topics
Requirements:
- Pursuing a bachelor's degree, ideally a rising junior or rising senior in summer 2027
- Basic understanding of financial planning and investment concepts
- Familiarity with insurance, estate planning and tax principles
- Microsoft Office, including Excel
- Strong communication, organization and attention to detail
Unrestricted US work authorization is required (the firm hires US citizens or permanent residents).`,
  },
];

// ---- Batch 2: shown after "Find new jobs for me" ----
// Each job was open and accepting applications on the firm's own careers site
// when we checked it on Dec 6, 2026. `text` is our own summary of the posting.
window.MORE_JOB_BATCHES = [[
  {
    company: "FT Partners",
    field: "Investment banking",
    title: "2028 Summer Analyst, Investment Banking (New York)",
    location: "New York, NY",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "June 2028 · 8+ weeks",
    salary: "$110K annualized",
    color: "#1f4e79",
    posted: "Checked open Dec 6, 2026",
    url: "https://job-boards.greenhouse.io/financialtechnologypartners/jobs/8928899002",
    text: `2028 Summer Analyst, Investment Banking (New York)
About the role
A summer internship of at least 8 weeks, starting June 2028, at a boutique bank that advises financial technology companies on M&A, private capital raises and capital markets. Summer analysts work on deals from start to close: financial modeling, valuation, company and industry research, due diligence and client presentations.
Requirements:
- Graduating between December 2028 and June 2029 (undergraduate or master's)
- Minimum 3.7 GPA
- Strong quantitative skills and attention to detail
- Strong written and verbal communication
Preferred:
- Finance or accounting major preferred
- Prior finance or accounting internship preferred
Apply to New York or San Francisco, not both.
Permanent US work authorization is required; the firm will not sponsor visas now or in the future.`,
  },
  {
    company: "Solomon Partners",
    field: "Investment banking",
    title: "2028 Investment Banking Summer Analyst Program - New York",
    location: "New York, NY",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Early June 2028 · 10 weeks",
    salary: "$110K annualized",
    color: "#3b3f6b",
    posted: "Checked open Dec 6, 2026",
    url: "https://job-boards.greenhouse.io/solomonpartnersstudentsgraduates/jobs/4716102006",
    text: `2028 Investment Banking Summer Analyst Program - New York
About the role
A 10-week program starting in early June 2028 at an independent investment bank covering M&A, capital advisory and restructuring. Summer analysts join small deal teams, build financial models and valuation analyses for mergers, acquisitions, leveraged buyouts and fairness opinions, and work directly with clients, with mentoring and training along the way.
Requirements:
- Graduating between December 2028 and June 2029 from an undergraduate program
- GPA of 3.5 or higher
- Strong analytical and quantitative skills
- US citizen or permanent resident; no sponsorship now or in the future`,
  },
  {
    company: "Citi",
    field: "Investment banking",
    title: "Investment Banking Summer Analyst, New York 2028",
    location: "New York, NY",
    workStyle: "Hybrid",
    type: "Summer internship",
    start: "June 2028 · 10 weeks",
    salary: "$110K annualized",
    color: "#1d5c8c",
    posted: "Posted Dec 1, 2026 · expected to close Feb 1, 2027",
    url: "https://jobs.citi.com/job/new-york/banking-investment-banking-summer-analyst-new-york-us-2028/287/104042601824",
    text: `Investment Banking Summer Analyst, New York 2028
About the role
One application for all New York investment banking groups: industry coverage, M&A, equity capital markets and debt capital markets. The 10-week summer program starts in June 2028 with about a week and a half of training. Summer analysts research industries, organize financial data, build valuation models such as discounted cash flow and comparable company analyses, and help prepare client presentations. This is a hybrid role.
Requirements:
- Graduating between December 2028 and June 2029
Preferred:
- GPA of 3.5 or above preferred
- Knowledge of the business landscape is a plus
- Strong communication, planning and organizational skills`,
  },
  {
    company: "Wells Fargo",
    field: "Investment banking",
    title: "2028 Investment Banking Summer Internship – Early Careers",
    location: "New York, NY or Charlotte, NC",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer 2028 · 10 weeks",
    salary: "$2,115 per week",
    color: "#7a2a2a",
    posted: "Posted Dec 1, 2026",
    url: "https://www.wellsfargojobs.com/en/jobs/r-588577/2028-investment-banking-summer-internship-early-careers/",
    text: `2028 Investment Banking Summer Internship – Early Careers
About the role
A 10-week summer analyst program in New York or Charlotte. Interns are placed in an industry coverage group (such as healthcare, technology or financial institutions) or a product group (such as M&A, leveraged finance or equity capital markets) and work on live deals: financial models and valuations, company and industry research, client presentations, credit analysis and due diligence.
Requirements:
- About 6 months of experience from work, training, the military or school
Preferred:
- Graduating with a bachelor's degree in December 2028 or May/June 2029
- Strong analytical skills and attention to detail
- Relevant internship experience
- Demonstrated interest in finance and financial markets
Candidates must be authorized to work in the US without visa sponsorship now or in the future.`,
  },
  {
    company: "Ducera Partners",
    field: "Investment banking",
    title: "2028 Investment Banking Summer Analyst - New York",
    location: "New York, NY",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer 2028",
    salary: "$110K annualized",
    color: "#2e4a3b",
    posted: "Checked open Dec 6, 2026",
    url: "https://job-boards.greenhouse.io/ducerapartnerscampus/jobs/8030829003",
    text: `2028 Investment Banking Summer Analyst - New York
About the role
An independent advisory firm known for restructuring, liability management, M&A and capital solutions. Summer analysts work on restructurings, recapitalizations, acquisitions, divestitures, private placements and leveraged buyouts: financial analysis and modeling, client presentations, memos and research, and client meetings and due diligence sessions.
Qualifications:
- Strong financial modeling, finance and accounting skills
- Excellent written and verbal communication
- Strong project management and attention to detail
Requirements:
- Pursuing a bachelor's degree, graduating between December 2028 and June 2029
- Resume in PDF format
After applying, candidates are asked to complete a profile on Suited.`,
  },
  {
    company: "Santander",
    field: "Investment banking",
    title: "2028 Investment Banking Summer Analyst – New York",
    location: "New York, NY (Madison Ave)",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "June 2028",
    salary: "Not listed",
    color: "#b03a2e",
    posted: "Posted Dec 1, 2026 · apply by Dec 20, 2026",
    url: "https://santander.wd3.myworkdayjobs.com/en-US/SantanderCareers/job/XMLNAME-2028-Investment-Banking-Summer-Analyst---New-York_Req1636385",
    text: `2028 Investment Banking Summer Analyst – New York
About the role
A summer analyst program starting in June 2028 in the investment banking team of Santander's Corporate & Investment Banking division. Summer analysts join one group, such as M&A, equity or debt capital markets, leveraged finance, FIG, healthcare, technology or private equity sponsors, with training and a mentor for the summer.
Requirements:
- Undergraduate in a four-year program, graduating May/June 2029
- Cumulative GPA of 3.5 or above
- Strong analytical and quantitative skills
- Strong written and verbal communication
Preferred:
- Coursework or exposure to finance, economics, accounting or business is a plus
- Microsoft Office experience is a plus
Applications close December 20, 2026 and are reviewed after the deadline.
Applicants must be authorized to work in the US full time without sponsorship.`,
  },
  {
    company: "Barclays",
    field: "Sales & trading",
    title: "Sales, Trading and Structuring Analyst Summer Internship Program 2028 New York",
    location: "New York, NY (745 Seventh Ave)",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer 2028 · 10 weeks",
    salary: "$110K annualized",
    color: "#00395d",
    posted: "Posted Nov 23, 2026",
    url: "https://search.jobs.barclays/job/new-york/sales-trading-and-structuring-analyst-summer-internship-program-2028-new-york/13015/103680420608",
    text: `Sales, Trading and Structuring Analyst Summer Internship Program 2028 New York
About the role
A 10-week summer internship in Barclays' Markets division, for students in the summer of their penultimate year. Interns rotate through three sales and trading desks, such as credit, equities, foreign exchange, rates, structuring or securitized products, and help with research projects, presentations and reports for senior colleagues.
Requirements:
- Graduating within one year after the internship ends
Preferred:
- Ideally a GPA of 3.2 or above
- Interest in business and finance`,
  },
  {
    company: "Barclays",
    field: "Equity research",
    title: "Equity Research Analyst Summer Internship Program 2028 New York",
    location: "New York, NY (745 Seventh Ave)",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer 2028 · 10 weeks",
    salary: "$110K annualized",
    color: "#00395d",
    posted: "Posted Nov 23, 2026",
    url: "https://search.jobs.barclays/job/new-york/equity-research-analyst-summer-internship-program-2028-new-york/13015/103680420720",
    text: `Equity Research Analyst Summer Internship Program 2028 New York
About the role
A 10-week summer internship with Barclays' Equity Research team, for students in the summer of their penultimate year. Working under a senior analyst, interns study industry trends and company financials, build and update financial models and databases, help write research reports and notes, and prepare client marketing materials.
Requirements:
- Graduating within one year after the internship ends
- Currently authorized to work in the US full time
Preferred:
- Ideally a GPA of 3.2 or above
- Interest in business and finance, shown through activities`,
  },
  {
    company: "BNP Paribas",
    field: "Equity research",
    title: "2028 Summer Analyst Internship – Global Markets, Equity Research",
    location: "New York, NY",
    workStyle: "Not listed",
    type: "Summer internship",
    start: "Summer 2028",
    salary: "$110K annualized",
    color: "#00754a",
    posted: "Updated Nov 2, 2026",
    url: "https://group.bnpparibas/en/careers/job-offer/2028-summer-analyst-internship-global-markets-equity-research",
    text: `2028 Summer Analyst Internship – Global Markets, Equity Research
About the role
A summer 2028 internship with BNP Paribas' Global Markets Americas equity research team in New York. Equity research analysts publish independent investment recommendations through reports and financial models. Interns start with induction training, work on technical projects with colleagues across the bank, join a senior speaker series and network with the intern class.
Requirements:
- Graduating between December 2028 (winter) and spring 2029
- Strong written and oral communication
Preferred:
- All majors accepted; STEM majors a plus
- Fast learner, results oriented and autonomous`,
  },
]];
