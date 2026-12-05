
import os
import numpy as np
import tensorflow as tf

from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
from io import BytesIO

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "models",
    "mobilenetv2_best_model.keras"
)

model = tf.keras.models.load_model(MODEL_PATH)
class_names = ["Cat", "Dog", "Other"]

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Animal Classification API is running!"
    })

@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    try:
        image_file = request.files["image"]
        image = Image.open(BytesIO(image_file.read()))
        image = image.convert("RGB")
        image = image.resize((160, 160))

        image_array = np.array(image, dtype=np.float32)
        image_array = np.expand_dims(image_array, axis=0)

        predictions = model.predict(image_array, verbose=0)[0]
        predicted_index = int(np.argmax(predictions))

        result = {
            "prediction": class_names[predicted_index],
            "confidence": float(predictions[predicted_index]),
            "probabilities": {
                class_names[i]: float(predictions[i])
                for i in range(len(class_names))
            }
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
