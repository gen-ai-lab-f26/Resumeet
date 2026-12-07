# AGENTS.md: rules for your coding agent

Your agent reads this file first. Keep it short and current.

## Project

- **What this builds:** [One or two sentences]
- **Who it's for:** see `INTENT.md`
- **Stack:** [For example: Python 3.12, one HTML page, the OpenRouter API]
- **Product Page:** `docs/index.md`, plain Markdown that GitHub Pages turns into the team's public page. Fill it only with facts from `INTENT.md` and `TEST_LOG.md`, and leave a [bracket] where the team has no answer yet.

## Commands

- **Install:** `python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt`
- **Run:** `python3 app.py`, then open http://localhost:8000 (AI needs `OPENROUTER_API_KEY` in `.env`)
- **Check:** `python3 app.py --check` (one test request to OpenRouter)

## Rules

1. **Plan first.** Before changing more than one file, propose a short plan and wait for a yes.
2. **Small changes.** One change at a time, small enough to explain in a sentence.
3. **Explain it.** Say what changed, why, what could break, and how you checked it.
4. **Check your work.** Run the checks and record the results in `TEST_LOG.md`. Never invent a result.
5. **No secrets in code.** Read keys from `.env`. Add new variable names to `.env.example`, never their values.
6. **Ask before acting on the world.** Don't send messages, spend money or publish anything without a person's OK.
7. **Stop when stuck.** If a fix fails twice, stop, say what failed, and ask before trying a third way.

## Project guardrails

### API keys and secrets

- Never open, read, print, or edit `.env`.
- Read API keys in code only with `os.getenv`. Never hardcode API keys, tokens, or passwords anywhere in the code, docs, or commit messages.
- Never put real keys in `.env.example`; it only holds placeholder values.

### Scoring rules

- All scoring lists, weights, and formulas live in `scoring_rules.py`. Never hardcode them anywhere else.
- Never add, remove, or change scoring rules on your own, and never invent new criteria. Only our team (Anna and her teammate) decides changes to `scoring_rules.py`; edit it only when one of us explicitly asks.
