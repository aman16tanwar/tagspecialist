'use client';

import { useState } from 'react';

// Shows one ad visitor travelling ad -> landing page -> store (a different domain), and
// whether the two click IDs (gclid, fbclid) survive each hop. The reader makes the same
// choices a visitor makes, at the step where the banner appears, and sees who gets credit.

type Setup = 'before' | 'after';
type Choice = 'accept' | 'reject' | 'ignore';
type StoreChoice = 'accept' | 'ignore';
type Verdict = 'credited' | 'partial' | 'lost' | 'declined';

const VERDICT_STYLE: Record<Verdict, { box: string; icon: string; label: string }> = {
  credited: { box: 'border-emerald-300 bg-emerald-50 text-emerald-900', icon: '✓', label: 'Gets credit' },
  partial: { box: 'border-amber-300 bg-amber-50 text-amber-900', icon: '!', label: 'Partial credit' },
  lost: { box: 'border-red-300 bg-red-50 text-red-900', icon: '✕', label: 'No credit' },
  declined: { box: 'border-gray-300 bg-gray-50 text-gray-700', icon: '–', label: 'Not tracked, by choice' },
};

function Choices<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-colors ${
            value === o.value
              ? 'bg-blue-600 border-blue-600 text-white'
              : 'bg-white border-gray-300 text-gray-700 hover:border-blue-400'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function IdChip({ name, ok }: { name: string; ok: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
        ok ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
      }`}
    >
      <span aria-hidden>{ok ? '✓' : '✕'}</span>
      <span className={`font-mono ${ok ? '' : 'line-through'}`}>{name}</span>
      {!ok && <span className="font-normal">lost</span>}
    </span>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-gray-400 text-xl md:px-1" aria-hidden>
      <span className="md:hidden">↓</span>
      <span className="hidden md:inline">→</span>
    </div>
  );
}

export default function ConsentJourneySimulator() {
  const [setup, setSetup] = useState<Setup>('before');
  const [banner, setBanner] = useState<Choice>('accept');
  const [storeBanner, setStoreBanner] = useState<StoreChoice>('ignore');

  const after = setup === 'after';
  const accepted = banner === 'accept';

  // Does each click ID make it into the Buy Now link to the store?
  const gclidArrives = after || accepted;
  const fbclidArrives = after;

  // Can the store's tags use it? After the fix, consent is shared, so the store follows
  // the landing page choice. Before, the store asks again.
  const storeTagsOn = after ? accepted : storeBanner === 'accept';

  let google: { verdict: Verdict; why: string };
  let meta: { verdict: Verdict; why: string };

  if (after) {
    if (accepted) {
      google = { verdict: 'credited', why: 'The Conversion Linker carried the click to the store in _gl, and the visitor only said yes once.' };
      meta = { verdict: 'credited', why: 'fbclid reached the store, and the sale is also sent server-side.' };
    } else {
      google = { verdict: 'partial', why: 'URL passthrough carried the click without cookies, so Google can model the sale.' };
      meta = { verdict: 'declined', why: 'The visitor said no, so nothing goes to Meta. That is correct.' };
    }
  } else {
    if (storeTagsOn && gclidArrives) google = { verdict: 'credited', why: 'Only because the visitor accepted on both sites.' };
    else if (storeTagsOn) google = { verdict: 'lost', why: 'The sale is recorded, but the click ID was dropped on the landing page.' };
    else if (gclidArrives) google = { verdict: 'partial', why: 'The click ID arrived, but the second banner blocked the store tags.' };
    else google = { verdict: 'partial', why: 'No click ID, and the store tags are blocked. Google can only guess.' };

    meta = storeTagsOn
      ? { verdict: 'partial', why: 'The pixel sees the sale, but without fbclid Meta can only match it through other signals, so many sales aren’t linked to the ad.' }
      : { verdict: 'lost', why: 'The store pixel is blocked. Meta never sees the sale.' };
  }

  const storeParams = [
    gclidArrives ? '_gl=…' : null,
    fbclidArrives ? 'fbclid=…' : null,
  ].filter(Boolean);
  const storeUrl = `store.example.org/season-pass${storeParams.length ? '?' + storeParams.join('&') : ''}`;

  return (
    <div className="not-prose my-10 rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
      {/* Before / after tabs */}
      <div className="grid grid-cols-2 border-b border-gray-200" role="tablist" aria-label="Setup">
        {(['before', 'after'] as const).map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={setup === s}
            onClick={() => setSetup(s)}
            className={`px-4 py-3 text-left transition-colors border-b-2 ${
              setup === s
                ? s === 'before'
                  ? 'bg-red-50 border-red-500'
                  : 'bg-emerald-50 border-emerald-500'
                : 'bg-gray-50 border-transparent hover:bg-gray-100'
            }`}
          >
            <span className={`block text-sm font-bold ${setup === s ? 'text-navy-900' : 'text-gray-500'}`}>
              {s === 'before' ? 'Before the fix' : 'After the fix'}
            </span>
            <span className="block text-xs text-gray-500 mt-0.5">
              {s === 'before' ? 'Two banners, click IDs not forwarded' : 'One banner, click IDs forwarded'}
            </span>
          </button>
        ))}
      </div>

      <div className="p-5">
        <div className="text-sm text-gray-600 mb-4">
          Follow one visitor from your ad to the store. Choose what they do on the cookie banner and watch the two click IDs.
        </div>

        {/* The journey */}
        <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <div className="rounded-xl border border-gray-200 p-4">
            <div className="text-xs font-semibold text-blue-600 mb-1">1 · Clicks your ad</div>
            <div className="font-mono text-xs text-gray-500 break-all mb-3">www.example.com/?gclid=…&amp;fbclid=…</div>
            <div className="flex flex-wrap gap-1.5">
              <IdChip name="gclid" ok />
              <IdChip name="fbclid" ok />
            </div>
          </div>

          <Arrow />

          <div className="rounded-xl border-2 border-blue-300 bg-blue-50/50 p-4">
            <div className="text-xs font-semibold text-blue-600 mb-1">2 · Landing page</div>
            <div className="text-sm font-semibold text-navy-900 mb-2">Cookie banner: what do they do?</div>
            <Choices<Choice>
              label="Landing page cookie banner"
              value={banner}
              onChange={setBanner}
              options={[
                { value: 'accept', label: 'Accept' },
                { value: 'reject', label: 'Reject' },
                { value: 'ignore', label: 'Ignore' },
              ]}
            />
          </div>

          <Arrow />

          <div className="rounded-xl border border-gray-200 p-4">
            <div className="text-xs font-semibold text-blue-600 mb-1">3 · Clicks Buy Now, lands on the store</div>
            <div className="font-mono text-xs text-gray-500 break-all mb-3">{storeUrl}</div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              <IdChip name="gclid" ok={gclidArrives} />
              <IdChip name="fbclid" ok={fbclidArrives} />
            </div>
            {after ? (
              <div className="text-sm text-emerald-700 font-medium">✓ No second banner: their choice carries over</div>
            ) : (
              <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5">
                <div className="text-sm font-semibold text-amber-900 mb-2">A second cookie banner appears</div>
                <Choices<StoreChoice>
                  label="Store cookie banner"
                  value={storeBanner}
                  onChange={setStoreBanner}
                  options={[
                    { value: 'accept', label: 'Accept again' },
                    { value: 'ignore', label: 'Ignore' },
                  ]}
                />
              </div>
            )}
          </div>
        </div>

        {/* Result */}
        <div className="mt-6">
          <div className="text-sm font-bold text-navy-900 mb-2">They buy. Who gets credit for the sale?</div>
          <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
            {[
              { name: 'Google Ads', ...google },
              { name: 'Meta', ...meta },
            ].map((p) => {
              const v = VERDICT_STYLE[p.verdict];
              return (
                <div key={p.name} className={`rounded-xl border-2 p-4 ${v.box}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/80 font-bold" aria-hidden>
                      {v.icon}
                    </span>
                    <span className="font-bold">{p.name}:</span>
                    <span className="font-semibold">{v.label}</span>
                  </div>
                  <div className="text-sm mt-2 opacity-90">{p.why}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
