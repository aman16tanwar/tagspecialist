'use client';

import { useMemo, useState } from 'react';
import { HiCheck, HiArrowRight, HiArrowLeft, HiExclamation, HiClipboardList } from 'react-icons/hi';
import {
  ACCESS_ITEMS,
  Answers,
  BIGQUERY_INCLUDES,
  computeQuote,
  META_CAPI_CPR_REDUCTION,
  Question,
  SCOPING_FEE,
  SECTIONS,
  visibleQuestions,
} from '@/data/quoteRules';

// Reuses the existing paid $150 session. Swap for a dedicated scoping event later if wanted.
const SCOPING_CAL_LINK = 'tagspecialist/1-hour-tracking-debug-session';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const track = (event: string, params: Record<string, unknown> = {}) => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
};

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

function answerLabel(q: Question, a: Answers): string {
  const raw = a[q.id];
  const vals = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return vals.map((v) => q.options.find((o) => o.value === v)?.label ?? v).join(', ');
}

export default function QuoteConfigurator() {
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0); // 0..2 = sections, 3 = result

  const visible = useMemo(() => visibleQuestions(answers), [answers]);
  const sectionQs = step < SECTIONS.length ? visible.filter((q) => q.section === SECTIONS[step].id) : [];
  const sectionDone = sectionQs.every((q) => {
    if (q.optional || q.multi) return true;
    return !!answers[q.id];
  });

  const quote = useMemo(() => computeQuote(answers), [answers]);

  const pick = (q: Question, value: string) => {
    setAnswers((prev) => {
      if (!q.multi) return { ...prev, [q.id]: value };
      const cur = (prev[q.id] as string[] | undefined) ?? [];
      return { ...prev, [q.id]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value] };
    });
  };

  const go = (next: number) => {
    setStep(next);
    if (next < SECTIONS.length) track('quote_step', { quote_step: next + 1 });
    else
      track('quote_shown', {
        quote_plan: quote.plan.id,
        quote_setup_min: quote.setupMin,
        quote_setup_max: quote.setupMax,
        quote_monthly: quote.monthly,
        quote_needs_scoping: quote.needsScoping,
        quote_ad_spend: answers.adSpend,
      });
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Summary passed to Cal.com's notes field so answers land in the booking.
  const calUrl = useMemo(() => {
    const lines = visible
      .filter((q) => answers[q.id] && (!Array.isArray(answers[q.id]) || (answers[q.id] as string[]).length))
      .map((q) => `${q.label} ${answerLabel(q, answers)}`);
    const summary = [
      `Quote: ${quote.plan.name}, setup ${usd(quote.setupMin)}–${usd(quote.setupMax)}, monthly ${usd(quote.monthly)}`,
      ...lines,
    ].join('\n');
    return `https://cal.com/${SCOPING_CAL_LINK}?notes=${encodeURIComponent(summary)}`;
  }, [answers, quote, visible]);

  return (
    <section className="relative bg-gradient-to-br from-navy-900 via-blue-900 to-navy-900 text-white pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <p className="text-[10px] font-black text-blue-300 uppercase tracking-[0.2em] mb-2">Server-side tracking quote</p>
          <h1 className="text-h1-mobile md:text-h1-desktop font-black uppercase tracking-tighter text-white">What will it cost?</h1>
          <p className="text-blue-100 mt-3">
            Answer a few questions about your setup and get a price range in about 2 minutes. No email needed.
          </p>
        </div>

        {/* Progress */}
        <div className="grid grid-cols-4 gap-2 mb-8">
          {[...SECTIONS.map((s) => s.title), 'Your quote'].map((t, i) => (
            <div key={t}>
              <div className={`h-1.5 rounded-full ${i <= step ? 'bg-orange-500' : 'bg-white/15'}`} />
              <p className={`hidden sm:block text-[10px] font-black uppercase tracking-widest mt-2 ${i === step ? 'text-white' : 'text-blue-300'}`}>
                {t}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white text-navy-900 rounded-3xl shadow-2xl p-6 md:p-10">
          {step < SECTIONS.length ? (
            <>
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-6">{SECTIONS[step].title}</h2>
              <div className="space-y-8">
                {sectionQs.map((q) => {
                  const raw = answers[q.id];
                  return (
                    <fieldset key={q.id}>
                      <legend className="font-bold text-navy-900 mb-1">{q.label}</legend>
                      {q.help && <p className="text-sm text-gray-500 mb-3">{q.help}</p>}
                      <div className="grid sm:grid-cols-2 gap-2 mt-2">
                        {q.options.map((o) => {
                          const selected = Array.isArray(raw) ? raw.includes(o.value) : raw === o.value;
                          return (
                            <button
                              key={o.value}
                              type="button"
                              onClick={() => pick(q, o.value)}
                              aria-pressed={selected}
                              className={`flex items-center gap-3 text-left px-4 py-3 rounded-xl border-2 text-sm font-semibold transition-colors ${
                                selected ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                            >
                              <span
                                className={`flex-shrink-0 w-5 h-5 ${q.multi ? 'rounded-md' : 'rounded-full'} border-2 flex items-center justify-center ${
                                  selected ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                                }`}
                              >
                                {selected && <HiCheck className="w-3.5 h-3.5 text-white" />}
                              </span>
                              {o.label}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  );
                })}
              </div>

              <div className="flex justify-between items-center mt-10">
                {step > 0 ? (
                  <button onClick={() => go(step - 1)} className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-navy-900">
                    <HiArrowLeft /> Back
                  </button>
                ) : (
                  <span />
                )}
                <button
                  onClick={() => go(step + 1)}
                  disabled={!sectionDone}
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-black px-8 py-4 rounded-xl uppercase tracking-widest text-sm transition-colors"
                >
                  {step === SECTIONS.length - 1 ? 'See my quote' : 'Next'} <HiArrowRight />
                </button>
              </div>
            </>
          ) : (
            <Result quote={quote} calUrl={calUrl} onBack={() => go(SECTIONS.length - 1)} onRestart={() => { setAnswers({}); go(0); }} />
          )}
        </div>
      </div>
    </section>
  );
}

function Result({
  quote,
  calUrl,
  onBack,
  onRestart,
}: {
  quote: ReturnType<typeof computeQuote>;
  calUrl: string;
  onBack: () => void;
  onRestart: () => void;
}) {
  return (
    <div>
      {quote.lowSpend && (
        <div className="mb-6 rounded-2xl bg-orange-50 border border-orange-200 p-5">
          <p className="font-bold text-navy-900">Honest answer: managed tracking probably isn&apos;t worth it yet.</p>
          <p className="text-sm text-gray-700 mt-1">
            Under $5K a month in ad spend, a monthly plan usually costs more than the tracking it recovers. A one-off{' '}
            {usd(SCOPING_FEE)} session to fix what matters most is the better start. Your full quote is below if you
            still want it.
          </p>
        </div>
      )}
      <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1">Recommended plan</p>
      <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">{quote.plan.name}</h2>
      <p className="text-gray-600 mt-1">{quote.plan.blurb}</p>

      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <div className="rounded-2xl bg-navy-900 text-white p-6">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">One-time setup</p>
          <p className="text-3xl font-black mt-1">
            {usd(quote.setupMin)}–{usd(quote.setupMax)}
          </p>
          <p className="text-xs text-blue-200 mt-1">USD, confirmed after scoping</p>
        </div>
        <div className="rounded-2xl bg-blue-50 border border-blue-200 p-6">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-700">Monthly</p>
          <p className="text-3xl font-black mt-1 text-navy-900">
            {quote.plan.monthlyPrefix && <span className="text-base font-bold text-gray-500 mr-1">{quote.plan.monthlyPrefix}</span>}
            {usd(quote.monthly)}
          </p>
          {quote.monthlyItems.length > 0 && (
            <ul className="text-xs text-gray-600 mt-2 space-y-0.5">
              {quote.monthlyItems.map((m) => (
                <li key={m.label} className="flex justify-between">
                  <span>{m.label}</span>
                  <span className="font-semibold">{usd(m.amount)}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="text-xs text-gray-600 mt-1">Billed in advance · 3-month minimum</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-200 p-5">
        <p className="font-bold mb-3">What your {usd(quote.monthly)}/month includes</p>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-700">
          {quote.plan.includes.map((item) => (
            <li key={item} className="flex gap-2">
              <HiCheck className="text-blue-600 mt-0.5 flex-shrink-0" /> {item}
            </li>
          ))}
        </ul>
        {quote.monthlyItems.some((m) => m.label === 'BigQuery reporting') && (
          <>
            <p className="font-semibold text-sm mt-4 mb-2">BigQuery reporting add-on</p>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-700">
              {BIGQUERY_INCLUDES.map((item) => (
                <li key={item} className="flex gap-2">
                  <HiCheck className="text-blue-600 mt-0.5 flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="text-xs text-gray-500 mt-4">Extra work beyond the included hours is billed hourly. Unused hours don’t roll over.</p>
      </div>

      {quote.spendFloor >= 10000 && (
        <p className="mt-4 text-sm text-gray-700 rounded-2xl bg-gray-50 border border-gray-100 p-4">
          Meta reports that advertisers using the Conversions API alongside the pixel see on average{' '}
          <strong>{Math.round(META_CAPI_CPR_REDUCTION * 100)}% lower cost per result</strong>. At{' '}
          {usd(quote.spendFloor)}+ a month, that would be about{' '}
          <strong>{usd(Math.round(quote.spendFloor * META_CAPI_CPR_REDUCTION))}+ a month</strong>.
        </p>
      )}

      {quote.customItems.length > 0 && (
        <div className="mt-6 rounded-2xl border border-gray-200 p-5">
          <p className="font-bold mb-2">Quoted separately at scoping</p>
          <ul className="space-y-1 text-sm text-gray-700">
            {quote.customItems.map((c) => (
              <li key={c} className="flex gap-2">
                <HiCheck className="text-blue-600 mt-0.5 flex-shrink-0" /> {c}
              </li>
            ))}
          </ul>
        </div>
      )}

      {(quote.needsScoping || quote.notes.length > 0) && (
        <div className="mt-4 rounded-2xl bg-orange-50 border border-orange-200 p-5 text-sm text-gray-700 space-y-2">
          {quote.needsScoping && (
            <p className="flex gap-2">
              <HiExclamation className="text-orange-500 mt-0.5 flex-shrink-0" />
              Some of your answers need a quick look at your setup before we can confirm the price.
            </p>
          )}
          {quote.notes.map((n) => (
            <p key={n} className="flex gap-2">
              <HiExclamation className="text-orange-500 mt-0.5 flex-shrink-0" /> {n}
            </p>
          ))}
        </div>
      )}

      {quote.access.length > 0 && (
        <div className="mt-6">
          <p className="font-bold mb-2 flex items-center gap-2">
            <HiClipboardList className="text-blue-600" /> Access TagSpecialist will need if you go ahead
          </p>
          <ul className="space-y-2">
            {quote.access.map((id) => (
              <li key={id} className="text-sm rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
                <span className="font-semibold text-navy-900">{ACCESS_ITEMS[id].label}</span>
                <span className="block text-gray-500 text-xs mt-0.5">{ACCESS_ITEMS[id].how}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Next step */}
      <div className="mt-8 rounded-2xl bg-gradient-to-r from-navy-900 to-blue-900 text-white p-6 md:p-8">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300 mb-2">Next step</p>
        <h3 className="text-xl font-black uppercase tracking-tight text-white">Book a {usd(SCOPING_FEE)} scoping session</h3>
        <ol className="mt-3 space-y-1 text-sm text-blue-100 list-decimal list-inside">
          <li>A 1-hour session on a screen-share to review your setup. Your answers are already attached.</li>
          <li>A fixed final quote and access checklist by email within 2 business days.</li>
          <li>Happy with it? Your {usd(SCOPING_FEE)} is credited toward setup. Not happy? No obligation.</li>
        </ol>
        <a
          href={calUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('quote_cta_click', { quote_plan: quote.plan.id })}
          className="inline-flex items-center gap-2 mt-6 bg-orange-500 hover:bg-orange-600 text-white font-black px-8 py-4 rounded-xl uppercase tracking-widest text-sm transition-colors"
        >
          Book scoping session <HiArrowRight />
        </a>
      </div>

      <div className="flex justify-between mt-6 text-sm font-bold">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-gray-500 hover:text-navy-900">
          <HiArrowLeft /> Change answers
        </button>
        <button onClick={onRestart} className="text-gray-500 hover:text-navy-900">
          Start over
        </button>
      </div>
    </div>
  );
}

