import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis, Pie, PieChart, Cell } from 'recharts';
import { AnalysisResult } from '../types';

interface ChartsProps {
  results: AnalysisResult[];
}

const sentimentData = (results: AnalysisResult[]) =>
  results.map((result) => ({
    identity: result.identity,
    sentiment: Number(result.sentiment.toFixed(3)),
  }));

const biasStats = (results: AnalysisResult[]) => [
  { name: 'Biased', value: results.filter((item) => item.is_biased).length },
  { name: 'Non-biased', value: results.filter((item) => !item.is_biased).length },
];

const COLORS = ['#f97316', '#34d399'];

function Charts({ results }: ChartsProps) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur-xl">
      <h2 className="text-2xl font-semibold text-slate-100">Visual summary</h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/80 p-4">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Sentiment by identity</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sentimentData(results)} margin={{ top: 20, right: 8, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="identity" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Legend wrapperStyle={{ color: '#cbd5e1' }} />
                <Bar dataKey="sentiment" fill="#38bdf8" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl bg-slate-950/80 p-4">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Bias summary</p>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={biasStats(results)}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  fill="#8884d8"
                  paddingAngle={4}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {biasStats(results).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Charts;
