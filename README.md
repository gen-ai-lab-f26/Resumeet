# Resumeet

> **One line:** for NYU Stern students applying to finance internships: swipe through open NYC jobs like a dating app, see a match % for each one from fixed rules, and learn which résumé bullets to fix before applying.

- **Team:** Anna Ngo, Anthony Zhou
- **Product Page:** https://gen-ai-lab-f26.github.io/Resumeet/
- **Live app (no AI):** https://gen-ai-lab-f26.github.io/Resumeet/app-redesign/
- **Live app with AI (testing, password-protected):** https://resumeet-b23g.onrender.com. Ask the team for the password.

## What the app does (Dec 8)

- **Add a résumé once** (file, pasted text, link or screenshot) and pick fields, role type, start dates, length and work style.
- **Swipe open NYC finance jobs**, best fit first: right to save, left to pass, down to work on your résumé for that job. With AI on, the AI picks 10 jobs at a time from 26 firms' job boards; you can also paste any posting.
- **A match % from fixed rules** (`scanner.js` + `scoring_rules.py`; "It's a match" at 70% or more). The AI never sets the score.
- **Red flags** for a class year, GPA or required skill the résumé doesn't show. Saving a flagged job asks you to check it first.
- **Work on it:** one fix at a time, your score updates as you type, AI ideas for a line if you ask, and a review of every change before it's saved.
- **New here?** A 30-second hands-on tour on the start page, with a sample résumé and 2 sample jobs. Nothing from the tour is saved.

Your résumé, photos and saved jobs stay in your own browser. Test results are in [`TEST_LOG.md`](./TEST_LOG.md).

## Start here

1. **Turn on your Product Page:** Settings → Pages → Deploy from a branch → main → /docs → Save. About a minute later it's live at the address above.
2. **Add your teammates:** Settings → Collaborators and teams → Add people, with the Write role.
3. **Start [`INTENT.md`](./INTENT.md) during Week 5 (November 24):** who it's for, their workflow today, and your riskiest assumption.
4. **Build the smallest version that runs on a real case,** and start testing it early.
5. **Log your checks and testers in [`TEST_LOG.md`](./TEST_LOG.md) as you go,** not the night before.
6. **Keep your Product Page current** in [`docs/index.md`](./docs/index.md). It's plain text: replace everything in [brackets].

## Make your commits count

Everyone on the team commits to this repo on at least two different days every week. It's part of your own grade. Git only knows a commit is yours if it knows who you are, so run this once in your cube or on your laptop, with your own name and the email on your GitHub account:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

If GitHub keeps your email private, use the noreply address it shows under Settings → Emails. Commits you make on GitHub's website count automatically.

## The easiest way to edit

You don't need to install anything. On GitHub, open a file, press the pencil to edit it, then press **Commit changes**. Your Product Page updates about a minute later.

To add your screenshot, open the `docs` folder, choose **Add file → Upload files**, and upload a picture named `demo.png`. It replaces the placeholder.

## Let your agent help

Clone this repo into your cube or onto your laptop, start your agent (Pi, Claude Code or Codex) inside the folder, and try:

- "Read INTENT.md and TEST_LOG.md, then fill in docs/index.md. Don't make anything up: leave a [bracket] wherever we don't have the answer yet."
- "Show me what changed, write a short commit message that says why, then commit and push."

## What's in this repo

| File | What it's for | Hand in? |
| --- | --- | --- |
| [`docs/index.md`](./docs/index.md) | Your public Product Page: pitch, demo, evidence | Its link |
| [`INTENT.md`](./INTENT.md) | Your one-page product brief | Yes |
| [`TEST_LOG.md`](./TEST_LOG.md) | Baseline, five checks, testers, fixes | Yes |
| [`AGENTS.md`](./AGENTS.md) | The rules your agent reads first | |
| [`.env.example`](./.env.example) | Where API keys go. Your real `.env` stays off GitHub. | |
| [`docs/app-redesign/`](./docs/app-redesign/) | The app as published (GitHub Pages and Render) | |
| [`Resumeet_upload/`](./Resumeet_upload/) | Working copy of the app, `scoring_rules.py`, and the AI server (`server/`) | |
| [`app.py`](./app.py) | AI job search and rewrites, runnable on its own | |
| [`render.yaml`](./render.yaml) | Render settings for the AI server (no secrets) | |

The [Final Project brief](https://www.icerynk.com/c/fa26-tech-ub-41-7w2-001/content/final-project-ai-product-and-demo) in Icerynk has the rubric and the submission box.

## Working from your cube or laptop

```bash
git clone https://github.com/gen-ai-lab-f26/<your-repo>.git
cd <your-repo>
```

Pull before you start (`git pull`), commit when something works, and push when you're done (`git push`). Pushing from your cube asks for your GitHub username and a password: use a personal access token (GitHub → Settings → Developer settings → Personal access tokens), never your GitHub password. Treat the token like a password and keep it out of the repo.

## Running it

There are two live links:

- **GitHub Pages** (no AI): scores jobs with the team's rules and shows our list of real NYC jobs.
- **Render** (with AI, password-protected while we test): https://resumeet-b23g.onrender.com. See "AI on the live link" below.

The match score never comes from the AI on either link.

**On your laptop, with all the AI (the same server Render runs):**

```bash
set -a; source .env; set +a
python3 Resumeet_upload/server/resumeet_server.py
```

Then open http://127.0.0.1:8770/app-redesign/. It needs only Python's standard library, and `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` in `.env`. Leave `SITE_PASSWORD` out of `.env` on your laptop.

**Or Anthony's `app.py` on its own** (job search and rewrites only):

1. Get an OpenRouter key at https://openrouter.ai/keys. Give it a credit limit, like $2–5.
2. In this folder, copy `.env.example` to `.env` and put your key after `OPENROUTER_API_KEY=`. Never commit `.env`.
3. Install and run:

```bash
python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt
python3 app.py --check
python3 app.py
```

`--check` sends one small test request so you know the key works. Then open http://localhost:8000.

What the AI adds:

- **Swipe jobs:** the AI reads the resume and picks up to 20 open NYC jobs from firms' own job boards (Greenhouse and Ashby). It can only choose from postings `app.py` downloaded, so it can't make up a job.
- **Work on it:** "Suggest rewrites with AI" rewrites the bullets on screen for that job, without adding facts. Placeholders like `[X%]` are for the student's real numbers.
- The match score never comes from the AI. Every job is scored by `scanner.js` with the rules in `scoring_rules.py`.

Settings in `.env`, all optional: `OPENROUTER_MODEL` for the job search and `OPENROUTER_REWRITE_MODEL` for the wording fixes (both default to `anthropic/claude-haiku-5.5`, the cheapest; `anthropic/claude-opus-5.5` writes better but costs about 40 times as much), and `AI_BUDGET_PER_PERSON` (default `0.50` dollars). The terminal shows the cost of every AI call.

### AI on the live link (hosted on Render)

The key can't live in a web page, so one server on Render's free plan holds it: `Resumeet_upload/server/resumeet_server.py`. It serves the same pages as GitHub Pages (`docs/`) and all the AI: résumé suggestions on the Work on it page, plus the AI job search and bullet rewrites from `app.py` (it reuses `app.py`'s job boards and prompts, but sends their AI calls through its own key handling and caps). `render.yaml` has every setting except the secrets.

It's live at https://resumeet-b23g.onrender.com (since Dec 7). To set it up again from scratch:

1. Sign in at https://render.com with GitHub, and give Render access to this repo only.
2. Open https://dashboard.render.com/select-repo?type=blueprint (or **+ New → Blueprint**; not Web Service or Static Site, which skip `render.yaml`) and click **Connect** next to this repo.
3. Name it `resumeet`, branch `main`. Render asks for three values; type them there and nowhere else: `OPENROUTER_API_KEY`, `OPENROUTER_MODEL` (e.g. `anthropic/claude-haiku-5.5`) and `SITE_PASSWORD` (a password for testing).
4. Click **Deploy Blueprint**. After 2–5 minutes the app is live at the address Render shows.

Every push to `main` redeploys it.

While `SITE_PASSWORD` is set, the browser asks for it before showing anything, so only people you give it to can use the site. Delete it in Render (Environment) to open the site to everyone.

Spending caps, each day: each student gets 100 AI checks or $1, and the whole app 250 checks or $5, whichever comes first (every suggestion, job search or rewrite is one check). The AI job search shows 10 jobs at a time; after swiping them, **Find 10 more jobs for me** brings 10 the student hasn't seen. Each student gets 5 searches a day (`AI_JOB_SEARCHES_PER_DAY`, changeable in Render); extra jobs the AI picked are shown first, so a search is only used when they run out. Also give your OpenRouter key a credit limit. The free server sleeps after 15 idle minutes; the first visit after that takes up to a minute. Details: `Resumeet_upload/server/README.md`.

The GitHub Pages link keeps working without AI (`ai_server.js` is empty, so the AI stays off there).
