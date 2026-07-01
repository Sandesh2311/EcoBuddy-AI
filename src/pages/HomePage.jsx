import { ArrowRight, Bot, CheckCircle2, LineChart, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import StatusStats from '../components/StatusStats';
import { features } from '../data/features';

export default function HomePage({ navigate, result }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-4 py-2 text-sm font-black text-forest shadow-sm backdrop-blur">
              <Sparkles size={16} aria-hidden="true" />
              AI-powered carbon footprint awareness
            </div>
            <h1 className="mt-7 max-w-4xl text-5xl font-black tracking-tight text-ink sm:text-6xl lg:text-7xl">
              AshX Carbon
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              Smart Carbon Intelligence for estimating emissions, understanding lifestyle impact,
              and turning climate awareness into practical weekly action.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => navigate('assessment')}>
                Start assessment <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button variant="secondary" onClick={() => navigate('coach')}>
                Ask AI Coach <Bot size={18} aria-hidden="true" />
              </Button>
            </div>
            <StatusStats
              className="mt-10 max-w-xl grid-cols-3 gap-3"
              items={[
                { label: 'Score', value: `${result.ecoScore}/100` },
                { label: 'Footprint', value: `${result.totalTonnes}t` },
                { label: 'Category', value: result.category },
              ]}
            />
          </div>

          <div className="relative pb-12 lg:pb-0">
            <div className="absolute -left-8 top-8 h-32 w-32 rounded-full bg-mint/70 blur-3xl" />
            <div className="absolute bottom-4 right-0 h-36 w-36 rounded-full bg-amber-200/60 blur-3xl" />
            <Card className="relative animate-float p-0">
              <div className="grid gap-0 overflow-hidden rounded-lg md:grid-cols-2">
                <div className="bg-forest p-7 text-white">
                  <LineChart size={34} aria-hidden="true" />
                  <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-mint">Current insight</p>
                  <p className="mt-3 text-3xl font-black">{result.highestSource.key}</p>
                  <p className="mt-4 text-sm leading-6 text-green-50">
                    Your largest estimated source is ready for targeted recommendations and AI coaching.
                  </p>
                </div>
                <div className="bg-white/80 p-7">
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-forest">Demo flow</p>
                  <ul className="mt-6 space-y-4">
                    {['Assess lifestyle', 'View analytics', 'Ask AI coach', 'Complete challenges'].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                        <CheckCircle2 className="text-forest" size={19} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Platform"
            title="Everything needed for carbon-aware decisions"
            description="AshX Carbon brings the calculator, dashboard, recommendations, challenges, and AI coach into one responsive experience."
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-forest/10 text-forest">
                  <feature.icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-black text-ink">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-7xl">
          <div className="rounded-lg bg-white/80 px-6 py-10 shadow-glow ring-1 ring-forest/10 sm:px-10">
            <SectionHeader
              eyebrow="About"
              title="AI-powered carbon footprint intelligence"
              description="AshX Carbon is an AI-powered carbon footprint intelligence platform developed by AshX Labs."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                'Understand emissions',
                'Track sustainability progress',
                'Reduce carbon footprint',
                'Receive AI-powered recommendations',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 text-sm font-bold text-slate-700">
                  <CheckCircle2 className="text-forest" size={19} aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl rounded-lg bg-ink px-6 py-10 text-white shadow-glow sm:px-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-mint">Benefits</p>
              <h2 className="mt-3 text-3xl font-black">From awareness to measurable behavior change</h2>
              <p className="mt-4 max-w-3xl text-green-50">
                Built for students, professionals, families, and sustainability-minded users who need clear
                priorities instead of generic climate advice.
              </p>
            </div>
            <Button className="bg-[#16a34a] text-white hover:bg-[#15803d] focus-visible:ring-[#86efac]" onClick={() => navigate('assessment')}>
              Calculate now <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
