import { createClient } from '@supabase/supabase-js';
import { google } from '@ai-sdk/google';
import { embed, streamText } from 'ai';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { groq } from '@ai-sdk/groq';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    // 0. Rate Limiting Check using Upstash Redis
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '127.0.0.1';
    
    // Rate limiting
    if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
      console.warn('⚠ SECURITY WARNING: UPSTASH_REDIS_REST_URL / TOKEN not set. Chat rate limiting is DISABLED.');
    } else {
      try {
        const redis = new Redis({
          url: process.env.UPSTASH_REDIS_REST_URL,
          token: process.env.UPSTASH_REDIS_REST_TOKEN
        });
        const ratelimit = new Ratelimit({
          redis: redis,
          limiter: Ratelimit.slidingWindow(10, '60 s'),
        });
        
        const { success } = await ratelimit.limit(ip);
        
        if (!success) {
          return new Response('Too Many Requests', { 
            status: 429, 
            statusText: 'Too Many Requests'
          });
        }
      } catch (rateLimitErr) {
        console.error('Upstash Rate Limit Error:', rateLimitErr);
      }
    }

    const body = await req.json();
    const { messages } = body;
    
    // Get the user's latest message safely (supporting both v4 content and v6 parts)
    const latestMessage = messages[messages.length - 1];
    const query = latestMessage.content || latestMessage.parts?.find((p: { type: string; text?: string }) => p.type === 'text')?.text || '';

    // 1. Generate embedding for the query using Gemini
    const { embedding } = await embed({
      model: google.textEmbeddingModel('gemini-embedding-2'),
      value: query,
    });

    // 2. Search Supabase for similar documents
    const { data: documents, error } = await supabase.rpc('match_documents', {
      query_embedding: embedding,
      match_count: 5,
      filter: {}
    });

    if (error) {
      console.error('Supabase RPC Error:', error);
      throw error;
    }

    // 3. Construct context from retrieved documents
    const context = documents?.map((doc: { content: string }) => doc.content).join('\n\n') || 'No context found.';

    // Normalize messages to CoreMessage format (handles both v4 content and v6 parts)
    const normalizedMessages = messages.map((m: { role: string; content?: string; parts?: { type: string; text?: string }[] }) => ({
      role: m.role,
      content: m.parts ? m.parts.filter((p) => p.type === 'text').map((p) => p.text).join('\n') : m.content || ''
    }));

    // 4. Generate the response with Groq (Llama 3.3 70B for blazing fast speed)
    
    const result = streamText({
      model: groq('llama-3.3-70b-versatile'),
      system: `You are the official GDGoC Mapua Chatbot. 
Your job is to answer questions strictly related to GDGoC Mapua using ONLY the provided context.
If the user asks a question that is unrelated to GDGoC Mapua, or if the answer is not in the context, politely decline to answer and steer the conversation back to the club. Do not use your general knowledge to answer off-topic questions (like math, science, etc.).

Context:
${context}`,
      messages: normalizedMessages,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('Chat error:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
