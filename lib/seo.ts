import { FoodItem, CategoryMeta } from '@/types/food';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.caloriepuls.com';
export const SITE_NAME = 'CaloriePulse';
export const SITE_TAGLINE = 'Instant Food Calorie Lookup, USDA Nutrition Facts & Daily Macro Tracker';

/**
 * Generate absolute canonical URL
 */
export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

/**
 * Generate high-CTR dynamic SEO Title for a Food Item
 * Front-loads the exact query: "[Food Name] Calories & Nutrition Facts ([Serving])"
 * Kept concise (under 42 chars) so the layout template adds " | CaloriePulse" to stay strictly within 55-60 chars for Google SERP
 */
export function generateFoodMetaTitle(food: FoodItem): string {
  const defaultServing = food.servings.find((s) => s.isDefault) || food.servings[0];
  const servingLabel = defaultServing ? defaultServing.label : '100g';

  // Format 1: Frontload high-intent "Calories in [Food]: Nutrition Facts"
  const calsInTitle = `Calories in ${food.name}: Nutrition Facts`;
  if (calsInTitle.length <= 44) {
    return calsInTitle;
  }

  // Format 2: "[Food] Calories & Nutrition Facts"
  let title = `${food.name} Calories & Nutrition Facts`;
  if (title.length <= 44) {
    return title;
  }

  // Format 3: "[Food] Calories & Macros"
  title = `${food.name} Calories & Macros`;
  if (title.length <= 44) {
    return title;
  }

  const maxNameLen = Math.max(10, 44 - ' Calories'.length);
  return `${food.name.slice(0, maxNameLen).trim()} Calories`;
}

/**
 * Generate high-CTR dynamic SEO Description for a Food Item
 * Target: 140-155 chars with exact numbers for maximum click-through rate
 */
export function generateFoodMetaDescription(food: FoodItem): string {
  const defaultServing = food.servings.find((s) => s.isDefault) || food.servings[0];
  const ratio = (defaultServing ? defaultServing.weightGrams : 100) / 100;
  
  const cals = Math.round(food.nutrientsPer100g.calories * ratio);
  const prot = Math.round(food.nutrientsPer100g.protein * ratio * 10) / 10;
  const carbs = Math.round(food.nutrientsPer100g.carbohydrates * ratio * 10) / 10;
  const fat = Math.round(food.nutrientsPer100g.fat * ratio * 10) / 10;
  const serving = defaultServing ? defaultServing.label : '100g';

  return `There are ${cals} calories in ${food.name} (${serving}). USDA nutrition facts: ${prot}g protein, ${carbs}g carbs, ${fat}g fat & exercise burn time.`;
}

/**
 * Generate Category SEO Title
 * Targets high-intent search queries like "Fast Food Nutrition Facts", "Fruit Calories", "Nuts Macronutrients"
 */
export function generateCategoryMetaTitle(categoryName: string, count?: number): string {
  const catLower = categoryName.toLowerCase();
  let title = '';

  if (catLower.includes('fast food')) {
    title = 'Fast Food Nutrition Facts & Calorie Chart';
  } else if (catLower.includes('fruit')) {
    title = 'Fruit Calories & Nutrition Facts Chart';
  } else if (catLower.includes('nut') || catLower.includes('legume')) {
    title = 'Nuts & Legumes Macronutrients & Calories';
  } else if (catLower.includes('meat') || catLower.includes('poultry')) {
    title = 'Meat & Poultry Calories & Protein Chart';
  } else if (catLower.includes('seafood')) {
    title = 'Seafood Calories & Protein Nutrition Chart';
  } else {
    title = `${categoryName} Nutrition Facts & Calorie Chart`;
  }

  if (title.length > 44) {
    title = `${categoryName} Calorie Chart`;
  }
  return title;
}

/**
 * Generate Category SEO Description
 */
export function generateCategoryMetaDescription(categoryName: string, count?: number, avgCalories?: number, description?: string): string {
  const countPrefix = count ? `${count}+ ` : '';
  const avgText = avgCalories ? ` (averaging ${avgCalories} kcal per 100g)` : '';
  return `Browse our complete ${countPrefix}${categoryName} calorie chart and counts. Check calories in ${categoryName.toLowerCase()}, protein density, and USDA nutrition facts${avgText}.`;
}

/**
 * Generate Comparison SEO Title
 */
export function generateComparisonMetaTitle(food1: FoodItem, food2: FoodItem): string {
  let title = `${food1.name} vs ${food2.name}: Calories & Nutrition`;
  if (title.length > 42) {
    title = `${food1.name} vs ${food2.name} Calories`;
  }
  if (title.length > 42) {
    title = `${food1.name.slice(0, 18)} vs ${food2.name.slice(0, 18)} Calories`;
  }
  return title;
}

/**
 * Generate Comparison SEO Description
 */
export function generateComparisonMetaDescription(food1: FoodItem, food2: FoodItem): string {
  const s1 = food1.servings.find((s) => s.isDefault) || food1.servings[0];
  const s2 = food2.servings.find((s) => s.isDefault) || food2.servings[0];
  const r1 = (s1 ? s1.weightGrams : 100) / 100;
  const r2 = (s2 ? s2.weightGrams : 100) / 100;

  const c1 = Math.round(food1.nutrientsPer100g.calories * r1);
  const p1 = Math.round(food1.nutrientsPer100g.protein * r1 * 10) / 10;
  const c2 = Math.round(food2.nutrientsPer100g.calories * r2);
  const p2 = Math.round(food2.nutrientsPer100g.protein * r2 * 10) / 10;

  return `Compare ${food1.name} (${c1} kcal, ${p1}g protein) vs ${food2.name} (${c2} kcal, ${p2}g protein). Complete side-by-side USDA macro comparison, nutrient density, and diet verdict.`;
}

/**
 * Generate SEO Keywords & Semantic Synonym Matrix for a Food Item
 */
export function generateFoodKeywords(food: FoodItem): string[] {
  const baseName = food.name.toLowerCase();
  const cals = food.nutrientsPer100g.calories;
  const kJ = Math.round(cals * 4.184);

  return [
    `${baseName} calories`,
    `${baseName} energy`,
    `${baseName} kcal`,
    `${baseName} kilocalories`,
    `${baseName} food energy`,
    `how much energy in ${baseName}`,
    `how many calories in ${baseName}`,
    `${baseName} nutrition facts label`,
    `${baseName} protein grams`,
    `${baseName} macros`,
    `${baseName} carbs and fat`,
    `${baseName} ${cals} kcal`,
    `${baseName} ${kJ} kJ energy`,
    `${baseName} calories 100g`,
    `is ${baseName} healthy`,
    `is ${baseName} keto`,
    `dietary energy in ${baseName}`,
    `${food.categoryName.toLowerCase()} calorie lookup`,
    ...food.tags,
  ];
}

/**
 * Generate Schema.org NutritionInformation & MenuItem JSON-LD
 */
export function generateNutritionJsonLd(food: FoodItem) {
  const defaultServing = food.servings.find((s) => s.isDefault) || food.servings[0];
  const ratio = (defaultServing ? defaultServing.weightGrams : 100) / 100;
  
  const cals = Math.round(food.nutrientsPer100g.calories * ratio);
  const kJ = Math.round(cals * 4.184);
  const prot = `${Math.round(food.nutrientsPer100g.protein * ratio * 10) / 10} g`;
  const carbs = `${Math.round(food.nutrientsPer100g.carbohydrates * ratio * 10) / 10} g`;
  const fat = `${Math.round(food.nutrientsPer100g.fat * ratio * 10) / 10} g`;
  const fiber = `${Math.round((food.nutrientsPer100g.fiber || 0) * ratio * 10) / 10} g`;
  const sugar = `${Math.round((food.nutrientsPer100g.sugar || 0) * ratio * 10) / 10} g`;
  const sodium = `${Math.round((food.nutrientsPer100g.sodium || 0) * ratio)} mg`;
  const cholesterol = food.nutrientsPer100g.cholesterol !== undefined 
    ? `${Math.round(food.nutrientsPer100g.cholesterol * ratio)} mg` 
    : undefined;
  const satFat = food.nutrientsPer100g.saturatedFat !== undefined 
    ? `${Math.round(food.nutrientsPer100g.saturatedFat * ratio * 10) / 10} g` 
    : undefined;

  const url = getCanonicalUrl(`/food/${food.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'MenuItem',
    '@id': `${url}#item`,
    name: food.name,
    description: food.description,
    image: `${SITE_URL}/og-images/${food.slug}.png`,
    url: url,
    category: food.categoryName,
    about: [
      {
        '@type': 'Thing',
        name: 'Food energy',
        sameAs: 'https://en.wikipedia.org/wiki/Food_energy',
      },
      {
        '@type': 'Thing',
        name: 'Calorie',
        sameAs: 'https://en.wikipedia.org/wiki/Calorie',
      },
    ],
    nutrition: {
      '@type': 'NutritionInformation',
      '@id': `${url}#nutrition`,
      calories: `${cals} calories`,
      servingSize: defaultServing ? defaultServing.label : '100g',
      proteinContent: prot,
      carbohydrateContent: carbs,
      fatContent: fat,
      fiberContent: fiber,
      sugarContent: sugar,
      sodiumContent: sodium,
      ...(cholesterol ? { cholesterolContent: cholesterol } : {}),
      ...(satFat ? { saturatedFatContent: satFat } : {}),
    },
  };
}

export const generateFoodJsonLd = generateNutritionJsonLd;

/**
 * Generate Article Schema with datePublished and dateModified for Freshness & E-E-A-T
 */
export function generateFoodArticleJsonLd(food: FoodItem) {
  const url = getCanonicalUrl(`/food/${food.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: `${food.name} Calories, Protein & USDA Nutrition Facts`,
    description: food.description,
    image: `${SITE_URL}/og-images/${food.slug}.png`,
    url: url,
    datePublished: '2026-01-15T00:00:00Z',
    dateModified: '2026-08-26T12:00:00Z',
    author: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'CaloriePulse Editorial Team',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

/**
 * Generate BreadcrumbList Schema.org JSON-LD
 */
export function generateBreadcrumbJsonLd(crumbs: { name: string; url: string }[]) {
  const currentUrl = crumbs.length > 0 ? getCanonicalUrl(crumbs[crumbs.length - 1].url) : SITE_URL;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${currentUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: getCanonicalUrl(crumb.url),
    })),
  };
}

/**
 * Generate FAQPage Schema.org JSON-LD for Google "People Also Ask" Rich Results
 */
export function generateFaqJsonLd(
  faqs: { q?: string; a?: string; question?: string; answer?: string }[],
  pageUrl?: string
) {
  if (!faqs || faqs.length === 0) return null;
  const canonicalId = pageUrl ? `${getCanonicalUrl(pageUrl)}#faq` : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(canonicalId ? { '@id': canonicalId } : {}),
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question || faq.q || '',
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer || faq.a || '',
      },
    })),
  };
}

/**
 * Generate WebSite Schema with Sitelinks SearchBox & Global Knowledge Entity Links
 */
export function generateWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: [
      'CaloriePulse',
      'Calorie Pulse',
      'Food Energy & Calorie Guide',
      'USDA Food Nutrition Facts & Calorie Calculator',
    ],
    description: SITE_TAGLINE,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
    },
    about: [
      {
        '@type': 'Thing',
        name: 'Calorie',
        sameAs: [
          'https://en.wikipedia.org/wiki/Calorie',
          'https://www.wikidata.org/wiki/Q130964',
        ],
      },
      {
        '@type': 'Thing',
        name: 'Food energy',
        sameAs: [
          'https://en.wikipedia.org/wiki/Food_energy',
          'https://www.wikidata.org/wiki/Q11387',
        ],
      },
      {
        '@type': 'Thing',
        name: 'Basal metabolic rate',
        sameAs: 'https://en.wikipedia.org/wiki/Basal_metabolic_rate',
      },
    ],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Generate Organization Schema with @id for Google Knowledge Graph & Brand Authority
 */
export function generateOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/icon-192x192.png`,
      caption: `${SITE_NAME} Logo`,
      width: '192',
      height: '192',
    },
    image: `${SITE_URL}/icon-192x192.png`,
    description: SITE_TAGLINE,
    email: 'editorial@caloriepuls.com',
    sameAs: [
      'https://twitter.com/CaloriePulse',
      'https://github.com/CaloriePulse',
    ],
    publishingPrinciples: `${SITE_URL}/about`,
  };
}

/**
 * Generate WebApplication Schema for Calorie Calculator Tools
 */
export function generateSoftwareAppJsonLd() {
  const url = getCanonicalUrl('/calorie-calculator');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name: 'CaloriePulse Weight Loss Calorie Calculator & Macro Suite',
    url: url,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description:
      'Free clinical weight loss calorie calculator, Mifflin-St Jeor TDEE estimator, US Navy body fat suite, and zig-zag deficit planner.',
  };
}

/**
 * Generate automatic PAA FAQs for a food item
 */
export function generateDefaultFaqs(food: FoodItem): { question: string; answer: string }[] {
  const defaultServing = food.servings.find((s) => s.isDefault) || food.servings[0];
  const ratio = (defaultServing ? defaultServing.weightGrams : 100) / 100;
  
  const cals = Math.round(food.nutrientsPer100g.calories * ratio);
  const prot = Math.round(food.nutrientsPer100g.protein * ratio * 10) / 10;
  const carbs = Math.round(food.nutrientsPer100g.carbohydrates * ratio * 10) / 10;
  const fat = Math.round(food.nutrientsPer100g.fat * ratio * 10) / 10;
  const servingName = defaultServing ? defaultServing.label : '100 grams';

  const walkMinutes = Math.round((cals / 4.5));
  const runMinutes = Math.round((cals / 11.5));
  const cycleMinutes = Math.round((cals / 8.5));

  const isHighProtein = (food.nutrientsPer100g.protein * 4) / (food.nutrientsPer100g.calories || 1) >= 0.25 || food.nutrientsPer100g.protein >= 15;
  const isKeto = food.nutrientsPer100g.carbohydrates - (food.nutrientsPer100g.fiber || 0) <= 5;
  const isLowCal = food.nutrientsPer100g.calories <= 75;

  return [
    {
      question: `How many calories are in ${food.name}?`,
      answer: `There are ${cals} calories in ${servingName} of ${food.name}. Per 100 grams, it contains ${food.nutrientsPer100g.calories} calories, ${food.nutrientsPer100g.protein}g protein, ${food.nutrientsPer100g.carbohydrates}g carbohydrates, and ${food.nutrientsPer100g.fat}g fat.`,
    },
    {
      question: `What are the macronutrients in ${food.name}?`,
      answer: `In a ${servingName} serving, ${food.name} provides ${prot}g protein, ${carbs}g carbohydrates (${Math.round((food.nutrientsPer100g.fiber || 0) * ratio * 10) / 10}g dietary fiber, ${Math.round((food.nutrientsPer100g.sugar || 0) * ratio * 10) / 10}g sugars), and ${fat}g fat.`,
    },
    {
      question: `Is ${food.name} good for weight loss or keto diets?`,
      answer: isKeto 
        ? `Yes, ${food.name} has only ${Math.round((food.nutrientsPer100g.carbohydrates - (food.nutrientsPer100g.fiber || 0)) * ratio * 10) / 10}g net carbs per serving, making it very suitable for ketogenic and low-carb diets.`
        : isLowCal
        ? `Yes! At only ${cals} calories per ${servingName}, ${food.name} is a nutrient-dense, low-calorie choice that easily fits into calorie-deficit weight loss plans.`
        : `${food.name} contains ${cals} calories per ${servingName}. When tracking your daily calorie budget, it can be enjoyed as part of a balanced diet for muscle building or energy.`,
    },
    {
      question: `What is a calorie in ${food.name} and how does the body use it?`,
      answer: `A calorie is a unit of measurement for energy. In nutrition, the ${cals} calories in ${servingName} of ${food.name} supply chemical energy that your body uses for basal metabolism, organ function, and daily physical activity.`,
    },
    {
      question: `How much exercise does it take to burn off ${cals} calories from ${food.name}?`,
      answer: `To burn off the ${cals} calories in ${servingName} of ${food.name}, an average adult would need to walk at a moderate pace for about ${walkMinutes} minutes, jog for approximately ${runMinutes} minutes, or cycle for around ${cycleMinutes} minutes.`,
    },
  ];
}
