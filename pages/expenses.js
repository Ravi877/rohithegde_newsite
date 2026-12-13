import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Compass,
  Filter,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import Layout from '../components/Layout';
import { UNIFIED_EXPENSE_CATEGORIES } from '../data/trips';
import { computeOverallDashboard, formatINR, getAllTripsChronological } from '../lib/trips';

export default function TravelExpensesPage({ dashboard, trips }) {
  const [selectedTripSlug, setSelectedTripSlug] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const maxTripSpend = useMemo(
    () => Math.max(...dashboard.perTrip.map((t) => t.totalSpent), 1),
    [dashboard.perTrip]
  );

  // Build flat filterable transaction rows from exact recorded trip expenses
  const allRows = useMemo(() => {
    const rows = [];
    trips.forEach((trip) => {
      (trip.expenses?.items || []).forEach((item) => {
        rows.push({
          ...item,
          tripSlug: trip.slug,
          tripName: trip.destination,
          tripCode: trip.tripCode,
        });
      });
    });
    return rows;
  }, [trips]);

  const filteredRows = useMemo(() => {
    return allRows.filter((row) => {
      const matchTrip = selectedTripSlug === 'all' || row.tripSlug === selectedTripSlug;
      const matchCat = selectedCategory === 'all' || row.unifiedCategory === selectedCategory;
      return matchTrip && matchCat;
    });
  }, [allRows, selectedTripSlug, selectedCategory]);

  const filteredTotal = useMemo(
    () => filteredRows.reduce((sum, r) => sum + (Number(r.amount) || 0), 0),
    [filteredRows]
  );

  return (
    <Layout
      title="My Travel Expenses | Rohit Hegde"
      description="Complete INR travel expense dashboard across Kedarkantha, Himachal Pradesh, and Sikkim & Darjeeling."
      canonicalUrl="https://rohithegde.in/expenses/"
      ogImage="/images/og/home.jpg"
      ogImageAlt="Rohit Hegde personal INR travel expenses dashboard"
    >
      {/* Header */}
      <section className="border-b border-mountain-500/20 bg-navy-950 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
            <Wallet className="h-4 w-4 text-burnt-500" />
            <span>Personal Travel Ledger (INR ₹)</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-white">
            My Travel Expenses
          </h1>
          <p className="text-base sm:text-lg text-skycyan/80 max-w-3xl leading-relaxed">
            Every rupee spent across {dashboard.numberOfTrips} mountain expeditions and {dashboard.totalDays} days
            on the road — tracked strictly from recorded trip figures.
          </p>
        </div>
      </section>

      {/* Primary KPI Grid */}
      <section className="py-12 bg-navy-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-xl border border-burnt-500/40 bg-navy-800 p-6 space-y-1.5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-skycyan/70">
                <span>Total Travel Spend</span>
                <Wallet className="h-4 w-4 text-burnt-500" />
              </div>
              <div className="font-editorial text-4xl font-semibold text-white">
                {formatINR(dashboard.totalExpenditure)}
              </div>
              <p className="text-xs text-skycyan/65">Overall recorded expenditure</p>
            </div>

            <div className="rounded-xl border border-mountain-500/25 bg-navy-800/80 p-6 space-y-1.5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-skycyan/70">
                <span>Total Travel Days</span>
                <Calendar className="h-4 w-4 text-mountain-400" />
              </div>
              <div className="font-editorial text-4xl font-semibold text-white">
                {dashboard.totalDays} Days
              </div>
              <p className="text-xs text-skycyan/65">Across {dashboard.numberOfTrips} completed trips</p>
            </div>

            <div className="rounded-xl border border-mountain-500/25 bg-navy-800/80 p-6 space-y-1.5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-skycyan/70">
                <span>Average Per Trip</span>
                <Compass className="h-4 w-4 text-mountain-400" />
              </div>
              <div className="font-editorial text-4xl font-semibold text-white">
                {formatINR(dashboard.averagePerTrip)}
              </div>
              <p className="text-xs text-skycyan/65">Mean cost across {dashboard.numberOfTrips} trips</p>
            </div>

            <div className="rounded-xl border border-mountain-500/25 bg-navy-800/80 p-6 space-y-1.5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-skycyan/70">
                <span>Average Per Day</span>
                <BarChart3 className="h-4 w-4 text-burnt-500" />
              </div>
              <div className="font-editorial text-4xl font-semibold text-white">
                {formatINR(dashboard.averagePerDay)}
              </div>
              <p className="text-xs text-skycyan/65">Overall daily burn rate</p>
            </div>
          </div>

          {/* Most Expensive & Cheapest Trip Callouts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {dashboard.mostExpensiveTrip && (
              <Link
                href={`/journeys/${dashboard.mostExpensiveTrip.slug}`}
                className="group rounded-xl border border-white/10 bg-navy-800/60 p-6 flex items-center justify-between gap-4 hover:border-burnt-500/60 transition-colors"
              >
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-burnt-400">
                    <TrendingUp className="h-4 w-4" />
                    <span>Most Expensive Trip</span>
                  </div>
                  <div className="font-editorial text-2xl sm:text-3xl text-white">
                    {dashboard.mostExpensiveTrip.destination}
                  </div>
                  <div className="text-xs text-skycyan/70">
                    {dashboard.mostExpensiveTrip.durationDays} Days •{' '}
                    {formatINR(dashboard.mostExpensiveTrip.dailyAverage)}/day
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-editorial text-3xl text-burnt-400 font-semibold">
                    {formatINR(dashboard.mostExpensiveTrip.totalSpent)}
                  </div>
                  <span className="text-[11px] text-skycyan/60 group-hover:text-white inline-flex items-center gap-1 mt-1">
                    Inspect <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            )}

            {dashboard.cheapestTrip && (
              <Link
                href={`/journeys/${dashboard.cheapestTrip.slug}`}
                className="group rounded-xl border border-white/10 bg-navy-800/60 p-6 flex items-center justify-between gap-4 hover:border-mountain-400/60 transition-colors"
              >
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-mountain-400">
                    <TrendingDown className="h-4 w-4" />
                    <span>Cheapest Trip</span>
                  </div>
                  <div className="font-editorial text-2xl sm:text-3xl text-white">
                    {dashboard.cheapestTrip.destination}
                  </div>
                  <div className="text-xs text-skycyan/70">
                    {dashboard.cheapestTrip.durationDays} Days •{' '}
                    {formatINR(dashboard.cheapestTrip.dailyAverage)}/day
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-editorial text-3xl text-mountain-400 font-semibold">
                    {formatINR(dashboard.cheapestTrip.totalSpent)}
                  </div>
                  <span className="text-[11px] text-skycyan/60 group-hover:text-white inline-flex items-center gap-1 mt-1">
                    Inspect <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Trip Comparison Chart + Summary Table */}
      <section className="py-14 bg-offwhite text-navy-900 border-b border-skycyan/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-burnt-600">
              Trip-by-Trip Comparison
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-navy-900">
              Spending Across Trips
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Visual Horizontal Bar Comparison Chart */}
            <div className="lg:col-span-7 rounded-xl border border-navy-900/10 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="font-editorial text-2xl text-navy-900">Total Cost Comparison (INR)</h3>
              <div className="space-y-6">
                {dashboard.perTrip.map((trip) => {
                  const pctWidth = Math.round((trip.totalSpent / maxTripSpend) * 100);
                  const shareOfTotal = Math.round((trip.totalSpent / dashboard.totalExpenditure) * 1000) / 10;
                  return (
                    <div key={trip.slug} className="space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <Link
                            href={`/journeys/${trip.slug}`}
                            className="font-semibold text-navy-900 hover:text-burnt-600 transition-colors"
                          >
                            {trip.destination}
                          </Link>
                          <span className="ml-2 text-xs text-slateInk">
                            ({trip.durationDays} Days • {formatINR(trip.dailyAverage)}/day)
                          </span>
                        </div>
                        <div className="text-sm font-bold text-navy-900">
                          {formatINR(trip.totalSpent)}{' '}
                          <span className="text-xs font-normal text-slateInk">({shareOfTotal}%)</span>
                        </div>
                      </div>
                      <div className="h-4 w-full rounded-full bg-skycyan/40 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-navy-900 via-mountain-600 to-burnt-500 transition-all duration-700"
                          style={{ width: `${pctWidth}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recorded Summary Table */}
            <div className="lg:col-span-5 rounded-xl border border-navy-900/10 bg-white overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-navy-900/10 bg-navy-900 text-white">
                <h3 className="font-editorial text-xl">Recorded Trip Totals</h3>
              </div>
              <table className="w-full text-left text-sm">
                <thead className="bg-skycyan/25 text-[11px] font-bold uppercase tracking-wider text-navy-900">
                  <tr>
                    <th className="px-5 py-3">Trip</th>
                    <th className="px-5 py-3">Duration</th>
                    <th className="px-5 py-3 text-right">Total Expenses</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-900/10">
                  {dashboard.perTrip.map((t) => (
                    <tr key={t.slug} className="hover:bg-skycyan/10">
                      <td className="px-5 py-3.5 font-medium text-navy-900">
                        <Link href={`/journeys/${t.slug}`} className="hover:text-burnt-600">
                          {t.destination}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-slateInk">{t.durationDays} Days</td>
                      <td className="px-5 py-3.5 text-right font-semibold text-navy-900">
                        {formatINR(t.totalSpent)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-navy-900 text-white font-bold">
                    <td className="px-5 py-4">Overall</td>
                    <td className="px-5 py-4">{dashboard.totalDays} Days</td>
                    <td className="px-5 py-4 text-right text-burnt-400">
                      {formatINR(dashboard.totalExpenditure)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Expense Explorer Across Trips & Categories */}
      <section className="py-14 lg:py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
                <Filter className="h-4 w-4 text-burnt-500" />
                <span>Filter Expenses</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-white">
                Explore Expenses by Trip &amp; Category
              </h2>
            </div>

            <div className="rounded-lg border border-burnt-500/40 bg-navy-800 px-5 py-3 text-right">
              <div className="text-[11px] uppercase tracking-wider text-skycyan/70">
                Filtered Selection Total ({filteredRows.length} items)
              </div>
              <div className="font-editorial text-2xl font-semibold text-burnt-400">
                {formatINR(filteredTotal)}
              </div>
            </div>
          </div>

          {/* Filter Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-white/10 bg-navy-800/70 p-5">
            <div>
              <label htmlFor="filter-trip" className="block text-xs font-semibold uppercase tracking-wider text-skycyan/70 mb-2">
                Filter by Trip
              </label>
              <select
                id="filter-trip"
                value={selectedTripSlug}
                onChange={(e) => setSelectedTripSlug(e.target.value)}
                className="w-full rounded-md border border-mountain-500/30 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-burnt-500 focus:outline-none"
              >
                <option value="all">All Trips ({trips.length})</option>
                {trips.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.destination} ({t.dateLabel})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-category" className="block text-xs font-semibold uppercase tracking-wider text-skycyan/70 mb-2">
                Filter by Category Group
              </label>
              <select
                id="filter-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-md border border-mountain-500/30 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-burnt-500 focus:outline-none"
              >
                <option value="all">All Categories</option>
                {UNIFIED_EXPENSE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filtered Table */}
          <div className="rounded-xl border border-mountain-500/20 bg-navy-800/75 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-950/80 text-[11px] font-bold uppercase tracking-[0.14em] text-skycyan/70">
                <tr>
                  <th className="px-6 py-4">Trip</th>
                  <th className="px-6 py-4">Original Category</th>
                  <th className="px-6 py-4">Group</th>
                  <th className="px-6 py-4">Notes / Details</th>
                  <th className="px-6 py-4 text-right">Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-skycyan/65">
                      No expense entries match this combination.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row) => (
                    <tr key={row.id} className="hover:bg-white/[0.03]">
                      <td className="px-6 py-4 font-semibold text-white whitespace-nowrap">
                        <Link href={`/journeys/${row.tripSlug}`} className="hover:text-burnt-400">
                          {row.tripName}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-offwhite">{row.category}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block rounded border border-mountain-500/30 bg-navy-900 px-2.5 py-0.5 text-xs text-skycyan">
                          {row.unifiedCategory}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-skycyan/75">{row.details}</td>
                      <td className="px-6 py-4 text-right font-bold text-burnt-400 whitespace-nowrap">
                        {formatINR(row.amount)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const trips = getAllTripsChronological();
  const dashboard = computeOverallDashboard();

  return {
    props: {
      trips,
      dashboard,
    },
  };
}
