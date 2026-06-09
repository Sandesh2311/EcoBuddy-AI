import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import { askGemini } from '../services/gemini';

const suggestedPrompts = [
  'How can I reduce my footprint?',
  'Best eco-friendly habits?',
  'How much impact does my travel have?',
  'How can students become sustainable?',
];

export default function CoachPage({ assessment, result, chatMessages, setChatMessages }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [chatMessages, loading]);

  async function sendMessage(messageText = input) {
    const trimmed = messageText.trim();
    if (!trimmed || loading) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      text: trimmed,
    };

    setInput('');
    setError('');
    setLoading(true);
    setChatMessages((messages) => [...messages, userMessage]);

    try {
      const answer = await askGemini({ message: trimmed, assessment, result });
      setChatMessages((messages) => [
        ...messages,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text: answer.text,
        },
      ]);
    } catch (err) {
      setError(err.message);
      setChatMessages((messages) => [
        ...messages,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text: 'I could not reach Gemini right now. Your highest source is still the best place to start: focus on ' + result.highestSource.key + '.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="AI Coach"
          title="Ask EcoBuddy for contextual advice"
          description="The assistant remembers your assessment during the session and uses it to tailor recommendations."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[330px_1fr]">
          <Card className="h-fit">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-forest text-white">
                <Sparkles size={22} aria-hidden="true" />
              </span>
              <div>
                <p className="font-black">Session context</p>
                <p className="text-sm text-slate-600">{result.category} footprint</p>
              </div>
            </div>
            <dl className="mt-6 grid gap-3 text-sm">
              <div className="flex justify-between gap-3 rounded-lg bg-white/70 p-3">
                <dt className="font-bold text-slate-600">Total</dt>
                <dd className="font-black text-forest">{result.totalTonnes}t</dd>
              </div>
              <div className="flex justify-between gap-3 rounded-lg bg-white/70 p-3">
                <dt className="font-bold text-slate-600">Score</dt>
                <dd className="font-black text-forest">{result.ecoScore}/100</dd>
              </div>
              <div className="flex justify-between gap-3 rounded-lg bg-white/70 p-3">
                <dt className="font-bold text-slate-600">Top source</dt>
                <dd className="font-black text-forest">{result.highestSource.key}</dd>
              </div>
            </dl>
          </Card>

          <Card className="p-0">
            <div className="border-b border-white/70 p-5">
              <h3 className="text-xl font-black">EcoBuddy Chat</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    aria-label={`Prompt: ${prompt}`}
                    className="rounded-full border border-forest/15 bg-white/70 px-3 py-2 text-xs font-bold text-forest transition hover:bg-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={listRef}
              className="h-[29rem] overflow-y-auto p-5"
              role="log"
              aria-live="polite"
              aria-atomic="false"
              aria-busy={loading}
              aria-label="Chat messages"
            >
              <div className="grid gap-4">
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.role === 'assistant' && (
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-white">
                        <Bot size={18} aria-hidden="true" />
                      </span>
                    )}
                    <div className={`chat-bubble ${message.role === 'user' ? 'chat-user' : 'chat-assistant'}`}>
                      {message.text}
                    </div>
                    {message.role === 'user' && (
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ocean text-white">
                        <User size={18} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-white">
                      <Bot size={18} aria-hidden="true" />
                    </span>
                    <div className="chat-bubble chat-assistant">
                      <span className="inline-flex gap-1" aria-label="EcoBuddy is typing">
                        <span className="typing-dot" />
                        <span className="typing-dot animation-delay-150" />
                        <span className="typing-dot animation-delay-300" />
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {error && <p className="px-5 pb-2 text-sm font-bold text-red-700">{error}</p>}

            <form onSubmit={handleSubmit} className="flex gap-3 border-t border-white/70 p-4">
              <label className="sr-only" htmlFor="coachMessage">
                Message EcoBuddy
              </label>
              <input
                id="coachMessage"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about travel, diet, energy, or weekly habits..."
                aria-describedby="coachMessageHelp"
                className="min-h-11 flex-1 rounded-lg border border-slate-200 bg-white px-4 text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
              />
              <p id="coachMessageHelp" className="sr-only">
                Send a question to EcoBuddy for personalized sustainability advice.
              </p>
              <Button type="submit" disabled={loading || !input.trim()} className="disabled:cursor-not-allowed disabled:opacity-50" aria-label="Send chat message">
                <Send size={17} aria-hidden="true" />
                <span className="hidden sm:inline">Send</span>
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
