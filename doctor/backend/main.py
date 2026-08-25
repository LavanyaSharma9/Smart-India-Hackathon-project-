from flask import Flask, send_from_directory, jsonify
from pathlib import Path


# --------------------------------------------------
# PATHS
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"


# --------------------------------------------------
# FLASK APP
# --------------------------------------------------

app = Flask(__name__)


# --------------------------------------------------
# FRONTEND ROUTES
# --------------------------------------------------

@app.route("/")
def home():
    """Serve the main frontend page."""
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/style.css")
def style():
    """Serve CSS."""
    return send_from_directory(FRONTEND_DIR, "style.css")


@app.route("/script.js")
def script():
    """Serve JavaScript."""
    return send_from_directory(FRONTEND_DIR, "script.js")


# --------------------------------------------------
# BACKEND TEST ROUTES
# --------------------------------------------------

@app.route("/health")
def health():
    """Simple backend health check."""

    return jsonify({
        "status": "running",
        "application": "MediKiosk",
        "message": "Backend is working successfully"
    })


# --------------------------------------------------
# START SERVER
# --------------------------------------------------

if __name__ == "__main__":

    print("=" * 50)
    print("MediKiosk Backend Started")
    print("Frontend: http://127.0.0.1:5000")
    print("Health Check: http://127.0.0.1:5000/health")
    print("=" * 50)

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
