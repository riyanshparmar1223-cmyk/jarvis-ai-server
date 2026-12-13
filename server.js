
const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get("/", (req, res) => {
  res.send("JARVIS AI server is online!");
});

app.post("/ask", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question || typeof question !== "string") {
      return res.status(400).json({
        answer: "Please send a question.",
        mood: "sad"
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
      config: {
        systemInstruction:
          "You are JARVIS, a friendly and intelligent assistant. " +
          "Reply naturally and concisely. Understand English, Hindi, " +
          "Marathi and mixed language. Return a helpful answer."
      }
    });

    res.json({
      answer: response.text || "I could not generate an answer.",
      mood: "happy"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      answer: "Sorry, my AI service is unavailable.",
      mood: "sad"
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("JARVIS server running on port " + PORT);
});
