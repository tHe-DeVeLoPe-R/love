import http.server
import socketserver
import json
import os
import datetime
import urllib.request
import urllib.error

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))


def load_groq_key():
    key = os.environ.get("GROQ_API_KEY", "").strip()
    if key:
        return key
    env_path = os.path.join(DIRECTORY, ".env")
    if os.path.exists(env_path):
        with open(env_path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line.startswith("GROQ_API_KEY="):
                    return line.split("=", 1)[1].strip().strip('"').strip("'")
    return ""

class LovePortalHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_POST(self):
        if self.path == '/api/save_reply':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                
                # Format reply entry with local date & time
                now = datetime.datetime.now()
                new_entry = {
                    "timestamp": now.strftime("%Y-%m-%d %I:%M:%S %p"),
                    "date": now.strftime("%Y-%m-%d"),
                    "stage": data.get("stage"),
                    "question": data.get("question"),
                    "her_reply": data.get("her_reply"),
                    "details": data.get("details", {})
                }
                
                replies_path = os.path.join(DIRECTORY, 'replies.json')
                replies = []
                if os.path.exists(replies_path):
                    try:
                        with open(replies_path, 'r', encoding='utf-8') as f:
                            replies = json.load(f)
                    except Exception:
                        replies = []
                        
                replies.append(new_entry)
                
                with open(replies_path, 'w', encoding='utf-8') as f:
                    json.dump(replies, f, indent=2, ensure_ascii=False)
                    
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"status": "success", "message": "Reply saved successfully"}).encode('utf-8'))
                return
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}).encode('utf-8'))
                return

        elif self.path == '/api/mark_used':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                quote_id = data.get("quote_id")
                
                love_path = os.path.join(DIRECTORY, 'love.json')
                if os.path.exists(love_path) and quote_id:
                    with open(love_path, 'r', encoding='utf-8') as f:
                        quotes = json.load(f)
                    
                    found = False
                    for q in quotes:
                        if q.get("quote_id") == quote_id:
                            q["used"] = True
                            q["used_at"] = datetime.datetime.now().strftime("%Y-%m-%d %I:%M:%S %p")
                            found = True
                            break
                            
                    if found:
                        with open(love_path, 'w', encoding='utf-8') as f:
                            json.dump(quotes, f, indent=2, ensure_ascii=False)
                            
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"status": "success", "marked": quote_id}).encode('utf-8'))
                return
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}).encode('utf-8'))
                return

        elif self.path == '/api/generate_quote':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length) if content_length > 0 else b'{}'
            try:
                data = json.loads(post_data.decode('utf-8'))
                recent_quotes = data.get("recent_quotes", [])[-14:]
                api_key = load_groq_key()
                if not api_key:
                    self.send_response(503)
                    self.send_header('Content-Type', 'application/json')
                    self.end_headers()
                    self.wfile.write(json.dumps({"status": "fallback", "message": "GROQ_API_KEY not found"}).encode('utf-8'))
                    return

                avoid_block = ""
                if recent_quotes:
                    avoid_block = "\n\nDo NOT repeat or closely copy any of these recent quotes from the past 14 days:\n- " + "\n- ".join(recent_quotes)

                prompt = (
                    "You are Saad writing one short, deeply romantic, decent, and affectionate daily love quote "
                    "for your shy wife Aneeza in natural casual Roman Urdu (mixed with simple English words like love, smile, heart, hug if natural).\n"
                    "Rules:\n"
                    "1. Length MUST be strictly 10 to 30 words.\n"
                    "2. Speak directly to her (\"Aneeza\", \"meri jaan\", \"tum\").\n"
                    "3. Keep it sweet, respectful, warm, and heartfelt (not overly explicit or formal).\n"
                    "4. Output ONLY the quote text itself, with no quotation marks, no intro, and no word count."
                    + avoid_block
                )

                payload = json.dumps({
                    "model": "llama-3.3-70b-versatile",
                    "messages": [
                        {"role": "system", "content": "You write short, heartfelt Roman Urdu love quotes from a husband Saad to his wife Aneeza."},
                        {"role": "user", "content": prompt}
                    ],
                    "temperature": 0.95,
                    "max_tokens": 90
                }).encode("utf-8")

                req = urllib.request.Request(
                    "https://api.groq.com/openai/v1/chat/completions",
                    data=payload,
                    headers={
                        "Content-Type": "application/json",
                        "Authorization": f"Bearer {api_key}",
                        "User-Agent": "AZSD-LovePortal/1.0"
                    },
                    method="POST"
                )
                with urllib.request.urlopen(req, timeout=15) as resp:
                    resp_data = json.loads(resp.read().decode("utf-8"))
                quote = resp_data["choices"][0]["message"]["content"].strip().strip('"\'“”')

                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"status": "success", "quote": quote}, ensure_ascii=False).encode('utf-8'))
                return
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}).encode('utf-8'))
                return

        return super().do_POST()

if __name__ == '__main__':
    with socketserver.TCPServer(("", PORT), LovePortalHandler) as httpd:
        print(f"Love Portal server running at http://localhost:{PORT}")
        httpd.serve_forever()
