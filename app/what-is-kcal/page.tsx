import { Metadata } from 'next';
import Link from 'next/link';
import { MealBuilderDock } from '@/components/MealBuilderDock';
import {
  generateFaqJsonLd,
  generateBreadcrumbJsonLd,
  getCanonicalUrl,
  SITE_URL,
  SITE_NAME,
} from '@/lib/seo';
import {
  Award,
  ChevronRight,
  Flame,
  Zap,
  ArrowRight,
  BookOpen,
  Scale,
  Calculator,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'What Is a Kilocalorie (kcal)? Calories vs kcal Explained',
  description:
    'What does kcal mean? Learn the difference between kcal and calories, why food labels use kcal, and how to convert kilocalories. Simple explanation with examples.',
  keywords: [
    'kcal',
    'what is kcal',
    'kcal meaning',
    'kcal means',
    'what is kilocalories',
    'kcal calories',
    'kcal vs calories',
    'what does kcal mean',
    'kilocalorie',
    'calories vs kcal',
    'kcal definition',
    'what is kcal in food',
  ],
  alternates: {
    canonical: getCanonicalUrl('/what-is-kcal'),
  },
  openGraph: {
    title: `What Is a Kilocalorie (kcal)? Calories vs kcal Explained | ${SITE_NAME}`,
    description:
      'What does kcal mean? Learn the difference between kcal and calories, why food labels use kcal, and how to convert kilocalories.',
    url: getCanonicalUrl('/what-is-kcal'),
    siteName: SITE_NAME,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: `What Is a Kilocalorie (kcal)? Calories vs kcal Explained | ${SITE_NAME}`,
    description:
      'What does kcal mean? Learn the difference between kcal and calories, why food labels use kcal, and how to convert kilocalories.',
  },
};

export default function WhatIsKcalPage() {
  const kcalFaqs = [
    {
      question: 'What does kcal mean?',
      answer:
        'Kcal stands for kilocalorie, which is 1,000 small calories. In everyday nutrition, when people say "calories," they actually mean kilocalories (kcal). A food item listed as 200 calories contains 200 kcal of dietary energy.',
    },
    {
      question: 'Are kcal and calories the same thing?',
      answer:
        'In nutrition and food labeling, yes \u2014 kcal and "calories" refer to the same unit. Scientifically, 1 kcal equals 1,000 small calories (cal). But on food labels and in dieting, the term "calorie" is used as shorthand for kilocalorie.',
    },
    {
      question: 'How many calories are in 1 kcal?',
      answer:
        '1 kcal (kilocalorie) equals exactly 1,000 small calories (cal). In the context of food and nutrition, 1 kcal also equals 1 food Calorie (written with a capital C) or 4.184 kilojoules (kJ).',
    },
    {
      question: 'What is the difference between kcal and kJ?',
      answer:
        'Both kcal and kJ measure food energy. 1 kcal equals 4.184 kilojoules (kJ). The United States primarily uses kcal (Calories) on food labels, while countries like Australia, New Zealand, and many European countries display energy in kJ alongside kcal.',
    },
    {
      question: 'Why do food labels use kcal instead of calories?',
      answer:
        'International food labeling standards (Codex Alimentarius) specify kcal as the correct unit for dietary energy. Many countries require kcal on nutrition facts panels to be scientifically precise, even though consumers casually refer to them as "calories."',
    },
    {
      question: 'How do I calculate kcal in food?',
      answer:
        'Food energy in kcal is calculated using the Atwater system: multiply grams of protein by 4, grams of carbohydrates by 4, and grams of fat by 9, then add the results. For example: 20g protein (80 kcal) + 30g carbs (120 kcal) + 10g fat (90 kcal) = 290 kcal total.',
    },
  ];

  const faqSchema = generateFaqJsonLd(kcalFaqs, '/what-is-kcal');
  const breadcrumbSchema = generateBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'What Is kcal?', url: '/what-is-kcal' },
  ]);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE_URL}/what-is-kcal#article`,
    headline: 'What Is a Kilocalorie (kcal)? Calories vs kcal Explained',
    description:
      'What does kcal mean? Complete explanation of kilocalories, the difference between kcal and calories, and how food labels measure dietary energy.',
    datePublished: '2026-08-31T00:00:00Z',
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
      '@id': `${SITE_URL}/what-is-kcal`,
    },
  };

  const definedTermSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': `${SITE_URL}/what-is-kcal#term`,
    name: 'Kilocalorie (kcal)',
    description:
      'A unit of dietary energy equal to 1,000 small calories or 4,184 joules. Used on food nutrition labels worldwide to measure the energy content of food.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Calorie',
      'https://www.wikidata.org/wiki/Q130964',
    ],
  };

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSchema) }}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-sans text-[#786C62]">
          <Link href="/" className="hover:text-[#181513] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#C4552D] font-semibold">What Is kcal?</span>
        </nav>

        {/* Hero Section */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gold-seal text-xs font-sans font-semibold shadow-2xs">
            <Award className="w-3.5 h-3.5 text-[#C9822B]" />
            <span>NUTRITION SCIENCE GUIDE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#181513] tracking-tight leading-[1.15]">
            What Is a <span className="text-[#C4552D] italic font-normal">Kilocalorie (kcal)?</span>
          </h1>

          <p className="text-base sm:text-lg text-[#786C62] font-sans leading-relaxed max-w-2xl">
            A simple, clear explanation of what kcal means, the difference between kcal and calories, and why food labels use kilocalories to measure dietary energy.
          </p>
        </div>

        {/* Quick Answer / Featured Snippet Target */}
        <div className="editorial-card rounded-3xl p-6 sm:p-8 bg-[#FDF2EE] border-[#F2C5B3] space-y-3">
          <div className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#C4552D]">
            Quick Answer
          </div>
          <p className="font-serif text-lg sm:text-xl text-[#181513] leading-relaxed font-bold">
            <strong>Kcal</strong> stands for <strong>kilocalorie</strong>. 1 kcal = 1,000 small calories = 4.184 kilojoules. In everyday nutrition and on food labels, <strong>&quot;kcal&quot; and &quot;Calorie&quot; mean the same thing</strong>. When a food label says 200 Calories, it means 200 kcal.
          </p>
        </div>

        {/* What Does kcal Mean? */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            What Does kcal Mean?
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-3 font-sans">
            <p>
              <strong>Kcal</strong> is the abbreviation for <strong>kilocalorie</strong>, a unit of energy used in nutrition to measure how much energy food provides to your body. The prefix &quot;kilo-&quot; means 1,000, so one kilocalorie equals 1,000 small calories.
            </p>
            <p>
              In scientific terms, one small calorie (cal) is the amount of heat needed to raise the temperature of 1 gram of water by 1\u00b0C. Since this is an extremely small amount of energy, food energy is always measured in <strong>kilocalories (kcal)</strong> \u2014 thousands of small calories.
            </p>
          </div>
        </section>

        {/* Are kcal and Calories the Same? */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            Are kcal and Calories the Same?
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>
              <strong>Yes, in nutrition.</strong> When food labels, diet apps, and nutritionists say &quot;Calories&quot; (often with a capital C), they mean kilocalories (kcal). This is a widely accepted convention:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#C4552D]">In Nutrition</div>
                <div className="font-mono text-sm text-[#181513]">1 Calorie = 1 kcal = 1,000 cal</div>
                <p className="text-xs text-[#786C62]">Used on food labels, in diets, and in health discussions.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#3B5842]">In Physics</div>
                <div className="font-mono text-sm text-[#181513]">1 calorie (cal) = 4.184 J</div>
                <p className="text-xs text-[#786C62]">The small calorie used in laboratory chemistry and thermodynamics.</p>
              </div>
            </div>
            <p>
              So when you read that a banana has &quot;105 calories,&quot; it actually contains 105 kcal (or 105,000 small calories). For a deeper dive into the science of calories, see our guide on <Link href="/what-is-a-calorie" className="text-[#C4552D] font-semibold hover:underline">what is a calorie</Link>.
            </p>
          </div>
        </section>

        {/* How Many Calories Are in 1 kcal? */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            How Many Calories Are in 1 kcal?
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-3 font-sans">
            <p>
              One kilocalorie (1 kcal) contains exactly <strong>1,000 small calories (cal)</strong>. Here is a quick conversion reference:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#EAE3D9] bg-[#FAF8F5]">
                    <th className="p-3.5 font-bold text-[#181513]">Unit</th>
                    <th className="p-3.5 font-bold text-[#181513]">Equals</th>
                    <th className="p-3.5 font-bold text-[#181513]">Used In</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE3D9] text-[#2A2421]">
                  <tr className="hover:bg-[#FAF8F5]/80">
                    <td className="p-3.5 font-bold">1 kcal</td>
                    <td className="p-3.5 font-mono">1,000 cal = 4.184 kJ</td>
                    <td className="p-3.5">Food labels (US, global)</td>
                  </tr>
                  <tr className="hover:bg-[#FAF8F5]/80 bg-[#FAF8F5]/30">
                    <td className="p-3.5 font-bold">1 Cal (capital C)</td>
                    <td className="p-3.5 font-mono">1 kcal = 1,000 cal</td>
                    <td className="p-3.5">US food labels</td>
                  </tr>
                  <tr className="hover:bg-[#FAF8F5]/80">
                    <td className="p-3.5 font-bold">1 kJ</td>
                    <td className="p-3.5 font-mono">0.239 kcal</td>
                    <td className="p-3.5">EU, UK, Australia food labels</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Why Food Labels Use kcal */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            Why Food Labels Use kcal
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-3 font-sans">
            <p>
              Food labels use kcal (kilocalories) because a single small calorie is far too tiny to be practical for measuring food energy. A slice of bread provides about 80,000 small calories \u2014 which is much simpler to express as 80 kcal.
            </p>
            <p>
              Different countries display energy information differently:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
                <span><strong>United States:</strong> Uses &quot;Calories&quot; (meaning kcal) on FDA Nutrition Facts labels</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
                <span><strong>European Union:</strong> Shows both kJ and kcal on all food packaging</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
                <span><strong>Australia &amp; New Zealand:</strong> Primarily uses kJ, with kcal sometimes shown alongside</span>
              </li>
            </ul>
          </div>
        </section>

        {/* kcal vs Calories Comparison */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            kcal vs Calories: Quick Comparison
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="editorial-card rounded-2xl p-6 space-y-3 border-2 border-[#C4552D]/30">
              <div className="w-10 h-10 rounded-xl bg-[#FDF2EE] text-[#C4552D] flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#181513]">kcal (Kilocalorie)</h3>
              <ul className="text-xs text-[#786C62] leading-relaxed space-y-1.5">
                <li>\u2022 The scientifically correct term for food energy</li>
                <li>\u2022 1 kcal = 1,000 small calories</li>
                <li>\u2022 Used on international food labels</li>
                <li>\u2022 Standard in clinical nutrition research</li>
              </ul>
            </div>
            <div className="editorial-card rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FBF4E8] text-[#C9822B] flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#181513]">Calorie (as used in diets)</h3>
              <ul className="text-xs text-[#786C62] leading-relaxed space-y-1.5">
                <li>\u2022 Casual shorthand for kilocalorie (kcal)</li>
                <li>\u2022 1 food &quot;Calorie&quot; = 1 kcal</li>
                <li>\u2022 Used on US &quot;Nutrition Facts&quot; labels</li>
                <li>\u2022 The term most people use in everyday conversation</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-[#786C62] font-sans">
            <strong>Bottom line:</strong> Whether you see &quot;kcal&quot; or &quot;Calories&quot; on a food label, they represent the same amount of energy. You can use the terms interchangeably when discussing food and nutrition.
          </p>
        </section>

        {/* How to Calculate kcal */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
            How to Calculate kcal in Food
          </h2>
          <div className="text-sm sm:text-base text-[#786C62] leading-relaxed space-y-4 font-sans">
            <p>
              The energy content of food is calculated using the <strong>Atwater system</strong>, which assigns calorie values to each macronutrient:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] text-center space-y-1">
                <div className="text-xs font-bold uppercase text-[#3B5842]">Protein</div>
                <div className="text-2xl font-serif font-bold text-[#181513]">4 kcal/g</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] text-center space-y-1">
                <div className="text-xs font-bold uppercase text-[#C9822B]">Carbohydrates</div>
                <div className="text-2xl font-serif font-bold text-[#181513]">4 kcal/g</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] text-center space-y-1">
                <div className="text-xs font-bold uppercase text-[#C4552D]">Fat</div>
                <div className="text-2xl font-serif font-bold text-[#181513]">9 kcal/g</div>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EAE3D9]">
              <div className="text-xs font-bold uppercase text-[#C4552D] tracking-wider mb-2">Example: Chicken Breast (100g)</div>
              <div className="font-mono text-xs text-[#181513] space-y-1">
                <p>Protein: 31g \u00d7 4 = 124 kcal</p>
                <p>Carbohydrates: 0g \u00d7 4 = 0 kcal</p>
                <p>Fat: 3.6g \u00d7 9 = 32.4 kcal</p>
                <p className="pt-2 border-t border-[#EAE3D9] font-bold">Total: 156.4 kcal per 100g</p>
              </div>
            </div>
            <p>
              Want to calculate your personal daily calorie needs? Use our <Link href="/weight-loss-calculator" className="text-[#C4552D] font-semibold hover:underline">weight loss calculator</Link> to estimate your TDEE and recommended calorie deficit.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-8">
          <div>
            <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#C4552D]">
              People Also Ask
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513] mt-0.5">
              Frequently Asked Questions About kcal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kcalFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D9] space-y-2">
                <h3 className="font-serif font-bold text-base text-[#181513]">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-[#786C62] leading-relaxed font-sans">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Pages */}
        <section className="space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#181513]">
            Related Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/what-is-a-calorie" className="editorial-card rounded-2xl p-5 flex items-center gap-3 group">
              <Zap className="w-5 h-5 text-[#C9822B] shrink-0" />
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">What Is a Calorie?</div>
                <div className="text-xs text-[#786C62]">Full definition & science</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto" />
            </Link>
            <Link href="/what-is-calorie-deficit" className="editorial-card rounded-2xl p-5 flex items-center gap-3 group">
              <Scale className="w-5 h-5 text-[#C4552D] shrink-0" />
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">Calorie Deficit Guide</div>
                <div className="text-xs text-[#786C62]">How deficits cause weight loss</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto" />
            </Link>
            <Link href="/weight-loss-calculator" className="editorial-card rounded-2xl p-5 flex items-center gap-3 group">
              <Calculator className="w-5 h-5 text-[#3B5842] shrink-0" />
              <div>
                <div className="font-serif font-bold text-sm text-[#181513] group-hover:text-[#C4552D] transition-colors">Weight Loss Calculator</div>
                <div className="text-xs text-[#786C62]">Calculate your daily kcal target</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#786C62] ml-auto" />
            </Link>
          </div>
        </section>
      </main>

      <MealBuilderDock />
    </>
  );
}
