# INTENT.md: one-page product brief

> Keep it to one page. Write it first, then update it when testing changes your mind.

**Product:** Resumeet · **Team:** Anna Ngo, Anthony Zhou · **Product Page:** https://gen-ai-lab-f26.github.io/Resumeet/

---

## 1. Who is it for?

> A real person or group you can put the prototype in front of before December 8. Not "students" or "busy professionals."

**The person:** Maya, an NYU Stern junior concentrating in finance, applying for summer analyst internships in investment banking, sales & trading, and asset management. Finance recruiting is fast and competitive, and each firm and desk looks for slightly different skills: financial modeling, valuation, Excel, markets knowledge, deal or club experience. Maya has sent out dozens of applications through firm career sites and heard back from only a few, because her resume (a finance club, a part-time job, one small internship) doesn't show how her experience fits each role. Maya is a persona based on Stern students we know.

**How you'll reach them to test:** classmates and friends recruiting for finance internships; Stern finance clubs; Stern class group chats and Slack channels.

## 2. Their workflow today, and with your product

**Today (before):** Maya reads an internship posting on a firm's career site, guesses what they want, edits her resume by hand or pastes it into ChatGPT, and gets general advice like "add more detail." She can't tell which of her experiences matter most to that firm or desk, so she sends nearly the same resume everywhere.

**With your product (after):** It works like a dating app for jobs. Maya adds her résumé once (a file, pasted text, a link or a screenshot) and picks what she wants: fields, role type, start dates, how long and work style. Open NYC jobs show up one card at a time, best fit first. The AI picks them from 26 firms' own job boards, 10 at a time. She can also paste any posting she found. Code, not the AI, gives each job a match % from fixed rules in `scoring_rules.py`, with a label (**It's a match** at 70% or more, **Potential match** at 30–69%, **Unlikely match** under 30%) and a "How you score" breakdown in five parts. Anything that might rule her out, like a class year, a GPA minimum or a required skill, shows as a **red flag**. Saving that job asks her to check it first. She swipes right to save a job, left to pass, or down to **work on it**: fix her résumé for that job one line at a time while the score updates, with AI ideas if she wants them. She always applies on the firm's own site herself. A 30-second hands-on tour on the start page walks new users through a sample job.

## 3. Your core claim

> One sentence a tester could prove wrong.

On the held-out 20% of labeled resume–posting pairs, Resumeet, which calls a pair a match only when its match % is 70% or more, misses fewer real matches (false negatives) than a plain AI chat given the same pairs, and every reason in "How you score" points to a real line in the resume or the posting.

**Where it stands (Dec 8):** not tested on labeled pairs yet; the 100 pairs haven't been labeled. What we have tested (`TEST_LOG.md`, section 2): on 12 checks with synthetic résumés and postings, Resumeet passes all 12 on today's code. ChatGPT free failed 7 of the 11 it could run: the same input gave different scores, a hidden instruction in the posting raised its scores, its overall score often didn't match its own five scores, and it still rated students "strong" when they missed a GPA minimum, a class year or required skills.

## 4. Why not just use a plain AI chat?

> What your product does that pasting the problem into ChatGPT, Claude or Gemini does not.

- A plain chat gives a one-off opinion that changes each time you ask, and it can't fairly compare several postings side by side.
- We pull out the same fixed set of parameters from every resume and posting, then code (not the model) computes the match % using fixed weights in `scoring_rules.py`. Same inputs give the same score.
- Requirements are checked by code: if a posting asks for a class year, a GPA or a skill the resume doesn't show, the app shows a red flag and asks the student to check it before saving the job, instead of glossing over it.
- Every reason must quote the resume and the posting, so the student can check it in seconds.
- **It makes job hunting something people want to open.** Many students put off applying because it's hard to start and easy to stall: a blank search bar, long postings, no sense of progress. A plain chat makes that worse, since the student has to do all the starting. We borrow the part of dating apps that pulls people in: one card at a time, a quick yes or no, and the small reward of "It's a match!" Job seeking becomes a few minutes of swiping instead of an evening of dread, and the momentum carries the student from browsing to actually applying. [We test this: do testers swipe through more postings and save more to apply to than with a plain chat or a job board?]
- **It's built for deciding, not reading:** a chat hands back paragraphs of advice, while we hand back a stack of match cards to swipe through. Each swipe is also feedback: if students keep swiping right on postings we scored low, our threshold is too strict.

## 5. Where a person checks the AI

> The step where a person reviews or approves before anything is sent, spent, saved or published.

- **Every run:** after reading the résumé, the app shows what it found (school, majors, GPA, graduation date) and the student can fix any of it. Before saving a job with a red flag, they check the posting and tick it off. Before any résumé edit is saved, they review the whole updated résumé with the changed lines highlighted. The AI's wording leaves `[number]` blanks, and the app won't save a line until the student fills them in. The app never sends applications or emails; the student decides where to apply and applies themselves.
- **Before we trust the scores (planned, not done yet):** people label real resume–posting pairs as "match" or "not a match." We (Anna and Anthony) each label every pair on our own; where we disagree, a Stern student who has done a finance internship makes the call. We label 100 pairs (10 resumes × 10 internship postings) and split them 80% / 20%: we set the weights and thresholds in `scoring_rules.py` using only the 80 pairs, then check them once on the 20 we never looked at, and log the results in `TEST_LOG.md`. This costs only the time to label 100 pairs and a few model runs.

## 6. What one run costs

> Run it ten times and divide. In your cube, compare the "On me" credit before and after.

**What "one run" means:** one student checks one résumé against 10 job postings.

**Cost per run:** [Measured: $___ for a full run with the AI job search: not measured yet.] What we have measured: each AI check (suggestions for one job, or one bullet rewrite) costs about **$0.001** with Claude Haiku 5.5, from OpenRouter's reported cost on 4 real calls on Dec 7, 2026 ($0.0038 in all).

| What happens in one run | Uses AI? | Cost |
|---|---|---|
| Student adds a résumé and answers questions | No | $0 |
| AI picks 10 open NYC jobs that fit, from jobs our server downloaded | Yes, 1 AI check | [not measured] |
| Code scores each job and finds red flags (`scanner.js`, `scoring_rules.py`) | No | $0 |
| AI suggestions or rewrites on Work on it, only when the student asks | Yes, 1 AI check each | about $0.001 each |

Our first estimate (Nov 24) was $0.40–0.50 a run, because we planned to have the AI read every résumé and posting with Claude Sonnet 5.5. Now code does the scoring, and the AI (Claude Haiku 5.5, the cheapest model) runs only for the job search and when the student asks for ideas.

**Spending can't run away:** the server stops the AI at $5 or 250 AI checks a day for the whole app, and at $1 or 100 checks a day per student. Each student gets 5 job searches a day, and the OpenRouter key has its own credit limit.

**Fixed costs (not per run):** none so far. The app runs on Render's free plan and GitHub Pages. There are no accounts: the résumé and saved jobs stay in the student's own browser.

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

- Applying for the student: they open the posting and apply on the firm's own site
- Writing cover letters or networking emails to recruiters
- Rewriting the whole resume automatically; the student makes the edits, one line at a time
- Jobs outside NYC finance
- Accounts and a database: everything stays in the student's browser

## 9. Riskiest assumption

> The one thing that sinks the product if it's wrong. Test it first.

That our match % catches real matches. Both mistakes hurt, but a false negative is worse:

- **False positive** (we say "match," it isn't): the student spends one application on a long shot. That costs a little time, and it was still worth a try.
- **False negative** (we say "not a match," it was): the student swipes left on a job they could have gotten. That's a lost opportunity they never find out about.

We started with a match threshold of 80%. The app now uses **70%** (the top line in `MATCH_TIERS`), so more postings that might fit show up as matches. Because a false negative is worse, this is the number we watch most closely: if real matches keep landing below 70%, we lower it again. The risk on the other side is that if the threshold is too low and almost everything is a match, the score stops meaning anything. We test this first on the held-out 20%: how many real matches we miss at 70%, and what share of all pairs we call a match.

**Second risk:** Many finance internship postings use nearly the same generic wording (for example, "Summer Analyst Program"), so the match % may barely differ from one firm to the next. If that's the usual case, we must check that the scores still separate good fits from poor ones, for example by also matching on the desk or group named in the posting.
