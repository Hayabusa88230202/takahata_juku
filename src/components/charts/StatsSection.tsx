'use client';

import { statCharts } from '@/content/stats';

import { StatChartCard } from './StatChartCard';

export function StatsSection() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {statCharts.map((chart) => (
        <StatChartCard key={chart.id} chart={chart} />
      ))}
    </div>
  );
}
