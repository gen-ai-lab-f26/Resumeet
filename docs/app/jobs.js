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
- Graduating in December 2028 or May/June 2029 (December 2028 to June 2029)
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
- A cumulative grade point average of 3.5 or above is preferred, but all applicants are considered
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
You're invited to apply if you:
- Are graduating in December 2027 or spring 2028 (December 2027 to June 2028) from a US undergraduate school
- Have demonstrated interest in private markets through coursework, work experience or other activities
- Have strong quantitative skills and written and verbal communication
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
What you need:
- Pursuing a B.S. or higher in computer science or a related technical field
- Graduating in December of 2027 or later (class of 2027, 2028, 2029 or later)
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
About you:
- Graduating in 2028
- Available to start working full-time in August of 2028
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
Who can apply:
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
Who can apply:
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
Key competencies:
- Basic understanding of financial planning and investment concepts
- Familiarity with insurance, estate planning and tax principles
- Microsoft Office, including Excel
- Strong communication, organization and attention to detail
Education and credentials:
- Pursuing a bachelor's degree, ideally a rising junior or rising senior in summer 2027
Unrestricted US work authorization is required (the firm hires US citizens or permanent residents).`,
  },
];
