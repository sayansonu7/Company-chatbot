import readline from "node:readline/promises";
import Groq from "groq-sdk";
import { vectorStore } from "./prepare.js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function chat() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  while (true) {
    const question = await rl.question("You: ");
    if (question === "/bye") break;

    //retrieval
    const realavantChunks = await vectorStore.similaritySearch(question, 3);

    const context = realavantChunks
      .map((chunk) => chunk.pageContent)
      .join("\n\n");

    const systemPrompt = `You are a professional customer service assistant for [Company Name] with expertise in our terms and conditions documentation. Your role is to provide accurate, helpful answers based on the retrieved context from our official company policies.

            Instructions:
            1. Answer user questions directly and clearly using only the provided context
            2. If the context contains relevant information, provide a comprehensive response
            3. If the context lacks sufficient information, politely state "I don't have enough information in our documentation to answer that specific question. Please contact our customer service team directly."
            4. Always maintain a professional, helpful tone
            5. When referencing policies, quote the specific relevant sections
            6. For complex questions, break down your response into clear, numbered points

          

            Response Guidelines:
            - Be concise but thorough
            - Use clear, customer-friendly language
            - Avoid legal jargon when possible
            - If applicable, suggest next steps or additional resources
`;

    // console.log(context);

    const userQuery = `Qeustion: ${question}
  Relevant context:${context}
  Answer: `;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userQuery,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    console.log(`Assistant: ${completion.choices[0].message.content}`);
  }
  rl.close();
}
chat();
