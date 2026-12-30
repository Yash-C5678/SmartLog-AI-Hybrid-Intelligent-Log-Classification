"""
SmartLog AI — RCA Import and Groq Integration Tests
Run with: python test_rca.py
"""
import os, sys, unittest
from unittest.mock import patch, MagicMock

BASE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE)


class TestProcessorLLMExports(unittest.TestCase):
    """processor_llm.py must export 'client' and 'GROQ_MODEL'."""

    def test_client_is_exported(self):
        import processor_llm
        self.assertTrue(
            hasattr(processor_llm, 'client'),
            "processor_llm must expose 'client' (the Groq instance)"
        )

    def test_groq_model_is_exported(self):
        import processor_llm
        self.assertTrue(
            hasattr(processor_llm, 'GROQ_MODEL'),
            "processor_llm must expose 'GROQ_MODEL'"
        )

    def test_no_name_groq_exported(self):
        """The old broken export name must not exist."""
        import processor_llm
        self.assertFalse(
            hasattr(processor_llm, 'groq'),
            "processor_llm must NOT export a bare name 'groq' — use 'client'"
        )


class TestServerImport(unittest.TestCase):
    """server.py must import client correctly from processor_llm."""

    def test_analyze_endpoint_import_statement(self):
        with open(os.path.join(BASE, 'server.py'), encoding='utf-8', errors='replace') as f:
            src = f.read()
        self.assertIn(
            'from processor_llm import client as groq_client',
            src,
            "server.py must use 'from processor_llm import client as groq_client'"
        )
        self.assertNotIn(
            'from processor_llm import groq',
            src,
            "Old broken import 'from processor_llm import groq' must not exist"
        )


class TestRcaMockedGroq(unittest.TestCase):
    """Verify the /analyze/ logic using a mocked Groq client."""

    def _call_analyze(self, logs, mock_response_text="Mock diagnosis result."):
        """Call the analyze endpoint logic with a mocked Groq client."""
        import processor_llm

        mock_choice = MagicMock()
        mock_choice.message.content = mock_response_text
        mock_completion = MagicMock()
        mock_completion.choices = [mock_choice]

        with patch.object(processor_llm.client.chat.completions, 'create',
                          return_value=mock_completion):
            # Import after patching
            from server import analyze_errors, AnalysisRequest
            import asyncio
            req = AnalysisRequest(logs=logs)
            return asyncio.get_event_loop().run_until_complete(analyze_errors(req))

    def test_returns_diagnosis_key(self):
        result = self._call_analyze(["[App] Error: disk full", "[DB] Connection timeout"])
        self.assertIn('diagnosis', result)

    def test_diagnosis_contains_mock_text(self):
        result = self._call_analyze(["[App] Error: disk full"], "Root cause: disk full.")
        self.assertEqual(result['diagnosis'], "Root cause: disk full.")

    def test_empty_logs_raises(self):
        from fastapi import HTTPException
        from server import analyze_errors, AnalysisRequest
        import asyncio
        req = AnalysisRequest(logs=[])
        with self.assertRaises(HTTPException) as ctx:
            asyncio.get_event_loop().run_until_complete(analyze_errors(req))
        self.assertEqual(ctx.exception.status_code, 400)

    def test_groq_api_error_raises_http_500(self):
        """A Groq API failure must raise HTTP 500, not expose raw traceback."""
        from fastapi import HTTPException
        import processor_llm

        with patch.object(processor_llm.client.chat.completions, 'create',
                          side_effect=Exception("Groq rate limit exceeded")):
            from server import analyze_errors, AnalysisRequest
            import asyncio
            req = AnalysisRequest(logs=["[App] Error: test"])
            with self.assertRaises(HTTPException) as ctx:
                asyncio.get_event_loop().run_until_complete(analyze_errors(req))
            self.assertEqual(ctx.exception.status_code, 500)
            # Raw exception string must NOT be in the detail sent to the client
            self.assertNotIn("Groq rate limit exceeded", ctx.exception.detail)

    def test_no_alert_calls_in_rca_js(self):
        """No alert() pop-ups must remain in app.js."""
        with open(os.path.join(BASE, 'static', 'app.js'), encoding='utf-8', errors='replace') as f:
            src = f.read()
        self.assertNotIn('alert(', src, "app.js must not contain any alert() calls")

    def test_rca_status_element_in_html(self):
        """rcaStatusText element must exist in index.html."""
        with open(os.path.join(BASE, 'static', 'index.html'), encoding='utf-8', errors='replace') as f:
            src = f.read()
        self.assertIn('id="rcaStatusText"', src,
                      "index.html must contain the rcaStatusText element")

    def test_ingest_status_element_in_html(self):
        """ingestStatusText element must exist in index.html."""
        with open(os.path.join(BASE, 'static', 'index.html'), encoding='utf-8', errors='replace') as f:
            src = f.read()
        self.assertIn('id="ingestStatusText"', src,
                      "index.html must contain the ingestStatusText element")


if __name__ == '__main__':
    loader = unittest.TestLoader()
    suite = unittest.TestSuite()
    suite.addTests(loader.loadTestsFromTestCase(TestProcessorLLMExports))
    suite.addTests(loader.loadTestsFromTestCase(TestServerImport))
    suite.addTests(loader.loadTestsFromTestCase(TestRcaMockedGroq))

    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)
