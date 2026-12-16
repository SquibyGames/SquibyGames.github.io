"""Preview GitHub Pages-style extensionless URLs on localhost."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class PreviewHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        filename = super().translate_path(path)
        target = Path(filename)
        if not target.suffix and not target.exists() and Path(filename + ".html").is_file():
            return filename + ".html"
        return filename


if __name__ == "__main__":
    handler = partial(PreviewHandler, directory=str(Path(__file__).resolve().parent))
    with ThreadingHTTPServer(("127.0.0.1", 8000), handler) as server:
        print("Preview at http://localhost:8000")
        server.serve_forever()
