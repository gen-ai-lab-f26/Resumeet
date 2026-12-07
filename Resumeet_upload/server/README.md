# Resumeet server: AI suggestions with OpenRouter

The app works without this server. The server adds these things:

- **AI suggestions** on the Work on it page. For each line, the AI suggests
  verbs that fit the line and the role, spots repeated verbs, and shows where
  to add a number or a result.
- **Résumés from a link** (Google Doc, Google Drive, Dropbox, or a public PDF).
- **Job postings from a link** (`/api/job-from-link`, no AI, free). It reads the page's
  JobPosting data or its text. Sites that load the posting with JavaScript
  (like Workday) can't be read this way, so the page asks for a screenshot.
- **Daily caps,** so a bug or a busy day can't run up your bill.

The AI never sets a score, and it never fills in numbers. Its suggested wording
leaves `[number]` blanks, and the app won't save a line until the student
replaces them.

It also runs the team's **AI job search** and **bullet rewrites** from
`app.py` (`/api/jobs`, `/api/rewrite`). It reuses `app.py`'s job boards and
prompts, but their AI calls go through this server, so they use the same key
handling, password lock and caps. Each one counts as one AI check.

The job search shows 10 jobs a round (`AI_JOBS_PER_ROUND`). After swiping
them, **Find 10 more jobs for me** brings jobs the student hasn't seen; each
student gets 5 searches a day (`AI_JOB_SEARCHES_PER_DAY`). Change either in
Render (your service > Environment).

## Why a server at all

Anything in a web page, including a key, can be read by anyone who opens the
page. So the key lives only on the server:

1. the browser asks the server for suggestions;
2. the server reads the key with `os.getenv("OPENROUTER_API_KEY")`;
3. the server calls OpenRouter and sends back only the suggestions.

The key never reaches the browser, the page or GitHub.

## Step by step (on your laptop)

1. **Get a key.** Sign in at openrouter.ai, go to **Settings > Keys** and
   create a key.
2. **Set a credit limit on that key** in the same place, e.g. $5. This is
   your strongest protection: OpenRouter refuses calls past the limit, even
   if our code has a bug.
3. **Add a little credit** (Settings > Credits), e.g. $5. Turn auto top-up off.
4. **Make your `.env` file** in the `resume_scanner_pro` folder:

   ```bash
   cp .env.example .env
   ```

5. **Fill in `.env`** in your own editor (not in a chat or a commit):
   - `OPENROUTER_API_KEY=` your key;
   - `OPENROUTER_MODEL=` a small, cheap model's exact ID, copied from
     openrouter.ai/models.

   The caps are already set. Each day, the whole app gets $5.00 or 250 AI
   checks, and each student gets $1.00 or 100 AI checks. AI stops at
   whichever limit comes first.
6. **Start the server** from the `resume_scanner_pro` folder:

   ```bash
   set -a; source .env; set +a; python3 Resumeet_upload/server/resumeet_server.py
   ```

   In Claude Code you can instead start the `resumeet-server` preview.
7. **Open** http://127.0.0.1:8770/app-redesign/, open a job, tap **Work on
   it**, then **✨ AI suggestions for this job**.

## Keeping the key safe

- **`.env` is in `.gitignore`.** Check it with
  `git check-ignore -v .env`. It should print the `.gitignore` line.
- **Never put a key in `.env.example`, code, docs, commit messages or chat.**
  `.env.example` is committed, so it holds names only.
- **Check before every commit:** `git diff --cached` should show no key
  (OpenRouter keys start with `sk-or-`).
- **If a key ever leaks** (pushed, pasted, shared): delete it at
  openrouter.ai > Settings > Keys right away and make a new one. Removing it
  from git history isn't enough, because copies may already exist.
- **GitHub secret scanning:** in the repo's Settings > Code security, turn on
  *Secret scanning* and *Push protection*. GitHub then blocks a push that
  contains a known key format.
- **The browser never gets the key:** the page only calls `/api/...` on your
  server.

## Putting it online with Render (free)

`render.yaml` in the repo root has every setting except your key and model.

1. Push the repo to GitHub.
2. Go to render.com, sign in with GitHub, and allow access to this repo.
3. Click **New > Blueprint** and pick the repo.
4. Render asks for three values. Type them there and nowhere else:
   - `OPENROUTER_API_KEY`: your key;
   - `OPENROUTER_MODEL`: e.g. `anthropic/claude-haiku-5.5`;
   - `SITE_PASSWORD`: a password you make up for testing.
5. Click **Deploy Blueprint**. After 2–5 minutes the app is live at
   `https://resumeet-xxxx.onrender.com` (the AI included). Ours is
   https://resumeet-b23g.onrender.com.

**Password lock for testing.** While `SITE_PASSWORD` is set, the browser asks
for it before showing anything (any username works). Share it only with your
team, not in the repo. After 10 wrong tries from one address, that address
waits 10 minutes. To open the site to everyone, delete `SITE_PASSWORD` in
Render (your service > Environment) and save; Render restarts by itself.

Every push to `main` redeploys it. Teammates only need access to the GitHub
repo, not the key or Render.

The free plan sleeps after about 15 idle minutes, so the first visit after
that takes 30–60 seconds.

GitHub Pages keeps working as well, without AI. To give the Pages site AI too:
- set `ALLOWED_ORIGIN=https://<your-github-name>.github.io` on Render;
- add `<script>window.RESUMEET_API = "https://<your-render-address>"</script>`
  before the app's scripts in `docs/app-redesign/index.html`.

Daily usage is counted in `usage.json` next to the server. That file is in
`.gitignore`. On hosts that wipe files on restart, the counts start over, but
the OpenRouter credit limit from step 2 still holds.

## Limits of the caps

- "Per student" means per browser and per network address. A student can get
  more by clearing their browser *and* changing networks. The whole-app caps
  and the OpenRouter credit limit still apply.
- The dollar cap counts what OpenRouter reports for each call. If OpenRouter
  doesn't report a cost, the server counts $0.02 per call (`AI_FALLBACK_COST_USD`).
