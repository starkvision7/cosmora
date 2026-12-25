import { Suspense } from 'react';
import ChatInterface from '@/components/chat/ChatInterface';

async function ChatSessionContent({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;
  return <ChatInterface initialSessionId={sessionId} />;
}

export default function ChatSessionPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="h-[calc(100vh-4rem)] bg-midnight flex items-center justify-center">
          <div className="h-8 w-8 rounded-full border-2 border-gold border-t-transparent animate-spin" />
        </div>
      }
    >
      <ChatSessionContent params={params} />
    </Suspense>
  );
}
