"""FastAPI Spam/Ham prediction service for the portfolio contact form.

Loads the pre-trained scikit-learn Pipeline from ml-service/artifacts/spam_classifier.joblib once
on application startup and serves predictions without retraining on requests.
"""

from __future__ import annotations

import logging
import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal

import joblib
from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field, field_validator

logger = logging.getLogger("spam-classifier-api")

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_MODEL_PATH = BASE_DIR / "artifacts" / "spam_classifier.joblib"
FALLBACK_MODEL_PATH = BASE_DIR / "model.joblib"
MAX_MESSAGE_LENGTH = 5000


def parse_threshold(raw_value: str | None, fallback: float = 0.5) -> float:
    if raw_value is None or not raw_value.strip():
        return fallback
    try:
        parsed = float(raw_value.strip())
    except ValueError:
        return fallback
    return parsed if 0.0 <= parsed <= 1.0 else fallback


DEFAULT_SPAM_THRESHOLD = parse_threshold(os.getenv("SPAM_THRESHOLD"), 0.5)
def resolve_model_path() -> Path:
    configured = os.getenv("SPAM_MODEL_PATH", "").strip()
    if configured:
        return Path(configured)
    if DEFAULT_MODEL_PATH.exists():
        return DEFAULT_MODEL_PATH
    return FALLBACK_MODEL_PATH


MODEL_PATH = resolve_model_path()

DEFAULT_CORS_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://thameem-07.github.io",
]
EXTRA_ORIGINS = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]
ALLOWED_ORIGINS = list(dict.fromkeys([*DEFAULT_CORS_ORIGINS, *EXTRA_ORIGINS]))


class PredictRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=MAX_MESSAGE_LENGTH)
    threshold: float | None = Field(default=None, ge=0.0, le=1.0)

    @field_validator("message")
    @classmethod
    def validate_message_not_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Message cannot be empty or whitespace only.")
        return cleaned


class PredictResponse(BaseModel):
    prediction: Literal["ham", "spam"]
    label: Literal["ham", "spam"]
    is_spam: bool
    spam_probability: float
    ham_probability: float
    confidence: float
    threshold: float


@asynccontextmanager
async def lifespan(application: FastAPI):
    application.state.model = None

    if not MODEL_PATH.exists():
        logger.error(
            "Startup error: trained model file not found (expected artifacts/spam_classifier.joblib). "
            "Ensure the trained model artifact is committed before deploying."
        )
    elif MODEL_PATH.stat().st_size <= 0:
        logger.error("Startup error: trained model file is empty.")
    else:
        try:
            application.state.model = joblib.load(MODEL_PATH)
            logger.info("Loaded spam classification pipeline successfully.")
        except Exception:
            logger.exception("Startup error: failed to load trained spam classification pipeline.")

    yield


def is_docs_enabled() -> bool:
    explicit = os.getenv("ENABLE_DOCS")
    if explicit is not None and explicit.strip():
        return explicit.strip().lower() == "true"
    # Disable public Swagger docs automatically on Render unless explicitly opted in
    return os.getenv("RENDER", "").strip().lower() != "true"


ENABLE_DOCS = is_docs_enabled()

app = FastAPI(
    title="Portfolio Spam Classifier API",
    version="1.0.0",
    docs_url="/docs" if ENABLE_DOCS else None,
    redoc_url="/redoc" if ENABLE_DOCS else None,
    openapi_url="/openapi.json" if ENABLE_DOCS else None,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)


@app.exception_handler(RequestValidationError)
async def handle_validation_error(_request: Request, exc: RequestValidationError):
    first_error = exc.errors()[0] if exc.errors() else {}
    msg = first_error.get("msg", "Invalid request payload.")
    return JSONResponse(
        status_code=422,
        content={
            "ok": False,
            "error": msg,
        },
    )


@app.exception_handler(Exception)
async def handle_unexpected_error(_request: Request, _exc: Exception):
    logger.exception("Unhandled error while serving prediction request.")
    return JSONResponse(
        status_code=500,
        content={
            "ok": False,
            "error": "Internal prediction service error.",
        },
    )


@app.get("/")
def root():
    return {
        "ok": True,
        "service": "portfolio-spam-classifier",
        "health": "/health",
    }


@app.get("/health")
def health():
    model_loaded = app.state.model is not None
    if not model_loaded:
        return JSONResponse(
            status_code=503,
            content={
                "ok": False,
                "status": "unavailable",
                "model_loaded": False,
            },
        )

    return {
        "ok": True,
        "status": "running",
        "model_loaded": True,
    }


@app.post("/predict", response_model=PredictResponse)
def predict(payload: PredictRequest):
    model = app.state.model
    if model is None:
        raise HTTPException(
            status_code=503,
            detail="Classification model is unavailable.",
        )

    probabilities = model.predict_proba([payload.message])[0]
    classes = [str(cls).lower() for cls in model.classes_]

    if "ham" not in classes or "spam" not in classes:
        raise HTTPException(
            status_code=500,
            detail="Classification model configuration is invalid.",
        )

    ham_probability = float(probabilities[classes.index("ham")])
    spam_probability = float(probabilities[classes.index("spam")])

    effective_threshold = (
        payload.threshold if payload.threshold is not None else DEFAULT_SPAM_THRESHOLD
    )
    is_spam = spam_probability >= effective_threshold
    category: Literal["ham", "spam"] = "spam" if is_spam else "ham"
    confidence = spam_probability if is_spam else ham_probability

    return PredictResponse(
        prediction=category,
        label=category,
        is_spam=is_spam,
        spam_probability=round(spam_probability, 6),
        ham_probability=round(ham_probability, 6),
        confidence=round(confidence, 6),
        threshold=effective_threshold,
    )
