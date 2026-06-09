import { RotateCcw, Save } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import EcoScoreRing from '../components/EcoScoreRing';
import { NumberField, SelectField } from '../components/FormControls';
import SectionHeader from '../components/SectionHeader';
import {
  dietOptions,
  plasticOptions,
  vehicleOptions,
  waterOptions,
} from '../utils/carbonCalculator';

export default function AssessmentPage({ assessment, updateAssessment, resetAssessment, result, navigate }) {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Assessment"
            title="Map your lifestyle footprint"
            description="Use realistic estimates. EcoBuddy stores results locally for this session and uses them as context for the AI coach."
          />
          <div className="flex gap-3">
            <Button variant="secondary" onClick={resetAssessment}>
              <RotateCcw size={17} aria-hidden="true" /> Reset
            </Button>
            <Button onClick={() => navigate('dashboard')}>
              <Save size={17} aria-hidden="true" /> View dashboard
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="grid gap-5">
            <Card as="section">
              <h3 className="text-xl font-black">Transportation</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <NumberField
                  id="dailyDistance"
                  label="Daily travel distance"
                  suffix="km"
                  value={assessment.transportation.dailyDistanceKm}
                  onChange={(value) => updateAssessment('transportation', 'dailyDistanceKm', value)}
                />
                <SelectField
                  id="vehicleType"
                  label="Vehicle type"
                  value={assessment.transportation.vehicleType}
                  options={vehicleOptions}
                  onChange={(value) => updateAssessment('transportation', 'vehicleType', value)}
                />
              </div>
            </Card>

            <Card as="section">
              <h3 className="text-xl font-black">Electricity</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <NumberField
                  id="monthlyKwh"
                  label="Monthly electricity usage"
                  suffix="kWh"
                  value={assessment.electricity.monthlyKwh}
                  onChange={(value) => updateAssessment('electricity', 'monthlyKwh', value)}
                />
                <NumberField
                  id="acHours"
                  label="AC usage"
                  suffix="hrs/day"
                  value={assessment.electricity.acHoursPerDay}
                  onChange={(value) => updateAssessment('electricity', 'acHoursPerDay', value)}
                />
                <NumberField
                  id="appliances"
                  label="Number of appliances"
                  value={assessment.electricity.appliances}
                  onChange={(value) => updateAssessment('electricity', 'appliances', value)}
                />
              </div>
            </Card>

            <div className="grid gap-5 md:grid-cols-3">
              <Card as="section">
                <h3 className="text-xl font-black">Food</h3>
                <div className="mt-5">
                  <SelectField
                    id="dietType"
                    label="Diet pattern"
                    value={assessment.food.dietType}
                    options={dietOptions}
                    onChange={(value) => updateAssessment('food', 'dietType', value)}
                  />
                </div>
              </Card>

              <Card as="section">
                <h3 className="text-xl font-black">Flights</h3>
                <div className="mt-5">
                  <NumberField
                    id="flights"
                    label="Flights per year"
                    value={assessment.flights.flightsPerYear}
                    onChange={(value) => updateAssessment('flights', 'flightsPerYear', value)}
                  />
                </div>
              </Card>

              <Card as="section">
                <h3 className="text-xl font-black">Lifestyle</h3>
                <div className="mt-5 grid gap-4">
                  <SelectField
                    id="plastic"
                    label="Plastic usage"
                    value={assessment.lifestyle.plasticUsage}
                    options={plasticOptions}
                    onChange={(value) => updateAssessment('lifestyle', 'plasticUsage', value)}
                  />
                  <SelectField
                    id="water"
                    label="Water habits"
                    value={assessment.lifestyle.waterUsage}
                    options={waterOptions}
                    onChange={(value) => updateAssessment('lifestyle', 'waterUsage', value)}
                  />
                </div>
              </Card>
            </div>
          </div>

          <Card className="h-fit lg:sticky lg:top-24">
            <EcoScoreRing score={result.ecoScore} category={result.category} />
            <div className="mt-6 rounded-lg bg-forest/10 p-4 text-center">
              <p className="text-sm font-bold text-slate-600">Annual footprint</p>
              <p className="mt-2 text-3xl font-black text-forest">{result.totalTonnes} tonnes</p>
              <p className="mt-1 text-sm font-bold text-slate-600">{result.category} category</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
