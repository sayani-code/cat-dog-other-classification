
import { useState } from "react";
import "./App.css";

const API_URL =
  "https://5000-gpu-t4-s-usw1b2-1o0t76l333cul-b.us-west1.prod.r.colab.dev/predict";

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleFileChange(event) {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
  }

  async function handlePredict() {
    if (!file) {
      setError("Please upload an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        "Could not connect to the backend. Check that the Flask server is running and its URL is current."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setFile(null);
    setPreview("");
    setResult(null);
    setError("");
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🐾 Animal Classifier</h1>
        <p>Cat, Dog and Other Animal Image Classification</p>
      </header>

      <main className="container">
        <section className="upload-card">
          <h2>Upload an Animal Image</h2>
          <p>Select an image to identify the animal.</p>

          <label className="upload-button">
            Choose Image
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              hidden
            />
          </label>

          {preview && (
            <div className="preview">
              <img src={preview} alt="Selected animal" />
            </div>
          )}

          <div className="actions">
            <button
              onClick={handlePredict}
              disabled={!file || loading}
            >
              {loading ? "Identifying..." : "Identify Animal"}
            </button>

            <button className="reset" onClick={handleReset}>
              Reset
            </button>
          </div>

          {error && <p className="error">{error}</p>}
        </section>

        {result && (
          <section className="result-card">
            <h2>Prediction Result</h2>
            <h3>{result.prediction}</h3>
            <p>
              Confidence: {(result.confidence * 100).toFixed(2)}%
            </p>

            <h4>Class Probabilities</h4>
            {Object.entries(result.probabilities).map(
              ([animal, probability]) => (
                <div className="probability" key={animal}>
                  <span>{animal}</span>
                  <span>{(probability * 100).toFixed(2)}%</span>
                  <div className="progress">
                    <div
                      className="progress-fill"
                      style={{ width: `${probability * 100}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </section>
        )}

        <section className="classes">
          <h2>Classification Categories</h2>
          <div className="class-grid">
            <div>🐱<h3>Cat</h3></div>
            <div>🐶<h3>Dog</h3></div>
            <div>🐾<h3>Other</h3></div>
          </div>
        </section>
      </main>

      <footer>
        Powered by CNN and MobileNetV2
      </footer>
    </div>
  );
}

export default App;
