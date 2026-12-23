'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiCheck, HiArrowRight, HiArrowLeft, HiChevronDown } from 'react-icons/hi';
import {
  ACCESS_ITEMS,
  Answers,
  BIGQUERY_INCLUDES,
  BIGQUERY_MONTHLY,
  computeQuote,
  META_CAPI_CPR_REDUCTION,
  Question,
  Quote,
  QUESTIONS,
  QUOTE_ASSUMPTIONS,
  SCOPING_FEE,
  SECTIONS,
  usd,
  visibleQuestions,
} from '@/data/quoteRules';
import { submitLead } from '@/lib/leads';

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

const picked = (a: Answers, id: string): string[] => {
  const raw = a[id];
  return Array.isArray(raw) ? raw : raw ? [raw] : [];
};

const answerLabel = (q: Question, a: Answers) =>
  picked(a, q.id)
    .map((v) => q.options.find((o) => o.value === v)?.label ?? v)
    .join(', ');

export default function QuoteConfigurator() {
  const [answers, setAnswers] = useState<Answers>({});
  const [idx, setIdx] = useState(0); // index into visible questions; === length means result
  const reduce = useReducedMotion();
  const advanceTimer = useRef<ReturnType<typeof setTimeout>>();

  const visible = useMemo(() => visibleQuestions(answers), [answers]);
  const quote = useMemo(() => computeQuote(answers), [answers]);
  const showResult = idx >= visible.length;
  const current = showResult ? undefined : visible[idx];

  useEffect(() => () => clearTimeout(advanceTimer.current), []);

  // Pre-fill the first answer when arriving from the homepage teaser (/quote?spend=10-50k).
  // Read in an effect, not during render: the page is statically exported, so the URL
  // is only known in the browser. `ready` holds analytics until this has run.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const spend = new URLSearchParams(window.location.search).get('spend');
    const valid = QUESTIONS.find((q) => q.id === 'adSpend')?.options.some((o) => o.value === spend);
    if (spend && valid) {
      setAnswers({ adSpend: spend });
      setIdx(1);
    }
    setReady(true);
  }, []);

  // Called only once Web3Forms has accepted the lead. One conversion per visit, even if the
  // visitor starts over and sends again. No personal data: never add email, website or message.
  const leadTracked = useRef(false);
  const trackLead = () => {
    if (leadTracked.current) return;
    leadTracked.current = true;
    track('quote_lead_submit', {
      plan: quote.plan.id,
      monthly_price: quote.monthly,
      currency: 'USD',
      ad_spend_range: answers.adSpend,
      site_type: answers.siteType,
    });
  };

  const goTo = (next: number) => {
    clearTimeout(advanceTimer.current);
    setIdx(next);
  };

  // Fire analytics on screen change, not on every click.
  useEffect(() => {
    if (!ready) return;
    if (current) track('quote_step', { quote_step: idx + 1, quote_question: current.id });
    else
      track('quote_shown', {
        quote_plan: quote.plan.id,
        quote_setup_min: quote.setupMin,
        quote_setup_max: quote.setupMax,
        quote_monthly: quote.monthly,
        quote_needs_scoping: quote.needsScoping,
        quote_ad_spend: answers.adSpend,
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, showResult, ready]);

  const pick = (q: Question, value: string) => {
    if (q.multi) {
      setAnswers((prev) => {
        const cur = picked(prev, q.id);
        return { ...prev, [q.id]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value] };
      });
      return;
    }
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
    // Single choice: move on automatically after a short beat so the tick is visible.
    clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => setIdx((i) => i + 1), reduce ? 0 : 280);
  };

  // The quote plus every answer: goes into the Cal.com booking notes and the emailed lead.
  const summary = useMemo(() => {
    const lines = visible.filter((q) => picked(answers, q.id).length).map((q) => `${q.label} ${answerLabel(q, answers)}`);
    return [
      `Quote: ${quote.plan.name}, setup ${usd(quote.setupMin)}–${usd(quote.setupMax)}, monthly ${usd(quote.monthly)}`,
      ...lines,
    ].join('\n');
  }, [answers, quote, visible]);
  const calUrl = `https://cal.com/${SCOPING_CAL_LINK}?notes=${encodeURIComponent(summary)}`;

  // Stepper state per section.
  const steps = [
    ...SECTIONS.map((s) => {
      const qs = visible.filter((q) => q.section === s.id);
      const first = visible.indexOf(qs[0]);
      const last = visible.indexOf(qs[qs.length - 1]);
      const state = showResult || idx > last ? 'done' : idx >= first ? 'current' : 'todo';
      return { id: s.id, title: s.title, state, pos: state === 'current' ? idx - first + 1 : 0, total: qs.length };
    }),
    { id: 'result', title: 'Your quote', state: showResult ? 'current' : 'todo', pos: 0, total: 0 },
  ];
  const currentStep = steps.find((s) => s.state === 'current');

  return (
    <section className="bg-gradient-to-br from-navy-900 via-blue-900 to-navy-900 text-white pt-28 pb-12 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white text-center mb-8">
          What will it cost?
        </h1>

        {/* Mobile: compact progress */}
        <div className="md:hidden mb-4">
          <div className="flex justify-between text-xs font-bold text-blue-200 mb-2">
            <span>{currentStep?.title}</span>
            {currentStep && currentStep.total > 0 && (
              <span>
                {currentStep.pos} of {currentStep.total}
              </span>
            )}
          </div>
          <div className="h-1.5 rounded-full bg-white/15">
            <div
              className="h-1.5 rounded-full bg-orange-500 transition-all"
              style={{ width: `${Math.round((Math.min(idx, visible.length) / visible.length) * 100)}%` }}
            />
          </div>
        </div>

        <div className="md:grid md:grid-cols-[200px_1fr] md:gap-8">
          {/* Desktop: vertical stepper */}
          <ol className="hidden md:block pt-2">
            {steps.map((s, i) => (
              <li key={s.id} className="relative pl-10 pb-8 last:pb-0">
                {i < steps.length - 1 && (
                  <span
                    className={`absolute left-[13px] top-7 bottom-0 w-0.5 ${s.state === 'done' ? 'bg-orange-500' : 'bg-white/15'}`}
                  />
                )}
                <span
                  className={`absolute left-0 top-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                    s.state === 'done'
                      ? 'bg-orange-500 text-white'
                      : s.state === 'current'
                        ? 'bg-white text-navy-900 ring-4 ring-orange-500/40'
                        : 'bg-white/10 text-blue-200'
                  }`}
                >
                  {s.state === 'done' ? <HiCheck className="w-4 h-4" /> : i + 1}
                </span>
                <p className={`text-sm font-bold leading-7 ${s.state === 'todo' ? 'text-blue-300' : 'text-white'}`}>{s.title}</p>
                {s.state === 'current' && s.total > 0 && (
                  <p className="text-xs text-blue-200">
                    Question {s.pos} of {s.total}
                  </p>
                )}
              </li>
            ))}
          </ol>

          <div className="bg-white text-navy-900 rounded-3xl shadow-2xl p-6 md:p-8 min-h-[420px]">
            {/* initial={false}: the first question renders visible (no fade-in), so it never shows blank. */}
            <AnimatePresence mode="wait" initial={false}>
              {current ? (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -12 }}
                  transition={{ duration: 0.18 }}
                >
                  <QuestionCard
                    q={current}
                    answers={answers}
                    onPick={pick}
                    onBack={idx > 0 ? () => goTo(idx - 1) : undefined}
                    onNext={() => goTo(idx + 1)}
                  />
                </motion.div>
              ) : (
                <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                  <Result
                    quote={quote}
                    calUrl={calUrl}
                    summary={summary}
                    onLeadAccepted={trackLead}
                    onBack={() => goTo(visible.length - 1)}
                    onRestart={() => {
                      setAnswers({});
                      goTo(0);
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuestionCard({
  q,
  answers,
  onPick,
  onBack,
  onNext,
}: {
  q: Question;
  answers: Answers;
  onPick: (q: Question, v: string) => void;
  onBack?: () => void;
  onNext: () => void;
}) {
  const sel = picked(answers, q.id);
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-xl md:text-2xl font-black text-navy-900 leading-snug">{q.label}</h2>
      {q.help && <p className="text-sm text-gray-500 mt-1">{q.help}</p>}

      <div className="grid sm:grid-cols-2 gap-2 mt-6">
        {q.options.map((o) => {
          const selected = sel.includes(o.value);
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => onPick(q, o.value)}
              aria-pressed={selected}
              className={`flex items-center gap-3 text-left px-4 py-3.5 rounded-xl border-2 text-sm font-semibold transition-colors ${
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

      <div className="flex justify-between items-center mt-8">
        {onBack ? (
          <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-navy-900">
            <HiArrowLeft /> Back
          </button>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-4">
          {/* Single choice auto-advances; multi choice (and returning to a question) needs a button. */}
          {(q.multi || sel.length > 0) && (
            <button
              onClick={onNext}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-3 rounded-xl uppercase tracking-widest text-xs transition-colors"
            >
              {q.multi && sel.length === 0 ? 'None of these' : 'Next'} <HiArrowRight />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Details({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-t border-gray-100 py-3">
      <summary className="flex justify-between items-center cursor-pointer list-none text-sm font-bold text-navy-900">
        {title}
        <HiChevronDown className="text-gray-400 transition-transform group-open:rotate-180" />
      </summary>
      <div className="mt-3 text-sm text-gray-700">{children}</div>
    </details>
  );
}

const CheckList = ({ items }: { items: string[] }) => (
  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
    {items.map((item) => (
      <li key={item} className="flex gap-2">
        <HiCheck className="text-blue-600 mt-0.5 flex-shrink-0" /> {item}
      </li>
    ))}
  </ul>
);

function Result({
  quote,
  calUrl,
  summary,
  onLeadAccepted,
  onBack,
  onRestart,
}: {
  quote: Quote;
  calUrl: string;
  summary: string;
  onLeadAccepted: () => void;
  onBack: () => void;
  onRestart: () => void;
}) {
  const hasBigQuery = quote.monthlyItems.some((m) => m.label === 'BigQuery reporting');
  const goodToKnow = [
    ...(quote.needsScoping ? ['Some answers need a quick look at your setup before the price is final.'] : []),
    ...quote.notes,
  ];

  return (
    <div>
      {quote.lowSpend && (
        <p className="mb-4 rounded-xl bg-orange-50 border border-orange-200 px-4 py-3 text-sm text-gray-700">
          <strong className="text-navy-900">Honest answer:</strong> under $5K/month in ads, a one-off {usd(SCOPING_FEE)} session
          is a better start than a monthly plan.
        </p>
      )}

      <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Recommended plan</p>
      <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-navy-900">{quote.plan.name}</h2>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="rounded-2xl bg-navy-900 text-white p-4 md:p-5">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">Setup, one-time</p>
          <p className="text-xl md:text-3xl font-black mt-1 text-white">
            {usd(quote.setupMin)}–{usd(quote.setupMax)}
          </p>
        </div>
        <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4 md:p-5">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-700">Monthly</p>
          <p className="text-xl md:text-3xl font-black mt-1 text-navy-900">
            {quote.plan.monthlyPrefix && <span className="text-sm font-bold text-gray-500 mr-1">{quote.plan.monthlyPrefix}</span>}
            {usd(quote.monthly)}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2">USD · monthly billed in advance · 3-month minimum</p>
      <p className="text-sm text-gray-700 mt-3">{QUOTE_ASSUMPTIONS}</p>

      {quote.spendFloor >= 10000 && (
        <p className="mt-3 text-sm text-gray-700">
          Meta reports on average {Math.round(META_CAPI_CPR_REDUCTION * 100)}% lower cost per result with CAPI. On {usd(quote.spendFloor)}/month of Meta
          spend, that&apos;s about <strong>{usd(Math.round(quote.spendFloor * META_CAPI_CPR_REDUCTION))}/month</strong>.
        </p>
      )}

      {/* Primary action, visible without scrolling */}
      <div className="mt-5 rounded-2xl bg-gradient-to-r from-navy-900 to-blue-900 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-grow">
          <p className="font-black text-white">Next: {usd(SCOPING_FEE)} scoping session</p>
          <p className="text-xs text-blue-200 mt-0.5">1 hour on your setup → fixed quote in 2 business days. Credited to setup if you go ahead.</p>
        </div>
        <a
          href={calUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('quote_cta_click', { quote_plan: quote.plan.id })}
          className="inline-flex justify-center items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-3 rounded-xl uppercase tracking-widest text-xs transition-colors whitespace-nowrap"
        >
          Book session <HiArrowRight />
        </a>
      </div>

      <QuoteLeadForm summary={summary} onAccepted={onLeadAccepted} />

      {/* Details, folded away */}
      <div className="mt-4">
        <Details title={`What ${usd(quote.monthly)}/month includes`}>
          <CheckList items={quote.plan.includes} />
          {hasBigQuery && (
            <>
              <p className="font-semibold mt-3 mb-1.5">BigQuery reporting (+{usd(BIGQUERY_MONTHLY)})</p>
              <CheckList items={BIGQUERY_INCLUDES} />
            </>
          )}
          <p className="text-xs text-gray-500 mt-3">Extra work beyond included hours is billed hourly. Unused hours don’t roll over.</p>
        </Details>

        {quote.access.length > 0 && (
          <Details title="Access you’ll need to give">
            <ul className="space-y-2">
              {quote.access.map((id) => (
                <li key={id}>
                  <span className="font-semibold text-navy-900">{ACCESS_ITEMS[id].label}</span>
                  <span className="block text-gray-500 text-xs">{ACCESS_ITEMS[id].how}</span>
                </li>
              ))}
            </ul>
          </Details>
        )}

        {goodToKnow.length > 0 && (
          <Details title="Good to know">
            <ul className="space-y-1.5 list-disc pl-5">
              {goodToKnow.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Details>
        )}
      </div>

      <div className="flex justify-between mt-4 text-sm font-bold">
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

// For visitors who are not ready to pay for a session. The price is already on screen;
// this only asks for an email so the quote can be followed up.
function QuoteLeadForm({ summary, onAccepted }: { summary: string; onAccepted: () => void }) {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await submitLead({
        email,
        subject: `QUOTE LEAD: ${website || email}`,
        message: `Website: ${website || 'N/A'}\n\n${summary}`,
        botcheck,
      });
      setStatus('sent');
      onAccepted();
    } catch (error) {
      console.error('Quote lead failed:', error);
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <p role="status" className="mt-4 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-sm font-semibold text-navy-900">
        Thanks, I have your answers. I&apos;ll look at your setup and reply to {email}.
      </p>
    );
  }

  const input =
    'w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none text-sm text-navy-900';
  return (
    <form onSubmit={onSubmit} className="mt-4 rounded-2xl border-2 border-gray-200 p-5">
      <p className="font-black text-navy-900">Not ready to book? Send me this quote.</p>
      <p className="text-xs text-gray-500 mt-0.5 mb-3">Free. I&apos;ll read your answers and reply by email.</p>
      <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-2">
        <input
          type="email"
          required
          autoComplete="email"
          aria-label="Your email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={input}
        />
        <input
          type="text"
          autoComplete="url"
          aria-label="Your website (optional)"
          placeholder="Website (optional)"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className={input}
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="bg-navy-900 hover:bg-navy-800 disabled:opacity-60 text-white font-black px-5 py-3 rounded-xl uppercase tracking-widest text-xs transition-colors whitespace-nowrap"
        >
          {status === 'sending' ? 'Sending…' : 'Send'}
        </button>
      </div>
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={botcheck}
        onChange={(e) => setBotcheck(e.target.value)}
        className="hidden"
      />
      {status === 'error' && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          That didn&apos;t send. Please try again, or email{' '}
          <a className="font-semibold underline" href="mailto:developer@tagspecialist.io">
            developer@tagspecialist.io
          </a>
          .
        </p>
      )}
    </form>
  );
}
