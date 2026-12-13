import { useMemo, useState } from 'react';
import {
  BedDouble,
  Calendar,
  ChevronDown,
  ChevronUp,
  Compass,
  Lightbulb,
  Mail,
  Route,
  Wallet,
} from 'lucide-react';
import { SITE_PROFILE } from '../data/trips';
import { formatINR } from '../lib/trips';

function PlanningAccordion({ icon: Icon, title, subtitle, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-xl border border-mountain-500/25 bg-navy-900/75 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-navy-800/60 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-lg bg-burnt-500/15 border border-burnt-500/30 flex items-center justify-center shrink-0">
            <Icon className="h-4 w-4 text-burnt-400" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-semibold text-white">{title}</h3>
            {subtitle && <p className="text-xs text-skycyan/65 truncate">{subtitle}</p>}
          </div>
        </div>
        <span className="text-mountain-400 shrink-0">
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </span>
      </button>

      {open && <div className="border-t border-white/10 px-5 py-4">{children}</div>}
    </div>
  );
}

export default function PlanningSection({ trip, expenseSummary }) {
  const transportLegs = useMemo(() => {
    const legs = [];
    const seen = new Set();
    (trip.itinerary || []).forEach((day) => {
      if (day.travelDetails) {
        const key = `${day.day}-${day.travelDetails}`;
        if (!seen.has(key)) {
          seen.add(key);
          legs.push({
            day: day.day,
            date: day.date,
            location: day.location,
            detail: day.travelDetails,
          });
        }
      }
    });
    return legs;
  }, [trip.itinerary]);

  const recordedTips = useMemo(() => {
    const items = [];
    const seen = new Set();
    const pushUnique = (text) => {
      const cleaned = typeof text === 'string' ? text.trim() : '';
      if (cleaned && !seen.has(cleaned)) {
        seen.add(cleaned);
        items.push(cleaned);
      }
    };

    (trip.itinerary || []).forEach((day) => {
      (day.tips || []).forEach(pushUnique);
    });
    (trip.personalNotes?.lessonsLearned || []).forEach(pushUnique);
    (trip.personalNotes?.doDifferently || []).forEach(pushUnique);
    return items;
  }, [trip.itinerary, trip.personalNotes]);

  const stays = trip.hostelsAndStays || [];
  const hasExpenses = Boolean(expenseSummary?.hasData && expenseSummary.totalSpent > 0);
  const topCategories = hasExpenses ? (expenseSummary.categories || []).slice(0, 5) : [];

  const mailtoHref = useMemo(() => {
    const subject = `Planning a ${trip.destination} Trip (${trip.durationDays || ''} Days) — Question for Rohit`.replace(
      /\s+/g,
      ' '
    );
    const lines = [
      `Hi Rohit,`,
      ``,
      `I read your ${trip.title} journal (${trip.destination}${trip.dateLabel ? ` • ${trip.dateLabel}` : ''}) and I'm planning a similar trip.`,
      ``,
      `Trip reference:`,
      trip.region ? `- Region: ${trip.region}` : null,
      trip.durationDays ? `- Duration logged: ${trip.durationDays} Days / ${trip.nights} Nights` : null,
      trip.startingLocation ? `- Route reference: ${trip.startingLocation}` : null,
      hasExpenses ? `- Logged spend reference: ${formatINR(expenseSummary.totalSpent)}` : null,
      ``,
      `My planned dates / month:`,
      `Group size / solo:`,
      `My question:`,
      ``,
      `Thanks!`,
    ]
      .filter((l) => l !== null)
      .join('\n');

    return `mailto:${SITE_PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
  }, [trip, hasExpenses, expenseSummary]);

  const routeValue =
    trip.startingLocation && trip.endingLocation
      ? `${trip.startingLocation} → ${trip.endingLocation}`
      : trip.startingLocation || trip.endingLocation || null;

  return (
    <section
      id="plan"
      className="py-16 lg:py-24 bg-navy-900 border-b border-mountain-500/20 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
              <Compass className="h-4 w-4 text-burnt-500" />
              <span>Solo Traveller Reference</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl text-white">
              Planning This Trip?
            </h2>
            <p className="text-sm sm:text-base text-skycyan/75 leading-relaxed">
              Practical facts gathered strictly from my own {trip.destination} log — dates, stays, route legs,
              and field notes you can use as a starting reference.
            </p>
          </div>

          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-burnt-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-burnt-500/25 hover:bg-burnt-600 transition-all shrink-0"
          >
            <Mail className="h-4 w-4" />
            <span>Ask Rohit via Gmail</span>
          </a>
        </div>

        {/* Verified Fact Snapshot Cards (missing fields stay hidden) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trip.dateLabel && (
            <div className="rounded-xl border border-white/10 bg-navy-800/75 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-mountain-400">
                <Calendar className="h-3.5 w-3.5 text-burnt-500" />
                <span>When I Travelled</span>
              </div>
              <p className="text-sm font-semibold text-white">{trip.dateLabel}</p>
              {trip.durationDays ? (
                <p className="text-xs text-skycyan/70">
                  {trip.durationDays} Days{trip.nights ? ` / ${trip.nights} Nights` : ''}
                </p>
              ) : null}
            </div>
          )}

          {trip.travelStyle && (
            <div className="rounded-xl border border-white/10 bg-navy-800/75 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-mountain-400">
                <Compass className="h-3.5 w-3.5 text-burnt-500" />
                <span>Travel Format</span>
              </div>
              <p className="text-sm font-semibold text-white">{trip.travelStyle}</p>
              {trip.region && <p className="text-xs text-skycyan/70">{trip.region}</p>}
            </div>
          )}

          {routeValue && (
            <div className="rounded-xl border border-white/10 bg-navy-800/75 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-mountain-400">
                <Route className="h-3.5 w-3.5 text-burnt-500" />
                <span>Transit Corridor</span>
              </div>
              <p className="text-sm font-semibold text-white leading-snug">{routeValue}</p>
            </div>
          )}

          {hasExpenses && (
            <div className="rounded-xl border border-white/10 bg-navy-800/75 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-mountain-400">
                <Wallet className="h-3.5 w-3.5 text-burnt-500" />
                <span>Actual Logged Cost</span>
              </div>
              <p className="text-sm font-semibold text-white">{formatINR(expenseSummary.totalSpent)}</p>
              {expenseSummary.dailyAverage ? (
                <p className="text-xs text-skycyan/70">
                  ~{formatINR(expenseSummary.dailyAverage)} per day
                </p>
              ) : null}
            </div>
          )}
        </div>

        {/* Expandable Practical Breakdown */}
        <div className="space-y-3">
          {stays.length > 0 && (
            <PlanningAccordion
              icon={BedDouble}
              title="Where I Stayed"
              subtitle={`${stays.length} recorded ${stays.length === 1 ? 'stay' : 'stays'}`}
              defaultOpen
            >
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-offwhite/90">
                {stays.map((stay) => (
                  <li
                    key={stay}
                    className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-navy-800/60 px-3.5 py-2.5"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-burnt-500 shrink-0" />
                    <span>{stay}</span>
                  </li>
                ))}
              </ul>
            </PlanningAccordion>
          )}

          {transportLegs.length > 0 && (
            <PlanningAccordion
              icon={Route}
              title="How I Moved Around (Day-by-Day Transit)"
              subtitle={`${transportLegs.length} recorded transit legs`}
            >
              <div className="space-y-2.5">
                {transportLegs.map((leg) => (
                  <div
                    key={`${leg.day}-${leg.location}`}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0 text-sm"
                  >
                    <div className="text-white font-medium">
                      <span className="text-burnt-400 font-bold mr-2">Day {leg.day}</span>
                      <span>{leg.location}</span>
                    </div>
                    <span className="text-xs sm:text-sm text-skycyan/80">{leg.detail}</span>
                  </div>
                ))}
              </div>
            </PlanningAccordion>
          )}

          {recordedTips.length > 0 && (
            <PlanningAccordion
              icon={Lightbulb}
              title="Practical Tips & Lessons From This Route"
              subtitle={`${recordedTips.length} notes logged during and after the trip`}
            >
              <ul className="space-y-2 text-sm text-offwhite/90">
                {recordedTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-mountain-400 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </PlanningAccordion>
          )}

          {topCategories.length > 0 && (
            <PlanningAccordion
              icon={Wallet}
              title="Major Expense Categories to Budget For"
              subtitle={`Total recorded spend: ${formatINR(expenseSummary.totalSpent)}`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {topCategories.map((cat) => (
                  <div
                    key={cat.id || cat.category}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-navy-800/60 px-3.5 py-2.5"
                  >
                    <span className="text-offwhite/90">{cat.category}</span>
                    <span className="font-semibold text-cyanlight shrink-0">
                      {formatINR(cat.amount)} ({cat.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </PlanningAccordion>
          )}
        </div>

        {/* Direct Gmail Question Card */}
        <div className="rounded-xl border border-burnt-500/35 bg-navy-800/80 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-burnt-400">
              Need Specific Details?
            </p>
            <h3 className="font-editorial text-2xl text-white">
              Have a question about permits, stays, or transport for {trip.destination}?
            </h3>
            <p className="text-xs sm:text-sm text-skycyan/75">
              Clicking below opens an email draft to{' '}
              <span className="font-semibold text-cyanlight">{SITE_PROFILE.email}</span> pre-filled with
              this trip’s details so you can ask directly.
            </p>
          </div>

          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-burnt-500/50 bg-navy-900 px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-burnt-500 transition-colors shrink-0"
          >
            <Mail className="h-4 w-4 text-burnt-400" />
            <span>Email {SITE_PROFILE.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
