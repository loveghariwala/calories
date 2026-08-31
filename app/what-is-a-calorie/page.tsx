import { Metadata } from 'next';
import Link from 'next/link';
import { MealBuilderDock } from '@/components/MealBuilderDock';
import { NutritionCalculators } from '@/components/NutritionCalculators';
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
  Scale,
  Calculator,
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Atom,
  Dna,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'What Does Kcal Mean? Calorie Definition & Short Form (kcal vs cal)',
  description:
    'What does kcal mean? Discover the exact calorie definition, the short form of calories (kcal vs cal), what kcal is in food, and how to calculate daily energy.',
  keywords: [
    'what does kcal mean',
    'what is a kcal',
    'what is kcalories',
    'what is a calorie',
    'what is calories',
    'calorie definition',
    'define the word calorie',
    'what\'s the definition of a calorie',
    'definition of calorie',
    'calories short form',
    'kcal meaning',
    'whats kcal',
    'kcal definition',
    'what is kcal in food',
    'what are calories',
    'how many kcal are in a cal',
    'what is a calorie in terms of food',
    'what is the meaning of calories',
    'calories definition health',
    'a calorie is a unit of',
  ],
  alternates: {
    canonical: getCanonicalUrl('/what-is-a-calorie'),
  },
  openGraph: {
    title: 'What Does Kcal Mean? Calorie Definition & Short Form Guide | CaloriePuls',
    description:
      'What does kcal mean? Complete scientific definition of calories, short form of calories (kcal), and how food energy is measured.',
    url: getCanonicalUrl('/what-is-a-calorie'),
    siteName: SITE_NAME,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What Does Kcal Mean? Calorie Definition & Short Form Guide | CaloriePuls',
    description:
      'What does kcal mean? Complete scientific definition of calories, short form of calories (kcal), and how food energy is measured.',
  },
};

export default function WhatIsACaloriePage() {
  const calorieFaqs = [
    {
      question: 'What is the short form of calories?',
      answer:
        'The short form and standard abbreviation for calories in food nutrition is "kcal" (kilocalories). In casual contexts, it is sometimes abbreviated simply as "cal" or "Cal" (with a capital C representing 1 kilocalorie).',
    },
    {
      question: 'What does kcal mean in food?',
      answer:
        'Kcal stands for kilocalorie, which equals 1,000 small calories of thermal energy. In human dietary nutrition and on FDA food labels, "kcal" and "Calorie" (with a capital C) mean the exact same thing: the metabolic energy your body derives from consuming food.',
    },
    {
      question: 'What is the definition of a calorie in health and food?',
      answer:
        'A calorie is a unit of measurement for food energy. When you eat proteins (4 kcal/g), carbohydrates (4 kcal/g), and fats (9 kcal/g), your digestive system breaks them down to produce ATP (adenosine triphosphate), the cellular energy currency that powers heartbeat, brain function, and physical movement.',
    },
    {
      question: 'What is a kcal vs a calorie?',
      answer:
        'Scientifically, 1 kcal (kilocalorie) equals 1,000 small calories (cal). In physics, a small calorie is the heat needed to warm 1 gram of water by 1°C. However, in everyday diet and food packaging, people use the word "calorie" as shorthand for 1 kcal.',
    },
    {
      question: 'How many kcal are in a cal?',
      answer:
        'There is 0.001 kcal in 1 small calorie, or 1 kcal = 1,000 small calories. Because a single small calorie is such a tiny amount of energy, human nutrition always measures food in thousands of calories (kilocalories / kcal).',
    },
    {
      question: 'What is the difference between kcal and kJ (kilojoules)?',
      answer:
        'Both kcal and kJ measure food energy. 1 kcal equals 4.184 kilojoules (kJ). While the United States uses Calories/kcal on nutrition labels, countries like Australia, New Zealand, and the UK often display energy in both kJ and kcal.',
    },
    {
      question: 'How many calories do I need daily for weight loss or maintenance?',
      answer:
        'Average daily calorie expenditure is approximately 2,000 kcal for women and 2,500 kcal for men, but varies by age, weight, height, and activity level. Creating a 300 to 500 kcal daily deficit results in safe, sustainable fat loss.',
    },
  ];

  const faqSchema = generateFaqJsonLd(calorieFaqs, '/what-is-a-calorie');
  const breadcrumbSchema = generateBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'What is a Calorie & Kcal Meaning', url: '/what-is-a-calorie' },
  ]);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE_URL}/what-is-a-calorie#article`,
    headline: 'What is a Calorie? Definition, Kcal Meaning & Short Form Guide',
    description:
      'What does kcal mean? Complete scientific definition of calories, short form of calories (kcal), and how food energy is measured.',
    datePublished: '2026-01-15T00:00:00Z',
    dateModified: '2026-08-26T12:00:00Z',
    author: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'CaloriePuls Editorial Team',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/what-is-a-calorie`,
    },
  };

  // DefinedTerm & ScholarlyArticle Schema linking directly to Wikidata / Wikipedia entity
  const entitySchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': `${SITE_URL}/what-is-a-calorie#term`,
    name: 'Kilocalorie (kcal) / Calorie',
    description:
      'A unit of dietary energy widely used in human nutrition. One food calorie or kilocalorie (kcal) equals 1,000 small calories or 4,184 joules.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Calorie',
      'https://www.wikidata.org/wiki/Q130964',
    ],
    inDefinedTermSet: 'https://en.wikipedia.org/wiki/International_System_of_Units',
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(entitySchema) }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-sans text-[#7A6F66]">
          <Link href="/" className="hover:text-[#C85A32] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#9C8E82]" />
          <span className="font-semibold text-[#1A1715]">
            What is a Calorie?
          </span>
        </nav>

        {/* Hero Section */}
        <div className="editorial-card rounded-3xl p-6 sm:p-12 relative overflow-hidden space-y-6">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1 rounded-full gold-seal text-[11px] font-sans font-bold uppercase tracking-wider">
              Clinical Science & Thermodynamics
            </span>
            <span className="text-xs font-sans text-[#7A6F66]">USDA & Physics Standards</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#1A1715] tracking-tight max-w-4xl">
            What is a Calorie? Definition, Kcal Meaning &amp; Short Form
          </h1>

          {/* Featured Snippet Box (Engineered for Google Position 0 & AI Overviews) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#FAF7F2] border-2 border-[#E8DFD4] space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C85A32]">
              <Zap className="w-4 h-4" />
              Quick Answers &amp; Definitions (Featured Snippet)
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-serif font-bold text-[#1A1715]">
                  What does kcal mean?
                </h2>
                <p className="text-sm sm:text-base text-[#1A1715] leading-relaxed font-sans mt-1">
                  <strong>Kcal stands for kilocalorie</strong> (1,000 small calories). On nutrition facts labels and in dietary health, <strong>kcal and &quot;calorie&quot; are used interchangeably</strong>. When a food label states 200 calories, it means 200 kcal of dietary energy that your body metabolizes.
                </p>
              </div>

              <div className="pt-3 border-t border-[#E8DFD4]">
                <h2 className="text-lg sm:text-xl font-serif font-bold text-[#1A1715]">
                  What is the short form of calories?
                </h2>
                <p className="text-sm sm:text-base text-[#1A1715] leading-relaxed font-sans mt-1">
                  The official short form and symbol for dietary calories is <strong>kcal</strong> (kilocalories). In food packaging, it is also represented as <strong>Cal</strong> (capitalized C) or <strong>cal</strong>.
                </p>
              </div>

              <div className="pt-3 border-t border-[#E8DFD4]">
                <h2 className="text-lg sm:text-xl font-serif font-bold text-[#1A1715]">
                  What is the definition of a calorie?
                </h2>
                <p className="text-sm sm:text-base text-[#1A1715] leading-relaxed font-sans mt-1">
                  A <strong>calorie</strong> is a standardized unit of energy. In human nutrition, calories measure the metabolic chemical energy stored in food: <strong>proteins (4 kcal/g)</strong>, <strong>carbohydrates (4 kcal/g)</strong>, and <strong>fats (9 kcal/g)</strong> used to sustain life, power organs, and fuel physical movement.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Physics vs Nutrition Comparison Matrix */}
        <section className="space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#C85A32]">
              Thermodynamic Foundations
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1715]">
              Small Calorie (cal) vs. Food Calorie (kcal)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="editorial-card rounded-2xl p-6 space-y-3 border border-[#E8DFD4]">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E8DFD4] flex items-center justify-center text-[#C85A32]">
                <Atom className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#1A1715]">1 Small Calorie (cal)</h3>
              <p className="text-xs text-[#7A6F66] leading-relaxed">
                The precise amount of thermal heat required to raise the temperature of <strong>1 gram of water by 1°C</strong> at standard atmospheric pressure. Used in physics and laboratory chemistry.
              </p>
              <div className="text-xs font-mono font-bold text-[#C85A32] pt-2 border-t border-[#E8DFD4]">
                1 cal = 4.184 Joules (J)
              </div>
            </div>

            <div className="editorial-card rounded-2xl p-6 space-y-3 border-2 border-[#C85A32]/40 bg-[#FAF7F2]">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E8DFD4] flex items-center justify-center text-[#C85A32]">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#1A1715]">1 Food Calorie (kcal / Cal)</h3>
              <p className="text-xs text-[#7A6F66] leading-relaxed">
                Equal to <strong>1,000 small calories</strong>. This is the standard unit printed on all FDA nutrition facts labels and used by dietitians worldwide to measure human dietary energy.
              </p>
              <div className="text-xs font-mono font-bold text-[#C85A32] pt-2 border-t border-[#E8DFD4]">
                1 kcal = 1,000 cal = 4.184 kJ
              </div>
            </div>

            <div className="editorial-card rounded-2xl p-6 space-y-3 border border-[#E8DFD4]">
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E8DFD4] flex items-center justify-center text-[#C85A32]">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#1A1715]">1 Kilojoule (kJ)</h3>
              <p className="text-xs text-[#7A6F66] leading-relaxed">
                The official International System of Units (SI) measure of energy. Widely used on food packaging across the UK, Australia, and European Union.
              </p>
              <div className="text-xs font-mono font-bold text-[#C85A32] pt-2 border-t border-[#E8DFD4]">
                1 kJ = 0.239 kcal (Calories)
              </div>
            </div>
          </div>
        </section>

        {/* The 4-4-9 Atwater System */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#C85A32]">
              The Atwater Energy System
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1715]">
              How Macronutrients Provide Calories
            </h2>
            <p className="text-xs sm:text-sm text-[#7A6F66]">
              Developed by Wilbur Olin Atwater in the late 19th century, the Atwater system calculates available metabolic energy per gram of macronutrient.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD4] space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#3D5A45]">Carbohydrates</span>
              <div className="text-2xl font-serif font-bold text-[#1A1715]">4 kcal / gram</div>
              <p className="text-xs text-[#7A6F66]">Primary fast-acting energy source for brain and muscle glucose.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD4] space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#3D5A45]">Proteins</span>
              <div className="text-2xl font-serif font-bold text-[#1A1715]">4 kcal / gram</div>
              <p className="text-xs text-[#7A6F66]">Essential amino acids for muscle protein synthesis, enzymes, and tissue repair.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD4] space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#C85A32]">Fats (Lipids)</span>
              <div className="text-2xl font-serif font-bold text-[#1A1715]">9 kcal / gram</div>
              <p className="text-xs text-[#7A6F66]">Dense long-term energy storage, hormone production, and cell membrane structure.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD4] space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A6F66]">Alcohol (Ethanol)</span>
              <div className="text-2xl font-serif font-bold text-[#1A1715]">7 kcal / gram</div>
              <p className="text-xs text-[#7A6F66]">Metabolized directly by the liver; provides non-nutritive empty energy.</p>
            </div>
          </div>
        </section>

        {/* Interactive Calorie Engine */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#C85A32]">
                Interactive Laboratory
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1715] mt-0.5">
                Calculate Your Personal Daily Calorie Needs
              </h2>
            </div>
            <Link
              href="/weight-loss-calculator"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#C85A32] hover:underline"
            >
              Full Calculator Studio &rarr;
            </Link>
          </div>

          <NutritionCalculators />

          {/* Link to dedicated kcal page */}
          <div className="p-5 rounded-2xl bg-[#EBF2EC] border border-[#C5D9C8] flex items-center gap-4">
            <BookOpen className="w-5 h-5 text-[#3B5842] shrink-0" />
            <div className="text-sm text-[#3B5842] font-sans">
              Looking for a detailed explanation of <strong>kcal vs calories</strong>? Read our dedicated guide: <Link href="/what-is-kcal" className="font-bold underline hover:text-[#C4552D] transition-colors">What Is a Kilocalorie (kcal)?</Link>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="editorial-card rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1715]">
            Frequently Asked Questions About Calories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {calorieFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD4] space-y-2">
                <h3 className="font-serif font-bold text-sm text-[#1A1715]">{faq.question}</h3>
                <p className="text-xs text-[#7A6F66] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Guides */}
        <section className="space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#1A1715]">Related Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/what-is-kcal" className="editorial-card rounded-2xl p-5 flex items-center gap-3 group">
              <BookOpen className="w-5 h-5 text-[#3B5842] shrink-0" />
              <div>
                <div className="font-serif font-bold text-sm text-[#1A1715] group-hover:text-[#C85A32] transition-colors">What Is kcal?</div>
                <div className="text-xs text-[#7A6F66]">Kilocalories vs calories explained</div>
              </div>
            </Link>
            <Link href="/what-is-calorie-deficit" className="editorial-card rounded-2xl p-5 flex items-center gap-3 group">
              <Scale className="w-5 h-5 text-[#C85A32] shrink-0" />
              <div>
                <div className="font-serif font-bold text-sm text-[#1A1715] group-hover:text-[#C85A32] transition-colors">What Is a Calorie Deficit?</div>
                <div className="text-xs text-[#7A6F66]">How deficits cause weight loss</div>
              </div>
            </Link>
            <Link href="/weight-loss-calculator" className="editorial-card rounded-2xl p-5 flex items-center gap-3 group">
              <Calculator className="w-5 h-5 text-[#C85A32] shrink-0" />
              <div>
                <div className="font-serif font-bold text-sm text-[#1A1715] group-hover:text-[#C85A32] transition-colors">Weight Loss Calculator</div>
                <div className="text-xs text-[#7A6F66]">Calculate your daily calorie target</div>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <MealBuilderDock />
    </>
  );
}
