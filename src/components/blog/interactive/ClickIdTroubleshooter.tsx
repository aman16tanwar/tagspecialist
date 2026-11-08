'use client';

import { useState } from 'react';

// Yes/no troubleshooting flow, ordered along the visitor's journey so the first failing
// step is where the click ID drops. The full path stays visible as a vertical flowchart:
// answered steps above, the current question open, upcoming steps greyed out below.

interface Step {
  question: string;
  how: string;
  // Which answer means "this part works". Most are yes; the second-banner step is no.
  good: 'yes' | 'no';
  fix: string;
}

const STEPS: Step[] = [
  {
    question: 'Does a test purchase fire every tag in GTM Preview?',
    how: 'Run a test order in Preview on the store container. Look for the purchase tags for Google Ads, Meta and GA4.',
    good: 'yes',
    fix: 'Fix the basic tag setup first: triggers, purchase dataLayer and tag configuration. The click ID checks below only matter once the tags fire.',
  },
  {
    question: 'Does the landing page set a consent default before any tag fires?',
    how: 'In GTM Preview on the landing page, click the first event (Consent Initialization). The Consent tab should show On-page Default values, not "Not set".',
    good: 'yes',
    fix: 'Move the cookie banner script into <head> above GTM, remove defer and lazy-loading, and turn on Consent Mode in the banner (Fix 2).',
  },
  {
    question: 'Accept the banner, click Buy Now. Does the store URL contain _gl?',
    how: 'Open the landing page with ?gclid=TEST_G&fbclid=TEST_F in an incognito window, accept the banner, click Buy Now and read the store URL.',
    good: 'yes',
    fix: 'Add a Conversion Linker on All Pages with Enable linking across domains on, and the store domain in Auto Link Domains. Also check that no redirect strips the query string (Fix 3).',
  },
  {
    question: 'Does the store URL also contain fbclid=TEST_F?',
    how: 'Same test as the previous step. Look for fbclid in the store URL.',
    good: 'yes',
    fix: 'Add the fbclid forwarding tag to the landing page. It copies fbclid onto store links when they are clicked (Fix 4).',
  },
  {
    question: 'Did the store show a second cookie banner?',
    how: 'You already accepted on the landing page. Watch for a banner when the store loads.',
    good: 'no',
    fix: 'Use one consent setup for both domains: the same CMP account, or its cross-domain consent sharing. Most visitors ignore a second banner (Fix 1).',
  },
  {
    question: 'Now reject the banner instead. Does the store URL still contain _gl?',
    how: 'New incognito window, same test URL, click Reject, then Buy Now.',
    good: 'yes',
    fix: 'Turn on Enable URL passthrough on the Conversion Linker (or url_passthrough on the Google tag), so the click travels without cookies when consent is denied (Fix 3).',
  },
  {
    question: 'Does the store’s Conversion Linker fire on the first store page?',
    how: 'Open GTM Preview on the store container and repeat the accept test. The Conversion Linker should fire on the page that still has _gl in the URL.',
    good: 'yes',
    fix: 'Add a Conversion Linker on All Pages in the store container. Without it, the store never reads _gl and the purchase has no click to credit.',
  },
  {
    question: 'Does the Meta pixel fire on that first store page and set the _fbc cookie?',
    how: 'After accepting, check DevTools > Application > Cookies on the store domain for _fbc containing TEST_F.',
    good: 'yes',
    fix: 'The pixel must fire while fbclid is still in the URL. Fire it on the first page once consent is granted. Shared consent (Fix 1) usually solves this.',
  },
  {
    question: 'Does Events Manager show the purchase from both Browser and Server, deduplicated?',
    how: 'Meta Events Manager > your dataset > Purchase. Check the connection method and the deduplication details.',
    good: 'yes',
    fix: 'Send purchases through the Conversions API with the order ID as event_id, so pixel and server events count once (Fix 5).',
  },
];

type Answer = 'yes' | 'no';

export default function ClickIdTroubleshooter() {
  // answers[i] is the reader's answer to step i; current = answers.length.
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [failed, setFailed] = useState<number | null>(null);

  const current = answers.length;
  const finished = current >= STEPS.length;
  const issues = answers.filter((a, i) => a !== STEPS[i].good).length;

  function answer(a: Answer) {
    if (a === STEPS[current].good) {
      setAnswers([...answers, a]);
    } else {
      setFailed(current);
    }
  }

  function continueAfterFix() {
    if (failed === null) return;
    setAnswers([...answers, STEPS[failed].good === 'yes' ? 'no' : 'yes']);
    setFailed(null);
  }

  function back() {
    if (failed !== null) {
      setFailed(null);
      return;
    }
    setAnswers(answers.slice(0, -1));
  }

  function restart() {
    setAnswers([]);
    setFailed(null);
  }

  return (
    <div className="not-prose my-10 rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-gray-200 bg-gray-50 px-5 py-3">
        <div>
          <div className="text-sm font-bold text-navy-900">Yes / No troubleshooter</div>
          <div className="text-xs text-gray-500">Answer yes or no. Stop at the first problem and fix it.</div>
        </div>
        <div className="text-xs font-semibold text-gray-500 tabular-nums whitespace-nowrap">
          {Math.min(current + 1, STEPS.length)} / {STEPS.length}
        </div>
      </div>

      <ol className="px-5 py-5">
        {STEPS.map((step, i) => {
          const done = i < current;
          const isCurrent = i === current && !finished;
          const wasProblem = done && answers[i] !== step.good;
          const last = i === STEPS.length - 1;

          const dot = done
            ? wasProblem
              ? 'bg-amber-500 text-white'
              : 'bg-emerald-500 text-white'
            : isCurrent
              ? failed === i
                ? 'bg-red-500 text-white'
                : 'bg-blue-600 text-white ring-4 ring-blue-100'
              : 'bg-gray-200 text-gray-500';

          return (
            <li key={step.question} className="relative flex gap-4">
              {/* Connector line + node */}
              <div className="flex flex-col items-center">
                <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${dot}`}>
                  {done ? (wasProblem ? '!' : '✓') : i + 1}
                </span>
                {!last && <span className={`w-0.5 flex-1 ${done ? 'bg-emerald-300' : 'bg-gray-200'}`} />}
              </div>

              <div className={`flex-1 min-w-0 ${last ? '' : 'pb-5'}`}>
                <div
                  className={`text-sm leading-snug pt-1 ${
                    isCurrent ? 'font-bold text-navy-900 text-base' : done ? 'text-gray-700' : 'text-gray-400'
                  }`}
                >
                  {step.question}
                  {done && (
                    <span className={`ml-2 text-xs font-semibold ${wasProblem ? 'text-amber-700' : 'text-emerald-700'}`}>
                      {wasProblem ? 'fixed' : answers[i] === 'yes' ? 'Yes' : 'No'}
                    </span>
                  )}
                </div>

                {isCurrent && failed !== i && (
                  <div className="mt-2">
                    <div className="text-sm text-gray-600 mb-3">{step.how}</div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => answer('yes')}
                        className="px-5 py-2 text-sm font-semibold rounded-lg bg-navy-900 text-white hover:bg-navy-800"
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => answer('no')}
                        className="px-5 py-2 text-sm font-semibold rounded-lg border border-gray-300 text-gray-800 hover:border-navy-900"
                      >
                        No
                      </button>
                      {current > 0 && (
                        <button type="button" onClick={back} className="px-3 py-2 text-sm text-gray-500 hover:text-navy-900">
                          ← Back
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {isCurrent && failed === i && (
                  <div className="mt-2 rounded-lg border border-red-200 bg-red-50 p-3">
                    <div className="text-sm font-bold text-red-800 mb-1">Found it: your click ID drops here</div>
                    <div className="text-sm text-red-900">{step.fix}</div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <button
                        type="button"
                        onClick={continueAfterFix}
                        className="px-4 py-2 text-sm font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700"
                      >
                        Fixed it, next check
                      </button>
                      <button type="button" onClick={back} className="px-3 py-2 text-sm text-red-700 hover:text-red-900">
                        ← Change answer
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {finished && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-emerald-200 bg-emerald-50 px-5 py-4">
          <div className="text-sm text-emerald-900">
            <span className="font-bold">All checks passed.</span>{' '}
            {issues > 0
              ? `You fixed ${issues} problem${issues > 1 ? 's' : ''} along the way. Re-run the test to confirm.`
              : 'Your click IDs survive the trip to checkout.'}
          </div>
          <button type="button" onClick={restart} className="text-sm font-semibold text-emerald-800 underline underline-offset-2">
            Start again
          </button>
        </div>
      )}
    </div>
  );
}
