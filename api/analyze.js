import fetch from "node-fetch";

const HUGGINGFACE_API_KEY = process.env.HUGGINGFACE_API_KEY;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { image, mode } = req.body;

    if (!image) return res.status(400).json({ error: "No image provided" });
    if (!HUGGINGFACE_API_KEY) return res.status(500).json({ error: "HF API key missing" });

    const response = await fetch(
      "https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-base",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: image }),
      }
    );

    const data = await response.json();

    if (data.error) {
      console.error("HF API error:", data.error);
      return res.status(500).json({ error: data.error });
    }

    const resultText = data[0]?.generated_text || "No analysis available";

    return res.status(200).json({ text: resultText });
  } catch (err) {
    console.error("Serverless function error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
}
