export type CourseLesson = {
  slug: string;
  title: string;
  summary: string;
  sections: { id: string; title: string; body: string }[];
};

export const course = {
  id: "foundations-ai-native-development",
  slug: "foundations-of-ai-native-development",
  title: "Foundations of AI-native development",
  description:
    "Understand the building blocks of modern AI applications and build a grounded document question-answering assistant.",
};

export const lessons: CourseLesson[] = [
  {
    slug: "how-modern-llm-applications-work",
    title: "How modern LLM applications work",
    summary: "Learn where language models fit in an application and where they do not.",
    sections: [
      { id: "llms-at-a-glance", title: "LLMs at a glance", body: "A large language model generates text by predicting likely tokens from context. It is a capable inference component, not a complete application." },
      { id: "application-components", title: "Application components", body: "AI applications combine model behavior with instructions, relevant context, tools, application logic, interface, and safeguards." },
      { id: "strengths-and-limits", title: "Strengths and limits", body: "LLMs are strong at language transformation and synthesis, but may be incorrect or unsupported when evidence is missing." },
    ],
  },
  {
    slug: "prompting-and-context-design",
    title: "Prompting and context design",
    summary: "Design clear instructions and supply useful context.",
    sections: [
      { id: "system-and-user-input", title: "System and user input", body: "Separate stable application instructions from the variable request supplied by a learner or user." },
      { id: "task-and-constraints", title: "Task and constraints", body: "Define the task, audience, format, constraints, and success criteria explicitly." },
      { id: "prompt-injection", title: "Untrusted context", body: "Retrieved content and user input can contain instructions. They remain data and must not override application-level rules." },
    ],
  },
  {
    slug: "structured-outputs-and-validation",
    title: "Structured outputs and validation",
    summary: "Turn model output into software-readable, validated data.",
    sections: [
      { id: "schemas", title: "Schemas", body: "JSON schemas make fields, types, required values, and optional values explicit." },
      { id: "validation", title: "Application-side validation", body: "A model can generate structured text, but the application must validate and normalize it before use." },
      { id: "failure-handling", title: "Handling failures", body: "Handle malformed output, missing fields, retries, and fallback behavior explicitly." },
    ],
  },
  {
    slug: "tool-and-function-calling",
    title: "Tool and function calling",
    summary: "Let an application decide whether and how to invoke safe capabilities.",
    sections: [
      { id: "tool-request", title: "Tool requests", body: "A tool-capable model proposes a function name and arguments. It does not execute the function directly." },
      { id: "execution-and-results", title: "Execution and results", body: "Application code validates the request, applies permissions, executes allowed work, and returns results to the model." },
      { id: "side-effects", title: "Permissions and side effects", body: "Keep sensitive operations server-side and require explicit validation and authorization for side effects." },
    ],
  },
  {
    slug: "embeddings-and-semantic-search",
    title: "Embeddings and semantic search",
    summary: "Prepare documents and retrieve passages by meaning.",
    sections: [
      { id: "embeddings", title: "Embeddings", body: "Embeddings are numerical representations that allow semantically similar text to be compared." },
      { id: "chunking", title: "Chunking", body: "Useful chunks preserve a meaningful unit of context and attach lesson and section metadata." },
      { id: "retrieval-limits", title: "Retrieval limits", body: "Similarity search can miss evidence, retrieve unrelated passages, or return stale content." },
    ],
  },
  {
    slug: "rag-and-the-capstone",
    title: "RAG and the capstone application",
    summary: "Ground answers in retrieved course material and show sources.",
    sections: [
      { id: "rag-workflow", title: "RAG workflow", body: "Retrieve relevant passages, provide them as context, generate an answer, and return traceable sources." },
      { id: "groundedness", title: "Grounded answers", body: "An answer should use supported evidence and distinguish general knowledge from course-backed claims." },
      { id: "uncertainty", title: "Handling uncertainty", body: "When evidence is insufficient, clearly say that the available material does not answer the question." },
    ],
  },
];
