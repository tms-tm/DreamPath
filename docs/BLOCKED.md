# Blocked Tickets

_(No currently blocked tickets — T-04 through T-12 resolved and verified.)_

## T-20: Deploy initial prototype to Vercel with environment variables and live URL smoke test

- **Error:** `vercel` CLI is not installed (`vercel: The term 'vercel' is not recognized...`) and no Vercel authentication token or linked Vercel project exists in the workspace.
- **What was tried:**
  1. Checked for `vercel` CLI (`vercel whoami`), which is not installed.
  2. Verified `npm run build` passes locally (`next build` 13/13 static pages), but live Vercel deployment and environment variable configuration require manual Vercel account authentication / dashboard linking.

## T-32: Online setup for user testing

- **Waiting for:** the owner's Supabase project and Vercel account. No keys are stored in the workspace.
- **Next step:** follow `docs/DEPLOYMENT.md`. Until then, accounts, cloud sync and account deletion are untested.
