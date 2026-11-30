"""Real account/video HTTP fixture with no paid upstream calls."""
import argparse
import os
from pathlib import Path
import sys
import threading

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from image_service.app import HTTPHandler, ThreadingHTTPServer
from tests.test_video import VideoTests

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--origin', required=True)
parser.add_argument('--official', action='store_true', help='Enable the captured official workflow contracts for manual QA')
args = parser.parse_args()
os.environ['IMAGE_ENV'] = 'development'
fixture = VideoTests()
fixture.setUp()
fixture.call('POST', '/admin/video/workflows', {'workflow': 'multi'})
if args.official:
    for item in fixture.provider.catalog():
        fixture.call('POST', '/admin/video/workflows', {'workflow': item['id']})
service = fixture.app
service.origin = args.origin
service.video.origin = args.origin
service.secure = False
service.video.thread = threading.Thread(target=service.video.work, daemon=True)
service.video.thread.start()
class PreviewHandler(HTTPHandler):
    def do_GET(self):
        # Disposable fixture accounts only; this handler is never used by production.
        if args.official and self.path == '/api/image/qa-session':
            self.send_response(302)
            self.send_header('Location', '/video/')
            self.send_header('Set-Cookie', fixture.admin['cookie'] + '; Path=/; HttpOnly; SameSite=Lax')
            self.send_header('Content-Length', '0')
            self.end_headers()
            return
        super().do_GET()


server = ThreadingHTTPServer(('127.0.0.1', 8092), PreviewHandler)
server.service = service
thread = threading.Thread(target=server.serve_forever, daemon=True)
thread.start()
print('READY', flush=True)
try:
    sys.stdin.read()
finally:
    server.shutdown()
    server.server_close()
    fixture.doCleanups()
