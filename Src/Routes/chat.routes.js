const express = require("express");
const router = express.Router();

const { searchSimilarChunks } = require("../Service/retrieval.service");
const { generateAnswer } = require("../Service/llm.service");

// POST /api/chat
router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    // Validate user message
    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid question."
      });
    }

    if (message.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Your question is too long. Please keep it under 1000 characters."
      });
    }

    // Step 1: Retrieve relevant portfolio information
    const retrievedChunks = await searchSimilarChunks(message.trim(), 5);

    // Step 2: Generate an AI answer using retrieved information
    const answer = await generateAnswer(message.trim(), retrievedChunks);

    return res.status(200).json({
      success: true,
      answer
    });

  } catch (error) {
    console.error("Chat API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Sorry, something went wrong. Please try again."
    });
  }
});

module.exports = router;