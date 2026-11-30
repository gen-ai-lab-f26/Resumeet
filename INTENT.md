# INTENT.md: one-page product brief

> Keep it to one page. Write it first, then update it when testing changes your mind.

**Product:** Resume Scanner Pro · **Team:** Anna Ngo, Anthony Zhou · **Product Page:** https://gen-ai-lab-f26.github.io/resume_scanner_pro/

---

## 1. Who is it for?

> A real person or group you can put the prototype in front of before December 8. Not "students" or "busy professionals."

**The person:** Maya, an NYU Stern junior concentrating in finance, applying for summer analyst internships in investment banking, sales & trading, and asset management. Finance recruiting is fast and competitive, and each firm and desk looks for slightly different skills: financial modeling, valuation, Excel, markets knowledge, deal or club experience. Maya has sent out dozens of applications through firm career sites and heard back from only a few, because her resume (a finance club, a part-time job, one small internship) doesn't show how her experience fits each role. Maya is a persona based on Stern students we know.

**How you'll reach them to test:** classmates and friends recruiting for finance internships; Stern finance clubs; Stern class group chats and Slack channels.

## 2. Their workflow today, and with your product

**Today (before):** Maya reads an internship posting on a firm's career site, guesses what they want, edits her resume by hand or pastes it into ChatGPT, and gets general advice like "add more detail." She can't tell which of her experiences matter most to that firm or desk, so she sends nearly the same resume everywhere.

**With your product (after):** It works like a dating app for jobs. Maya pastes her resume and a few internship postings. The app builds a match profile for each side: must-have skills and tools, nice-to-haves, areas of finance ("shared interests," such as investment banking or asset management), experience level, and availability (graduation year and internship season). Code compares the two profiles and gives each posting a match % with a label ([Strong match / Worth applying / Not a match]), a "You matched because…" list, and any dealbreakers (a must-have the resume doesn't show). Postings show up one at a time as cards, best match first: Maya swipes right to save one to apply to, or swipes left to skip it. For each saved posting she sees which bullets to fix before she applies.

## 3. Your core claim

> One sentence a tester could prove wrong.

On the held-out 20% of labeled resume–posting pairs, Resume Scanner Pro, which calls a pair a match only when its match % is above a threshold (80% for now), misses fewer real matches (false negatives) than a plain AI chat given the same pairs, and every "You matched because…" reason points to a real line in both the resume and the posting.

## 4. Why not just use a plain AI chat?

> What your product does that pasting the problem into ChatGPT, Claude or Gemini does not.

- A plain chat gives a one-off opinion that changes each time you ask, and it can't fairly compare several postings side by side.
- We pull out the same fixed set of parameters from every resume and posting, then code (not the model) computes the match % using fixed weights in `scoring_rules.py`. Same inputs give the same score.
- Dealbreakers are checked by code: if a posting requires a skill that is nowhere in the resume, the app says so instead of glossing over it.
- Every reason must quote the resume and the posting, so the student can check it in seconds.
- **It makes job hunting something people want to open.** Many students put off applying because it's hard to start and easy to stall: a blank search bar, long postings, no sense of progress. A plain chat makes that worse, since the student has to do all the starting. We borrow the part of dating apps that pulls people in: one card at a time, a quick yes or no, and the small reward of "It's a match!" Job seeking becomes a few minutes of swiping instead of an evening of dread, and the momentum carries the student from browsing to actually applying. [We test this: do testers swipe through more postings and save more to apply to than with a plain chat or a job board?]
- **It's built for deciding, not reading:** a chat hands back paragraphs of advice, while we hand back a stack of match cards to swipe through. Each swipe is also feedback: if students keep swiping right on postings we scored low, our threshold is too strict.

## 5. Where a person checks the AI

> The step where a person reviews or approves before anything is sent, spent, saved or published.

- **Every run:** before scoring, the student sees the match profile the AI pulled from their resume and from each posting, and can fix anything it got wrong (a missed skill, a wrong topic). The app never sends applications or emails; the student decides where to apply (the swipe) and makes their own edits.
- **Before we trust the scores:** people label real resume–posting pairs as "match" or "not a match." We (Anna and Anthony) each label every pair on our own; where we disagree, a Stern student who has done a finance internship makes the call. We label 100 pairs (10 resumes × 10 internship postings) and split them 80% / 20%: we set the weights and thresholds in `scoring_rules.py` using only the 80 pairs, then check them once on the 20 we never looked at, and log the results in `TEST_LOG.md`. This costs only the time to label 100 pairs and a few model runs.

## 6. What one run costs

> Run it ten times and divide. In your cube, compare the "On me" credit before and after.

**Cost per run:** about **$0.40–0.50** (estimate, not yet measured). [Measured: $___]

**What "one run" means:** one student checks one résumé against 10 job postings.

**What we pay for:** we only pay when the app asks an AI model to read and understand text. The AI company charges by the amount of text read and written. Simple form questions and the match-score math are ordinary code, so they cost nothing.

| What happens in one run | Uses AI? | Estimated cost |
|---|---|---|
| Student creates an account and answers questions (major, graduation year, interests) | No | $0 |
| AI reads the résumé and lists the student's skills and experience | Yes | about $0.03 |
| AI reads each job posting and lists what the job requires (10 postings) | Yes | about $0.20 |
| Code compares the two lists and calculates a match score | No | $0 |
| AI explains each match, quoting both the résumé and the posting (10 postings) | Yes | about $0.20 |
| **Total for one run** | | **about $0.40–0.50** |

These numbers assume the mid-priced AI model, Claude Sonnet 5.5. The cheapest model, Claude Haiku 5.5, would bring a run down to about $0.02. The most powerful model, Claude Opus 5.5, would be about $0.90.

**Optional features we're considering:**

- **AI suggests jobs for the student** instead of the student pasting them in. This adds about $0.10–0.15 per search for the web searches, plus the cost of reading and explaining each job it finds.
- **AI fills in and submits applications** after a right swipe. This costs about $0.30–$2 per application, and we're not sure it's practical. The AI would have to work through each website step by step, much like a person clicking through a form. Most application sites need logins, block bots, and forbid automated submissions. A safer option is for the AI to fill in a draft, then the student reviews it and clicks Submit.

**Fixed costs (not per run):** student accounts and saved résumés need web hosting and a database. Free plans should cover a class project. Paid plans are about $5–25 a month.

**How we measured it:** so far, an estimate: assumed amounts of text × the AI company's published prices. To measure it, we'll run the app 10 times on real résumés and postings, compare the "On me" credit before and after, and divide by 10.

## 7. Your first 50 users

> Where they are, and how you'd reach them.

**Who they are:** NYU Stern students applying for finance internships this recruiting season, such as investment banking, sales & trading, asset management, and corporate finance.

**Where they are and how we reach them:**

| Where | How we reach them | Target |
|---|---|---|
| Our own classmates and friends recruiting for finance | Ask them in person or by text, and sit with them for a 5-minute demo | 10 |
| Stern undergraduate finance and investing clubs | Ask club leaders to share it before recruiting deadlines, or demo it at a meeting | 15 |
| Group chats and Slack channels for the Stern classes we're taking | A short post: "Paste your résumé and 3 internship postings, swipe, see your matches" | 10 |
| Stern and NYU career fairs, firm info sessions, and recruiting events | Show it to students waiting to talk to recruiters, and share a QR code | 10 |
| Word of mouth | Each tester shares it with one friend who is also recruiting | 5 |

**Why they'll try it:** finance recruiting is fast and competitive, and students apply to many similar postings. In about 5 minutes they see which postings fit them best and which résumé bullets to fix first.

**What we ask of them:** paste a résumé and a few real internship postings, swipe through, and tell us whether the matches felt right. Their feedback goes into `TEST_LOG.md`.

## 8. Not building (yet)

- Searching job boards or firm career sites for postings; the student pastes in the postings they found
- Writing cover letters or networking emails to recruiters
- Rewriting the whole resume automatically; the student makes the edits

## 9. Riskiest assumption

> The one thing that sinks the product if it's wrong. Test it first.

That our match % catches real matches. Both mistakes hurt, but a false negative is worse:

- **False positive** (we say "match," it isn't): the student spends one application on a long shot. That costs a little time, and it was still worth a try.
- **False negative** (we say "not a match," it was): the student swipes left on a job they could have gotten. That's a lost opportunity they never find out about.

We start with a match threshold of 80% for now, so only strong fits count as matches. Because a false negative is worse, this is the number we watch most closely: if real matches keep landing below 80%, we lower the threshold so more postings that might fit show up as matches. The risk on the other side is that if the threshold is too low and almost everything is a match, the score stops meaning anything. We test this first on the held-out 20%: how many real matches we miss at 80%, and what share of all pairs we call a match.

**Second risk:** Many finance internship postings use nearly the same generic wording (for example, "Summer Analyst Program"), so the match % may barely differ from one firm to the next. If that's the usual case, we must check that the scores still separate good fits from poor ones, for example by also matching on the desk or group named in the posting.
