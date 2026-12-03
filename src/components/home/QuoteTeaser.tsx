'use client';

import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi';
import { QUESTIONS } from '@/data/quoteRules';

// The configurator's first question, answered right on the homepage.
// Clicking an answer opens /quote with it pre-filled, so the visitor starts on question 2.
const adSpend = QUESTIONS.find((q) => q.id === 'adSpend');

const track = (spend: string) => {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: 'quote_teaser_click', quote_ad_spend: spend });
};

export default function QuoteTeaser() {
  if (!adSpend) return null;
  return (
    <div id="quote" className="max-w-3xl mx-auto mt-10 bg-white rounded-3xl border border-blue-100 shadow-xl p-5 md:p-7 text-left">
      <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Server-side tracking · price in 2 minutes</p>
      <p className="text-lg md:text-xl font-black text-navy-900 mt-1">{adSpend.label}</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
        {adSpend.options.map((o) => (
          <Link
            key={o.value}
            href={`/quote?spend=${encodeURIComponent(o.value)}`}
            onClick={() => track(o.value)}
            className="text-center px-3 py-3 rounded-xl border-2 border-gray-200 hover:border-blue-600 hover:bg-blue-50 text-navy-900 font-bold text-sm transition-colors"
          >
            {o.label}
          </Link>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-3">
        Pick one to start your quote. No email needed.{' '}
        <Link href="/quote" className="font-semibold text-blue-600 hover:underline inline-flex items-center gap-0.5">
          Full quote <HiArrowRight />
        </Link>
      </p>
    </div>
  );
}
