
require("dotenv").config();

const {
  generateEmbedding
} = require("./Src/Service/embedding.service");

async function test() {

  try {

    const text =
      "QuickHands is a location-based service booking platform.";

    console.log("Generating local embedding...");

    const embedding = await generateEmbedding(text);

    console.log("Embedding generated successfully!");

    console.log("Dimensions:", embedding.length);

    console.log("First five values:", embedding.slice(0, 5));

  } catch (error) {

    console.error("Embedding test failed:", error);

  }
}

test();
