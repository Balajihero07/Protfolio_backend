
require("dotenv").config();

const {
  searchSimilarChunks
} = require("./Src/Service/retrieval.service");

const db = require("./Src/Db_connection/Database");

async function testRetrieval() {
  try {
    const question = "Show me the LinkedIn profile";

    console.log("\nUser Question:", question);
    console.log("\nSearching portfolio knowledge...\n");

    const results = await searchSimilarChunks(question, 5);

    if (results.length === 0) {
      console.log("No matching information found.");
      return;
    }

    results.forEach((item, index) => {
      console.log(`\n--- Result ${index + 1} ---`);
      console.log("Category:", item.category);
      console.log("Source:", item.source);
      console.log(
        "Similarity:",
        Number(item.similarity).toFixed(4)
      );
      console.log("Content:", item.content);
    });

  } catch (error) {
    console.error("Retrieval test failed:", error);
  } finally {
    await db.end();
  }
}

testRetrieval();
