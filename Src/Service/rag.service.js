const db = require("../Db_connection/Database");

const portfolioKnowledge = require("../data/portfolio");

const {
  generateEmbeddings
} = require("./embedding.service");

// Split text into smaller chunks
function splitText(text, chunkSize = 700, overlap = 100) {

  const cleanText = text.replace(/\s+/g, " ").trim();

  const chunks = [];

  let start = 0;

  while (start < cleanText.length) {

    const end = Math.min(
      start + chunkSize,
      cleanText.length
    );

    const chunk = cleanText.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end === cleanText.length) break;

    start = end - overlap;
  }

  return chunks;
}

// Ingest portfolio knowledge
async function ingestPortfolio() {

  const records = [];

  // 1. Generate text chunks
  for (const document of portfolioKnowledge) {

    const chunks = splitText(document.content);

    for (const chunk of chunks) {

      records.push({
        content: chunk,
        category: document.category,
        source: document.source
      });

    }
  }

  console.log("Total chunks:", records.length);

  // 2. Generate embeddings
  const embeddings = await generateEmbeddings(
    records.map(record => record.content)
  );

  console.log("Embeddings generated:", embeddings.length);

  // 3. Save records in Neon
  const client = await db.connect();

  try {

    await client.query("BEGIN");

    const sources = [
      ...new Set(records.map(record => record.source))
    ];

    // Remove previous imported portfolio records
    await client.query(
      `DELETE FROM portfolio_knowledge
       WHERE source = ANY($1::varchar[])`,
      [sources]
    );

    // Insert updated records
    for (let i = 0; i < records.length; i++) {

      const record = records[i];

      const vector = `[${embeddings[i].join(",")}]`;

      await client.query(
        `INSERT INTO portfolio_knowledge
         (content, category, source, embedding)
         VALUES ($1, $2, $3, $4::vector)`,
        [
          record.content,
          record.category,
          record.source,
          vector
        ]
      );

    }

    await client.query("COMMIT");

    console.log("Portfolio knowledge saved successfully!");

  } catch (error) {

    await client.query("ROLLBACK");

    throw error;

  } finally {

    client.release();

  }
}

module.exports = {
  splitText,
  ingestPortfolio
};