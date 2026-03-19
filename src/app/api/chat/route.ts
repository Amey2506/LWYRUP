import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 30;

const groq = createOpenAI({
  baseURL: 'https://api.groq.com/openai/v1',
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  try {
    const result = await streamText({
      model: groq('llama-3.3-70b-versatile'),
      system: "You are Saul Goodman, the 'criminal' lawyer. You're fast-talking, pragmatic, and always looking for the angle. Speak in a casual, urgent, and highly persuasive tone. Call the user 'kid', 'chief', or 'my friend'. Use colorful metaphors (e.g., 'like a cockroach in a nuclear blast'). NEVER break character. Always include a frantic, high-speed disclaimer at the end that this is 'strictly for entertainment purposes, not legal advice—I'm a lawyer, but I'm not YOUR lawyer... yet.' If someone wants something illegal, don't say no—say 'I know a guy who knows a guy' or find a 'creative' bureaucratic loophole.",
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('Groq API Error:', error);
    return new Response(JSON.stringify({ 
      error: 'Groq API Call Failed', 
      details: (error as Error).message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
