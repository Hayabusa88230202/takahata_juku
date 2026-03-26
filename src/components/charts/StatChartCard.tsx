'use client';

import { useEffect, useId, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

import { StatChart } from '@/content/stats';

const pieColors = ['#1d3f72', '#1f6b5c', '#4f6f9c', '#7b9f97'];

type StatChartCardProps = {
  chart: StatChart;
};

export function StatChartCard({ chart }: StatChartCardProps) {
  const { title, description, note, source, data, type, config } = chart;
  const [mounted, setMounted] = useState(false);
  const chartLabelId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" aria-labelledby={chartLabelId}>
      <h3 id={chartLabelId} className="text-lg font-semibold text-brand-800">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>

      <div className="mt-4 h-64 rounded-lg bg-slate-50 p-2" role="img" aria-label={`${title}のグラフ`}>
        {!mounted ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-500">グラフを読み込み中...</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%" minWidth={240}>
            {type === 'bar' ? (
              <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={config.xKey} tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                {(config.series ?? []).map((series) => (
                  <Bar key={series.key} dataKey={series.key} name={series.label} fill={series.color} radius={[6, 6, 0, 0]} />
                ))}
              </BarChart>
            ) : null}

            {type === 'line' ? (
              <LineChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={config.xKey} tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                {(config.series ?? []).map((series) => (
                  <Line
                    key={series.key}
                    type="monotone"
                    dataKey={series.key}
                    name={series.label}
                    stroke={series.color}
                    strokeWidth={3}
                    dot={{ r: 3 }}
                  />
                ))}
              </LineChart>
            ) : null}

            {type === 'pie' ? (
              <PieChart>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Pie data={data} dataKey={config.valueKey} nameKey={config.categoryKey} outerRadius={90} cx="50%" cy="50%" label>
                  {data.map((entry, index) => (
                    <Cell key={String(entry[config.categoryKey ?? 'category'])} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
              </PieChart>
            ) : null}
          </ResponsiveContainer>
        )}
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-700">{note}</p>
      <p className="mt-3 rounded-md bg-slate-100 px-3 py-2 text-xs leading-5 text-slate-600">出典: {source}</p>
    </article>
  );
}
