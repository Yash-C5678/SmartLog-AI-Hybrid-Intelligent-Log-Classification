
import os
import re

from dotenv import load_dotenv
from groq import Groq

# Load environment variables
load_dotenv()

# Read API key and model configuration
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL = os.getenv(
    "GROQ_MODEL",
    "openai/gpt-oss-120b"
)

if not GROQ_API_KEY:
    raise RuntimeError(
        "GROQ_API_KEY is missing. Check your .env file."
    )

# Initialize Groq client
client = Groq(api_key=GROQ_API_KEY)


def classify_with_llm(log_msg):
    """
    Classify legacy application logs using Groq LLM.

    Categories:
    1. Workflow Error
    2. Deprecation Warning
    3. Unclassified
    """

    prompt = f"""
You are an expert system log classification engine.

Classify the following log message into exactly one
of these categories:

1. Workflow Error
2. Deprecation Warning
3. Unclassified

Classification guidelines:

- Workflow Error:
  A failed operation, interrupted process,
  unsuccessful transaction, or workflow failure.

- Deprecation Warning:
  A feature, API, module, or functionality that
  is deprecated, retired, or no longer supported.

- Unclassified:
  Messages that do not belong to either category.

Return ONLY the classification in this exact format:

<category>Workflow Error</category>

Do not provide any additional explanation.

Log message:
{log_msg}
"""

    try:
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.2,
            max_tokens=100
        )

        content = response.choices[0].message.content or ""

        match = re.search(
            r"<category>\s*(.*?)\s*</category>",
            content,
            flags=re.IGNORECASE | re.DOTALL
        )

        if match:
            category = match.group(1).strip()

            allowed_categories = {
                "Workflow Error",
                "Deprecation Warning",
                "Unclassified"
            }

            if category in allowed_categories:
                return category

        return "Unclassified"

    except Exception as error:
        print(f"Groq classification error: {error}")
        raise


if __name__ == "__main__":

    test_logs = [
        "Case escalation failed because the assigned support agent is inactive.",
        "The ReportGenerator module will be retired in version 4.0.",
        "System reboot initiated by user 12345."
    ]

    for log in test_logs:
        print("\nLog:", log)
        print("Classification:", classify_with_llm(log))
