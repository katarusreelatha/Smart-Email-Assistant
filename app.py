
from flask import Flask, request, jsonify
from flask_cors import CORS

from backend.agents import analyze_email
from backend.database import (
    init_db,
    save_email,
    get_emails,
    signup_user,
    login_user
)

app = Flask(__name__)
CORS(app)

init_db()


@app.route("/")
def home():
    return "Smart Email Assistant Backend is Running!"


@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify({"error": "All fields are required"}), 400

    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters"}), 400

    if signup_user(name, email, password):
        return jsonify({"message": "Signup successful!"})

    return jsonify({"error": "Email already registered"}), 409


@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    email = data.get("email", "").strip()
    password = data.get("password", "")

    user = login_user(email, password)

    if user:
        return jsonify({
            "message": "Login successful!",
            "user": user
        })

    return jsonify({"error": "Invalid email or password"}), 401


@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    email_text = data.get("email", "")

    if not email_text.strip():
        return jsonify({"error": "Please enter an email"}), 400

    result = analyze_email(email_text)
    save_email(email_text, result)

    return jsonify(result)


@app.route("/history", methods=["GET"])
def history():
    emails = get_emails()
    return jsonify(emails)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
