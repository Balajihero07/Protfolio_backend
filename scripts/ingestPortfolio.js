require("dotenv").config();

const {
  ingestPortfolio
} = require("../Src/Service/rag.service");

const db = require("../Src/Db_connection/Database");

async function main() {

  try {

    console.log("Starting portfolio ingestion...");

    await ingestPortfolio();

    console.log("Ingestion completed successfully!");

  } catch (error) {

    console.error("Ingestion error:", error.message);

    process.exitCode = 1;

  } finally {

    await db.end();

  }
}

main();