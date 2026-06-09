import { Award, Flame, Leaf, TrendingDown } from 'lucide-react';
import Card from '../components/Card';
import { EmissionsBar, EmissionsPie } from '../components/Charts';
import EcoScoreRing from '../components/EcoScoreRing';
import MetricCard from '../components/MetricCard';
import SectionHeader from '../components/SectionHeader';
import { weeklyChallenges } from '../data/challenges';
import { formatKg } from '../utils/carbonCalculator';
import { makeChartData } from '../utils/chartData';

export default function DashboardPage({
  result,
  recommendations,
  completedChallenges,
  toggleChallenge,
}) {
  const chartData = makeChartData(result.breakdown);
  const completedCount = Object.values(completedChallenges).filter(Boolean).length;

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Dashboard"
          title="Your carbon intelligence hub"
          description="Track emissions, identify the highest-impact source, and convert recommendations into weekly progress."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            icon={Leaf}
            label="Total footprint"
            value={`${result.totalTonnes}t`}
            helper={`${formatKg(result.total)} estimated annually`}
          />
          <MetricCard
            icon={Award}
            label="Eco score"
            value={`${result.ecoScore}/100`}
            helper={`${result.category} footprint category`}
          />
          <MetricCard
            icon={Flame}
            label="Highest source"
            value={result.highestSource.key}
            helper={formatKg(result.highestSource.value)}
          />
          <MetricCard
            icon={TrendingDown}
            label="Challenges"
            value={`${completedCount}/${weeklyChallenges.length}`}
            helper="Completed this week"
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
          <Card>
            <EcoScoreRing score={result.ecoScore} category={result.category} />
          </Card>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <h3 className="text-lg font-black">Emission breakdown</h3>
              <EmissionsPie data={chartData} />
            </Card>
            <Card>
              <h3 className="text-lg font-black">Category comparison</h3>
              <EmissionsBar data={chartData} />
            </Card>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <h3 className="text-xl font-black">Personalized recommendations</h3>
            <div className="mt-5 grid gap-3">
              {recommendations.map((item) => (
                <div key={`${item.focus}-${item.text}`} className="rounded-lg border border-slate-200 bg-white/70 p-4">
                  <p className="text-sm font-black text-forest">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-black">Weekly challenges</h3>
            <div className="mt-5 grid gap-3">
              {weeklyChallenges.map((challenge) => (
                <label
                  key={challenge.id}
                  className="flex cursor-pointer gap-3 rounded-lg border border-slate-200 bg-white/70 p-4 transition hover:bg-white"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(completedChallenges[challenge.id])}
                    onChange={() => toggleChallenge(challenge.id)}
                    className="mt-1 h-5 w-5 rounded border-slate-300 text-forest focus:ring-forest"
                  />
                  <span>
                    <span className="block font-black text-ink">{challenge.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">{challenge.description}</span>
                    <span className="mt-2 block text-xs font-bold uppercase tracking-[0.14em] text-forest">
                      +{challenge.points} points
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
