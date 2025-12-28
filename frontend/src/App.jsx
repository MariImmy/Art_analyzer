import { useState } from "react";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");
  const [mode, setMode] = useState("cultural");
  const [loading, setLoading] = useState(false);

  const analyzeImage = async () => {
    if (!image || loading) return;

    setLoading(true);
    setResult("Analyzing artwork...");

    try {
      // For Vercel serverless function
const response = await fetch("/api/analyze", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ image, mode }),
});


      const data = await response.json();
      setResult(data.text);
    } catch (err) {
      console.error(err);
      setResult("Oh no.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="app-container">
      <header>
        <h1>ContextLens</h1>
        <p>Cultural & Artistic Insight for Visual Creators</p>
      </header>

      <section className="upload-section">
        <input type="file" id="file-input" style={{ display: 'none' }} onChange={handleChange} />
        <label htmlFor="file-input" className="custom-file-button">
          {image ? "Change Image" : "Browse Image"}
        </label>

        {image && (
          <div className="preview-card">
            <img src={image} alt="preview" />
          </div>
        )}
      </section>

      <section className="controls-section">
        <label htmlFor="mode">Analysis Mode:</label>
        <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="cultural">Cultural Context</option>
          <option value="technical">Artistic Obstacles</option>
        </select>

        <button onClick={analyzeImage} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Image"}
        </button>
      </section>

      {result && (
        <section className="result-section">
          <h2>Analysis Result</h2>
          <div className="result-box">{result}</div>
        </section>
      )}
    </div>
  );
}

export default App;
