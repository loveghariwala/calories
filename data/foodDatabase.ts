import { FoodItem, CategoryMeta, FoodCategory } from '@/types/food';
import { searchLiveUSDA, getLiveUSDAFoodById } from '@/lib/usdaApi';

export const CATEGORY_SLUGS: FoodCategory[] = [
  'meats-poultry',
  'seafood',
  'dairy-eggs',
  'fruits',
  'vegetables',
  'grains-breads',
  'legumes-nuts',
  'fast-food-restaurant',
  'snacks-desserts',
  'beverages',
];

const EMOJI_MAP: Record<string, string> = {
  'meats-poultry': '🥩',
  'seafood': '🐟',
  'dairy-eggs': '🥚',
  'fruits': '🍎',
  'vegetables': '🥦',
  'grains-breads': '🍚',
  'legumes-nuts': '🥜',
  'fast-food-restaurant': '🍔',
  'snacks-desserts': '🍫',
  'beverages': '☕',
};

export function getCategoryMeta(slug: string): CategoryMeta {
  const name = slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
    .replace('And', '&');

  return {
    slug: slug as FoodCategory,
    name,
    emoji: EMOJI_MAP[slug] || '🥗',
    description: `Clinical calories, protein density, and macronutrient breakdowns for ${name} from USDA FoodData Central.`,
    seoTitle: `${name} Calories, Protein & Nutrition Guide | CaloriePulse`,
    seoDescription: `Comprehensive calorie counts, macros, and nutrient distributions for ${name}.`,
    bgGradient: 'from-emerald-500/10 to-teal-500/10',
    accentColor: '#10b981',
    popularTags: ['high-protein', 'low-calorie', 'healthy-fats', 'nutrient-dense'],
  };
}

export const getCategoryBySlug = getCategoryMeta;
export const CATEGORIES: CategoryMeta[] = CATEGORY_SLUGS.map(getCategoryMeta);
export const USDA_CATEGORIES = CATEGORIES;

export const CORE_STAPLE_FOODS: FoodItem[] = [
  {
    id: 'chicken-breast',
    usdaId: '171077',
    fdcId: 171077,
    slug: 'chicken-breast',
    name: 'Roasted Chicken Breast (Skinless)',
    brand: 'USDA FoodData Central',
    emoji: '🍗',
    imageUrl: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&auto=format&fit=crop&q=80',
    category: 'meats-poultry',
    categoryName: 'Meats & Poultry',
    description: 'Official USDA FoodData Central profile for skinless roasted chicken breast. Contains 165 kcal, 31g pure protein, 0g carbohydrates, and 3.6g fat per 100g.',
    tags: ['high-protein', 'low-calorie', 'keto', 'low-carb', 'weight-loss', 'meats-poultry'],
    healthScore: 96,
    healthGrade: 'S+',
    glycemicIndex: 'Zero',
    satietyIndex: 'Extreme',
    nutrientsPer100g: {
      calories: 165,
      protein: 31.0,
      carbohydrates: 0.0,
      fat: 3.6,
      fiber: 0.0,
      sugar: 0.0,
      saturatedFat: 1.0,
      cholesterol: 85,
      sodium: 74,
      potassium: 256,
      iron: 1.0,
    },
    servings: [
      { label: '1 Breast Half (172g)', weightGrams: 172, isDefault: true },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
      { label: '1 Cup Chopped (140g)', weightGrams: 140 },
    ],
    relatedSlugs: ['grass-fed-ribeye', 'wild-atlantic-salmon'],
  },
  {
    id: 'eggs-benedict',
    usdaId: '2706450',
    fdcId: 2706450,
    slug: 'eggs-benedict',
    name: 'Eggs Benedict (Eggs Benny with Hollandaise)',
    brand: 'USDA Restaurant & Breakfast Standard',
    emoji: '🍳',
    imageUrl: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&auto=format&fit=crop&q=80',
    category: 'dairy-eggs',
    categoryName: 'Dairy & Eggs',
    description: 'Classic Eggs Benny breakfast: poached eggs on toasted English muffin halves with Canadian bacon and rich butter hollandaise sauce. Contains 280 kcal and 12.5g protein per 100g (approx 560 kcal for a 2-egg serving).',
    tags: ['breakfast', 'high-protein', 'dairy-eggs', 'comfort-food'],
    healthScore: 78,
    healthGrade: 'B',
    glycemicIndex: 'Low',
    satietyIndex: 'High',
    nutrientsPer100g: {
      calories: 280,
      protein: 12.5,
      carbohydrates: 12.0,
      fat: 20.5,
      fiber: 0.8,
      sugar: 1.2,
      saturatedFat: 8.4,
      cholesterol: 245,
      sodium: 580,
      potassium: 195,
      calcium: 65,
      iron: 1.8,
    },
    servings: [
      { label: '1 Full Order (2 Halves, 210g)', weightGrams: 210, isDefault: true },
      { label: '1 Single Half Benedict (105g)', weightGrams: 105 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['poached-eggs', 'whole-wheat-bread'],
  },
  {
    id: 'poached-eggs',
    usdaId: '172183',
    fdcId: 172183,
    slug: 'poached-eggs',
    name: 'Poached Eggs (Fresh Pasture-Raised)',
    brand: 'USDA FoodData Central',
    emoji: '🥚',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&auto=format&fit=crop&q=80',
    category: 'dairy-eggs',
    categoryName: 'Dairy & Eggs',
    description: 'Fresh poached eggs cooked without added oils or butter. Contains 143 kcal, 12.6g bioavailable protein, 0.7g carbs, and 9.5g healthy fats per 100g (approx 72 kcal per large poached egg).',
    tags: ['high-protein', 'low-carb', 'keto', 'breakfast', 'dairy-eggs'],
    healthScore: 94,
    healthGrade: 'S',
    glycemicIndex: 'Zero',
    satietyIndex: 'High',
    nutrientsPer100g: {
      calories: 143,
      protein: 12.6,
      carbohydrates: 0.7,
      fat: 9.5,
      fiber: 0.0,
      sugar: 0.4,
      saturatedFat: 3.1,
      cholesterol: 372,
      sodium: 142,
      potassium: 138,
      calcium: 56,
      iron: 1.7,
    },
    servings: [
      { label: '2 Large Poached Eggs (100g)', weightGrams: 100, isDefault: true },
      { label: '1 Large Poached Egg (50g)', weightGrams: 50 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['eggs-benedict', 'nonfat-greek-yogurt'],
  },
  {
    id: 'whole-wheat-bread',
    usdaId: '172685',
    fdcId: 172685,
    slug: 'whole-wheat-bread',
    name: '100% Whole Wheat Bread',
    brand: 'USDA FoodData Central',
    emoji: '🍞',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80',
    category: 'grains-breads',
    categoryName: 'Grains & Breads',
    description: 'Stoneground 100% whole grain wheat bread. Rich in dietary fiber, B-vitamins, and complex carbohydrates. Contains 247 kcal, 13g protein, 41g carbs, and 7g dietary fiber per 100g.',
    tags: ['high-fiber', 'complex-carbs', 'grains-breads', 'breakfast'],
    healthScore: 89,
    healthGrade: 'A',
    glycemicIndex: 'Medium',
    satietyIndex: 'High',
    nutrientsPer100g: {
      calories: 247,
      protein: 13.0,
      carbohydrates: 41.3,
      fat: 3.4,
      fiber: 7.0,
      sugar: 5.6,
      saturatedFat: 0.7,
      sodium: 455,
      potassium: 250,
      calcium: 161,
      iron: 2.5,
    },
    servings: [
      { label: '1 Slice (38g)', weightGrams: 38, isDefault: true },
      { label: '2 Slices Sandwich (76g)', weightGrams: 76 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['white-bread', 'steel-cut-oats'],
  },
  {
    id: 'white-bread',
    usdaId: '172688',
    fdcId: 172688,
    slug: 'white-bread',
    name: 'Enriched Classic White Bread',
    brand: 'USDA FoodData Central',
    emoji: '🥪',
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&auto=format&fit=crop&q=80',
    category: 'grains-breads',
    categoryName: 'Grains & Breads',
    description: 'Enriched classic white bread. Contains 265 kcal, 9g protein, 49g carbohydrates, and 2.7g fiber per 100g (approx 66 kcal per slice).',
    tags: ['grains-breads', 'breakfast'],
    healthScore: 72,
    healthGrade: 'B',
    glycemicIndex: 'High',
    satietyIndex: 'Moderate',
    nutrientsPer100g: {
      calories: 265,
      protein: 9.0,
      carbohydrates: 49.1,
      fat: 3.2,
      fiber: 2.7,
      sugar: 5.0,
      saturatedFat: 0.7,
      sodium: 491,
      potassium: 115,
      calcium: 260,
      iron: 3.6,
    },
    servings: [
      { label: '1 Slice (25g)', weightGrams: 25, isDefault: true },
      { label: '2 Slices Sandwich (50g)', weightGrams: 50 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['whole-wheat-bread', 'steel-cut-oats'],
  },
  {
    id: 'wild-atlantic-salmon',
    usdaId: '173686',
    fdcId: 173686,
    slug: 'wild-atlantic-salmon',
    name: 'Wild Atlantic Salmon (Baked/Cooked)',
    brand: 'USDA FoodData Central',
    emoji: '🐟',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&auto=format&fit=crop&q=80',
    category: 'seafood',
    categoryName: 'Seafood',
    description: 'Fresh wild-caught Atlantic salmon fillet. Packed with heart-healthy Omega-3 fatty acids and complete protein. Contains 208 kcal, 20.4g protein, and 13.4g healthy fats per 100g.',
    tags: ['high-protein', 'healthy-fats', 'keto', 'low-carb', 'seafood'],
    healthScore: 98,
    healthGrade: 'S+',
    glycemicIndex: 'Zero',
    satietyIndex: 'Extreme',
    nutrientsPer100g: {
      calories: 208,
      protein: 20.4,
      carbohydrates: 0.0,
      fat: 13.4,
      fiber: 0.0,
      sugar: 0.0,
      saturatedFat: 3.1,
      cholesterol: 55,
      sodium: 59,
      potassium: 384,
      vitaminD: 11.0,
    },
    servings: [
      { label: '1 Fillet (154g)', weightGrams: 154, isDefault: true },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
      { label: 'Half Fillet (77g)', weightGrams: 77 },
    ],
    relatedSlugs: ['chicken-breast', 'grass-fed-ribeye'],
  },
  {
    id: 'grass-fed-ribeye',
    usdaId: '170273',
    fdcId: 170273,
    slug: 'grass-fed-ribeye',
    name: 'Grass-Fed Beef Ribeye Steak',
    brand: 'USDA FoodData Central',
    emoji: '🥩',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80',
    category: 'meats-poultry',
    categoryName: 'Meats & Poultry',
    description: 'Broiled grass-fed beef ribeye steak. Loaded with bioavailable heme iron, zinc, and B12. Contains 254 kcal, 24.2g protein, and 17.3g fat per 100g.',
    tags: ['high-protein', 'keto', 'low-carb', 'meats-poultry'],
    healthScore: 91,
    healthGrade: 'S',
    glycemicIndex: 'Zero',
    satietyIndex: 'Extreme',
    nutrientsPer100g: {
      calories: 254,
      protein: 24.2,
      carbohydrates: 0.0,
      fat: 17.3,
      fiber: 0.0,
      sugar: 0.0,
      saturatedFat: 7.1,
      cholesterol: 80,
      sodium: 62,
      potassium: 318,
      iron: 2.8,
    },
    servings: [
      { label: '1 Small Steak (200g)', weightGrams: 200, isDefault: true },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['chicken-breast', 'wild-atlantic-salmon'],
  },
  {
    id: 'nonfat-greek-yogurt',
    usdaId: '170903',
    fdcId: 170903,
    slug: 'nonfat-greek-yogurt',
    name: 'Plain Nonfat Greek Yogurt',
    brand: 'USDA FoodData Central',
    emoji: '🥣',
    imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&auto=format&fit=crop&q=80',
    category: 'dairy-eggs',
    categoryName: 'Dairy & Eggs',
    description: 'Strained plain nonfat Greek yogurt with live probiotic cultures. Contains 59 kcal, 10.2g protein, 3.6g natural lactose carbs, and 0.4g fat per 100g.',
    tags: ['high-protein', 'low-calorie', 'probiotics', 'breakfast', 'dairy-eggs'],
    healthScore: 95,
    healthGrade: 'S+',
    glycemicIndex: 'Low',
    satietyIndex: 'High',
    nutrientsPer100g: {
      calories: 59,
      protein: 10.2,
      carbohydrates: 3.6,
      fat: 0.4,
      fiber: 0.0,
      sugar: 3.2,
      cholesterol: 5,
      sodium: 36,
      potassium: 141,
      calcium: 110,
    },
    servings: [
      { label: '1 Container / Cup (170g)', weightGrams: 170, isDefault: true },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['poached-eggs', 'steel-cut-oats'],
  },
  {
    id: 'steel-cut-oats',
    usdaId: '170688',
    fdcId: 170688,
    slug: 'steel-cut-oats',
    name: 'Whole Grain Steel-Cut Rolled Oats',
    brand: 'USDA FoodData Central',
    emoji: '🌾',
    imageUrl: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=800&auto=format&fit=crop&q=80',
    category: 'grains-breads',
    categoryName: 'Grains & Breads',
    description: '100% whole grain dry rolled oats. High in beta-glucan soluble fiber for cholesterol reduction. Contains 389 kcal, 16.9g protein, 66.3g carbs, and 10.6g fiber per 100g dry.',
    tags: ['high-fiber', 'complex-carbs', 'breakfast', 'grains-breads'],
    healthScore: 93,
    healthGrade: 'S',
    glycemicIndex: 'Low',
    satietyIndex: 'Extreme',
    nutrientsPer100g: {
      calories: 389,
      protein: 16.9,
      carbohydrates: 66.3,
      fat: 6.9,
      fiber: 10.6,
      sugar: 0.0,
      sodium: 2,
      potassium: 429,
      calcium: 54,
      iron: 4.7,
    },
    servings: [
      { label: '1/2 Cup Dry (40g)', weightGrams: 40, isDefault: true },
      { label: '1 Cup Cooked (234g)', weightGrams: 234 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['whole-wheat-bread', 'nonfat-greek-yogurt'],
  },
  {
    id: 'fresh-hass-avocado',
    usdaId: '171705',
    fdcId: 171705,
    slug: 'fresh-hass-avocado',
    name: 'Fresh California Hass Avocado',
    brand: 'USDA FoodData Central',
    emoji: '🥑',
    imageUrl: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=800&auto=format&fit=crop&q=80',
    category: 'fruits',
    categoryName: 'Fruits',
    description: 'Fresh Hass avocado rich in monounsaturated oleic fat and prebiotic fiber. Contains 160 kcal, 2g protein, 8.5g carbs (6.7g fiber), and 14.7g healthy fats per 100g.',
    tags: ['healthy-fats', 'keto', 'high-fiber', 'fruits'],
    healthScore: 96,
    healthGrade: 'S+',
    glycemicIndex: 'Low',
    satietyIndex: 'High',
    nutrientsPer100g: {
      calories: 160,
      protein: 2.0,
      carbohydrates: 8.5,
      fat: 14.7,
      fiber: 6.7,
      sugar: 0.7,
      sodium: 7,
      potassium: 485,
      calcium: 12,
      iron: 0.6,
    },
    servings: [
      { label: '1 Medium Avocado (150g)', weightGrams: 150, isDefault: true },
      { label: '1/2 Medium Avocado (75g)', weightGrams: 75 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['poached-eggs', 'whole-wheat-bread'],
  },
  {
    id: 'mezcal',
    usdaId: '174818',
    fdcId: 174818,
    slug: 'mezcal',
    name: 'Mezcal (100% Agave Artisanal Spirit)',
    brand: 'USDA Agricultural Assays',
    emoji: '🥃',
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop&q=80',
    category: 'beverages',
    categoryName: 'Beverages',
    description: 'Artisanal distilled agave mezcal (80 proof / 40% ABV). Contains 97 kcal per 1.5 oz (44ml) shot with 0g carbohydrates, 0g sugar, 0g fat, and 0g protein. Naturally gluten-free with zero additives.',
    tags: ['keto', 'low-carb', 'zero-sugar', 'beverages', 'spirits', 'gluten-free', 'mezcal'],
    healthScore: 72,
    healthGrade: 'B',
    glycemicIndex: 'Zero',
    satietyIndex: 'Low',
    nutrientsPer100g: {
      calories: 221,
      protein: 0.0,
      carbohydrates: 0.0,
      fat: 0.0,
      fiber: 0.0,
      sugar: 0.0,
      saturatedFat: 0.0,
      sodium: 1,
      potassium: 2,
    },
    servings: [
      { label: '1 Jigger / Shot (1.5 fl oz, 44g)', weightGrams: 44, isDefault: true },
      { label: '1 Standard Pour (2.0 fl oz, 59g)', weightGrams: 59 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['fresh-hass-avocado', 'wild-atlantic-salmon'],
  },
  {
    id: 'seafood-salad',
    usdaId: '174245',
    fdcId: 174245,
    slug: 'seafood-salad',
    name: 'Mediterranean Seafood Salad (Shrimp & Calamari)',
    brand: 'USDA FoodData Central',
    emoji: '🥗',
    imageUrl: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=800&auto=format&fit=crop&q=80',
    category: 'seafood',
    categoryName: 'Seafood',
    description: 'Fresh Mediterranean mixed seafood salad with wild shrimp, squid/calamari, olive oil, and herbs. Rich in lean marine protein and omega-3s. Contains 138 kcal, 14.8g protein, 2.1g carbs, and 7.8g healthy fats per 100g.',
    tags: ['high-protein', 'low-carb', 'keto', 'seafood', 'mediterranean-diet'],
    healthScore: 95,
    healthGrade: 'S+',
    glycemicIndex: 'Low',
    satietyIndex: 'High',
    nutrientsPer100g: {
      calories: 138,
      protein: 14.8,
      carbohydrates: 2.1,
      fat: 7.8,
      fiber: 0.4,
      sugar: 0.8,
      saturatedFat: 1.2,
      cholesterol: 110,
      sodium: 380,
      potassium: 220,
      calcium: 45,
      iron: 1.4,
    },
    servings: [
      { label: '1 Cup Bowl (200g)', weightGrams: 200, isDefault: true },
      { label: '1 Serving (150g)', weightGrams: 150 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['wild-atlantic-salmon', 'chicken-breast'],
  },
  {
    id: 'fast-food-cheeseburger',
    usdaId: '170720',
    fdcId: 170720,
    slug: 'fast-food-cheeseburger',
    name: 'Fast Food Single Cheeseburger',
    brand: 'USDA FoodData Central',
    emoji: '🍔',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
    category: 'fast-food-restaurant',
    categoryName: 'Fast Food & Restaurant',
    description: 'Classic single patty fast food cheeseburger with bun, American cheese, ketchup, mustard, and pickles. Contains 303 kcal, 15.6g protein, 30.3g carbs, and 13.5g fat per 100g (approx 340 kcal per sandwich).',
    tags: ['fast-food-restaurant', 'high-protein', 'comfort-food', 'cheat-meal'],
    healthScore: 68,
    healthGrade: 'C',
    glycemicIndex: 'Medium',
    satietyIndex: 'Moderate',
    nutrientsPer100g: {
      calories: 303,
      protein: 15.6,
      carbohydrates: 30.3,
      fat: 13.5,
      fiber: 1.5,
      sugar: 5.8,
      saturatedFat: 5.6,
      cholesterol: 45,
      sodium: 680,
      potassium: 230,
      calcium: 150,
      iron: 2.8,
    },
    servings: [
      { label: '1 Cheeseburger (115g)', weightGrams: 115, isDefault: true },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['fast-food-french-fries', 'grass-fed-ribeye'],
  },
  {
    id: 'fast-food-french-fries',
    usdaId: '170725',
    fdcId: 170725,
    slug: 'fast-food-french-fries',
    name: 'Fast Food Crispy French Fries',
    brand: 'USDA FoodData Central',
    emoji: '🍟',
    imageUrl: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=800&auto=format&fit=crop&q=80',
    category: 'fast-food-restaurant',
    categoryName: 'Fast Food & Restaurant',
    description: 'Crispy golden fast food French fries fried in vegetable oil and salted. Contains 312 kcal, 3.4g protein, 41.4g carbohydrates, and 15.0g fat per 100g (approx 365 kcal for a medium order).',
    tags: ['fast-food-restaurant', 'high-carb', 'vegan', 'comfort-food'],
    healthScore: 58,
    healthGrade: 'D',
    glycemicIndex: 'High',
    satietyIndex: 'Moderate',
    nutrientsPer100g: {
      calories: 312,
      protein: 3.4,
      carbohydrates: 41.4,
      fat: 15.0,
      fiber: 3.8,
      sugar: 0.3,
      saturatedFat: 2.3,
      sodium: 520,
      potassium: 579,
    },
    servings: [
      { label: '1 Medium Order (117g)', weightGrams: 117, isDefault: true },
      { label: '1 Small Order (71g)', weightGrams: 71 },
      { label: '1 Large Order (154g)', weightGrams: 154 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['fast-food-cheeseburger', 'whole-wheat-bread'],
  },
  {
    id: 'creamy-peanut-butter',
    usdaId: '174266',
    fdcId: 174266,
    slug: 'creamy-peanut-butter',
    name: 'Natural Creamy Peanut Butter',
    brand: 'USDA FoodData Central',
    emoji: '🥜',
    imageUrl: 'https://images.unsplash.com/photo-1588701046544-bb95b3f1f0d0?w=800&auto=format&fit=crop&q=80',
    category: 'legumes-nuts',
    categoryName: 'Legumes & Nuts',
    description: 'Natural smooth peanut butter made from roasted peanuts. High in monounsaturated fats, vitamin E, and plant protein. Contains 588 kcal, 25g protein, 20g carbs (6g fiber), and 50g healthy fats per 100g.',
    tags: ['high-protein', 'healthy-fats', 'keto', 'vegan', 'legumes-nuts'],
    healthScore: 92,
    healthGrade: 'S',
    glycemicIndex: 'Low',
    satietyIndex: 'Extreme',
    nutrientsPer100g: {
      calories: 588,
      protein: 25.1,
      carbohydrates: 20.0,
      fat: 50.4,
      fiber: 6.0,
      sugar: 9.2,
      saturatedFat: 10.2,
      sodium: 429,
      potassium: 649,
      calcium: 43,
      iron: 1.9,
    },
    servings: [
      { label: '2 Tbsp (32g)', weightGrams: 32, isDefault: true },
      { label: '1 Tbsp (16g)', weightGrams: 16 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['raw-almonds', 'whole-wheat-bread'],
  },
  {
    id: 'raw-almonds',
    usdaId: '170567',
    fdcId: 170567,
    slug: 'raw-almonds',
    name: 'Whole Raw California Almonds',
    brand: 'USDA FoodData Central',
    emoji: '🌰',
    imageUrl: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=800&auto=format&fit=crop&q=80',
    category: 'legumes-nuts',
    categoryName: 'Legumes & Nuts',
    description: 'Raw whole unblanched California almonds. Packed with magnesium, antioxidant vitamin E, and prebiotic fiber. Contains 579 kcal, 21.2g protein, 21.6g carbs (12.5g fiber), and 49.9g heart-healthy fats per 100g.',
    tags: ['healthy-fats', 'high-fiber', 'high-protein', 'keto', 'vegan', 'legumes-nuts'],
    healthScore: 97,
    healthGrade: 'S+',
    glycemicIndex: 'Low',
    satietyIndex: 'Extreme',
    nutrientsPer100g: {
      calories: 579,
      protein: 21.2,
      carbohydrates: 21.6,
      fat: 49.9,
      fiber: 12.5,
      sugar: 4.4,
      saturatedFat: 3.8,
      sodium: 1,
      potassium: 733,
      calcium: 269,
      iron: 3.7,
    },
    servings: [
      { label: '1 Ounce / 23 Almonds (28g)', weightGrams: 28, isDefault: true },
      { label: '1/4 Cup (36g)', weightGrams: 36 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['creamy-peanut-butter', 'steel-cut-oats'],
  },
  {
    id: 'fresh-banana',
    usdaId: '173944',
    fdcId: 173944,
    slug: 'fresh-banana',
    name: 'Fresh Ripe Yellow Banana',
    brand: 'USDA FoodData Central',
    emoji: '🍌',
    imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&auto=format&fit=crop&q=80',
    category: 'fruits',
    categoryName: 'Fruits',
    description: 'Fresh ripe medium Cavendish banana. Excellent pre-workout energy source rich in potassium and vitamin B6. Contains 89 kcal, 1.1g protein, 22.8g carbohydrates, and 2.6g dietary fiber per 100g.',
    tags: ['complex-carbs', 'pre-workout', 'vegan', 'fruits'],
    healthScore: 91,
    healthGrade: 'S',
    glycemicIndex: 'Medium',
    satietyIndex: 'Moderate',
    nutrientsPer100g: {
      calories: 89,
      protein: 1.1,
      carbohydrates: 22.8,
      fat: 0.3,
      fiber: 2.6,
      sugar: 12.2,
      sodium: 1,
      potassium: 358,
      calcium: 5,
      iron: 0.3,
    },
    servings: [
      { label: '1 Medium Banana (118g)', weightGrams: 118, isDefault: true },
      { label: '1 Large Banana (136g)', weightGrams: 136 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['fresh-hass-avocado', 'steel-cut-oats'],
  },
  {
    id: 'extra-virgin-olive-oil',
    usdaId: '171413',
    fdcId: 171413,
    slug: 'extra-virgin-olive-oil',
    name: 'Extra Virgin Olive Oil (Cold Pressed)',
    brand: 'USDA FoodData Central',
    emoji: '🫒',
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&auto=format&fit=crop&q=80',
    category: 'vegetables',
    categoryName: 'Vegetables',
    description: 'Cold-pressed extra virgin Mediterranean olive oil rich in oleocanthal and monounsaturated oleic acid. 100% pure heart-healthy fat containing 884 kcal and 100g lipids per 100g (approx 119 kcal per tablespoon).',
    tags: ['healthy-fats', 'anti-inflammatory', 'keto', 'mediterranean-diet'],
    healthScore: 98,
    healthGrade: 'S+',
    glycemicIndex: 'Zero',
    satietyIndex: 'High',
    nutrientsPer100g: {
      calories: 884,
      protein: 0.0,
      carbohydrates: 0.0,
      fat: 100.0,
      fiber: 0.0,
      sugar: 0.0,
      saturatedFat: 13.8,
      sodium: 2,
      potassium: 1,
    },
    servings: [
      { label: '1 Tablespoon (14g)', weightGrams: 14, isDefault: true },
      { label: '1 Teaspoon (4.5g)', weightGrams: 4.5 },
      { label: '100 Grams (Laboratory Standard)', weightGrams: 100 },
    ],
    relatedSlugs: ['fresh-hass-avocado', 'wild-atlantic-salmon'],
  },
];

const dynamicFoodCache: Map<string, FoodItem> = new Map();

// Common search aliases for high-volume GSC queries
const ALIAS_MAP: Record<string, string> = {
  'hass-avocado': 'fresh-hass-avocado',
  'avocado': 'fresh-hass-avocado',
  'banana': 'fresh-banana',
  'almonds': 'raw-almonds',
  'peanut-butter': 'creamy-peanut-butter',
  'cheeseburger': 'fast-food-cheeseburger',
  'french-fries': 'fast-food-french-fries',
  'olive-oil': 'extra-virgin-olive-oil',
};

// Initialize cache with staple foods immediately
CORE_STAPLE_FOODS.forEach((food) => {
  dynamicFoodCache.set(food.slug, food);
  dynamicFoodCache.set(food.id, food);
  if (food.usdaId) {
    dynamicFoodCache.set(`usda-${food.usdaId}`, food);
    dynamicFoodCache.set(`usda-${food.usdaId}-${food.slug}`, food);
  }
});

// Map search aliases
Object.entries(ALIAS_MAP).forEach(([alias, targetSlug]) => {
  const targetFood = dynamicFoodCache.get(targetSlug);
  if (targetFood) {
    dynamicFoodCache.set(alias, targetFood);
  }
});

export function registerDynamicFood(food: FoodItem) {
  dynamicFoodCache.set(food.slug, food);
  dynamicFoodCache.set(food.id, food);
  if (food.usdaId) {
    dynamicFoodCache.set(`usda-${food.usdaId}`, food);
  }
}

export function getAllFoods(): FoodItem[] {
  const seen = new Set<string>();
  const unique: FoodItem[] = [];
  for (const food of dynamicFoodCache.values()) {
    if (food && food.id && !seen.has(food.id)) {
      seen.add(food.id);
      unique.push(food);
    }
  }
  return unique;
}

export function getFoodBySlug(slug: string): FoodItem | undefined {
  if (!slug) return undefined;
  if (dynamicFoodCache.has(slug)) return dynamicFoodCache.get(slug);

  // Fallback fuzzy match for usda prefix variations
  for (const [key, food] of dynamicFoodCache.entries()) {
    if (key === slug || food.slug === slug || food.id === slug) {
      return food;
    }
    if (slug.includes(food.slug) || (food.usdaId && slug.includes(food.usdaId))) {
      return food;
    }
  }
  return undefined;
}

export function getFoodsByCategory(categorySlug: string): FoodItem[] {
  return getAllFoods().filter((f) => f.category === categorySlug);
}

export function getRelatedFoods(food: FoodItem, limit: number = 4): FoodItem[] {
  const relSlugs = food.relatedSlugs || [];
  const seenIds = new Set<string>([food.id]);
  const result: FoodItem[] = [];

  for (const s of relSlugs) {
    const f = getFoodBySlug(s);
    if (f && !seenIds.has(f.id)) {
      seenIds.add(f.id);
      result.push(f);
    }
  }

  const all = getAllFoods();
  for (const f of all) {
    if (f.category === food.category && !seenIds.has(f.id)) {
      seenIds.add(f.id);
      result.push(f);
      if (result.length >= limit) break;
    }
  }

  return result.slice(0, limit);
}

export function getTopComparisonPairs(): { food1: FoodItem; food2: FoodItem; slug: string }[] {
  const predefinedPairs = [
    { s1: 'chicken-breast', s2: 'wild-atlantic-salmon' },
    { s1: 'eggs-benedict', s2: 'poached-eggs' },
    { s1: 'whole-wheat-bread', s2: 'white-bread' },
    { s1: 'nonfat-greek-yogurt', s2: 'steel-cut-oats' },
    { s1: 'grass-fed-ribeye', s2: 'chicken-breast' },
    { s1: 'fresh-hass-avocado', s2: 'poached-eggs' },
    { s1: 'seafood-salad', s2: 'wild-atlantic-salmon' },
    { s1: 'creamy-peanut-butter', s2: 'raw-almonds' },
    { s1: 'fast-food-cheeseburger', s2: 'fast-food-french-fries' },
    { s1: 'fresh-banana', s2: 'fresh-hass-avocado' },
    { s1: 'extra-virgin-olive-oil', s2: 'fresh-hass-avocado' },
  ];

  const pairs: { food1: FoodItem; food2: FoodItem; slug: string }[] = [];

  for (const p of predefinedPairs) {
    const f1 = getFoodBySlug(p.s1);
    const f2 = getFoodBySlug(p.s2);
    if (f1 && f2) {
      pairs.push({
        food1: f1,
        food2: f2,
        slug: `${f1.slug}-vs-${f2.slug}`,
      });
    }
  }

  return pairs;
}
