#!/usr/bin/env python3
"""
Vijayapura Real Estate & Layout Platform Server.
Serves the static web platform and provides JSON persistence APIs for
owner-uploaded layout copies and customer site-visit inquiries.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
import base64
import json
import os
import re
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
UPLOAD_LAYOUTS_DIR = ROOT_DIR / "assets" / "layouts"
CUSTOM_LAYOUTS_FILE = DATA_DIR / "custom_layouts.json"
INQUIRIES_FILE = DATA_DIR / "inquiries.json"


def ensure_storage():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    UPLOAD_LAYOUTS_DIR.mkdir(parents=True, exist_ok=True)
    if not CUSTOM_LAYOUTS_FILE.exists():
        CUSTOM_LAYOUTS_FILE.write_text("[]", encoding="utf-8")
    if not INQUIRIES_FILE.exists():
        INQUIRIES_FILE.write_text("[]", encoding="utf-8")


def read_json_list(path: Path) -> list:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except (OSError, json.JSONDecodeError):
        return []


def write_json_list(path: Path, items: list) -> None:
    path.write_text(json.dumps(items, indent=2, ensure_ascii=False), encoding="utf-8")


def persist_data_url_image(data_url: str, prefix: str) -> str:
    """If the payload carries a base64 image data URL, save it under assets/layouts/."""
    match = re.match(r"^data:image/(png|jpeg|jpg|webp);base64,(.+)$", data_url, re.IGNORECASE | re.DOTALL)
    if not match:
        return data_url
    ext = match.group(1).lower()
    if ext == "jpeg":
        ext = "jpg"
    raw = base64.b64decode(match.group(2))
    filename = f"{prefix}-{uuid.uuid4().hex[:8]}.{ext}"
    dest = UPLOAD_LAYOUTS_DIR / filename
    dest.write_bytes(raw)
    return f"assets/layouts/{filename}"


class PlatformHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, status: int, payload) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > 25 * 1024 * 1024:
            return None
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path in ("/admin", "/admin/"):
            self.path = "/admin.html"
            return super().do_GET()
        if parsed.path == "/api/health":
            return self._send_json(200, {"status": "ok", "city": "Vijayapura, Karnataka"})
        if parsed.path == "/api/layouts":
            return self._send_json(200, read_json_list(CUSTOM_LAYOUTS_FILE))
        if parsed.path == "/api/inquiries":
            return self._send_json(200, read_json_list(INQUIRIES_FILE))
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        try:
            body = self._read_json_body()
        except (ValueError, UnicodeDecodeError):
            return self._send_json(400, {"error": "Invalid JSON payload"})

        if not isinstance(body, dict):
            return self._send_json(400, {"error": "Expected JSON object"})

        if parsed.path == "/api/layouts":
            layout_id = body.get("id") or f"custom-{uuid.uuid4().hex[:8]}"
            body["id"] = layout_id
            body["isCustom"] = True
            body["createdAt"] = datetime.now(timezone.utc).isoformat()
            if isinstance(body.get("layoutImageUrl"), str) and body["layoutImageUrl"].startswith("data:image/"):
                body["layoutImageUrl"] = persist_data_url_image(body["layoutImageUrl"], "layout")

            layouts = [item for item in read_json_list(CUSTOM_LAYOUTS_FILE) if item.get("id") != layout_id]
            layouts.insert(0, body)
            write_json_list(CUSTOM_LAYOUTS_FILE, layouts)
            return self._send_json(201, body)

        if parsed.path == "/api/inquiries":
            inquiry = {
                "id": f"inq-{uuid.uuid4().hex[:8]}",
                "name": str(body.get("name", "")).strip(),
                "phone": str(body.get("phone", "")).strip(),
                "intent": str(body.get("intent", "Build House Now")).strip(),
                "colonyId": str(body.get("colonyId", "")).strip(),
                "colonyName": str(body.get("colonyName", "")).strip(),
                "plotId": str(body.get("plotId", "")).strip(),
                "plotLabel": str(body.get("plotLabel", "")).strip(),
                "message": str(body.get("message", "")).strip(),
                "createdAt": datetime.now(timezone.utc).isoformat(),
            }
            if not inquiry["name"] or not inquiry["phone"]:
                return self._send_json(400, {"error": "Name and phone number are required"})
            inquiries = read_json_list(INQUIRIES_FILE)
            inquiries.insert(0, inquiry)
            write_json_list(INQUIRIES_FILE, inquiries)
            return self._send_json(201, inquiry)

        return self._send_json(404, {"error": "Endpoint not found"})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/layouts/"):
            target_id = parsed.path.split("/api/layouts/", 1)[1].strip()
            layouts = read_json_list(CUSTOM_LAYOUTS_FILE)
            filtered = [item for item in layouts if item.get("id") != target_id]
            write_json_list(CUSTOM_LAYOUTS_FILE, filtered)
            return self._send_json(200, {"deleted": target_id})
        if parsed.path.startswith("/api/inquiries/"):
            target_id = parsed.path.split("/api/inquiries/", 1)[1].strip()
            inquiries = read_json_list(INQUIRIES_FILE)
            filtered = [item for item in inquiries if item.get("id") != target_id]
            write_json_list(INQUIRIES_FILE, filtered)
            return self._send_json(200, {"deleted": target_id})
        return self._send_json(404, {"error": "Endpoint not found"})


def main():
    ensure_storage()
    port = int(os.environ.get("PORT", "8787"))
    server = ThreadingHTTPServer(("127.0.0.1", port), PlatformHandler)
    print(f"Vijayapura Real Estate Platform running at http://127.0.0.1:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")


if __name__ == "__main__":
    main()
