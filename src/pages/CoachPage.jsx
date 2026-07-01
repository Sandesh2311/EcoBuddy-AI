import { Send, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import ChatMessageList from '../components/ChatMessageList';
import ErrorBoundary from '../components/ErrorBoundary';
import PromptButtonList from '../components/PromptButtonList';
import SectionHeader from '../components/SectionHeader';
import { SUGGESTED_COACH_PROMPTS } from '../config/appConfig';

export default function CoachPage({
  result,
  chatMessages,
  listRef,
  loading,
  error,
  input,
  setInput,
  sendMessage,
  handleSubmit,
}) {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="AI Coach"
          title="Ask AshX Carbon for contextual advice"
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
              {[
                { label: 'Total', value: `${result.totalTonnes}t` },
                { label: 'Score', value: `${result.ecoScore}/100` },
                { label: 'Top source', value: result.highestSource.key },
              ].map((item) => (
                <div key={item.label} className="flex justify-between gap-3 rounded-lg bg-white/70 p-3">
                  <dt className="font-bold text-slate-600">{item.label}</dt>
                  <dd className="font-black text-forest">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="p-0">
            <div className="border-b border-white/70 p-5">
              <h3 className="text-xl font-black">AshX Carbon Chat</h3>
              <PromptButtonList prompts={SUGGESTED_COACH_PROMPTS} onSelect={sendMessage} />
            </div>

            <ErrorBoundary>
              <ChatMessageList chatMessages={chatMessages} loading={loading} listRef={listRef} />
            </ErrorBoundary>

            {error && <p className="px-5 pb-2 text-sm font-bold text-red-700">{error}</p>}

            <form onSubmit={handleSubmit} className="flex gap-3 border-t border-white/70 p-4">
              <label className="sr-only" htmlFor="coachMessage">
                Message AshX Carbon
              </label>
              <input
                id="coachMessage"
                value={input}
                onChange={(event) => {
                  const value = String(event.target.value)
                    .replace(/[^\t\n\r\u0020-\u007E\u00A0-\uFFFF]/g, '')
                    .slice(0, 1000);
                  setInput(value);
                }}
                placeholder="Ask about travel, diet, energy, or weekly habits..."
                aria-describedby="coachMessageHelp"
                className="min-h-11 flex-1 rounded-lg border border-slate-200 bg-white px-4 text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
              />
              <p id="coachMessageHelp" className="sr-only">
                Send a question to AshX Carbon for personalized sustainability advice.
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
