import { Metadata } from 'next';
import Link from 'next/link';
import { NutritionCalculators } from '@/components/NutritionCalculators';
import { MealBuilderDock } from '@/components/MealBuilderDock';
import { generateFaqJsonLd, generateBreadcrumbJsonLd, getCanonicalUrl, SITE_URL, SITE_NAME } from '@/lib/seo';
import {
  Award,
  ChevronRight,
  Flame,
  Zap,
  Scale,
  Activity,
  BookOpen,
  CheckCircle2,
  Calculator as CalcIcon,
  Info,
  Percent,
  AlertTriangle,
  ArrowRight,
  Clock,
  Target,
  Heart,
} from 'lucide-react';

interface WeightLossCalculatorPageProps {
  searchParams: Promise<{
    goal?: string;
    calories?: string;
    target?: string;
    cage?: string;
    ckg?: string;
    cpound?: string;
  }>;
}

export async function generateMetadata({ searchParams }: WeightLossCalculatorPageProps): Promise<Metadata> {
  const { goal, calories, target } = await searchParams;

  let title = 'Weight Loss Calculator \u2013 Daily Calories & Goal Weight';
  let description =
    'Use our free weight loss calculator to estimate your daily calorie needs, calorie deficit, and time to reach your goal weight. Based on Mifflin-St Jeor, Harris-Benedict & Katch-McArdle formulas.';

  if (calories) {
    title = `${calories} Calorie Meal & Deficit Calculator`;
    description = `Calculate how to eat ${calories} calories a day for fat loss or muscle gain. Exact macro breakdowns, protein targets, and TDEE calorie deficit.`;
  } else if (goal === 'weight-loss' || target === 'deficit') {
    title = 'Calorie Deficit Calculator for Weight Loss';
    description = 'Calculate your personalized calorie deficit for safe fat loss. Determine exact calories to eat each day based on clinical equations.';
  } else if (goal === 'muscle-gain' || target === 'surplus') {
    title = 'Calorie Surplus & Muscle Gain Calculator';
    description = 'Calculate your calorie surplus and daily protein requirements for lean muscle building without excess fat gain.';
  }

  const canonical = getCanonicalUrl('/weight-loss-calculator');

  return {
    title,
    description,
    keywords: [
      'weight loss calculator',
      'calorie calculator for weight loss',
      'calorie deficit calculator',
      'how many calories should i eat',
      'calories to lose weight',
      'daily calorie needs',
      'tdee calculator',
      'bmr calculator',
      'maintenance calories',
      'weight loss calories',
      'calorie deficit',
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}

export default async function WeightLossCalculatorPage({ searchParams }: WeightLossCalculatorPageProps) {
  const calculatorFaqs = [
    {
      question: 'How many calories should I eat to lose weight?',
      answer: 'To lose weight, you need to eat fewer calories than your body burns. A moderate calorie deficit of 300\u2013500 calories below your Total Daily Energy Expenditure (TDEE) is recommended for safe, sustainable weight loss of approximately 0.5\u20131 lb (0.25\u20130.5 kg) per week.',
    },
    {
      question: 'What is a calorie deficit?',
      answer: 'A calorie deficit occurs when you consume fewer calories than your body expends. For example, if your TDEE is 2,200 calories and you eat 1,800 calories, you have a 400-calorie deficit. Over time, this deficit forces your body to use stored body fat for energy, resulting in weight loss.',
    },
    {
      question: 'What is BMR and how is it different from TDEE?',
      answer: 'BMR (Basal Metabolic Rate) is the number of calories your body burns at complete rest to maintain basic life functions like breathing and circulation. TDEE (Total Daily Energy Expenditure) is your BMR plus all additional calories burned through daily activity and exercise. TDEE is the more useful number for weight loss planning.',
    },
    {
      question: 'How is TDEE calculated?',
      answer: 'TDEE is calculated by multiplying your BMR by a physical activity multiplier: Sedentary (×1.2), Lightly Active (×1.375), Moderately Active (×1.55), Very Active (×1.725), or Extra Active (×1.9). Our calculator uses the Mifflin-St Jeor equation, which is considered the most accurate BMR formula for most adults.',
    },
    {
      question: 'How long does it take to lose weight?',
      answer: 'The rate of weight loss depends on your calorie deficit. A deficit of 500 calories per day results in approximately 1 lb (0.45 kg) of fat loss per week, since 1 lb of body fat contains about 3,500 calories. A 10 lb weight loss would take approximately 10 weeks at this rate.',
    },
    {
      question: 'Can a calorie calculator predict exact weight loss?',
      answer: 'No calculator can predict exact weight loss because individual metabolism varies based on genetics, hormones, sleep quality, stress levels, medication, and metabolic adaptation. Our estimates are based on widely accepted clinical formulas and should be used as a starting point, not an absolute guarantee.',
    },
    {
      question: 'What is Zig-Zag Calorie Cycling?',
      answer: 'Zig-zag calorie cycling alternates higher-calorie days with lower-calorie deficit days while keeping your total weekly calorie deficit constant. This approach can help prevent metabolic adaptation, reduce diet fatigue, and accommodate social events.',
    },
    {
      question: 'How many calories should I eat per day?',
      answer: 'The average daily calorie need is approximately 2,000 kcal for women and 2,500 kcal for men, but this varies significantly based on age, weight, height, and activity level. Use our calculator above to find your personalized daily calorie target for weight loss, maintenance, or muscle gain.',
    },
  ];

  const faqSchema = generateFaqJsonLd(calculatorFaqs, '/weight-loss-calculator');
  const breadcrumbSchema = generateBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Weight Loss Calculator', url: '/weight-loss-calculator' },
  ]);

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${getCanonicalUrl('/weight-loss-calculator')}#app`,
    name: 'CaloriePuls Weight Loss Calculator',
    url: getCanonicalUrl('/weight-loss-calculator'),
    applicationCategory: 'HealthApplication',
    operatingSystem: 'All',
    description: 'Free weight loss calculator to estimate daily calorie needs, calorie deficit, TDEE, BMR, macros, and zig-zag calorie cycling for safe weight loss.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${getCanonicalUrl('/weight-loss-calculator')}#article`,
    headline: 'Weight Loss Calculator \u2013 Calculate Daily Calories & Calorie Deficit',
    description: 'Free weight loss calculator to estimate daily calorie needs, calorie deficit, TDEE, and macros for safe, sustainable weight loss.',
    datePublished: '2026-01-15T00:00:00Z',
    dateModified: '2026-08-31T00:00:00Z',
    author: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: `${SITE_NAME} Editorial Team`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': getCanonicalUrl('/weight-loss-calculator'),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 pb-28 space-y-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-sans text-[#786C62]">
          <Link href="/" className="hover:text-[#181513] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#C4552D] font-semibold">Weight Loss Calculator</span>
        </nav>

        {/* Hero Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gold-seal text-xs font-sans font-semibold shadow-2xs">
            <Award className="w-3.5 h-3.5 text-[#C9822B]" />
            <span>FREE CLINICAL METABOLIC CALCULATOR</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#181513] tracking-tight leading-[1.15]">
            Weight Loss <span className="text-[#C4552D] italic font-normal">Calculator</span>
          </h1>

          <p className="text-base sm:text-lg text-[#786C62] font-sans leading-relaxed max-w-2xl mx-auto">
            Estimate your daily calorie needs, calorie deficit, and time to reach your goal weight. Our calculator uses clinically validated formulas including Mifflin-St Jeor, Harris-Benedict, and Katch-McArdle.
          </p>
        </div>

        {/* The Calculator Suite */}
        <NutritionCalculators />

        {/* Health Disclaimer */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-800 leading-relaxed">
            <strong>Important:</strong> This calculator provides estimates based on established metabolic formulas. Individual results vary based on genetics, hormones, health conditions, and lifestyle factors. These results are <strong>not medical advice</strong>. Consult a healthcare professional before making significant changes to your diet or exercise routine.
          </div>
        </div>

        {/* ================================================================ */}
        {/* SEO CONTENT SECTIONS — Comprehensive weight loss calculator guide */}
        {/* ================================================================ */}

        {/* How the Weight Loss Calculator Works */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div>
            <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#C4552D]">
              Methodology
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513] mt-0.5">
              How the Weight Loss Calculator Works
            </h2>
          </div>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>
              Our weight loss calculator estimates how many calories you need to eat each day to lose weight at a safe, sustainable rate. It works in three steps:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-2">
                <div className="w-8 h-8 rounded-xl bg-[#181513] text-white flex items-center justify-center font-bold font-serif text-sm">1</div>
                <h3 className="font-serif font-bold text-base text-[#181513]">Calculate Your BMR</h3>
                <p className="text-xs text-[#786C62] leading-relaxed">
                  Your Basal Metabolic Rate (BMR) is the number of calories your body burns at complete rest. We calculate this using your age, weight, height, and biological sex.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-2">
                <div className="w-8 h-8 rounded-xl bg-[#181513] text-white flex items-center justify-center font-bold font-serif text-sm">2</div>
                <h3 className="font-serif font-bold text-base text-[#181513]">Estimate Your TDEE</h3>
                <p className="text-xs text-[#786C62] leading-relaxed">
                  Your Total Daily Energy Expenditure (TDEE) is calculated by multiplying your BMR by an activity level multiplier that accounts for your daily movement and exercise habits.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-2">
                <div className="w-8 h-8 rounded-xl bg-[#181513] text-white flex items-center justify-center font-bold font-serif text-sm">3</div>
                <h3 className="font-serif font-bold text-base text-[#181513]">Apply a Calorie Deficit</h3>
                <p className="text-xs text-[#786C62] leading-relaxed">
                  To lose weight, we subtract 300\u2013500 calories from your TDEE to create a safe calorie deficit. This results in gradual fat loss while preserving muscle mass and energy levels.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How Many Calories Should I Eat to Lose Weight? */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div>
            <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#3B5842]">
              Daily Calorie Targets
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513] mt-0.5">
              How Many Calories Should I Eat to Lose Weight?
            </h2>
          </div>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>
              The number of calories you should eat to lose weight depends on your individual metabolic rate and activity level. As a general guideline:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#EBF2EC] border border-[#C5D9C8] space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#3B5842]">Moderate Weight Loss</div>
                <div className="text-xl font-serif font-bold text-[#181513]">300\u2013500 kcal deficit / day</div>
                <p className="text-xs text-[#3B5842]">Results in approximately 0.5\u20131 lb (0.25\u20130.5 kg) of weight loss per week. Recommended for sustainable, long-term results.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FDF2EE] border border-[#F2C5B3] space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#C4552D]">Aggressive Weight Loss</div>
                <div className="text-xl font-serif font-bold text-[#181513]">500\u20131,000 kcal deficit / day</div>
                <p className="text-xs text-[#C4552D]">Results in approximately 1\u20132 lbs per week. Higher risk of muscle loss and metabolic adaptation. Should be monitored carefully.</p>
              </div>
            </div>
            <p>
              <strong>Important:</strong> Daily calorie intake should generally not fall below 1,200 kcal for women or 1,500 kcal for men without medical supervision. Use the <Link href="#calculator" className="text-[#C4552D] font-semibold hover:underline">calculator above</Link> to find your personalized daily calorie target.
            </p>
          </div>
        </section>

        {/* What Is a Calorie Deficit? */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            What Is a Calorie Deficit?
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>
              A <strong>calorie deficit</strong> is the difference between the calories your body burns (your TDEE) and the calories you consume through food and drinks. When you consistently eat fewer calories than you burn, your body draws on stored energy (primarily body fat) to make up the difference, leading to weight loss.
            </p>
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9]">
              <div className="font-mono text-sm text-[#181513] font-bold text-center">
                Calorie Deficit = TDEE \u2212 Calories Consumed
              </div>
              <p className="text-xs text-[#786C62] text-center mt-2">
                Example: If your TDEE is 2,200 kcal and you eat 1,800 kcal, your deficit is 400 kcal/day
              </p>
            </div>
            <p>
              Since approximately 3,500 calories equals 1 pound (0.45 kg) of body fat, a daily deficit of 500 calories theoretically results in about 1 pound of weight loss per week. Learn more in our complete guide to <Link href="/what-is-calorie-deficit" className="text-[#C4552D] font-semibold hover:underline">understanding calorie deficits</Link>.
            </p>
          </div>
        </section>

        {/* BMR vs TDEE */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            BMR vs TDEE: What&apos;s the Difference?
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>
              Understanding the difference between BMR and TDEE is essential for accurate weight loss planning:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-[#FDF2EE] text-[#C4552D] flex items-center justify-center">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#181513]">BMR (Basal Metabolic Rate)</h3>
                <p className="text-xs text-[#786C62] leading-relaxed">
                  The minimum calories your body needs at <strong>complete rest</strong> to sustain vital functions: breathing, circulation, cell production, and brain activity. BMR typically accounts for 60\u201370% of your total daily calorie burn.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-[#EBF2EC] text-[#3B5842] flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#181513]">TDEE (Total Daily Energy Expenditure)</h3>
                <p className="text-xs text-[#786C62] leading-relaxed">
                  Your <strong>total calories burned in a day</strong>, including BMR + daily movement (NEAT) + exercise (EAT) + digestion (TEF). TDEE is the number you should base your weight loss calorie target on.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Weight Loss Calculator Formulas */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <CalcIcon className="w-4 h-4 text-[#C4552D]" />
              <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#C4552D]">
                Clinical Formulas
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
              How We Calculate Your Daily Calories
            </h2>
            <p className="text-xs sm:text-sm text-[#786C62] mt-1 max-w-2xl">
              Our weight loss calculator supports three peer-reviewed BMR equations. The Mifflin-St Jeor equation is the default, as it is recommended by the Academy of Nutrition and Dietetics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Mifflin-St Jeor */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#C4552D] uppercase tracking-wider">Clinical Standard</span>
                <span className="text-[10px] bg-[#FDF2EE] text-[#C4552D] px-2 py-0.5 rounded-full font-bold">Most Accurate</span>
              </div>
              <h3 className="font-serif font-bold text-base text-[#181513]">Mifflin-St Jeor Equation</h3>
              <p className="text-xs text-[#786C62] leading-relaxed">
                Formulated in 1990; proven to predict BMR within 10% of indirect calorimetry for healthy adults.
              </p>
              <div className="p-3 rounded-xl bg-white border border-[#EAE3D9] font-mono text-[11px] text-[#181513] space-y-1.5">
                <p><strong>Men:</strong> 10W + 6.25H - 5A + 5</p>
                <p><strong>Women:</strong> 10W + 6.25H - 5A - 161</p>
                <span className="text-[9px] text-[#786C62] block pt-1">W = kg, H = cm, A = age in years</span>
              </div>
            </div>

            {/* Revised Harris-Benedict */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#C9822B] uppercase tracking-wider">Historical Standard</span>
                <span className="text-[10px] bg-[#FBF4E8] text-[#C9822B] px-2 py-0.5 rounded-full font-bold">Revised 1984</span>
              </div>
              <h3 className="font-serif font-bold text-base text-[#181513]">Harris-Benedict Equation</h3>
              <p className="text-xs text-[#786C62] leading-relaxed">
                Revised by Roza &amp; Shizgal in 1984; established for broad metabolic clinical assessments.
              </p>
              <div className="p-3 rounded-xl bg-white border border-[#EAE3D9] font-mono text-[10px] text-[#181513] space-y-1.5">
                <p><strong>Men:</strong> 88.36 + 13.4W + 4.8H - 5.68A</p>
                <p><strong>Women:</strong> 447.6 + 9.25W + 3.1H - 4.33A</p>
                <span className="text-[9px] text-[#786C62] block pt-1">W = kg, H = cm, A = age in years</span>
              </div>
            </div>

            {/* Katch-McArdle */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#3B5842] uppercase tracking-wider">Body Composition</span>
                <span className="text-[10px] bg-[#EBF2EC] text-[#3B5842] px-2 py-0.5 rounded-full font-bold">LBM Based</span>
              </div>
              <h3 className="font-serif font-bold text-base text-[#181513]">Katch-McArdle Formula</h3>
              <p className="text-xs text-[#786C62] leading-relaxed">
                Calculates BMR based strictly on Lean Body Mass (LBM), ideal for lean athletes and bodybuilders.
              </p>
              <div className="p-3 rounded-xl bg-white border border-[#EAE3D9] font-mono text-[11px] text-[#181513] space-y-1.5">
                <p><strong>BMR =</strong> 370 + (21.6 \u00d7 LBM)</p>
                <p><strong>LBM =</strong> Weight \u00d7 (1 - BodyFat%)</p>
                <span className="text-[9px] text-[#786C62] block pt-1">LBM = Lean Body Mass in kg</span>
              </div>
            </div>
          </div>
        </section>

        {/* Example Weight Loss Calculation */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            Example Weight Loss Calculation
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>Here is a worked example for a 30-year-old woman who weighs 70 kg (154 lbs), is 165 cm (5\u20195\u2033) tall, and exercises moderately (3\u20134 days per week):</p>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EAE3D9]">
                <div className="text-xs font-bold uppercase text-[#C4552D] tracking-wider mb-1">Step 1: BMR (Mifflin-St Jeor)</div>
                <div className="font-mono text-xs text-[#181513]">
                  BMR = (10 \u00d7 70) + (6.25 \u00d7 165) - (5 \u00d7 30) - 161 = <strong>1,370 kcal/day</strong>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EAE3D9]">
                <div className="text-xs font-bold uppercase text-[#3B5842] tracking-wider mb-1">Step 2: TDEE</div>
                <div className="font-mono text-xs text-[#181513]">
                  TDEE = 1,370 \u00d7 1.55 (moderately active) = <strong>2,124 kcal/day</strong>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EAE3D9]">
                <div className="text-xs font-bold uppercase text-[#C9822B] tracking-wider mb-1">Step 3: Calorie Deficit Target</div>
                <div className="font-mono text-xs text-[#181513]">
                  Weight loss target = 2,124 - 500 = <strong>1,624 kcal/day</strong>
                </div>
                <div className="text-xs text-[#786C62] mt-1">
                  Estimated weight loss: ~1 lb (0.45 kg) per week
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How Long Does It Take to Lose Weight? */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-[#C9822B]" />
            <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#C9822B]">
              Weight Loss Timeline
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            How Long Does It Take to Lose Weight?
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>
              The timeline for weight loss depends on the size of your calorie deficit and your starting weight. Here are general estimates based on a consistent daily deficit:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#EAE3D9] bg-[#FAF8F5]">
                    <th className="p-3.5 font-bold text-[#181513]">Daily Deficit</th>
                    <th className="p-3.5 font-bold text-[#181513]">Weekly Loss</th>
                    <th className="p-3.5 font-bold text-[#181513]">Time to Lose 5 kg (11 lbs)</th>
                    <th className="p-3.5 font-bold text-[#181513]">Time to Lose 10 kg (22 lbs)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE3D9] text-[#2A2421]">
                  <tr className="hover:bg-[#FAF8F5]/80 transition-colors">
                    <td className="p-3.5 font-bold">250 kcal</td>
                    <td className="p-3.5">~0.25 kg (0.5 lb)</td>
                    <td className="p-3.5">~20 weeks</td>
                    <td className="p-3.5">~40 weeks</td>
                  </tr>
                  <tr className="hover:bg-[#FAF8F5]/80 transition-colors bg-[#FAF8F5]/30">
                    <td className="p-3.5 font-bold text-[#3B5842]">500 kcal</td>
                    <td className="p-3.5 font-bold text-[#3B5842]">~0.5 kg (1 lb)</td>
                    <td className="p-3.5">~10 weeks</td>
                    <td className="p-3.5">~20 weeks</td>
                  </tr>
                  <tr className="hover:bg-[#FAF8F5]/80 transition-colors">
                    <td className="p-3.5 font-bold text-[#C4552D]">750 kcal</td>
                    <td className="p-3.5">~0.75 kg (1.5 lbs)</td>
                    <td className="p-3.5">~7 weeks</td>
                    <td className="p-3.5">~14 weeks</td>
                  </tr>
                  <tr className="hover:bg-[#FAF8F5]/80 transition-colors bg-[#FAF8F5]/30">
                    <td className="p-3.5 font-bold text-[#C4552D]">1,000 kcal</td>
                    <td className="p-3.5">~1 kg (2.2 lbs)</td>
                    <td className="p-3.5">~5 weeks</td>
                    <td className="p-3.5">~10 weeks</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#786C62]">
              <strong>Note:</strong> These are estimates. Actual weight loss may be faster initially (due to water weight) and slower over time due to metabolic adaptation. Deficits above 500 kcal/day should be approached cautiously and ideally supervised by a healthcare professional.
            </p>
          </div>
        </section>

        {/* Is This Calculator Accurate? */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            Is the Weight Loss Calculator Accurate?
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>
              Our calculator uses the <strong>Mifflin-St Jeor equation</strong>, which research has shown to predict BMR within approximately 10% of measured values for most healthy adults. However, all calorie calculators are estimates because they cannot account for:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
                <span><strong>Metabolic adaptation</strong> \u2014 your metabolism can slow as you lose weight</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
                <span><strong>Hormonal variations</strong> \u2014 thyroid function, cortisol, and reproductive hormones affect metabolism</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
                <span><strong>Body composition</strong> \u2014 muscle mass burns more calories than fat tissue at rest</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
                <span><strong>Individual genetics</strong> \u2014 metabolic rates vary between people with identical stats</span>
              </li>
            </ul>
            <p>
              For the most accurate results, use this calculator as a <strong>starting point</strong>, track your actual weight changes over 2\u20134 weeks, and adjust your calorie target based on real-world results.
            </p>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-8">
          <div>
            <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#C4552D]">
              People Also Ask
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513] mt-0.5">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {calculatorFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-2">
                <h3 className="font-serif font-bold text-base text-[#181513]">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-[#786C62] leading-relaxed font-sans">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Calculators */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            Related Calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/what-is-calorie-deficit"
              className="editorial-card rounded-2xl p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FDF2EE] text-[#C4552D] flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">Calorie Deficit Guide</div>
                <div className="text-xs text-[#786C62]">Learn how calorie deficits work</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto group-hover:text-[#C4552D] transition-colors" />
            </Link>

            <Link
              href="/what-is-a-calorie"
              className="editorial-card rounded-2xl p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FBF4E8] text-[#C9822B] flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">What Is a Calorie?</div>
                <div className="text-xs text-[#786C62]">Calorie definition & kcal meaning</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto group-hover:text-[#C4552D] transition-colors" />
            </Link>

            <Link
              href="/what-is-kcal"
              className="editorial-card rounded-2xl p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#3B5842] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">What Is kcal?</div>
                <div className="text-xs text-[#786C62]">Kilocalories vs calories explained</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto group-hover:text-[#C4552D] transition-colors" />
            </Link>

            <Link
              href="/low-calorie-meals"
              className="editorial-card rounded-2xl p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#EAE3D9] text-[#786C62] flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">Low Calorie Meals</div>
                <div className="text-xs text-[#786C62]">Meal ideas for weight loss</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto group-hover:text-[#C4552D] transition-colors" />
            </Link>

            <Link
              href="/low-calorie-snacks"
              className="editorial-card rounded-2xl p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#EAE3D9] text-[#786C62] flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">Low Calorie Snacks</div>
                <div className="text-xs text-[#786C62]">Healthy snacks under 100 calories</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto group-hover:text-[#C4552D] transition-colors" />
            </Link>

            <Link
              href="/compare"
              className="editorial-card rounded-2xl p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#EAE3D9] text-[#786C62] flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">Food Comparison</div>
                <div className="text-xs text-[#786C62]">Compare calories in foods side-by-side</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto group-hover:text-[#C4552D] transition-colors" />
            </Link>
          </div>
        </section>
      </main>

      <MealBuilderDock />
    </>
  );
}
