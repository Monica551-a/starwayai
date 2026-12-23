#!/usr/bin/env python3
"""
Lightweight zero-dependency inquiry receiver for www.starwayai.com.
Listens on 127.0.0.1:8787 behind Nginx (/api/contact).

Features:
- Validates required fields (name, company, contact) and length bounds
- Silent honeypot anti-spam trap (field: website)
- Atomic append-only JSONL persistence at /var/lib/starwayai/inquiries.jsonl
- Real-time Feishu App Bot push (FEISHU_APP_ID + FEISHU_APP_SECRET + FEISHU_CHAT_ID)
- Optional Feishu Custom Bot Webhook push (FEISHU_WEBHOOK_URL + optional FEISHU_WEBHOOK_SECRET)
- Optional SMTP email forwarding (SSL/STARTTLS) to info@starwayai.com
"""

from __future__ import annotations

import base64
import datetime
import hashlib
import hmac
import json
import os
import smtplib
import sys
import time
import urllib.error
import urllib.request
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HOST = os.environ.get("CONTACT_BIND_HOST", "127.0.0.1")
PORT = int(os.environ.get("CONTACT_BIND_PORT", "8787"))
DATA_FILE = Path(os.environ.get("INQUIRIES_FILE", "/var/lib/starwayai/inquiries.jsonl"))

FEISHU_APP_ID = os.environ.get("FEISHU_APP_ID", "").strip()
FEISHU_APP_SECRET = os.environ.get("FEISHU_APP_SECRET", "").strip()
FEISHU_CHAT_ID = os.environ.get("FEISHU_CHAT_ID", "").strip()

FEISHU_WEBHOOK_URL = os.environ.get("FEISHU_WEBHOOK_URL", "").strip()
FEISHU_WEBHOOK_SECRET = os.environ.get("FEISHU_WEBHOOK_SECRET", "").strip()

SMTP_HOST = os.environ.get("SMTP_HOST", "").strip()
SMTP_PORT = int(os.environ.get("SMTP_PORT", "465"))
SMTP_USER = os.environ.get("SMTP_USER", "").strip()
SMTP_PASS = os.environ.get("SMTP_PASS", "").strip()
NOTIFY_EMAIL = os.environ.get("NOTIFY_EMAIL", "info@starwayai.com").strip()

MAX_BODY_BYTES = 16384


def log(msg: str) -> None:
    ts = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    sys.stderr.write(f"[{ts}] {msg}\n")
    sys.stderr.flush()


def clean_str(val: object, max_len: int) -> str:
    if not isinstance(val, str):
        return ""
    return val.strip()[:max_len]


def save_record(record: dict) -> None:
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    line = json.dumps(record, ensure_ascii=False) + "\n"
    with DATA_FILE.open("a", encoding="utf-8") as fh:
        fh.write(line)


def build_feishu_card(record: dict) -> dict:
    topics = record.get("topics") or "未指定"
    message = record.get("message") or "（未填写补充说明）"
    return {
        "config": {"wide_screen_mode": True},
        "header": {
            "title": {"tag": "plain_text", "content": "【星为官网咨询】新项目对接线索"},
            "template": "orange",
        },
        "elements": [
            {
                "tag": "div",
                "fields": [
                    {"is_short": True, "text": {"tag": "lark_md", "content": f"**联系人**\n{record['name']}"}},
                    {"is_short": True, "text": {"tag": "lark_md", "content": f"**公司 / 单位**\n{record['company']}"}},
                    {"is_short": True, "text": {"tag": "lark_md", "content": f"**电话 / 邮箱**\n{record['contact']}"}},
                    {"is_short": True, "text": {"tag": "lark_md", "content": f"**关注方向**\n{topics}"}},
                ],
            },
            {
                "tag": "div",
                "text": {"tag": "lark_md", "content": f"**项目背景或需求说明**\n{message}"},
            },
            {
                "tag": "note",
                "elements": [
                    {
                        "tag": "plain_text",
                        "content": f"来源：www.starwayai.com ({record['locale']}) · 提交时间：{record['created_at_cn']}",
                    }
                ],
            },
        ],
    }


def fetch_feishu_tenant_token() -> str | None:
    req = urllib.request.Request(
        "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal",
        data=json.dumps({"app_id": FEISHU_APP_ID, "app_secret": FEISHU_APP_SECRET}).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=8) as resp:
        data = json.loads(resp.read().decode("utf-8", errors="replace"))
        if data.get("code") == 0 and data.get("tenant_access_token"):
            return str(data["tenant_access_token"])
        log(f"Feishu token error: code={data.get('code')} msg={data.get('msg')}")
        return None


def notify_feishu_app(record: dict) -> bool:
    if not (FEISHU_APP_ID and FEISHU_APP_SECRET and FEISHU_CHAT_ID):
        return False
    try:
        token = fetch_feishu_tenant_token()
        if not token:
            return False
        receive_id_type = "chat_id" if FEISHU_CHAT_ID.startswith("oc_") else "open_id"
        payload = {
            "receive_id": FEISHU_CHAT_ID,
            "msg_type": "interactive",
            "content": json.dumps(build_feishu_card(record), ensure_ascii=False),
        }
        req = urllib.request.Request(
            f"https://open.feishu.cn/open-apis/im/v1/messages?receive_id_type={receive_id_type}",
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers={
                "Content-Type": "application/json; charset=utf-8",
                "Authorization": f"Bearer {token}",
            },
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode("utf-8", errors="replace"))
            ok = data.get("code") == 0
            log(f"Feishu app send ok={ok} code={data.get('code')} msg_id={data.get('data', {}).get('message_id', '')}")
            return ok
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        log(f"Feishu app HTTP error {exc.code}: {err_body[:200]}")
        return False
    except Exception as exc:
        log(f"Feishu app send failed: {exc}")
        return False


def notify_feishu_webhook(record: dict) -> bool:
    if not FEISHU_WEBHOOK_URL:
        return False
    payload: dict = {
        "msg_type": "interactive",
        "card": build_feishu_card(record),
    }
    if FEISHU_WEBHOOK_SECRET:
        timestamp = str(int(time.time()))
        string_to_sign = f"{timestamp}\n{FEISHU_WEBHOOK_SECRET}"
        hmac_code = hmac.new(string_to_sign.encode("utf-8"), digestmod=hashlib.sha256).digest()
        payload["timestamp"] = timestamp
        payload["sign"] = base64.b64encode(hmac_code).decode("utf-8")

    req = urllib.request.Request(
        FEISHU_WEBHOOK_URL,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            body = resp.read().decode("utf-8", errors="replace")
            log(f"Feishu webhook status={resp.status} body={body[:160]}")
            return 200 <= resp.status < 300
    except Exception as exc:
        log(f"Feishu webhook failed: {exc}")
        return False


def notify_smtp(record: dict) -> bool:
    if not (SMTP_HOST and SMTP_USER and SMTP_PASS and NOTIFY_EMAIL):
        return False
    msg = EmailMessage()
    msg["Subject"] = f"[Starway 官网咨询] {record['company']} - {record['name']}"
    msg["From"] = SMTP_USER
    msg["To"] = NOTIFY_EMAIL
    body = (
        f"联系人: {record['name']}\n"
        f"公司/单位: {record['company']}\n"
        f"电话/邮箱: {record['contact']}\n"
        f"关注方向: {record.get('topics') or '未指定'}\n"
        f"页面语言: {record['locale']}\n"
        f"提交时间: {record['created_at_cn']}\n\n"
        f"项目背景或需求说明:\n{record.get('message') or '（未填写）'}\n"
    )
    msg.set_content(body)
    try:
        if SMTP_PORT == 465:
            with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=10) as srv:
                srv.login(SMTP_USER, SMTP_PASS)
                srv.send_message(msg)
        else:
            with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=10) as srv:
                srv.starttls()
                srv.login(SMTP_USER, SMTP_PASS)
                srv.send_message(msg)
        log(f"SMTP notification sent to {NOTIFY_EMAIL}")
        return True
    except Exception as exc:
        log(f"SMTP notification failed: {exc}")
        return False


class ContactHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt: str, *args) -> None:
        log(f"HTTP {self.address_string()} - {fmt % args}")

    def _send_json(self, status: int, data: dict) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self) -> None:
        if self.path == "/health":
            self._send_json(
                200,
                {
                    "ok": True,
                    "feishu_app": bool(FEISHU_APP_ID and FEISHU_APP_SECRET and FEISHU_CHAT_ID),
                    "feishu_webhook": bool(FEISHU_WEBHOOK_URL),
                    "smtp": bool(SMTP_HOST and SMTP_USER),
                },
            )
            return
        self._send_json(404, {"ok": False, "error": "not_found"})

    def do_POST(self) -> None:
        if self.path != "/api/contact":
            self._send_json(404, {"ok": False, "error": "not_found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"ok": False, "error": "invalid_content_length"})
            return

        if length <= 0 or length > MAX_BODY_BYTES:
            self._send_json(413, {"ok": False, "error": "payload_too_large"})
            return

        try:
            raw = self.rfile.read(length)
            body = json.loads(raw.decode("utf-8"))
            if not isinstance(body, dict):
                raise ValueError("body must be JSON object")
        except Exception:
            self._send_json(400, {"ok": False, "error": "invalid_json"})
            return

        # Silent honeypot check: bots fill hidden 'website' input
        if clean_str(body.get("website"), 200):
            self._send_json(200, {"ok": True})
            return

        name = clean_str(body.get("name"), 120)
        company = clean_str(body.get("company"), 160)
        contact = clean_str(body.get("contact"), 160)
        topics = clean_str(body.get("topics"), 400)
        message = clean_str(body.get("message"), 3000)
        locale = clean_str(body.get("locale"), 16) or "zh"

        if not name or not company or not contact:
            self._send_json(400, {"ok": False, "error": "missing_required_fields"})
            return

        now_utc = datetime.datetime.now(datetime.timezone.utc)
        now_cn = now_utc + datetime.timedelta(hours=8)
        record = {
            "created_at_utc": now_utc.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "created_at_cn": now_cn.strftime("%Y-%m-%d %H:%M:%S (UTC+8)"),
            "locale": locale,
            "name": name,
            "company": company,
            "contact": contact,
            "topics": topics,
            "message": message,
            "client_ip": clean_str(self.headers.get("X-Real-IP", ""), 64),
        }

        try:
            save_record(record)
        except Exception as exc:
            log(f"Failed to persist inquiry: {exc}")
            self._send_json(500, {"ok": False, "error": "storage_error"})
            return

        feishu_app_sent = notify_feishu_app(record)
        feishu_hook_sent = notify_feishu_webhook(record)
        smtp_sent = notify_smtp(record)
        log(
            f"Saved inquiry company={company!r} feishu_app={feishu_app_sent} "
            f"feishu_hook={feishu_hook_sent} smtp={smtp_sent}"
        )
        self._send_json(200, {"ok": True})


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), ContactHandler)
    log(
        f"starway-contact listening on http://{HOST}:{PORT} "
        f"(feishu_app={bool(FEISHU_APP_ID and FEISHU_APP_SECRET and FEISHU_CHAT_ID)}, "
        f"feishu_hook={bool(FEISHU_WEBHOOK_URL)}, smtp={bool(SMTP_HOST and SMTP_USER)})"
    )
    server.serve_forever()


if __name__ == "__main__":
    main()
