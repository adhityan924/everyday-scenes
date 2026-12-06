from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from json import dumps
from pathlib import Path


TAVUS_PROFILES = ("practice", "support")
TAVUS_SESSION_PATHS = tuple(f"/api/tavus/sessions/{profile}" for profile in TAVUS_PROFILES)
TAVUS_REASON = "Server-created Tavus sessions are disabled. The café uses a managed Embed."
BASE_CONTENT_POLICY = "default-src 'self'; frame-ancestors 'none'; base-uri 'none'"
# Daily's bundled media loader evaluates its call machine on this loopback-only page.
APP_CONTENT_POLICY = "; ".join((
    BASE_CONTENT_POLICY,
    "script-src 'self' 'unsafe-eval' https://unpkg.com/@tavus/embed@0.27.0/dist/index.iife.js https://c.daily.co",
    "connect-src 'self' https://tavusapi.com https://*.daily.co wss://*.daily.co",
    "frame-src https://tavusapi.com https://mcp-ui.tavus.io",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://tavusapi.com https://cdn.replica.tavus.io",
    "media-src 'self' blob: https://tavusapi.com https://cdn.replica.tavus.io",
    "worker-src 'self' blob:",
))


class CourseFiles(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".mjs": "text/javascript"}

    def send_head(self):
        if self.path != "/api/tavus/status":
            return super().send_head()

        return BytesIO(self.send_json(HTTPStatus.OK, {
            "available": False,
            "profiles": TAVUS_PROFILES,
            "reason": TAVUS_REASON,
        }))

    def do_POST(self):
        if self.path not in TAVUS_SESSION_PATHS:
            status, code, message = HTTPStatus.NOT_FOUND, "NOT_FOUND", "Unknown session route."
        elif self.headers.get("Content-Length", "0") != "0" or "Transfer-Encoding" in self.headers:
            status, code, message = HTTPStatus.BAD_REQUEST, "BODY_NOT_ALLOWED", "This route accepts no request body."
        else:
            # Managed Embed owns room creation and keeps API credentials out of the app.
            status, code, message = HTTPStatus.SERVICE_UNAVAILABLE, "TAVUS_UNAVAILABLE", TAVUS_REASON

        self.wfile.write(self.send_json(status, {"error": {"code": code, "message": message}}))

    def send_json(self, status, payload):
        body = dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        return body

    def list_directory(self, path):
        self.send_error(404, "Page not found")
        return None

    def end_headers(self):
        # A local reload must not mix browser code from two saved versions.
        path = self.path.partition("?")[0]
        is_app_document = path in ("/", "/index.html")
        if self.command in ("GET", "HEAD") and (is_app_document or Path(path).suffix in (".mjs", ".css")):
            self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy", APP_CONTENT_POLICY if is_app_document else BASE_CONTENT_POLICY)
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()


def main():
    web_root = Path(__file__).resolve().parent / "web"
    handler = partial(CourseFiles, directory=web_root)
    with ThreadingHTTPServer(("127.0.0.1", 8000), handler) as server:
        print("Everyday Scenes is available at http://127.0.0.1:8000", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
