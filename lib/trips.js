import { TRIPS, UNIFIED_EXPENSE_CATEGORIES } from '../data/trips';

export function getAllTripsChronological() {
  return [...TRIPS].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function getLatestTrips(limit = 3) {
  return [...TRIPS].sort((a, b) => (b.order ?? 0) - (a.order ?? 0)).slice(0, limit);
}

export function getTripBySlug(slug) {
  return TRIPS.find((t) => t.slug === slug) || null;
}

export function getAllTripSlugs() {
  return TRIPS.map((t) => ({ params: { slug: t.slug } }));
}

/**
 * Format Indian Rupees using Indian lakh/crore grouping (e.g. ₹1,12,441).
 */
export function formatINR(amount) {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return null;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Compute per-trip expense summary preserving exact category labels & numbers.
 */
export function computeTripExpenseSummary(trip) {
  const items = trip?.expenses?.items || [];
  const budget = trip?.expenses?.budget ?? null;

  if (items.length === 0) {
    return {
      hasData: false,
      totalSpent: 0,
      budget,
      dailyAverage: null,
      highestCategory: null,
      categories: [],
      items: [],
    };
  }

  const totalSpent = items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const categories = items
    .map((item) => {
      const amount = Number(item.amount) || 0;
      const percentage = totalSpent > 0 ? Math.round((amount / totalSpent) * 1000) / 10 : 0;
      return {
        ...item,
        amount,
        percentage,
      };
    })
    .sort((a, b) => b.amount - a.amount);

  const highestCategory = categories[0] || null;
  const days = trip.durationDays || (trip.itinerary?.length > 0 ? trip.itinerary.length : null);
  const dailyAverage = days && days > 0 ? Math.round(totalSpent / days) : null;

  return {
    hasData: true,
    totalSpent,
    budget,
    dailyAverage,
    highestCategory,
    categories,
    items,
  };
}

/**
 * Compute overall cross-trip financial dashboard & travel metrics dynamically.
 * Automatically updates whenever a new trip is added to `TRIPS`.
 */
export function computeOverallDashboard() {
  const trips = getAllTripsChronological();

  let totalExpenditure = 0;
  let totalDays = 0;
  const uniqueDestinations = new Set();

  const perTrip = trips.map((trip) => {
    const summary = computeTripExpenseSummary(trip);
    totalExpenditure += summary.totalSpent;
    totalDays += trip.durationDays || 0;
    (trip.placesVisited || []).forEach((p) => uniqueDestinations.add(p.name));

    return {
      slug: trip.slug,
      tripCode: trip.tripCode,
      title: trip.title,
      destination: trip.destination,
      dateLabel: trip.dateLabel,
      durationDays: trip.durationDays || 0,
      nights: trip.nights || 0,
      totalSpent: summary.totalSpent,
      dailyAverage: summary.dailyAverage || 0,
      coverImage: trip.coverImage,
      categories: summary.categories,
    };
  });

  const numberOfTrips = trips.length;
  const averagePerTrip = numberOfTrips > 0 ? Math.round(totalExpenditure / numberOfTrips) : 0;
  const averagePerDay = totalDays > 0 ? Math.round(totalExpenditure / totalDays) : 0;

  const numberWords = {
    0: 'Zero',
    1: 'One',
    2: 'Two',
    3: 'Three',
    4: 'Four',
    5: 'Five',
    6: 'Six',
    7: 'Seven',
    8: 'Eight',
    9: 'Nine',
    10: 'Ten',
    11: 'Eleven',
    12: 'Twelve',
  };
  const tripCountWord = numberWords[numberOfTrips] || String(numberOfTrips);
  const dayBreakdown = perTrip
    .map((t) => t.durationDays)
    .filter((d) => d > 0)
    .join(' + ');

  const sortedBySpend = [...perTrip].sort((a, b) => b.totalSpent - a.totalSpent);
  const mostExpensiveTrip = sortedBySpend[0] || null;
  const cheapestTrip = sortedBySpend[sortedBySpend.length - 1] || null;

  // Unified category aggregation across all trips
  const unifiedTotals = {};
  UNIFIED_EXPENSE_CATEGORIES.forEach((cat) => {
    unifiedTotals[cat] = 0;
  });

  trips.forEach((trip) => {
    (trip.expenses?.items || []).forEach((item) => {
      const uCat = UNIFIED_EXPENSE_CATEGORIES.includes(item.unifiedCategory)
        ? item.unifiedCategory
        : 'Other';
      unifiedTotals[uCat] += Number(item.amount) || 0;
    });
  });

  const unifiedBreakdown = UNIFIED_EXPENSE_CATEGORIES.map((name) => {
    const amount = unifiedTotals[name];
    const percentage = totalExpenditure > 0 ? Math.round((amount / totalExpenditure) * 1000) / 10 : 0;
    return { name, amount, percentage };
  }).sort((a, b) => b.amount - a.amount);

  return {
    totalExpenditure,
    totalDays,
    numberOfTrips,
    tripCountWord,
    dayBreakdown,
    uniquePlacesCount: uniqueDestinations.size,
    averagePerTrip,
    averagePerDay,
    mostExpensiveTrip,
    cheapestTrip,
    perTrip,
    unifiedBreakdown,
  };
}
