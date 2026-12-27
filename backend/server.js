

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Roger AI Server is running!");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Please send a message."
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "AI API key is not configured."
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const safeMessages = messages
      .filter(message =>
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string"
      )
      .slice(-10)
      .map(message => ({
        role: message.role,
        content: message.content.slice(0, 2000)
      }));

    const response = await client.responses.create({
      model: "gpt-6-luna",
      instructions:
        "You are Roger AI, a helpful assistant on Niyonkuru Roger's software development portfolio. Answer politely and clearly. Explain Roger's skills, projects and services when asked. Do not invent personal information about Roger.",
      input: safeMessages
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      error: "Sorry, Roger AI could not respond. Please try again."
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Roger AI Server running on port ${PORT}`);
});