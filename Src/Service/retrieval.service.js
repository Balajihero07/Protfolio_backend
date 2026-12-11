
const db = require("../Db_connection/Database");
const { generateEmbedding } = require("./embedding.service");

// Search for the most relevant portfolio information
async function searchSimilarChunks(question, limit = 5) {
  if (!question || typeof question !== "string" || !question.trim()) {
    throw new Error("Please provide a valid question");
  }

  const safeLimit = Math.min(Math.max(Number(limit) || 5, 1), 10);

  // Step 1: Convert the user's question into an embedding
  const embedding = await generateEmbedding(question);

  // Step 2: Convert the embedding array into pgvector format
  const vector = `[${embedding.join(",")}]`;

  // Step 3: Find the closest matching portfolio chunks
  const query = `
    SELECT
      id,
      content,
      category,
      source,
      1 - (embedding <=> $1::vector) AS similarity
    FROM portfolio_knowledge
    WHERE embedding IS NOT NULL
    ORDER BY embedding <=> $1::vector
    LIMIT $2;
  `;

  const result = await db.query(query, [vector, safeLimit]);

  return result.rows;
}

module.exports = {
  searchSimilarChunks
};
