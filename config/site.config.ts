/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'CA Coupon Diva',

  description: 'Couponing guides, cashback app comparisons and grocery savings tips from CA Coupon Diva.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://cacoupondiva.com',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Deal Comparisons',
      slug: 'deal-comparisons',
      description: 'Deal Comparisons articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Couponing Guides',
      slug: 'coupon-guides',
      description: 'Couponing Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Grocery & Cashback Deals',
      slug: 'grocery-deals',
      description: 'Grocery & Cashback Deals articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Store Deals & Flyers',
      slug: 'store-deals',
      description: 'Store Deals & Flyers articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Frugal Living',
      slug: 'frugal-living',
      description: 'Frugal Living articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
