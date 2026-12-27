"""Exercise the web UI with Chrome on the hosted Linux CI runner."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
from threading import Thread
import unittest


@unittest.skipUnless(os.environ.get('RUNNER_OS') == 'Linux' and os.environ.get('GITHUB_ACTIONS'),
                     'Browser integration runs on GitHub Linux runners')
class WorkbenchBrowserTests(unittest.TestCase):
    def test_study_and_assessment(self):
        self.run_browser('index.html', 'workbench_journey.js')

    def test_library(self):
        self.run_browser('library.html', 'library_journey.js')

    def test_desk(self):
        self.run_browser('desk.html', 'desk_journey.js')

    def run_browser(self, page, journey):
        chrome = shutil.which('google-chrome')
        self.assertIsNotNone(chrome, 'Chrome is required for the browser integration suite')
        root = Path(__file__).resolve().parents[1]
        with tempfile.TemporaryDirectory() as temp:
            site = Path(temp) / 'web'
            shutil.copytree(root / 'web', site)
            if page == 'desk.html':
                site = Path(temp)
                shutil.copyfile(root / 'index.html', site / page)
            index = site / page
            html = index.read_text().replace('</body>', '<script defer src="journey.js"></script></body>')
            index.write_text(html)
            shutil.copyfile(root / 'tests' / journey, site / 'journey.js')
            handler = partial(SimpleHTTPRequestHandler, directory=site)
            with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
                thread = Thread(target=server.serve_forever, daemon=True)
                thread.start()
                try:
                    result = subprocess.run([
                        chrome, '--headless', '--disable-background-networking',
                        '--user-data-dir=' + str(Path(temp) / 'profile'), '--virtual-time-budget=5000', '--dump-dom',
                        f'http://127.0.0.1:{server.server_port}/{page}#workspace'
                    ], capture_output=True, text=True, timeout=45, check=True)
                finally:
                    server.shutdown()
                    thread.join()
            self.assertIn('<body>WORKBENCH_PASS</body>', result.stdout[-500:])
