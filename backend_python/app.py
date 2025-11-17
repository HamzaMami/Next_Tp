from flask import Flask, jsonify, request
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

#Charger le modèle entraîné
try:
    model = joblib.load("model.pkl")
    print("Model loaded successfully.")
except Exception as e:
    print(f"Model loading error: {e}")
    model = None

# Server status check
@app.route("/api/status", methods=["GET"])
def status():
    return jsonify({"status": "OK", "message": "Flask backend operational"})

# Prediction endpoint
@app.route("/api/predict", methods=["POST"])
def predict():
    if model is None:
        return jsonify({"error": "Modèle non disponible"}), 500

    try:
        data = request.get_json()
        features = data.get("features")

        if not features or not isinstance(features, list):
            return jsonify({"error": "Features must be a list"}), 400

        # Transform to numpy array
        X = np.array(features).reshape(-1, 1)

        # Make prediction with the model
        prediction = model.predict(X)

        return jsonify({"prediction": prediction.tolist()})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    print("Starting Flask server...")
    app.run(debug=True, host='127.0.0.1', port=5000)
