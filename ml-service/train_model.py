"""Train and evaluate the SMS Spam Collection Naive Bayes classifier.

Workflow:
1. Download and extract the UCI SMS Spam Collection dataset.
2. Load into a Pandas DataFrame with columns `label` and `message`.
3. Remove missing values.
4. Inspect label distribution and duplicate messages.
5. Remove exact duplicate messages before splitting.
6. Separate features and labels.
7. Perform an 80/20 stratified train-test split (random_state=42).
8. Build a scikit-learn Pipeline (TfidfVectorizer + MultinomialNB).
9. Train the pipeline.
10. Predict on the held-out test set.
11. Generate classification report and confusion matrix (and save plot).
12. Display accuracy, precision, recall, and F1-score.
13. Save the complete trained pipeline using Joblib to ml-service/artifacts/spam_classifier.joblib.
"""

from __future__ import annotations

import csv
import io
import json
import sys
import urllib.error
import urllib.request
import zipfile
from datetime import datetime, timezone
from pathlib import Path

import joblib
import matplotlib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import (
    ConfusionMatrixDisplay,
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline

# Use non-interactive backend so matplotlib works cleanly in terminals/CI
matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
ARTIFACTS_DIR = BASE_DIR / "artifacts"

DATASET_FILE = DATA_DIR / "SMSSpamCollection"
MODEL_FILE = ARTIFACTS_DIR / "spam_classifier.joblib"
METRICS_FILE = ARTIFACTS_DIR / "metrics.json"
CONFUSION_MATRIX_PLOT = ARTIFACTS_DIR / "confusion_matrix.png"

UCI_DATASET_URL = (
    "https://archive.ics.uci.edu/static/public/228/sms+spam+collection.zip"
)
UCI_FALLBACK_URL = (
    "https://archive.ics.uci.edu/ml/machine-learning-databases/00228/smsspamcollection.zip"
)


def download_and_extract_dataset() -> Path:
    """Download and extract SMSSpamCollection if not already stored locally."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    if DATASET_FILE.exists() and DATASET_FILE.stat().st_size > 0:
        print(f"Using cached dataset at: {DATASET_FILE}")
        return DATASET_FILE

    last_error: Exception | None = None
    for url in (UCI_DATASET_URL, UCI_FALLBACK_URL):
        try:
            print(f"Downloading UCI SMS Spam Collection from {url} ...")
            request = urllib.request.Request(
                url,
                headers={"User-Agent": "portfolio-spam-classifier/1.0"},
            )
            with urllib.request.urlopen(request, timeout=30) as response:
                zip_bytes = response.read()

            with zipfile.ZipFile(io.BytesIO(zip_bytes)) as archive:
                member = next(
                    (
                        name
                        for name in archive.namelist()
                        if name.endswith("SMSSpamCollection")
                    ),
                    None,
                )
                if member is None:
                    raise RuntimeError(
                        "SMSSpamCollection file was not found inside the ZIP archive."
                    )

                with archive.open(member) as src, DATASET_FILE.open("wb") as dst:
                    dst.write(src.read())

            print(f"Extracted dataset to: {DATASET_FILE}")
            return DATASET_FILE
        except (urllib.error.URLError, zipfile.BadZipFile, OSError, RuntimeError) as exc:
            last_error = exc
            print(f"Warning: download failed from {url} ({exc})", file=sys.stderr)

    raise RuntimeError(f"Unable to download dataset: {last_error}")


def load_and_prepare_data(dataset_path: Path) -> tuple[pd.DataFrame, dict[str, object]]:
    """Load dataset into DataFrame, clean missing values, inspect, and deduplicate."""
    df = pd.read_csv(
        dataset_path,
        sep="\t",
        header=None,
        names=["label", "message"],
        encoding="utf-8",
        quoting=csv.QUOTE_NONE,
        on_bad_lines="skip",
    )

    raw_rows = len(df)

    # Remove missing values
    df = df.dropna(subset=["label", "message"]).copy()
    df["label"] = df["label"].astype(str).str.strip().str.lower()
    df["message"] = df["message"].astype(str).str.strip()
    df = df[df["label"].isin(["ham", "spam"]) & (df["message"].str.len() > 0)]

    after_dropna_rows = len(df)
    raw_label_dist = df["label"].value_counts().to_dict()
    duplicate_count = int(df.duplicated(subset=["message"]).sum())

    print("\n=== Dataset Inspection (Before Deduplication) ===")
    print(f"Raw rows:          {raw_rows}")
    print(f"Valid non-null:    {after_dropna_rows}")
    print(f"Label counts:      {raw_label_dist}")
    print(f"Exact duplicates:  {duplicate_count}")

    # Remove exact duplicate messages BEFORE train-test split
    df = df.drop_duplicates(subset=["message"]).reset_index(drop=True)
    dedup_label_dist = df["label"].value_counts().to_dict()

    print("\n=== Dataset Inspection (After Deduplication) ===")
    print(f"Unique messages:   {len(df)}")
    print(f"Label counts:      {dedup_label_dist}")

    summary: dict[str, object] = {
        "raw_rows": raw_rows,
        "valid_rows": after_dropna_rows,
        "duplicates_removed": duplicate_count,
        "deduplicated_rows": len(df),
        "label_distribution_before": {str(k): int(v) for k, v in raw_label_dist.items()},
        "label_distribution_after": {str(k): int(v) for k, v in dedup_label_dist.items()},
    }
    return df, summary


def build_pipeline() -> Pipeline:
    """Keep TF-IDF vectorizer and MultinomialNB together in one Pipeline."""
    return Pipeline(
        steps=[
            (
                "tfidf",
                TfidfVectorizer(
                    lowercase=True,
                    stop_words="english",
                    ngram_range=(1, 2),
                    sublinear_tf=True,
                ),
            ),
            ("classifier", MultinomialNB(alpha=0.5)),
        ]
    )


def save_confusion_matrix_plot(cm, labels: list[str], output_path: Path) -> None:
    """Render and save confusion matrix visualization with matplotlib."""
    fig, ax = plt.subplots(figsize=(5, 4))
    display = ConfusionMatrixDisplay(confusion_matrix=cm, display_labels=labels)
    display.plot(ax=ax, cmap="Greens", values_format="d", colorbar=False)
    ax.set_title("SMS Spam Classifier — Confusion Matrix")
    fig.tight_layout()
    fig.savefig(output_path, dpi=150)
    plt.close(fig)


def main() -> None:
    try:
        dataset_path = download_and_extract_dataset()
        df, dataset_summary = load_and_prepare_data(dataset_path)

        # Separate features and labels
        X = df["message"]
        y = df["label"]

        # 80/20 stratified split
        X_train, X_test, y_train, y_test = train_test_split(
            X,
            y,
            test_size=0.2,
            random_state=42,
            stratify=y,
        )

        # Build and train Pipeline
        pipeline = build_pipeline()
        pipeline.fit(X_train, y_train)

        # Predict on held-out test dataset
        y_pred = pipeline.predict(X_test)

        # Evaluate metrics
        accuracy = float(accuracy_score(y_test, y_pred))
        precision_spam = float(precision_score(y_test, y_pred, pos_label="spam"))
        recall_spam = float(recall_score(y_test, y_pred, pos_label="spam"))
        f1_spam = float(f1_score(y_test, y_pred, pos_label="spam"))

        report_text = classification_report(y_test, y_pred, digits=4)
        report_dict = classification_report(y_test, y_pred, output_dict=True)
        labels = ["ham", "spam"]
        cm = confusion_matrix(y_test, y_pred, labels=labels)

        # Save trained Pipeline (both vectorizer + classifier) and artifacts
        ARTIFACTS_DIR.mkdir(parents=True, exist_ok=True)
        joblib.dump(pipeline, MODEL_FILE)

        if not MODEL_FILE.exists() or MODEL_FILE.stat().st_size <= 0:
            raise RuntimeError(
                f"Model serialization failed: {MODEL_FILE.resolve()} was not created or is empty."
            )

        save_confusion_matrix_plot(cm, labels, CONFUSION_MATRIX_PLOT)

        metrics = {
            "trained_at": datetime.now(timezone.utc).isoformat(),
            "dataset_url": UCI_DATASET_URL,
            "model_file": str(MODEL_FILE.relative_to(BASE_DIR)),
            "dataset_summary": dataset_summary,
            "split": {
                "test_size": 0.2,
                "random_state": 42,
                "stratified": True,
                "train_samples": int(len(X_train)),
                "test_samples": int(len(X_test)),
            },
            "metrics": {
                "accuracy": round(accuracy, 4),
                "spam_precision": round(precision_spam, 4),
                "spam_recall": round(recall_spam, 4),
                "spam_f1_score": round(f1_spam, 4),
            },
            "confusion_matrix": {
                "labels": labels,
                "matrix": cm.tolist(),
            },
            "classification_report": report_dict,
        }
        METRICS_FILE.write_text(json.dumps(metrics, indent=2) + "\n", encoding="utf-8")

        print("\n=== Evaluation Results (Held-Out 20% Test Set) ===")
        print(f"Train samples:     {len(X_train)}")
        print(f"Test samples:      {len(X_test)}")
        print(f"Accuracy:          {accuracy:.4f}")
        print(f"Precision (spam):  {precision_spam:.4f}")
        print(f"Recall (spam):     {recall_spam:.4f}")
        print(f"F1-Score (spam):   {f1_spam:.4f}")
        print("\n=== Classification Report ===")
        print(report_text)
        print("=== Confusion Matrix (rows=true [ham, spam], cols=pred [ham, spam]) ===")
        print(cm)
        print(
            f"\nModel saved successfully: {MODEL_FILE.resolve()} ({MODEL_FILE.stat().st_size:,} bytes)"
        )
        print(f"Saved metrics JSON to:     {METRICS_FILE.resolve()}")
        print(f"Saved confusion plot to:   {CONFUSION_MATRIX_PLOT.resolve()}")
    except Exception as exc:  # noqa: BLE001
        print(f"Training failed: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
