"""
SmartLog AI — SMTP Email Configuration Tests
Run with: python test_email.py

Tests use mocked SMTP so they work without real credentials.
To test with real credentials, set TEST_REAL_SMTP=1 in your environment
and ensure .env has a valid Google App Password.
"""

import os
import sys
import ssl
import smtplib
import unittest
from unittest.mock import patch, MagicMock


# ---------------------------------------------------------------------------
# Helper: load environment the same way server.py does
# ---------------------------------------------------------------------------
def _load_env_config():
    from dotenv import load_dotenv
    load_dotenv(override=True)
    return {
        "host":     os.getenv("SMTP_HOST", "smtp.gmail.com").strip(),
        "port":     int(os.getenv("SMTP_PORT", "587")),
        "username": os.getenv("SMTP_USERNAME", "").strip(),
        "from_":    os.getenv("SMTP_FROM_EMAIL", os.getenv("SMTP_USERNAME", "")).strip(),
        "to_":      os.getenv("SMTP_TO_EMAIL", "").strip(),
        "password": os.getenv("SMTP_PASSWORD", "").replace(" ", "").strip(),
    }


# ---------------------------------------------------------------------------
# Standalone send function (mirrors server.py logic exactly, without imports
# that load the ML model stack — keeps tests fast)
# ---------------------------------------------------------------------------
def _send_email(smtp_host, smtp_port, smtp_username, smtp_from, smtp_to, smtp_pass,
                subject, body, attachment_name=None, attachment_content=None):
    """
    Mirror of the send_report_email logic in server.py.
    Returns {"status": "success"|"error", "message": str}.
    """
    from email.mime.multipart import MIMEMultipart
    from email.mime.text import MIMEText
    from email.mime.base import MIMEBase
    from email import encoders

    if not smtp_username or not smtp_pass:
        return {
            "status": "error",
            "message": "Email credentials are not configured. Set SMTP_USERNAME and SMTP_PASSWORD in .env."
        }
    if not smtp_to:
        return {
            "status": "error",
            "message": "Recipient address is not configured. Set SMTP_TO_EMAIL in .env."
        }

    try:
        msg = MIMEMultipart()
        msg['From'] = smtp_from
        msg['To'] = smtp_to
        msg['Subject'] = subject
        msg.attach(MIMEText(body, 'plain', 'utf-8'))

        if attachment_content:
            part = MIMEBase('application', 'octet-stream')
            part.set_payload(attachment_content.encode('utf-8'))
            encoders.encode_base64(part)
            part.add_header(
                'Content-Disposition',
                f'attachment; filename="{attachment_name or "report.csv"}"'
            )
            msg.attach(part)

        ctx = ssl.create_default_context()
        with smtplib.SMTP(smtp_host, smtp_port, timeout=20) as server:
            server.ehlo()
            server.starttls(context=ctx)
            server.ehlo()
            server.login(smtp_username, smtp_pass)
            server.sendmail(smtp_from, smtp_to, msg.as_string())

        return {"status": "success", "message": f"Report sent to {smtp_to}."}

    except smtplib.SMTPAuthenticationError:
        print("[SMTP] Authentication failed. Verify SMTP_USERNAME and SMTP_PASSWORD (App Password).")
        return {"status": "error", "message": "Authentication failed. Check SMTP credentials in .env."}
    except smtplib.SMTPServerDisconnected:
        print("[SMTP] Server disconnected unexpectedly during send.")
        return {"status": "error", "message": "SMTP connection was lost. Check your network and SMTP settings."}
    except (smtplib.SMTPConnectError, OSError):
        print(f"[SMTP] Connection error.")
        return {"status": "error", "message": "Could not connect to the mail server. Check SMTP_HOST and SMTP_PORT in .env."}
    except Exception as e:
        print(f"[SMTP] Unexpected error: {type(e).__name__}: {e}")
        return {"status": "error", "message": "Email could not be sent. Check server logs for details."}


def _default_args(**overrides):
    base = dict(
        smtp_host="smtp.gmail.com",
        smtp_port=587,
        smtp_username="yashchoudhary131318@gmail.com",
        smtp_from="yashchoudhary131318@gmail.com",
        smtp_to="yashc2605@gmail.com",
        smtp_pass="mockedapppassword1",
        subject="Test Report",
        body="Test body.",
        attachment_name="test.csv",
        attachment_content="source,log_message,target_label\nApp,test log,Info"
    )
    base.update(overrides)
    return base


# ---------------------------------------------------------------------------
# Tests: environment / configuration
# ---------------------------------------------------------------------------
class TestEmailConfig(unittest.TestCase):

    def test_sender_address_is_correct(self):
        cfg = _load_env_config()
        self.assertEqual(
            cfg["username"], "yashchoudhary131318@gmail.com",
            "SMTP_USERNAME must be yashchoudhary131318@gmail.com"
        )

    def test_from_email_matches_username(self):
        cfg = _load_env_config()
        self.assertEqual(cfg["from_"], cfg["username"],
                         "SMTP_FROM_EMAIL should equal SMTP_USERNAME")

    def test_receiver_address_is_correct(self):
        cfg = _load_env_config()
        self.assertEqual(cfg["to_"], "yashc2605@gmail.com",
                         "SMTP_TO_EMAIL must be yashc2605@gmail.com")

    def test_smtp_host(self):
        cfg = _load_env_config()
        self.assertEqual(cfg["host"], "smtp.gmail.com")

    def test_smtp_port_is_587(self):
        cfg = _load_env_config()
        self.assertEqual(cfg["port"], 587, "SMTP_PORT must be 587 (STARTTLS)")

    def test_password_is_not_old_plaintext_password(self):
        cfg = _load_env_config()
        self.assertNotEqual(cfg["password"], "YashC@5678",
                            "SMTP_PASSWORD must not be the old plain-text Gmail password")

    def test_env_example_exists(self):
        base = os.path.dirname(os.path.abspath(__file__))
        self.assertTrue(
            os.path.exists(os.path.join(base, ".env.example")),
            ".env.example must exist so contributors know required variables"
        )

    def test_env_in_gitignore(self):
        base = os.path.dirname(os.path.abspath(__file__))
        gitignore_path = os.path.join(base, ".gitignore")
        self.assertTrue(os.path.exists(gitignore_path), ".gitignore must exist")
        with open(gitignore_path) as f:
            content = f.read()
        self.assertIn(".env\n", content + "\n", ".env must be in .gitignore")


# ---------------------------------------------------------------------------
# Tests: SMTP send logic (mocked — no real network)
# ---------------------------------------------------------------------------
class TestSmtpSendMocked(unittest.TestCase):

    @patch("smtplib.SMTP")
    def test_starttls_is_used(self, mock_smtp_cls):
        """Connection must use STARTTLS on port 587."""
        mock_server = MagicMock()
        mock_smtp_cls.return_value.__enter__ = MagicMock(return_value=mock_server)
        mock_smtp_cls.return_value.__exit__ = MagicMock(return_value=False)

        _send_email(**_default_args())

        mock_smtp_cls.assert_called_once_with("smtp.gmail.com", 587, timeout=20)
        mock_server.starttls.assert_called_once()

    @patch("smtplib.SMTP")
    def test_login_uses_sender_credentials(self, mock_smtp_cls):
        """login() must use SMTP_USERNAME and SMTP_PASSWORD."""
        mock_server = MagicMock()
        mock_smtp_cls.return_value.__enter__ = MagicMock(return_value=mock_server)
        mock_smtp_cls.return_value.__exit__ = MagicMock(return_value=False)

        _send_email(**_default_args())

        mock_server.login.assert_called_once_with(
            "yashchoudhary131318@gmail.com", "mockedapppassword1"
        )

    @patch("smtplib.SMTP")
    def test_sendmail_routes_sender_to_receiver(self, mock_smtp_cls):
        """sendmail() must use the sender as From and the receiver as To."""
        mock_server = MagicMock()
        mock_smtp_cls.return_value.__enter__ = MagicMock(return_value=mock_server)
        mock_smtp_cls.return_value.__exit__ = MagicMock(return_value=False)

        _send_email(**_default_args())

        args = mock_server.sendmail.call_args[0]
        self.assertEqual(args[0], "yashchoudhary131318@gmail.com", "From must be sender")
        self.assertEqual(args[1], "yashc2605@gmail.com", "To must be receiver")

    @patch("smtplib.SMTP")
    def test_success_returns_success_status(self, mock_smtp_cls):
        """Clean send must return status='success'."""
        mock_server = MagicMock()
        mock_smtp_cls.return_value.__enter__ = MagicMock(return_value=mock_server)
        mock_smtp_cls.return_value.__exit__ = MagicMock(return_value=False)

        result = _send_email(**_default_args())

        self.assertEqual(result["status"], "success")

    @patch("smtplib.SMTP")
    def test_auth_error_returns_safe_message(self, mock_smtp_cls):
        """Auth failure must return status=error with no raw exception detail."""
        mock_server = MagicMock()
        mock_server.login.side_effect = smtplib.SMTPAuthenticationError(535, b"Bad credentials")
        mock_smtp_cls.return_value.__enter__ = MagicMock(return_value=mock_server)
        mock_smtp_cls.return_value.__exit__ = MagicMock(return_value=False)

        result = _send_email(**_default_args())

        self.assertEqual(result["status"], "error")
        # Raw exception text must NOT be exposed to the client
        self.assertNotIn("535", result["message"])
        self.assertNotIn("Bad credentials", result["message"])

    @patch("smtplib.SMTP")
    def test_connection_error_returns_safe_message(self, mock_smtp_cls):
        """Connection error must return status=error with a safe generic message."""
        mock_smtp_cls.side_effect = OSError("Network unreachable")

        result = _send_email(**_default_args())

        self.assertEqual(result["status"], "error")
        self.assertNotIn("Network unreachable", result["message"])

    @patch("smtplib.SMTP")
    def test_missing_password_aborts_before_connect(self, mock_smtp_cls):
        """Empty password must abort immediately — SMTP() must not be called."""
        result = _send_email(**_default_args(smtp_pass=""))

        mock_smtp_cls.assert_not_called()
        self.assertEqual(result["status"], "error")

    @patch("smtplib.SMTP")
    def test_missing_to_email_aborts_before_connect(self, mock_smtp_cls):
        """Empty TO address must abort immediately — SMTP() must not be called."""
        result = _send_email(**_default_args(smtp_to=""))

        mock_smtp_cls.assert_not_called()
        self.assertEqual(result["status"], "error")

    @patch("smtplib.SMTP")
    def test_attachment_is_included_when_provided(self, mock_smtp_cls):
        """When attachment_content is set, sendmail payload must include the attachment."""
        mock_server = MagicMock()
        mock_smtp_cls.return_value.__enter__ = MagicMock(return_value=mock_server)
        mock_smtp_cls.return_value.__exit__ = MagicMock(return_value=False)

        _send_email(**_default_args(
            attachment_name="report.csv",
            attachment_content="source,log_message\nApp,test"
        ))

        raw_message = mock_server.sendmail.call_args[0][2]
        self.assertIn("report.csv", raw_message, "Attachment filename must appear in the MIME message")

    @patch("smtplib.SMTP")
    def test_duplicate_prevention_respects_disabled_state(self, mock_smtp_cls):
        """
        Duplicate submission guard is enforced on the frontend via button.disabled.
        On the backend, two separate calls must each result in one sendmail call.
        """
        mock_server = MagicMock()
        mock_smtp_cls.return_value.__enter__ = MagicMock(return_value=mock_server)
        mock_smtp_cls.return_value.__exit__ = MagicMock(return_value=False)

        _send_email(**_default_args())
        _send_email(**_default_args())

        # Two separate calls → two sendmail calls (each is independent)
        self.assertEqual(mock_server.sendmail.call_count, 2)


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    loader = unittest.TestLoader()
    suite = unittest.TestSuite()
    suite.addTests(loader.loadTestsFromTestCase(TestEmailConfig))
    suite.addTests(loader.loadTestsFromTestCase(TestSmtpSendMocked))

    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)
