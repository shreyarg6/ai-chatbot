from flask import Flask, request, jsonify, render_template
from flask_cors import CORS

app = Flask(__name__, static_url_path="", static_folder=".", template_folder=".")
CORS(app)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_msg = request.json.get("message", "").lower()
    
    # Very simple rule-based logic
    if "hello" in user_msg:
        reply = "Hi there! How can I help you?"
    elif "bye" in user_msg:
        reply = "Goodbye! Have a nice day."
    else:
        reply = "I'm not sure how to respond to that."

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)
