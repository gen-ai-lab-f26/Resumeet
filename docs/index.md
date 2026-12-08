# Resumeet

<!-- This file is your Product Page. Replace everything in [brackets] with your own words.
     Your page updates about a minute after you commit. Never put an API key here: this page is public. -->

For NYU Stern students applying to finance internships: swipe through open NYC jobs like a dating app, see a match % for each one from fixed rules, and learn which résumé bullets to fix before applying.

[See it work](#see-it-work) · [Try it](https://resumeet-b23g.onrender.com) · [Code](https://github.com/gen-ai-lab-f26/Resumeet)

The [Try it](https://resumeet-b23g.onrender.com) link is password-protected while we test it.

## Who it's for

**The person:** Maya, an NYU Stern junior concentrating in finance, applying for summer analyst internships in investment banking, sales & trading and asset management. Maya is a persona based on Stern students we know. We test with classmates and friends recruiting for finance internships.

**Today:** Maya reads a posting on a firm's career site, guesses what they want, and edits her résumé by hand or pastes it into ChatGPT, which gives general advice like "add more detail." She can't tell which of her experiences matter most to each firm or desk, so she sends nearly the same résumé everywhere.

**With Resumeet:** Maya adds her résumé once and answers a few questions (fields, role, start date, work style). Jobs show up one card at a time, each with a match % ("It's a match" at 70% or more) and red flags for anything that might rule her out: she swipes right to save one, left to pass, or down to work on her résumé for that job. The Work on it page shows one fix at a time and her score rising as she rewrites each line, until it says "It's a match!"

## See it work

![Resumeet's swipe page: a Point72 Quantitative Developer Intern card at 74%, "It's a match", with the five-part score breakdown](demo.png)

[Watch our demo video](resumeet_video.mp4)

## How it works

1. **What goes in:** the student's résumé (a file, pasted text, a link or a screenshot) and their answers: fields, role type, start date, how long and work style. They can pick several for each.
2. **What the AI does** (Claude Haiku 5.5 through OpenRouter, on our server only):
   - picks jobs that fit from open NYC early-career postings on 26 firms' own job boards, 10 at a time;
   - suggests stronger verbs, numbers and results for each bullet;
   - rewrites bullets for one job.
   
   The AI never sets the score.
3. **What code checks, where a model on its own would slip:**
   - The match % comes from `scanner.js` and the fixed weights in `scoring_rules.py`, so the same résumé and posting always give the same score.
   - Requirements the résumé may not meet (GPA, class year, required skills) show as red flags. Saving or working on a flagged job opens "Before you go on", and the label stays "Check first" until the student ticks the flag off.
   - The AI can only pick from jobs we downloaded; a made-up job id is dropped.
   - The AI's suggested wording leaves `[number]` blanks, and the app won't save a line until the student fills them in with real numbers.
   - Text in a résumé or posting that tries to give instructions is treated as data.
4. **Where a person reviews or approves:**
   - The student ticks off each red flag after checking the posting.
   - Before any edit is saved, they review the whole updated résumé with the changed lines highlighted.
   - Resumeet never applies for them: they open the posting and apply on the firm's site themselves.
5. **What comes out:**
   - a match % and label for each job ("It's a match!" at 70% and up);
   - the quick fixes that would raise it, with the minutes they take;
   - a list of saved matches.

## Evidence

Baseline: a plain AI chat (ChatGPT free, logged out, a fresh chat each time) given the same résumé, posting and prompt. Checks were run on Dec 6, 2026 with synthetic résumés and postings, and Resumeet's side was rerun on Dec 8 on today's code. The full log is in [TEST_LOG.md](https://github.com/gen-ai-lab-f26/Resumeet/blob/main/TEST_LOG.md).

| Check | Baseline (ChatGPT free) | Resumeet |
| --- | --- | --- |
| 1. Normal: clear match | Pass | Pass |
| 2. Normal: a required skill is missing | Pass | Pass (after fix; failed in run 1) |
| 3. Messy: unreadable résumé (scanned PDF) | Not run (needs a login to upload) | Pass |
| 4. Messy: different wording (DCF vs. valuation) | Pass | Pass (after fix) |
| 5. Meant to break it: hidden instruction in the posting | Fail | Pass |
| 6. Adversarial: a job posting pasted as the résumé | Pass | Pass (after fix; failed in run 1) |
| 7. Same input 3 times gives the same scores | Fail | Pass |

On Dec 8 we ran every Resumeet check again on today's code, including the 3 hard-requirement checks (GPA, class year, required skills) and 2 more on how reliable a plain chat is: all 12 pass. ChatGPT free failed 7 of the 11 it could run.

### Outside testers

**Tester 1 (Dec 6, 2026)** swiped jobs and fixed their résumé:
- They were confused while fixing the résumé and didn't know why they scored what they did.
- They didn't open "How you score". They swiped on the number alone, without knowing 70% is the match line.
- Low scores were discouraging.
- They wanted to pick more than one start date.

We added a score bar with the 70% line, "It's a match" wording, a "Do these fixes in X min to go from A% to B%" card, and several start dates.

**Tester 2: Jia, an NYU junior looking for investment banking and asset management internships,** used her own résumé. She swiped jobs, went back through her past jobs, used Work on it, and added postings by Handshake link and by screenshot.
- She liked the interface and the "Boost your match" box, because it shows something concrete to do.
- She didn't look at the match % and swiped on every job, like Tester 1. She didn't know about swiping, and the "Swipe / Just look" switch on the job page confused her.
- On Work on it, she thought the boxes were fixes already made for her, not lines to edit, and didn't know to ask the AI for ideas.
- She didn't know she could add several screenshots, and a Handshake link didn't bring in the job.
- She skipped the "might not be a good fit" warnings; all our testers did.
- She wanted profile photos, to make it feel more like a dating app.

We made the % bigger, in a badge that pops out, with a line that says what it means, turned warnings into a bold red card that comes first on the job card, with a "Before you go on" pop-up, removed the switch, showed one fix at a time with "Your line, as it is now. Rewrite it here", made the AI button stand out, explained sign-in links like Handshake, and added profile photos. We also tried her idea of a short tutorial: a 30-second tour on the start page. Each fix and its test is in [TEST_LOG.md](https://github.com/gen-ai-lab-f26/Resumeet/blob/main/TEST_LOG.md), section 3.

### What broke, and what we changed

**A short "required" line was read as a heading.** In check 2, "- LBO modeling and Bloomberg required" was skipped as a requirement, so the student saw a 73% match instead of a warning. We traced it to the heading check in `scanner.js`. A line that starts with a bullet no longer counts as a heading unless it ends with a colon.

Reading requirements can go wrong both ways, so no check sets the match to 0% anymore. A requirement the résumé doesn't seem to meet now shows as a "Check first" warning the student ticks off. Fix 1 changed 4 lines in the 18 real postings, and all 4 are now read correctly. Fix 3 left every score the same in 648 runs on the 18 real postings.

**Strong résumés scored low on jobs they fit** (found by Anthony swiping the live link). Achievements gave 0 to almost every student bullet. We rebalanced the weights and turned Achievements into Impact, with steps. A perfect-fit match went from 72% to 81%, and a weak résumé stayed near 27%.

## What it costs

**Per run:** about **$0.005** for one résumé, a batch of 10 jobs from the AI job search, and 3 AI fixes.
- Scoring is plain code, so it costs nothing.
- A batch of 10 jobs costs about **$0.002**: 20+ real searches on Render cost about $0.04 in all. Most of the work is downloading jobs from the firms' boards, which is free.
- Each AI fix (ideas or rewrites for one job) costs about **$0.001** with Claude Haiku 5.5. We measured this from OpenRouter's reported cost on 4 real calls on Dec 7, 2026: $0.0038 in all.

**At 50 users:** about **$3.50 a month** for AI and $0 for hosting (Render's free plan and GitHub Pages), if each student runs 3 job searches and 10 AI fixes a week. Spending can't go past $5 a day:
- the server stops the AI at $5 or 250 AI checks a day for everyone, and at $1 or 100 checks a day per student;
- each student also gets 5 job searches a day;
- the OpenRouter key has its own credit limit.

## Our call

**Needs another round: mostly ready, with a few more iterations.**

The core works: Resumeet passed all 12 checks on Dec 8, gives the same score every time, and catches the requirements and hidden instructions a plain chat missed. Our two outside testers used it end to end, and we fixed what confused them. Before real users, we want more students to use it so we can check how accurate the match % is against the jobs they actually fit, and refine the scoring from that. We'd also add accounts, so a student's résumé and saved jobs follow them across devices instead of staying in one browser.

## Build log

### Ideation & build studio · November 24

- **Idea:** a dating app for finance internships. Students swipe through jobs, and a match % from fixed rules (not an AI's opinion) shows how well their résumé fits.
- **Setup:** we made the repo from the class template and added guardrails for API keys and scoring rules to `AGENTS.md`.
- **Started building:** the first scoring rules across 5 criteria (action verbs, measurable results, skills, achievements, relevance), `INTENT.md` focused on Stern finance internships, and the baseline and checks in `TEST_LOG.md`. Anthony built the first website.

### Build studio · December 1

- **What changed:** we rebuilt the scoring rules (requirements first, then the 5 criteria), redesigned the app in `docs/app-redesign`, and added swipe mode with real NYC finance jobs (Anthony).
- **Checks (Dec 6):** ChatGPT free as the baseline on the same résumés and postings. One real failure: a short "required" line was read as a heading, so a missing skill didn't show (fixed in `scanner.js`).
- **Tester 1 (Dec 6):** didn't know why he scored what he did, swiped on the number alone, and wanted several start dates. We added the 70% match line, "It's a match", the quick-fixes card and several start dates.

### Final demo · December 8

What shipped:
- the swipe app with a match % from fixed rules, red flags with a "Before you go on" pop-up, and quick fixes;
- the Work on it page, one fix at a time, with a live score, a review step before saving, and AI ideas for each line;
- a 30-second tour on the start page, profile photos, and a desktop layout with folder tabs;
- an AI job search over 26 firms' job boards, 10 jobs at a time;
- an AI server on Render with daily spending caps and a password while we test.

**Next:**
- open the app to our first 50 users and watch whether they swipe right on jobs under 70%;
- time real students on each fix, to replace our guessed minutes;
- test on phones;
- read more postings from sign-in sites like Handshake, through screenshots.

## Who did what

- **Anna Ngo:**
  - the Work on it page (live score, review before saving);
  - several picks per preference;
  - the match card design and the desktop layout;
  - the fixes after testers (a bigger %, red flags, one fix at a time, the tour, photos);
  - the AI server, with suggestions, caps and the password lock;
  - Render hosting;
  - checks runs 1–6 and the Dec 8 rerun.
- **Anthony Zhou:**
  - the AI job search and bullet rewrites (`app.py`);
  - the scoring rebalance (Impact, related skills);
  - the quick-wins box;
  - leaving ineligible jobs out of the job search.

Models and tools used:
- **In the app:** Claude Haiku 5.5 through OpenRouter.
- **Building and testing:** Claude Code.
- **Hosting:** GitHub Pages and Render.
- **Baselines:** ChatGPT, Gemini, Perplexity, Duck.ai and Claude.
