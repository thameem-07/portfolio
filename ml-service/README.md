# Portfolio Spam Classifier (FastAPI ML Service)

Standalone Python FastAPI service that classifies portfolio contact form messages as `ham` (legitimate) or `spam` (potentially unwanted) using a pre-trained scikit-learn `Pipeline` (`TfidfVectorizer` + `MultinomialNB`).

The trained model is stored in `artifacts/spam_classifier.joblib` and loaded once at application startup — the service never retrains on incoming requests or during startup.

## Endpoints

- `GET /` — Minimal service metadata.
- `GET /health` — Service status and `model_loaded` flag (`HTTP 200` when ready, `HTTP 503` if model failed to load).
- `POST /predict` — Classifies `{"message": "..."}` and returns `prediction`, `label`, `is_spam`, `spam_probability`, `ham_probability`, `confidence`, and `threshold`.

## Local Development

```bash
cd ml-service
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Optional: retrain offline (only needed if updating the model)
python train.py

# Start the API locally
uvicorn app:app --reload --host 127.0.0.1 --port 8000
```

## Deploying to Render

Before creating the service on Render, make sure the `ml-service/` directory — including `ml-service/artifacts/spam_classifier.joblib` — is committed and pushed to your GitHub repository.

### Manual Render Dashboard Settings (Web Service)

1. In Render, click **New + → Web Service** and connect your GitHub repository (`thameem-07/portfolio`).
2. Configure the following fields:
   - **Name:** `portfolio-spam-classifier` (or your preferred name)
   - **Branch:** `main`
   - **Root Directory:** `ml-service`
   - **Language / Runtime:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/health`
3. Add these **Environment Variables** (no secrets required):
   - `PYTHON_VERSION` = `3.12.8`
   - `SPAM_THRESHOLD` = `0.5`
   - `ALLOWED_ORIGINS` = `https://thameem-07.github.io` *(add any additional frontend domains comma-separated)*
   - `ENABLE_DOCS` = `false` *(set to `true` only if you want public `/docs` Swagger UI)*
4. Click **Create Web Service**.

*(A reference [render.yaml](./render.yaml) is also included inside `ml-service/`. Note that Render Blueprint auto-detection reads `render.yaml` from the repository root, so use the manual dashboard settings above with `Root Directory: ml-service` unless you copy `render.yaml` to the repository root.)*

## Verifying After Render Deployment

Replace `<your-render-url>` with your assigned `https://*.onrender.com` URL:

```bash
# 1. Health check
curl https://<your-render-url>/health

# 2. Legitimate (HAM) test
curl -X POST https://<your-render-url>/predict \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello, I am interested in discussing an internship opportunity."}'

# 3. Spam test
curl -X POST https://<your-render-url>/predict \
  -H "Content-Type: application/json" \
  -d '{"message":"Congratulations! You have won a FREE prize. Click here now!"}'
```
