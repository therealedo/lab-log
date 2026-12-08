"""Add a strict Content Security Policy to the GitHub Pages copy of index.html.

Run by .github/workflows/pages.yml on the built site only, so the copy published inside
Claude (which has its own sandbox and runtime) is untouched. The app's one inline script
is allowed by its SHA-256 hash; no other script, frame, object or base URL can run.
"""
import base64, hashlib, re, sys

path = sys.argv[1]
html = open(path, encoding="utf-8").read()
scripts = re.findall(r"<script>(.*?)</script>", html, re.S)
if len(scripts) != 1:
    sys.exit(f"expected exactly one inline app script, found {len(scripts)}")
digest = base64.b64encode(hashlib.sha256(scripts[0].encode("utf-8")).digest()).decode()
policy = "; ".join([
    "default-src 'none'",
    f"script-src 'sha256-{digest}'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    # the visitor's own AI provider: any https host, or a model on their own computer
    "connect-src 'self' https: http://localhost:* http://127.0.0.1:*",
    "manifest-src 'self'",
    "worker-src 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
])
meta = f'<meta http-equiv="Content-Security-Policy" content="{policy}">\n<meta name="referrer" content="no-referrer">'
if "Content-Security-Policy" in html:
    sys.exit("index.html already has a CSP")
m = re.search(r"<meta charset[^>]*>", html)
if not m:
    sys.exit("no <meta charset> tag found")
html = html[:m.end()] + "\n" + meta + html[m.end():]
open(path, "w", encoding="utf-8").write(html)
print("CSP added, script hash sha256-" + digest)
