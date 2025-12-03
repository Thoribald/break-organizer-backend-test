import http.server
import socketserver
import webbrowser
import os

PORT = 8000
PASSWORD = "geheim"  # Change this to your desired password


class AuthHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            # Serve the index.html file
            if 'Authorization' not in self.headers:
                self.send_auth_required()
                return

            auth_header = self.headers['Authorization'].split()
            if len(auth_header) != 2 or auth_header[0].lower() != 'basic':
                self.send_auth_required()
                return

            import base64
            try:
                auth = base64.b64decode(auth_header[1]).decode('utf-8')
                username, password = auth.split(':', 1)
                if password == PASSWORD:
                    return http.server.SimpleHTTPRequestHandler.do_GET(self)
                else:
                    self.send_auth_required()
            except:
                self.send_auth_required()
        else:
            return http.server.SimpleHTTPRequestHandler.do_GET(self)

    def send_auth_required(self):
        self.send_response(401)
        self.send_header('WWW-Authenticate', 'Basic realm=\"Pausenmanager\"')
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        self.wfile.write(b'<h1>Unauthorized</h1>')


def main():
    # Change to the public directory
    os.chdir(os.path.join(os.path.dirname(__file__), 'public'))

    # Create the server
    with socketserver.TCPServer(("", PORT), AuthHandler) as httpd:
        print(f"Server running at http://localhost:{PORT}")
        print(f"Username: (any)")
        print(f"Password: {PASSWORD}")
        webbrowser.open(f'http://localhost:{PORT}')
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()