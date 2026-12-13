"""CampusConnect standalone release. Run with Python 3.12: python app.py."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

STATIC_DIR = Path(__file__).resolve().parent / "static"


class CampusConnectHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(STATIC_DIR), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        super().end_headers()

    def log_message(self, format, *args):
        # Do not record request paths or user input.
        pass


if __name__ == "__main__":
    print("CampusConnect is available at http://127.0.0.1:8000")
    with ThreadingHTTPServer(("127.0.0.1", 8000), CampusConnectHandler) as server:
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
