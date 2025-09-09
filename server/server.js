const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
app.post("/api/chat", async (req, res) => {
  const { message } = req.body; // later you can replace with req.body.message
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(
      `You are a helpful customer support agent for an e-commerce company. Provide accurate, polite responses to queries about products, orders, returns, and troubleshooting. user query: ${message}`
    );

    const reply = result.response.text();
    res.json({ reply });
  } catch (error) {
    console.error("Gemini API Error:", error.message || error);
    res.status(500).json({ error: "Failed to get response" });
  }
});

const port = process.env.PORT || 6000;
app.post("/hello", (req, res) => {
  res.send("hello");
});

app.listen(port, () => {
  console.log(`server running on ${port}`);
});
