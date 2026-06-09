import { Award, Flame, Info, Leaf, TrendingDown } from 'lucide-react';
import Card from '../components/Card';
import { EmissionsBar, EmissionsPie } from '../components/Charts';
import EcoScoreRing from '../components/EcoScoreRing';
import MetricCard from '../components/MetricCard';
import SectionHeader from '../components/SectionHeader';
import { weeklyChallenges } from '../data/challenges';
import { buildTopActions, estimateWeeklyGoal, getReductionPotential, getScoreInsight } from '../utils/recommendations';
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
  const topActions = buildTopActions(result);
  const scoreInsight = getScoreInsight(result);
  const weeklyGoal = estimateWeeklyGoal(result);
  const reductionPotential = getReductionPotential(result);
  const progressPercent = Math.round((completedCount / weeklyChallenges.length) * 100);

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Dashboard"
          title="Your carbon intelligence hub"
          description="Track emissions, identify the highest-impact source, and convert recommendations into weekly progress."
        />

        <Card className="mt-10">
          <h2 className="text-xl font-black">Why this matters</h2>
          <p className="mt-4 text-sm leading-6 text-slate-700">
            Your carbon footprint reflects everyday choices across commute, energy, food, flights, and household habits. Understanding the totals helps you see where weekly improvements will make the biggest difference.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            This dashboard ties your assessment inputs to personalized insights, weekly tracking, and reduction goals so you can lower your emissions over time without losing sight of progress.
          </p>
        </Card>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            icon={Leaf}
            label="Total footprint"
            value={`${result.totalTonnes}t`}
            helper={
              <span title="The total represents your estimated annual carbon emissions from the current assessment inputs.">
                {formatKg(result.total)} estimated annually
              </span>
            }
          />
          <MetricCard
            icon={Award}
            label="Eco score"
            value={`${result.ecoScore}/100`}
            helper={
              <span title="Eco score converts your total footprint into a simple 0-100 measure for easier tracking.">
                {result.category} footprint category
              </span>
            }
          />
          <MetricCard
            icon={Flame}
            label="Highest source"
            value={result.highestSource.key}
            helper={
              <span title="This is the largest contribution in your current footprint breakdown.">
                {formatKg(result.highestSource.value)}
              </span>
            }
          />
          <MetricCard
            icon={TrendingDown}
            label="Challenges"
            value={`${completedCount}/${weeklyChallenges.length}`}
            helper={
              <span title="Track your weekly challenge completion as a way to reduce carbon step by step.">
                Completed this week
              </span>
            }
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-black">Weekly reduction goal</h3>
              <Info
                size={18}
                className="text-slate-400"
                title="This weekly target is based on your current footprint and helps you track carbon reduction over time."
                aria-label="Weekly reduction goal help"
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-700">Keep a sustainable pace by aiming for consistent reductions each week.</p>
            <div className="mt-5 rounded-full bg-slate-100 p-1">
              <div className="h-3 rounded-full bg-forest transition-all" style={{ width: `${progressPercent}%` }} />
            </div>
            <p className="mt-4 text-sm font-bold text-forest">{weeklyGoal.weeklyKg} kg CO2e goal this week</p>
            <p className="mt-2 text-sm text-slate-600">{weeklyGoal.description}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.14em] text-slate-500">{progressPercent}% progress toward weekly challenge completion</p>
          </Card>

          <Card>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-black">Personalized insights</h3>
              <Info
                size={18}
                className="text-slate-400"
                title="Insights are tailored to your score and the highest emission source in your assessment."
                aria-label="Personalized insights help"
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-700">{scoreInsight}</p>
            <div className="mt-5 rounded-2xl border border-forest/15 bg-forest/5 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-forest">Reduction potential</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{reductionPotential}</p>
            </div>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
          <Card>
            <EcoScoreRing score={result.ecoScore} category={result.category} />
          </Card>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-black">Emission breakdown</h3>
                <Info
                  size={16}
                  className="text-slate-400"
                  title="A visual guide to which assessment categories contribute most to your annual footprint."
                  aria-label="Emission breakdown help"
                />
              </div>
              <EmissionsPie data={chartData} />
            </Card>
            <Card>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-black">Category comparison</h3>
                <Info
                  size={16}
                  className="text-slate-400"
                  title="Compare your emission categories side by side to see where to focus next."
                  aria-label="Category comparison help"
                />
              </div>
              <EmissionsBar data={chartData} />
            </Card>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-black">Top 3 Actions For You</h3>
              <Info
                size={18}
                className="text-slate-400"
                title="These actions are selected from your highest emission source and current assessment inputs."
                aria-label="Top actions help"
              />
            </div>
            <div className="mt-5 grid gap-3">
              {topActions.map((item) => (
                <div key={item.key} className="rounded-lg border border-slate-200 bg-white/70 p-4">
                  <p className="text-sm font-black text-forest">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">More personalized recommendations</p>
              <div className="mt-4 grid gap-3">
                {recommendations.slice(0, 3).map((item) => (
                  <div key={`${item.focus}-${item.text}`} className="rounded-lg border border-slate-200 bg-white/70 p-4">
                    <p className="text-sm font-black text-forest">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{item.text}</p>
                  </div>
                ))}
              </div>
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
