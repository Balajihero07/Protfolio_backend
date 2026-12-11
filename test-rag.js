
require("dotenv").config();

const {
  searchSimilarChunks
} = require("./Src/Service/retrieval.service");

const {
  generateAnswer
} = require("./Src/Service/llm.service");

const db = require("./Src/Db_connection/Database");

async function testRAG() {
  try {
    const question =
      "explain the vote for right project";

    console.log("\nUser Question:", question);

    // Step 1: Retrieve relevant information
    console.log("\nStep 1: Retrieving information...");

    const retrievedChunks =
      await searchSimilarChunks(question, 5);

    console.log(
      "Retrieved chunks:",
      retrievedChunks.length
    );

    // Step 2: Generate AI answer
    console.log("\nStep 2: Generating AI answer...");

    const answer = await generateAnswer(
      question,
      retrievedChunks
    );

    // Step 3: Display final answer
    console.log("\n===== RAG RESPONSE =====\n");

    console.log(answer);

    console.log("\n=======================\n");

  } catch (error) {
    console.error("RAG test failed:", error.message);

  } finally {
    await db.end();
  }
}

testRAG();
