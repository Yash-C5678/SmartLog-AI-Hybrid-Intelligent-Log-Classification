# SmartLog AI — Hybrid Intelligent Log Classification

A full-stack **Hybrid Intelligent Log Classification & Observability System** built with FastAPI, Sentence Transformers, Logistic Regression, Regex rules, and Groq LLMs. It routes incoming system logs through a three-tier classification pipeline and provides an interactive web console for log ingestion, real-time analytics, history search, and automated email reporting.

![Architecture](resources/arch.png)

---

## Hybrid Classification Pipeline

Incoming logs (`source`, `log_message`) are routed through three complementary classification layers in [`classify.py`](classify.py):

1. **Regex Rule Engine (`processor_regex.py`)**
   - Handles predictable, high-frequency patterns (e.g., user login/logout, backups, system updates, file uploads, disk cleanup, reboots, account creation) with zero-latency matching.
   - Maps matches to `User Action` or `System Notification`.

2. **Sentence Transformer + Logistic Regression (`processor_bert.py`)**
   - Encodes log messages using `all-MiniLM-L6-v2` and classifies embeddings with a trained Logistic Regression model (`models/log_classifier.joblib`).
   - Applies a confidence threshold (`0.5`), returning `Unclassified` for low-confidence predictions.

3. **LLM Classifier (`processor_llm.py`)**
   - Handles complex or sparsely labeled `LegacyCRM` logs via the Groq API (`GROQ_MODEL`, defaulting to `openai/gpt-oss-120b`).
   - Classifies logs into `Workflow Error`, `Deprecation Warning`, or `Unclassified`.

---

## Key Features

- **Interactive Web Console (`/`)**: Upload CSV logs, trigger classification, inspect results, and download classified reports (`static/`).
- **Live Log Scraping & Mock Log Simulator (`/mock-logs`, `/scrape/`, `/add-mock-log`)**: Generate and scrape simulated service logs for end-to-end testing.
- **Real-Time Metrics & Analytics (`/api/metrics/realtime`, `/analyze/`)**: Monitor classification distribution and diagnostics.
- **History Management (`/history-files/`, `/history-search/`, `/history-load/`)**: Browse, search, and reload previously classified log runs stored in `resources/history/`.
- **Email Report Dispatch (`/send-report-email/`)**: Send classification reports with CSV attachments via SMTP.

---

## Project Structure

```text
├── classify.py              # Hybrid classification router & CSV pipeline
├── processor_regex.py       # Regex-based log classifier
├── processor_bert.py        # SentenceTransformer + LogisticRegression classifier
├── processor_llm.py         # Groq LLM classifier for LegacyCRM logs
├── server.py                # FastAPI backend & API endpoints
├── requirements.txt         # Python dependencies
├── models/
│   └── log_classifier.joblib
├── static/
│   ├── index.html           # Web UI
│   ├── app.js               # Frontend logic
│   ├── style.css            # Styling
│   └── sample_mixed_logs.csv
├── resources/
│   ├── arch.png             # Architecture diagram
│   ├── test.csv             # Sample input CSV
│   ├── output.csv           # Sample output CSV
│   └── history/             # Saved classification runs
└── training/
    ├── log_classification.ipynb
    └── dataset/
        └── synthetic_logs.csv
```

---

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Yash-C5678/SmartLog-AI-Hybrid-Intelligent-Log-Classification.git
   cd SmartLog-AI-Hybrid-Intelligent-Log-Classification
   ```

2. **Create and activate a virtual environment**
   ```bash
   python -m venv .venv
   # Windows
   .venv\Scripts\activate
   # macOS/Linux
   source .venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   Create a `.env` file in the project root:
   ```env
   GROQ_API_KEY=your_groq_api_key
   GROQ_MODEL=openai/gpt-oss-120b
   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=your_email@gmail.com
   SMTP_PASSWORD=your_app_password
   ```

5. **Run the FastAPI server**
   ```bash
   uvicorn server:app --reload
   ```
   Access the application and API docs at:
   - Web Console: `http://127.0.0.1:8000/`
   - Swagger UI: `http://127.0.0.1:8000/docs`
   - ReDoc: `http://127.0.0.1:8000/redoc`

---

## CSV Input Format

Uploaded CSV files must include the following columns:
- `source` — Service or component name (e.g., `ModernCRM`, `LegacyCRM`, `BillingSystem`, `AuthService`)
- `log_message` — Raw log message text

The output CSV appends a `target_label` column with the predicted category for each log entry.
