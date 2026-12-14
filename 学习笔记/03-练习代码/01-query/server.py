"""本地查询示例。运行 python server.py，按 Ctrl+C 结束。"""
import json
import sqlite3
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).parent
FILES = {"/": ("index.html", "text/html"),
         "/query.css": ("query.css", "text/css"),
         "/query.js": ("query.js", "text/javascript")}


class Handler(BaseHTTPRequestHandler):
    def reply(self, body, mime, status=200):
        self.send_response(status)
        self.send_header("Content-Type", mime + "; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path in FILES:
            filename, mime = FILES[url.path]
            self.reply((ROOT / filename).read_bytes(), mime)
        elif url.path == "/api/employees":
            name = parse_qs(url.query).get("name", [""])[0].strip()
            rows = db.execute(
                "SELECT id, name, department FROM employee WHERE instr(name, ?) > 0 ORDER BY id",
                (name,)
            )
            result = {"items": [dict(row) for row in rows]}
            self.reply(json.dumps(result, ensure_ascii=False).encode(), "application/json")
        else:
            self.reply(b"Not found", "text/plain", 404)


if __name__ == "__main__":
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.execute("CREATE TABLE employee (id INTEGER PRIMARY KEY, name TEXT, department TEXT)")
    db.executemany("INSERT INTO employee VALUES (?, ?, ?)", [
        (101, "林夏", "研发部"), (102, "周明", "设计部"), (103, "林远", "运营部")
    ])
    with HTTPServer(("127.0.0.1", 8123), Handler) as server:
        print("打开 http://127.0.0.1:8123/  |  Ctrl+C 停止", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("查询服务已停止")
        finally:
            db.close()
