"""Contrôles des seules exceptions éditoriales admises par la CI."""
import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

import verify_data


class EditorialCheckTest(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.data = Path(directory.name)
        replacement = patch.object(verify_data, "DATA", self.data)
        replacement.start()
        self.addCleanup(replacement.stop)
        self.work = {
            "id": "mokhmad-mamakaev-hazachu-yoi-tulg",
            "text": {"ce": "аьллачу yьсrarlан Ӏехаррий, к"},
        }

    def check(self, *args, extra_index=None):
        records = {"prose": [self.work], "index": [{"id": self.work["id"]}]}
        if extra_index:
            records["index"].append(extra_index)
        for name in verify_data.FILES:
            (self.data / f"{name}.json").write_text(json.dumps(records.get(name, [])))
        with redirect_stdout(io.StringIO()) as output:
            code = verify_data.main(args)
        return code, output.getvalue()

    def test_strict_check_and_ci_report_same_excerpt(self):
        self.assertEqual(self.check()[0], 1)
        code, report = self.check("--ci")
        self.assertEqual(code, 0)
        self.assertIn("::warning", report)

    def test_second_occurrence_is_blocking(self):
        self.work["text"]["ce"] *= 2
        self.assertEqual(self.check("--ci")[0], 1)

    def test_same_excerpt_in_another_work_is_blocking(self):
        self.work["id"] = "autre-oeuvre"
        self.assertEqual(self.check("--ci")[0], 1)

    def test_another_problem_is_blocking(self):
        self.assertEqual(self.check("--ci", extra_index={"id": "orphelin"})[0], 1)

    def test_corrected_text_needs_no_exception(self):
        self.work["text"]["ce"] = "Ӏ"
        for args in ([], ["--ci"]):
            code, report = self.check(*args)
            self.assertEqual(code, 0)
            self.assertNotIn("::warning", report)
