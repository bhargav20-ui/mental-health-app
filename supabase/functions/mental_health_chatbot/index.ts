// File: supabase/functions/chatbot/index.ts

import OpenAI from "https://deno.land/x/openai@v4.24.0/mod.ts";
import { serve } from "https://deno.land/std@0.203.0/http/server.ts"; // ✅ Correct path for serve()

// ✅ Initialize OpenAI with API Key from Supabase Secrets
const openai = new OpenAI({
  apiKey: Deno.env.get("OPENAI_API_KEY") ?? "", // Ensures it's a string
});

// ✅ Type definitions
interface ChatbotRequestBody {
  message: string;
}

interface ChatbotResponseBody {
  reply: string;
}

interface ErrorResponseBody {
  error: string;
}

// ✅ Start the Edge Function server
serve(async (req: Request): Promise<Response> => {
  try {
    // Allow only POST requests
    if (req.method !== "POST") {
      const errorBody: ErrorResponseBody = { error: "Only POST method is allowed" };
      return new Response(JSON.stringify(errorBody), {
        status: 405,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Parse JSON safely
    const body: ChatbotRequestBody = await req.json().catch(() => ({ message: "" }));
    const message = body?.message?.trim();

    if (!message) {
      const errorBody: ErrorResponseBody = { error: "Missing 'message' in request body" };
      return new Response(JSON.stringify(errorBody), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // ✅ Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a friendly and supportive mental health assistant. Provide kind, empathetic, and positive advice to help users with emotional well-being.",
        },
        { role: "user", content: message },
      ],
    });

    const reply =
      completion.choices?.[0]?.message?.content?.trim() ||
      "I'm here for you. Tell me more about how you feel.";

    const responseBody: ChatbotResponseBody = { reply };

    return new Response(JSON.stringify(responseBody), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Error in chatbot function:", error);
    const errorBody: ErrorResponseBody = {
      error: error?.message || "Internal Server Error",
    };
    return new Response(JSON.stringify(errorBody), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
