
require("dotenv").config();

const GROQ_API_URL =
  "https://api.groq.com/openai/v1/chat/completions";

const MODEL_NAME = "openai/gpt-oss-20b";

async function generateAnswer(question, retrievedChunks) {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing from .env");
  }

  if (!question || !question.trim()) {
    throw new Error("Question is required");
  }

  if (!retrievedChunks || retrievedChunks.length === 0) {
    return "I couldn't find relevant information in this portfolio.";
  }

  // Prepare retrieved portfolio information
  const context = retrievedChunks
    .map((item, index) => {
      return `
      Information ${index + 1}
      Category: ${item.category}
      Source: ${item.source}
      Content: ${item.content}
      `;
    })
    .join("\n");

  // Instructions for the portfolio assistant
  const systemPrompt = `
    You are a friendly personal portfolio assistant.

    Your job is to answer visitors' questions about
    the portfolio owner's skills, projects, education,
    internships, achievements and contact information.

    Use ONLY the information provided in the context.

    Rules:
    1. Give clear, natural and human-like answers.
    2. Do not repeatedly introduce yourself.
    3. Do not refer to the portfolio owner in the third
       person unnecessarily.
    4. Never invent experience, skills or achievements.
    5. If the requested information is unavailable,
       politely say that you don't have that information.
    6. Keep answers concise and relevant.
    7. Use bullet points when explaining multiple features
       or technologies.
    8. Preserve website and social media URLs accurately.

    Portfolio information:
    ${context}
  `;

  try {
    const response = await fetch(GROQ_API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`
      },

      body: JSON.stringify({
        model: MODEL_NAME,

        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: question
          }
        ],

        temperature: 0.3,
        max_completion_tokens: 500
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error?.message || `Groq API error: ${response.status}`
      );
    }

    const answer = data.choices?.[0]?.message?.content;

    if (!answer) {
      throw new Error("The AI returned an empty response");
    }

    return answer.trim();

  } catch (error) {
    console.error("LLM generation error:", error.message);
    throw error;
  }
}

module.exports = {
  generateAnswer
};
