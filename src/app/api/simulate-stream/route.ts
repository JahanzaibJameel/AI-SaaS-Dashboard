import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    async start(controller) {
      const responseText = "This is a simulated streaming response from the AI model. ";
      const words = responseText.split(' ');
      
      for (const word of words) {
        await new Promise(resolve => setTimeout(resolve, 100));
        controller.enqueue(encoder.encode(word + ' '));
      }
      
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
      'Cache-Control': 'no-cache',
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, model, temperature } = body;
    
    const encoder = new TextEncoder();
    
    const stream = new ReadableStream({
      async start(controller) {
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const responses = [
          `I understand you're asking about "${prompt}". Let me provide a detailed analysis.`,
          `Based on the query, here's what I think about "${prompt}".`,
          `Analyzing "${prompt}"... This is an interesting topic that requires careful consideration.`,
          `As an AI model, I can help you with "${prompt}". Let me break it down for you.`,
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const sentences = randomResponse.split('. ');
        
        for (const sentence of sentences) {
          const words = sentence.split(' ');
          
          for (const word of words) {
            await new Promise(resolve => setTimeout(resolve, 50));
            controller.enqueue(encoder.encode(word + ' '));
          }
          
          controller.enqueue(encoder.encode('. '));
          await new Promise(resolve => setTimeout(resolve, 200));
        }
        
        const finalMessage = `\n\nThis response was generated using ${model} with temperature ${temperature}.`;
        for (const char of finalMessage) {
          await new Promise(resolve => setTimeout(resolve, 30));
          controller.enqueue(encoder.encode(char));
        }
        
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to process request' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}