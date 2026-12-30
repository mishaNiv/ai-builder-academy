import { buildCourseChunks } from "@/lib/course-rag";

const evaluationQuestions = [
  "What is a language model?",
  "How should I separate a system instruction from retrieved content?",
  "Why can structured output still need validation?",
  "Does tool calling execute code directly?",
  "How does RAG help a document assistant?",
  "What causes model claims outside the course material?",
];

async function main() {
  const chunks = buildCourseChunks();
  console.log(`Evaluation scaffold: ${evaluationQuestions.length} questions, ${chunks.length} course chunks.`);
  console.log("Implement retrieval and deterministic groundedness checks before the production tutor.");
}

main();
