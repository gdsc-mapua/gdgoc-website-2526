import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { google } from '@ai-sdk/google';
import { embedMany } from 'ai';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!;
const supabaseAdmin = createClient(supabaseUrl, supabaseKey);

export async function POST(req: Request) {
  try {
    // Verify the caller is an authenticated admin
    const cookieStore = await cookies();
    const supabaseAuth = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll() {
            // Not needed for read-only auth check
          },
        },
      }
    );

    const { data: { user }, error: authError } = await supabaseAuth.auth.getUser();
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Authentication required. You must be logged in.' },
        { status: 401 }
      );
    }

    const { data: userData } = await supabaseAuth
      .from('Users')
      .select('is_admin')
      .eq('user_id', user.id)
      .single();

    if (!userData?.is_admin) {
      return NextResponse.json(
        { error: 'Forbidden. Only admins can ingest documents.' },
        { status: 403 }
      );
    }

    const { texts } = await req.json();
    
    if (!texts || !Array.isArray(texts)) {
      return NextResponse.json({ error: 'Please provide an array of "texts"' }, { status: 400 });
    }

    const { embeddings } = await embedMany({
      model: google.textEmbeddingModel('gemini-embedding-2'),
      values: texts,
    });

    const documents = texts.map((text, i) => ({
      content: text,
      embedding: embeddings[i],
      metadata: {},
    }));

    const { error } = await supabaseAdmin.from('documents').insert(documents);

    if (error) {
      console.error('Supabase Insert Error:', error);
      throw error;
    }

    return NextResponse.json({ success: true, message: `Inserted ${documents.length} documents` });
  } catch (error: unknown) {
    console.error('Ingest error:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : String(error) }, { status: 500 });
  }
}
