from unittest import TestCase
from unittest.mock import patch
from pathlib import Path
from tempfile import TemporaryDirectory
from scripts.local_brief import draft


class LocalBriefTests(TestCase):
    @patch('scripts.local_brief.HTTPConnection')
    def test_local_only(self, connect):
        with TemporaryDirectory() as tmp:
            path = Path(tmp) / 'note.md'
            path.write_text('विद्यालय')
            with self.assertRaises(ValueError):
                draft(path, 'model:cloud')
            connect.assert_not_called()
            response = connect.return_value.getresponse.return_value
            response.status = 200
            response.read.return_value = b'{"response":"Who maintains the equipment?"}'
            self.assertIn('Who', draft(path, 'local'))
            connect.assert_called_once_with('127.0.0.1', 11434, timeout=90)
            response.status = 404
            with self.assertRaises(ValueError):
                draft(path, 'local')
