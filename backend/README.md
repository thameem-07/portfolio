# Portfolio Contact API (Express Backend)

Standalone Node.js + Express contact backend for the GitHub Pages portfolio (`https://thameem-07.github.io`).

## Request Flow

1. Validates `name`, `email`, and `message` on the server (`POST /api/contact`).
2. Enforces rate limiting (`express-rate-limit`), strict CORS (`https://thameem-07.github.io`), and a `16kb` JSON payload limit.
3. Sends `{"message": "..."}` server-to-server to the deployed FastAPI spam classifier (`https://portfolio-spam-classifier.onrender.com/predict`) with fail-closed error handling (`SPAM_FAIL_OPEN=false`).
4. Rejects `SPAM` with `HTTP 422` before calling Resend.
5. Sends confirmed `HAM` messages via Resend (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`) and returns `HTTP 200` only after Resend confirms acceptance.

## Deploying to Render (Web Service)

Create a **New + → Web Service** on Render connected to `thameem-07/portfolio`:

- **Root Directory:** `backend`
- **Runtime:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/health`

### Required Environment Variables on Render

- `NODE_ENV` = `production`
- `ALLOWED_ORIGINS` = `https://thameem-07.github.io`
- `SPAM_CLASSIFIER_URL` = `https://portfolio-spam-classifier.onrender.com`
- `SPAM_FAIL_OPEN` = `false`
- `RESEND_API_KEY` = *(your secret Resend API key)*
- `CONTACT_TO_EMAIL` = `muhammadhthameem123@gmail.com`
- `CONTACT_FROM_EMAIL` = *(a verified sender address from your Resend account, e.g. `Portfolio Contact <contact@yourdomain.com>`)*

### Optional Environment Variables

- `SPAM_CLASSIFIER_TIMEOUT_MS` = `10000`
- `RATE_LIMIT_WINDOW_MS` = `900000`
- `RATE_LIMIT_MAX` = `10`

## Connecting GitHub Pages After Render Deployment

Once Render assigns your public URL (for example, `https://portfolio-contact-api.onrender.com`):

1. Open GitHub **Settings → Secrets and variables → Actions → Variables**.
2. Set `NEXT_PUBLIC_CONTACT_ENDPOINT` to `https://<your-express-service>.onrender.com/api/contact`.
3. Re-run the `Deploy Portfolio to GitHub Pages` workflow.
