import { useState } from 'react';
import { ChevronDown, Wallet, TrendingUp, Calendar, PieChart } from 'lucide-react';
import { computeTripExpenseSummary, formatINR } from '../lib/trips';

const PALETTE = [
  '#F27D42',
  '#58BDCA',
  '#96FFFF',
  '#C8EFF9',
  '#3D9EAB',
  '#F69868',
  '#7C9EC4',
  '#64B5F6',
  '#90A4AE',
];

export default function ExpenseDashboard({ trip }) {
  const summary = computeTripExpenseSummary(trip);
  const [expandedId, setExpandedId] = useState(null);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div className="space-y-8">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-mountain-500/20 bg-navy-800/80 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-skycyan/70">
            <span className="uppercase tracking-[0.12em]">Total Expenditure</span>
            <Wallet className="h-4 w-4 text-burnt-500" />
          </div>
          <div className="font-editorial text-3xl text-white font-medium">
            {formatINR(summary.totalSpent)}
          </div>
          <div className="text-xs text-skycyan/60">
            Exact recorded INR total
          </div>
        </div>

        <div className="rounded-xl border border-mountain-500/20 bg-navy-800/80 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-skycyan/70">
            <span className="uppercase tracking-[0.12em]">Daily Average</span>
            <Calendar className="h-4 w-4 text-mountain-400" />
          </div>
          <div className="font-editorial text-3xl text-white font-medium">
            {summary.dailyAverage !== null ? `${formatINR(summary.dailyAverage)} / day` : '—'}
          </div>
          <div className="text-xs text-skycyan/60">
            Across {trip.durationDays} days ({trip.nights} nights)
          </div>
        </div>

        <div className="rounded-xl border border-mountain-500/20 bg-navy-800/80 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-skycyan/70">
            <span className="uppercase tracking-[0.12em]">Highest Category</span>
            <TrendingUp className="h-4 w-4 text-burnt-500" />
          </div>
          <div className="font-editorial text-2xl sm:text-3xl text-white font-medium truncate">
            {summary.highestCategory ? summary.highestCategory.category : '—'}
          </div>
          <div className="text-xs text-skycyan/60">
            {summary.highestCategory
              ? `${formatINR(summary.highestCategory.amount)} (${summary.highestCategory.percentage}%)`
              : '—'}
          </div>
        </div>

        <div className="rounded-xl border border-mountain-500/20 bg-navy-800/80 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-skycyan/70">
            <span className="uppercase tracking-[0.12em]">Categories Logged</span>
            <PieChart className="h-4 w-4 text-mountain-400" />
          </div>
          <div className="font-editorial text-3xl text-white font-medium">
            {summary.categories.length}
          </div>
          <div className="text-xs text-skycyan/60">Click any category below to expand</div>
        </div>
      </div>

      {/* Note for Sikkim sightseeing split if present */}
      {trip.expenses?.note && (
        <div className="rounded-lg border border-mountain-500/30 bg-navy-800/50 px-5 py-3.5 text-xs sm:text-sm text-skycyan/90">
          <strong className="text-burnt-400">Recorded Note:</strong> {trip.expenses.note}
        </div>
      )}

      {/* Interactive Donut Chart + Horizontal Category Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-xl border border-mountain-500/20 bg-navy-800/70 p-6 sm:p-8">
        <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4">
          <div className="relative h-52 w-52 flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="transparent"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="20"
              />
              {summary.categories.map((cat, idx) => {
                if (cat.percentage <= 0) return null;
                const color = PALETTE[idx % PALETTE.length];
                const strokeDasharray = `${(cat.percentage / 100) * circumference} ${circumference}`;
                const strokeDashoffset = -((cumulativePercent / 100) * circumference);
                cumulativePercent += cat.percentage;
                return (
                  <circle
                    key={cat.id}
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="transparent"
                    stroke={color}
                    strokeWidth="20"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-500 cursor-pointer hover:opacity-80"
                    onClick={() => setExpandedId(expandedId === cat.id ? null : cat.id)}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-skycyan/65">
                Total Spend
              </span>
              <span className="font-editorial text-2xl font-semibold text-white mt-0.5">
                {formatINR(summary.totalSpent)}
              </span>
            </div>
          </div>
          <p className="text-xs text-skycyan/65 text-center max-w-xs">
            Interactive breakdown across all {summary.categories.length} recorded expense categories.
          </p>
        </div>

        {/* Expandable Category Bars */}
        <div className="lg:col-span-8 space-y-3">
          {summary.categories.map((cat, idx) => {
            const color = PALETTE[idx % PALETTE.length];
            const isOpen = expandedId === cat.id;
            return (
              <div
                key={cat.id}
                className="rounded-lg border border-white/10 bg-navy-900/75 overflow-hidden transition-colors hover:border-mountain-500/40"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : cat.id)}
                  className="w-full p-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-3 w-3 rounded-full shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      <span className="font-semibold text-white truncate">{cat.category}</span>
                      <span className="text-xs text-skycyan/60 shrink-0">({cat.percentage}%)</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-bold text-burnt-400">{formatINR(cat.amount)}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-skycyan/60 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-burnt-400' : ''
                        }`}
                      />
                    </div>
                  </div>
                  <div className="mt-2.5 h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${cat.percentage}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-white/10 bg-navy-950/60 px-4 py-3 text-xs sm:text-sm text-skycyan/85 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span>{cat.details}</span>
                    <span className="text-[11px] uppercase tracking-wider text-mountain-400 shrink-0">
                      Group: {cat.unifiedCategory}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
