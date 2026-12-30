import { buildCourseChunks } from "@/lib/course-rag";
import { createEmbedding } from "@/lib/model-provider";

async function main() {
  const chunks = buildCourseChunks();
  let indexed = 0;

  for (const chunk of chunks) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY is required to ingest course content.");
    }
    await createEmbedding(chunk.content);
    indexed += 1;
  }

  console.log(`Prepared ${indexed} Course 1 chunks for vector ingestion.`);
  console.log("Wire the generated embeddings to the pgvector upsert transaction.");
}

main();
