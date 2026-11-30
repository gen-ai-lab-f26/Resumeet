INTENT.md: one-page product brief
Keep it to one page. Write it first, then update it when testing changes your mind.

Product: Resume Scanner Pro · Team: Anna Ngo, Anthony Zhou · Product Page: https://gen-ai-lab-f26.github.io/resume_scanner_pro/

1. Who is it for?
A real person or group you can put the prototype in front of before December 8. Not "students" or "busy professionals."

The person: Alan, an NYU junior/senior applying for research assistant (RA) positions in NYU labs. RA spots are competitive, and each lab looks for very specific skills, methods, and topics. Alan has applied to several and heard nothing back, because his resume doesn't show how his experience fits each lab. [Alan is a real student we know / a persona based on students like him]
How you'll reach them to test: [classmates and friends applying for RA roles; undergrad research programs such as DURF; lab Slack channels or department email lists]. Anna is covering the finance side: [Stern students applying for finance internships].
2. Their workflow today, and with your product
Today (before): Alan reads a lab's RA posting or website, guesses what they want, edits his resume by hand or pastes it into ChatGPT, and gets general advice like "add more detail." He can't tell which of his experiences matter most to that lab, so he sends nearly the same resume everywhere.
With your product (after): It works like a dating app for jobs. Alan pastes his resume and a few RA postings. The app builds a match profile for each side: must-have skills and tools, nice-to-haves, research topics ("shared interests"), experience level, and availability. Code compares the two profiles and gives each posting a match % with a label ([Strong match / Worth applying / Not a match]), a "You matched because…" list, and any dealbreakers (a must-have the resume doesn't show). Postings show up one at a time as cards, best match first: Alan swipes right to save one to apply to, or swipes left to skip it. For each saved posting he sees which bullets to fix before he applies.
3. Your core claim
One sentence a tester could prove wrong.

On the held-out 20% of labeled resume–posting pairs, Resume Scanner Pro misses fewer real matches (false negatives) than a plain AI chat given the same pairs, without marking more than [X]% of all pairs as matches, and every "You matched because…" reason points to a real line in both the resume and the posting.

4. Why not just use a plain AI chat?
What your product does that pasting the problem into ChatGPT, Claude or Gemini does not.

A plain chat gives a one-off opinion that changes each time you ask, and it can't fairly compare several postings side by side.
We pull out the same fixed set of parameters from every resume and posting, then code (not the model) computes the match % using fixed weights in scoring_rules.py. Same inputs give the same score.
Dealbreakers are checked by code: if a posting requires a skill that is nowhere in the resume, the app says so instead of glossing over it.
Every reason must quote the resume and the posting, so the student can check it in seconds.
It makes job hunting something people want to open. Many students put off applying because it's hard to start and easy to stall: a blank search bar, long postings, no sense of progress. A plain chat makes that worse, since the student has to do all the starting. We borrow the part of dating apps that pulls people in: one card at a time, a quick yes or no, and the small reward of "It's a match!" Job seeking becomes a few minutes of swiping instead of an evening of dread, and the momentum carries the student from browsing to actually applying. [We test this: do testers swipe through more postings and save more to apply to than with a plain chat or a job board?]
It's built for deciding, not reading: a chat hands back paragraphs of advice, while we hand back a stack of match cards to swipe through. Each swipe is also feedback: if students keep swiping right on postings we scored low, our threshold is too strict.
5. Where a person checks the AI
The step where a person reviews or approves before anything is sent, spent, saved or published.

Every run: before scoring, the student sees the match profile the AI pulled from their resume and from each posting, and can fix anything it got wrong (a missed skill, a wrong topic). The app never sends applications or emails; the student decides where to apply (the swipe) and makes their own edits.
Before we trust the scores: people label real resume–posting pairs as "match" or "not a match" ([a lab member / an RA who has hired before / us]). We split the labeled pairs 80% / 20%: we set the weights and thresholds in scoring_rules.py using only the 80%, then check them once on the 20% we never looked at, and log the results in TEST_LOG.md. This costs only the time to label [number] pairs and a few model runs.
6. What one run costs
Run it ten times and divide. In your cube, compare the "On me" credit before and after.

Cost per run: $
How you measured it:
7. Your first 50 users
Where they are, and how you'd reach them.

8. Not building (yet)
Searching job boards or lab websites for postings; the student pastes in the postings they found
Writing cover letters or emails to professors
Rewriting the whole resume automatically; the student makes the edits
9. Riskiest assumption
The one thing that sinks the product if it's wrong. Test it first.

That our match % catches real matches. Both mistakes hurt, but a false negative is worse:

False positive (we say "match," it isn't): the student spends one application on a long shot. That costs a little time, and it was still worth a try.
False negative (we say "not a match," it was): the student swipes left on a job they could have gotten. That's a lost opportunity they never find out about.
So we set the match threshold low on purpose: most postings that might fit should show up as matches. The risk on the other side is that if almost everything is a match, the score stops meaning anything. We test this first on the held-out 20%: how many real matches we miss, and what share of all pairs we call a match.

Second risk: [Many NYU RA roles have no formal posting; students email a professor after reading the lab's website or papers. If that's the usual case, we match against the lab's research page instead, and must check that still gives useful scores.]
