import { Award, Flame, Info, Leaf, TrendingDown } from 'lucide-react';
import Card from './Card';
import ChallengeChecklist from './ChallengeChecklist';
import { EmissionsBar, EmissionsPie } from './Charts';
import EcoScoreRing from './EcoScoreRing';
import MetricCard from './MetricCard';
import RecommendationList from './RecommendationList';
import SectionHeader from './SectionHeader';
import { weeklyChallenges } from '../data/challenges';
import {
  buildTopActions,
  estimateWeeklyGoal,
  buildReductionPotentialDetails,
  getScoreInsight,
  buildJourneyTrend,
} from '../utils/recommendations';
import { formatKg } from '../utils/carbonCalculator';
import { makeChartData } from '../utils/chartData';

export default function DashboardBody({ result, recommendations, completedChallenges, toggleChallenge, assessmentHistory = [] }) {
  const chartData = makeChartData(result.breakdown);
  const completedCount = Object.values(completedChallenges).filter(Boolean).length;
  const topActions = buildTopActions(result);
  const scoreInsight = getScoreInsight(result);
  const weeklyGoal = estimateWeeklyGoal(result);
  const reductionDetails = buildReductionPotentialDetails(result);
  const journeyTrend = buildJourneyTrend(assessmentHistory, result);
  const progressPercent = Math.round((completedCount / weeklyChallenges.length) * 100);

  return (
    <>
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

      <Card className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-black">Your Sustainability Journey</h2>
          <Info
            size={18}
            className="text-slate-400"
            title="Track current versus previous footprint, sustainability goals, and your reduction potential."
            aria-label="Sustainability journey help"
          />
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm uppercase tracking-[0.14em] text-slate-500">Current footprint</p>
            <p className="mt-2 text-3xl font-black text-forest">{result.totalTonnes} t</p>
            {journeyTrend.previous ? (
              <p className="mt-2 text-sm text-slate-600">
                Previous: {journeyTrend.previous.totalTonnes} t
              </p>
            ) : (
              <p className="mt-2 text-sm text-slate-600">Complete one more assessment to start the trend.</p>
            )}
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm uppercase tracking-[0.14em] text-slate-500">Sustainability goal tracker</p>
            <p className="mt-2 text-sm text-slate-700">Aim for a steady weekly reduction and celebrate more efficient daily habits.</p>
            <p className="mt-4 text-3xl font-black text-forest">{weeklyGoal.weeklyKg} kg</p>
            <p className="mt-2 text-sm text-slate-600">{weeklyGoal.description}</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm uppercase tracking-[0.14em] text-slate-500">Trend since last assessment</p>
            <p className="mt-2 text-2xl font-black text-forest">
              {journeyTrend.previous
                ? `${journeyTrend.deltaTonnes > 0 ? '+' : ''}${journeyTrend.deltaTonnes.toFixed(1)} t`
                : '—'}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              {journeyTrend.previous
                ? journeyTrend.deltaTonnes < 0
                  ? 'Footprint is improving compared to your prior assessment.'
                  : journeyTrend.deltaTonnes > 0
                  ? 'Your footprint is slightly higher than the prior assessment.'
                  : 'Your footprint is stable compared to your prior assessment.'
                : 'History will appear here after two assessments.'}
            </p>
          </div>
        </div>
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
          label="Carbon score"
          value={`${result.ecoScore}/100`}
          helper={
            <span title="Carbon score converts your total footprint into a simple 0-100 measure for easier tracking.">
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
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-forest">Potential reduction</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
              {reductionDetails.items.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-2">
                  <span>{item.label}</span>
                  <span className="font-black text-forest">-{item.tonnes} t</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-bold text-slate-900">
              Total reduction potential: -{reductionDetails.totalTonnes} t
            </p>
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
          <RecommendationList recommendations={topActions} />
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">More personalized recommendations</p>
            <RecommendationList recommendations={recommendations.slice(0, 3)} />
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-black">Weekly challenges</h3>
          <ChallengeChecklist
            challenges={weeklyChallenges}
            completedChallenges={completedChallenges}
            toggleChallenge={toggleChallenge}
          />
        </Card>
      </div>
    </>
  );
}
