import Groq from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

console.log("GROQ KEY =", process.env.GROQ_API_KEY);
export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `
You are an expert agriculture AI assistant.

Rules:
- Give short and clear answers.
- Use bullet points.
- Maximum 5 lines.
- If user asks "detail" then give detailed explanation.
- Focus on farming, crop diseases, irrigation, fertilizer and weather.
`,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    return NextResponse.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        reply: "Failed to generate response",
      },
      { status: 500 },
    );
  }
}
