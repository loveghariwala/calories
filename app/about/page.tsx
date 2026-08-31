import { Metadata } from 'next';
import Link from 'next/link';
import { Award, ShieldCheck, Heart, Sparkles, ChevronRight, UserX, Database, Scale, CheckCircle2 } from 'lucide-react';
import { getCanonicalUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About Us — Whole Food Nutrition & Mission',
  description:
    'CaloriePuls was created to bring transparency, clinical accuracy, and radical privacy to whole food calorie lookup and daily meal tracking.',
  alternates: {
    canonical: getCanonicalUrl('/about'),
  },
  openGraph: {
    title: 'About Us — Whole Food Nutrition & Mission | CaloriePuls',
    description:
      'CaloriePuls was created to bring transparency, clinical accuracy, and radical privacy to whole food calorie lookup and daily meal tracking.',
    url: getCanonicalUrl('/about'),
    siteName: 'CaloriePuls',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us — Whole Food Nutrition & Mission | CaloriePuls',
    description:
      'CaloriePuls was created to bring transparency, clinical accuracy, and radical privacy to whole food calorie lookup and daily meal tracking.',
  },
};

export default function AboutUsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 font-sans">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-[#786C62]">
        <Link href="/" className="hover:text-[#181513]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#C4552D] font-semibold">About Us</span>
      </nav>

      {/* Hero Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gold-seal text-xs font-bold shadow-2xs">
          <Award className="w-4 h-4 text-[#C9822B]" />
          <span>OUR EDITORIAL MISSION</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#181513] tracking-tight leading-[1.12]">
          Thoughtful, Honest <br />
          <span className="text-[#C4552D] italic font-normal">Nutrition Intelligence.</span>
        </h1>

        <p className="text-base sm:text-lg text-[#786C62] leading-relaxed">
          Built for conscious eaters, athletes, and clinicians who demand laboratory precision without surveillance capitalism.
        </p>
      </div>

      {/* 3 Core Editorial Principles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="editorial-card rounded-3xl p-6 sm:p-8 space-y-3 bg-[#FAF8F5]">
          <div className="w-10 h-10 rounded-2xl bg-[#EBF2EC] text-[#3B5842] flex items-center justify-center font-bold">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-xl text-[#181513]">USDA Gold Standard</h3>
          <p className="text-xs sm:text-sm text-[#786C62] leading-relaxed">
            Every macro gram and micronutrient profile is pulled directly from USDA FoodData Central research assays.
          </p>
        </div>

        <div className="editorial-card rounded-3xl p-6 sm:p-8 space-y-3 bg-[#FAF8F5]">
          <div className="w-10 h-10 rounded-2xl bg-[#FDF2EE] text-[#C4552D] flex items-center justify-center font-bold">
            <UserX className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-xl text-[#181513]">Zero Account Friction</h3>
          <p className="text-xs sm:text-sm text-[#786C62] leading-relaxed">
            No signup forms, no email verifications, and no credit cards. Start logging meals instantly in 1 click.
          </p>
        </div>

        <div className="editorial-card rounded-3xl p-6 sm:p-8 space-y-3 bg-[#FAF8F5]">
          <div className="w-10 h-10 rounded-2xl bg-[#FBF4E8] text-[#C9822B] flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-xl text-[#181513]">Encrypted Local Journal</h3>
          <p className="text-xs sm:text-sm text-[#786C62] leading-relaxed">
            Your daily food logs remain 100% private on your own device through browser LocalStorage.
          </p>
        </div>
      </div>

      {/* Story & Philosophy */}
      <div className="editorial-card rounded-3xl p-8 sm:p-12 space-y-6 text-sm sm:text-base text-[#181513] leading-relaxed">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
          Why We Built CaloriePuls
        </h2>
        <p className="text-[#786C62]">
          Most modern calorie tracking apps are bloated with invasive ads, forced monthly subscriptions, paywalled barcode scanners, and aggressive telemetry tracking that sells your personal health data to brokers.
        </p>
        <p className="text-[#786C62]">
          We believed there had to be a better way: a clean, fast, and beautiful tool where you can look up food calories, calculate your daily calorie needs for weight loss, and track your meals in total privacy.
        </p>
      </div>

      {/* Calculator Methodology */}
      <div className="editorial-card rounded-3xl p-8 sm:p-12 space-y-6 text-sm sm:text-base leading-relaxed">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
          Our Calculator Methodology
        </h2>
        <div className="text-[#786C62] space-y-3">
          <p>
            Our <Link href="/weight-loss-calculator" className="text-[#C4552D] font-semibold hover:underline">weight loss calculator</Link> uses three peer-reviewed clinical equations to estimate your Basal Metabolic Rate (BMR):
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
              <span><strong>Mifflin-St Jeor Equation (1990)</strong> — recommended by the Academy of Nutrition and Dietetics as the most accurate for healthy adults</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
              <span><strong>Revised Harris-Benedict Equation (1984)</strong> — the historical standard revised by Roza & Shizgal</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
              <span><strong>Katch-McArdle Formula</strong> — uses Lean Body Mass for greater precision when body fat percentage is known</span>
            </li>
          </ul>
          <p>
            TDEE is calculated by multiplying BMR by validated Physical Activity Level (PAL) multipliers. Calorie deficit recommendations follow clinical guidelines of 300–500 kcal/day for safe, sustainable weight loss.
          </p>
        </div>
      </div>

      {/* Editorial Standards */}
      <div className="editorial-card rounded-3xl p-8 sm:p-12 space-y-6 text-sm sm:text-base leading-relaxed">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181513]">
          Editorial Standards
        </h2>
        <div className="text-[#786C62] space-y-3">
          <p>
            All nutritional data displayed on CaloriePuls is sourced directly from the <strong>USDA FoodData Central</strong> database, maintained by the U.S. Department of Agriculture&apos;s Agricultural Research Service.
          </p>
          <p>
            Our editorial team follows these principles:
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
              <span>All calorie and nutrition figures are sourced from peer-reviewed databases</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
              <span>Calculator formulas are clearly disclosed with their academic citations</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
              <span>We do not make unsupported health claims or guarantee specific weight loss outcomes</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B5842] shrink-0 mt-0.5" />
              <span>All calculator results are clearly labeled as estimates, not medical advice</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Health Disclaimer */}
      <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
        <h2 className="font-serif text-lg font-bold text-amber-900">
          Health & Medical Disclaimer
        </h2>
        <div className="text-xs sm:text-sm text-amber-800 leading-relaxed space-y-2">
          <p>
            The information provided on CaloriePuls, including our weight loss calculator, calorie charts, and nutrition guides, is intended for general informational and educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment.
          </p>
          <p>
            Always consult a qualified healthcare provider before starting any diet, exercise program, or making changes to your nutritional intake, especially if you have existing health conditions, are pregnant, nursing, or taking medication.
          </p>
          <p>
            Calculator results are estimates based on population-level metabolic formulas and may not reflect your individual metabolic rate.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          href="/weight-loss-calculator"
          className="px-6 py-2.5 rounded-full bg-[#C4552D] text-white hover:bg-[#A03E1B] text-xs font-bold transition-colors whitespace-nowrap"
        >
          Try the Weight Loss Calculator &rarr;
        </Link>
        <Link
          href="/#categories"
          className="px-6 py-2.5 rounded-full bg-[#181513] text-white hover:bg-[#C4552D] text-xs font-bold transition-colors whitespace-nowrap"
        >
          Explore Food Directory &rarr;
        </Link>
      </div>
    </main>
  );
}
