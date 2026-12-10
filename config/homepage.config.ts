/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["deal","comparison"],
    guides: ["coupon","guide"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Coupons, Cashback & Smart Savings',
    heroFallbackDescription: 'Couponing guides, cashback comparisons and grocery deals.',
    heroCtaText: 'Start Saving',

    featuredEyebrow: 'Diva Picks',
    featuredTitle: 'Hottest Savings This Week',

    destinationsEyebrow: 'Compared',
    destinationsTitle: 'Savings App Reviews',
    destinationsSubtitle: 'Cashback apps and coupon sites, side by side',

    guidesEyebrow: 'Learn',
    guidesTitle: 'Couponing Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Savings Tips',

    emptyStateTitle: 'Clipping The Best Deals',
    emptyStateDescription: 'The scissors are out — fresh coupon guides land shortly.',

    newsletterTitle: 'Never Pay Full Price',
    newsletterDescription: 'Weekly coupon matches and cashback tips',
  },
};
