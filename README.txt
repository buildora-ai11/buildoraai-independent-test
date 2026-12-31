BUILDORAAI — INDEPENDENT AI TOOL ROUTES

What changed
- Writing Assistant calls /api/writing
- Study Assistant calls /api/study
- Career Toolkit calls /api/career
- Each route has separate server-side environment variable names.
- The existing website's other tools and layouts are retained.

Provider setup is NOT active yet. No API keys are included.

If an eligible provider is later configured, add the relevant variables in Vercel
Project Settings → Environment Variables. Never put keys in index.html or share
them in chat.

Writing:
  WRITING_CF_ACCOUNT_ID
  WRITING_CF_API_TOKEN
  WRITING_CF_MODEL (optional)

Study:
  STUDY_CF_ACCOUNT_ID
  STUDY_CF_API_TOKEN
  STUDY_CF_MODEL (optional)

Career:
  CAREER_CF_ACCOUNT_ID
  CAREER_CF_API_TOKEN
  CAREER_CF_MODEL (optional)

All three are currently expected to use a Cloudflare Workers AI-compatible API.
Provider account eligibility and terms must be checked before setup. Do not create
an account or add billing to proceed with this code-only preparation.

Deploy as a separate Vercel project or preview deployment. Do not replace the
current production site until the tests are complete.
