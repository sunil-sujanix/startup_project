from flask import Flask, jsonify
from flask_cors import CORS
from analytics import generate_analytics

app = Flask(__name__)
CORS(app)

@app.get("/analytics")
def analytics():
    try:
        data = generate_analytics()
        return jsonify({"success": True, "data": data})
    except Exception as e:
        print("Error in /analytics:", e)
        return jsonify({"success": False, "message": "Failed to compute analytics"}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
