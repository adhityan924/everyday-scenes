import json
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen


BASE_URL = "http://127.0.0.1:8000"


def request(path, method="GET", data=None):
    try:
        response = urlopen(Request(BASE_URL + path, method=method, data=data), timeout=3)
    except HTTPError as error:
        response = error
    with response:
        return response.status, response.headers, response.read()


class TavusHttpTests(unittest.TestCase):
    def test_status_exposes_only_local_readiness_and_profiles(self):
        status, headers, body = request("/api/tavus/status")
        self.assertEqual(status, 200)
        self.assertEqual(headers.get_content_type(), "application/json")
        self.assertEqual(headers["Cache-Control"], "no-store")
        self.assertNotIn("'unsafe-eval'", headers["Content-Security-Policy"])
        self.assertEqual(json.loads(body), {
            "available": False,
            "profiles": ["practice", "support"],
            "reason": "Server-created Tavus sessions are disabled. The café uses a managed Embed.",
        })

    def test_status_head_matches_get_headers(self):
        _, get_headers, _ = request("/api/tavus/status")
        status, headers, body = request("/api/tavus/status", method="HEAD")
        self.assertEqual(status, 200)
        self.assertEqual(headers["Content-Length"], get_headers["Content-Length"])
        self.assertEqual(body, b"")

    def test_both_session_routes_refuse_to_start(self):
        for profile in ("practice", "support"):
            with self.subTest(profile=profile):
                status, _, body = request(f"/api/tavus/sessions/{profile}", method="POST")
                self.assertEqual(status, 503)
                self.assertEqual(json.loads(body)["error"]["code"], "TAVUS_UNAVAILABLE")

    def test_unknown_profile_and_body_are_rejected_without_echoing_input(self):
        status, _, body = request("/api/tavus/sessions/unknown", method="POST")
        self.assertEqual(status, 404)
        self.assertEqual(json.loads(body)["error"]["code"], "NOT_FOUND")

        status, _, body = request("/api/tavus/sessions/support", method="POST", data=b"sample payload")
        self.assertEqual(status, 400)
        self.assertEqual(json.loads(body)["error"]["code"], "BODY_NOT_ALLOWED")
        self.assertNotIn(b"sample payload", body)

    def test_static_course_still_loads_and_private_files_are_outside_web_root(self):
        status, headers, body = request("/")
        self.assertEqual(status, 200)
        self.assertIn("default-src 'self'", headers["Content-Security-Policy"])
        self.assertIn("'unsafe-eval'", headers["Content-Security-Policy"])
        self.assertIn("https://unpkg.com/@tavus/embed@0.27.0/dist/index.iife.js", headers["Content-Security-Policy"])
        self.assertIn("frame-src https://tavusapi.com", headers["Content-Security-Policy"])
        policy_rules = headers["Content-Security-Policy"].split(";")
        directives = {name: sources for name, *sources in (rule.split() for rule in policy_rules)}
        self.assertIn("https://mcp-ui.tavus.io", directives["frame-src"])
        self.assertNotIn("https://mcp-ui.tavus.io", directives["script-src"])
        preview_host = "https://cdn.replica.tavus.io"
        self.assertIn(preview_host, directives["img-src"])
        self.assertIn(preview_host, directives["media-src"])
        self.assertNotIn(preview_host, directives["script-src"])
        self.assertIn(b"Everyday Scenes", body)
        self.assertEqual(headers["Cache-Control"], "no-store")
        for path in ("/app.mjs", "/lesson.mjs", "/styles.css"):
            with self.subTest(path=path):
                script_status, script_headers, _ = request(path)
                self.assertEqual(script_status, 200)
                self.assertEqual(script_headers["Cache-Control"], "no-store")
        for path in ("/app.py", "/TAVUS-IDEATION-PRIVATE.md"):
            with self.subTest(path=path):
                self.assertEqual(request(path)[0], 404)
