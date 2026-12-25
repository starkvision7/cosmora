import { NextRequest, NextResponse } from 'next/server';
import {
  sendChatMessage,
  AIAuthError,
  AIRateLimitError,
  AIError,
} from '@/lib/ai/chat';
import { APP_CONFIG } from '@/lib/config';
import { BirthChart } from '@/types/astro';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      messages,
      sessionId,
      birthChartId,
      birthChart,
      currentDasha,
      analysisMode = 'general',
      language = 'en',
    } = body ?? {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages array is required and cannot be empty.' },
        { status: 400 }
      );
    }

    // Validate message format
    const sanitizedMessages = messages
      .filter(
        (m: { role?: unknown; content?: unknown }) =>
          m &&
          typeof m.content === 'string' &&
          (m.role === 'user' || m.role === 'assistant')
      )
      .map((m: { role: 'user' | 'assistant'; content: string }) => ({
        role: m.role,
        content: m.content.slice(0, 8000),
      }));

    if (sanitizedMessages.length === 0) {
      return NextResponse.json(
        { error: 'No valid messages provided.' },
        { status: 400 }
      );
    }

    // Check optional Supabase auth & rate limit when configured
    let loadedChart = birthChart;
    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      try {
        const { createClient } = await import('@/lib/supabase/server');
        const supabase = await createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          // Check profile message quota
          const { data: profile } = await supabase
            .from('profiles')
            .select('is_premium, free_messages_used, free_messages_limit')
            .eq('id', user.id)
            .single();

          if (
            profile &&
            !profile.is_premium &&
            profile.free_messages_used >=
              (profile.free_messages_limit ?? APP_CONFIG.freeMessageLimit)
          ) {
            return NextResponse.json(
              {
                error:
                  'Free consultation limit reached. Please upgrade to COSMORA Premium for unlimited Vedic Jyotish guidance.',
              },
              { status: 429 }
            );
          }

          // Load birth chart from Supabase if birthChartId provided & not in payload
          if (birthChartId && !loadedChart) {
            const { data: chartRow } = await supabase
              .from('birth_charts')
              .select('chart_data')
              .eq('id', birthChartId)
              .eq('user_id', user.id)
              .single();

            if (chartRow?.chart_data) {
              loadedChart = chartRow.chart_data;
            }
          }

          // Increment usage counter asynchronously
          if (profile && !profile.is_premium) {
            await supabase
              .from('profiles')
              .update({
                free_messages_used: (profile.free_messages_used ?? 0) + 1,
              })
              .eq('id', user.id);
          }
        }
      } catch {
        // Gracefully proceed if Supabase tables aren't initialized
      }
    }

    // If no AI key is configured, return a helpful demo response stream
    if (!process.env.GEMINI_API_KEY && !process.env.OPENAI_API_KEY) {
      const demoText = buildDemoJyotishResponse(
        sanitizedMessages[sanitizedMessages.length - 1].content,
        loadedChart,
        analysisMode,
        language
      );
      const encoder = new TextEncoder();
      const stream = new ReadableStream<Uint8Array>({
        async start(controller) {
          const words = demoText.split(' ');
          for (let i = 0; i < words.length; i++) {
            controller.enqueue(
              encoder.encode((i === 0 ? '' : ' ') + words[i])
            );
            await new Promise((r) => setTimeout(r, 12));
          }
          controller.close();
        },
      });

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache',
          'X-Session-Id': sessionId || '',
        },
      });
    }

    const stream = await sendChatMessage(
      sanitizedMessages,
      {
        birthChart: loadedChart,
        currentDasha,
      },
      {
        analysisMode,
        language,
        stream: true,
      }
    );

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'X-Session-Id': sessionId || '',
      },
    });
  } catch (error: unknown) {
    if (error instanceof AIRateLimitError) {
      return NextResponse.json({ error: error.message }, { status: 429 });
    }
    if (error instanceof AIAuthError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }
    if (error instanceof AIError) {
      return NextResponse.json({ error: error.message }, { status: 502 });
    }
    const msg =
      error instanceof Error
        ? error.message
        : 'Internal server error in chat API.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

function buildDemoJyotishResponse(
  question: string,
  chart: BirthChart | undefined,
  analysisMode: string,
  language: string = 'en'
): string {
  if (!chart) {
    if (language === 'hi') {
      return `🙏 **नमस्ते।** बिना जन्म कुंडली के कोई भी सटीक फलित नहीं दिया जा सकता।\n\n### अगला कदम\n1. **कुंडली** पेज पर जाकर अपनी जन्म तिथि, समय और स्थान दर्ज करें।\n2. **"इस कुंडली पर बात करें"** दबाएं ताकि आपके ग्रह, नक्षत्र और दशा लोड हो सकें।\n\n*(लाइव AI उत्तर के लिए \`.env.local\` में \`GEMINI_API_KEY\` या \`OPENAI_API_KEY\` जोड़ें।)*`;
    }
    if (language === 'mr') {
      return `🙏 **नमस्कार.** जन्म कुंडलीशिवाय कोणताही अचूक आणि खरा फलादेश देता येत नाही.\n\n### पुढील पाऊल\n1. **कुंडली** पेजवर जाऊन तुमची जन्मतारीख, वेळ आणि ठिकाण भरा.\n2. **"या कुंडलीवर चर्चा करा"** वर क्लिक करा जेणेकरून तुमचे ग्रह, नक्षत्र आणि दशा लोड होतील.\n\n*(लाइव्ह AI उत्तरांसाठी \`.env.local\` मध्ये \`GEMINI_API_KEY\` किंवा \`OPENAI_API_KEY\` सेट करा.)*`;
    }
    if (language === 'gu') {
      return `🙏 **નમસ્તે.** જન્મ કુંડળી વગર કોઈપણ સચોટ ફળાદેશ આપી શકાય નહીં.\n\n### આગળનું પગલું\n1. **કુંડળી** પેજ પર જઈ તમારી જન્મ તારીખ, સમય અને સ્થળ દાખલ કરો.\n2. **"આ કુંડળી વિશે વાત કરો"** પર ક્લિક કરો જેથી તમારા ગ્રહો, નક્ષત્ર અને દશા લોડ થાય.\n\n*(લાઇવ AI જવાબ માટે \`.env.local\` માં \`GEMINI_API_KEY\` અથવા \`OPENAI_API_KEY\` ઉમેરો.)*`;
    }
    return `🙏 **Namaste.** Without your birth chart, any prediction would be generic guesswork — and I don't do generic horoscopes.\n\n### Next Steps\n1. Open the **Kundli Generator** and enter your **Date of Birth**, **Time of Birth**, and **Place of Birth**.\n2. Click **"Chat About This Chart"** to load your exact Lagna, Grahas, Nakshatras, and Vimshottari Dasha.\n\n*(Configure \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` in \`.env.local\` to enable live raw AI Jyotish readings.)*`;
  }

  const ascName =
    typeof chart.ascendant === 'number'
      ? [
          'Mesha (Aries)',
          'Vrishabha (Taurus)',
          'Mithuna (Gemini)',
          'Karka (Cancer)',
          'Simha (Leo)',
          'Kanya (Virgo)',
          'Tula (Libra)',
          'Vrishchika (Scorpio)',
          'Dhanu (Sagittarius)',
          'Makara (Capricorn)',
          'Kumbha (Aquarius)',
          'Meena (Pisces)',
        ][chart.ascendant]
      : String(chart.ascendant);

  const moon = chart.planets?.find((p) => p.planet === 'Moon');
  const sun = chart.planets?.find((p) => p.planet === 'Sun');
  const saturn = chart.planets?.find((p) => p.planet === 'Saturn');

  return `### Direct Chart Snapshot (${analysisMode.toUpperCase()} — ${language.toUpperCase()})\n\nYour **${ascName} Lagna** chart is loaded for: *"${question}"*.\n\n### Raw Chart Evidence\n- **Lagna:** ${ascName}\n${sun ? `- **Surya (Sun):** House ${sun.house}, ${sun.rashiDegree?.toFixed(1)}°${sun.isRetrograde ? ' (R)' : ''}\n` : ''}${moon ? `- **Chandra (Moon):** House ${moon.house}, Nakshatra #${moon.nakshatra} (Pada ${moon.nakshatraPada})\n` : ''}${saturn ? `- **Shani (Saturn):** House ${saturn.house}, ${saturn.rashiDegree?.toFixed(1)}°${saturn.isRetrograde ? ' (R)' : ''}\n` : ''}\n*Set \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` in your environment to stream the full unfiltered D1/D9/D10, Yoga, Dosha, and Dasha verdict in ${language.toUpperCase()}.*`;
}
