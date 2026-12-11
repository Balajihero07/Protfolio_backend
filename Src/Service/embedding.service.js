
let extractor = null;
let extractorPromise = null;

const MODEL_NAME =
  "onnx-community/all-MiniLM-L6-v2-ONNX";

// Load model only once

async function getExtractor() {
  if (extractor) return extractor;

  if (!extractorPromise) {
    extractorPromise = import("@huggingface/transformers")
      .then(async ({ pipeline, env }) => {
        console.log("Loading local embedding model...");

        env.cacheDir = "./.cache";

        // Use the standard fetch implementation with a longer timeout.
        env.fetch = async (url, options = {}) => {
          console.log("Downloading:", String(url).slice(0, 180));

          return fetch(url, {
            ...options,
            signal: AbortSignal.timeout(120000),
          });
        };

        const model = await pipeline(
          "feature-extraction",
          MODEL_NAME,
          {
            device: "cpu",
          }
        );

        console.log("Embedding model loaded!");

        return model;
      })
      .catch((error) => {
        extractorPromise = null;
        console.error("Model loading failed:", error);
        throw error;
      });
  }

  extractor = await extractorPromise;
  return extractor;
}


// Generate embeddings for multiple texts
async function generateEmbeddings(texts) {

  if (!Array.isArray(texts) || texts.length === 0) {
    throw new Error("No text provided");
  }

  const model = await getExtractor();

  const results = [];

  // Process sequentially to limit memory usage
  for (const text of texts) {

    const output = await model(text, {
      pooling: "mean",
      normalize: true
    });

    const embedding = output.tolist()[0];

    if (embedding.length !== 384) {
      throw new Error(
        `Expected 384 dimensions, received ${embedding.length}`
      );
    }

    results.push(embedding);
  }

  return results;
}

// Generate one question embedding
async function generateEmbedding(text) {

  const results = await generateEmbeddings([text]);

  return results[0];
}

module.exports = {
  generateEmbedding,
  generateEmbeddings
};
