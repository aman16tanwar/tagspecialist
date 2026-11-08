'use client';

import { useEffect, useState } from 'react';

// Audit checklist for a landing page -> separate store journey. Progress is kept in
// localStorage so a reader can work through it across sessions; every access is wrapped
// because storage can throw (private mode, blocked site data) and the list must still work.

type Owner = 'site' | 'tags';

interface Item {
  id: string;
  owner: Owner;
  title: string;
  check: string;
}

interface Group {
  title: string;
  items: Item[];
}

const GROUPS: Group[] = [
  {
    title: 'Consent',
    items: [
      {
        id: 'one-cmp',
        owner: 'site',
        title: 'One Accept covers both domains',
        check: 'Accept on the landing page, click through to the store. If a banner appears again, consent is not shared.',
      },
      {
        id: 'banner-first',
        owner: 'site',
        title: 'CMP loads before the tag manager',
        check: 'View source: the CMP script is in <head> above GTM, with no defer, lazy-loading or Rocket Loader.',
      },
      {
        id: 'default-set',
        owner: 'site',
        title: 'Consent Mode default is set before the first tag',
        check: 'GTM Preview > Consent Initialization > Consent tab shows On-page Default values, not "Not set".',
      },
    ],
  },
  {
    title: 'Click ID handoff',
    items: [
      {
        id: 'url-passthrough',
        owner: 'tags',
        title: 'Conversion Linker on both sites, with cross-domain linking and URL passthrough',
        check: 'Conversion Linker fires on All Pages in both containers. The landing page linker lists the store domain in Auto Link Domains and has URL passthrough on. Reject the banner, click Buy Now: the store URL should carry _gl.',
      },
      {
        id: 'fbclid-forward',
        owner: 'tags',
        title: 'fbclid reaches the store',
        check: 'Land with ?fbclid=test123, click Buy Now: the store URL should end with fbclid=test123, and the store pixel should fire on that first page (so _fbc gets set).',
      },
      {
        id: 'redirects',
        owner: 'site',
        title: 'No redirect strips query parameters',
        check: 'DevTools > Network: every 301/302 on the way to the store keeps the full query string.',
      },
    ],
  },
  {
    title: 'Conversions',
    items: [
      {
        id: 'primary-product',
        owner: 'tags',
        title: 'Primary conversion counts only the advertised product',
        check: 'The purchase trigger filters on product name in the items array; other products are Secondary.',
      },
      {
        id: 'capi',
        owner: 'tags',
        title: 'Meta purchases sent server-side and deduplicated',
        check: 'Events Manager shows Purchase from Browser and Server, deduplicated on event_id.',
      },
      {
        id: 'user-data',
        owner: 'site',
        title: 'Purchase dataLayer includes email and phone',
        check: 'The purchase push on the confirmation page has user_data with email and phone.',
      },
    ],
  },
  {
    title: 'Test',
    items: [
      {
        id: 'test-matrix',
        owner: 'tags',
        title: 'Ignore, reject and accept all behave correctly',
        check: 'Ignore/reject: no Meta requests, no ad cookies, click ID still on the store URL. Accept: no second banner, test purchase counted once in each platform.',
      },
    ],
  },
];

const ALL_ITEMS = GROUPS.flatMap((g) => g.items);
const STORAGE_KEY = 'ts-checklist-cross-domain-consent';

const OWNER_LABEL: Record<Owner, string> = {
  site: 'Site / store team',
  tags: 'Tag manager / ads',
};

export default function CrossDomainConsentChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<'all' | Owner>('all');
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setDone(JSON.parse(saved));
    } catch {
      // Storage unavailable: start empty.
    }
  }, []);

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Progress just won't persist.
      }
      return next;
    });
  }

  function reset() {
    setDone({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clear.
    }
  }

  const visible = ALL_ITEMS.filter((i) => filter === 'all' || i.owner === filter);
  const completed = visible.filter((i) => done[i.id]).length;
  const pct = visible.length ? Math.round((completed / visible.length) * 100) : 0;

  return (
    <div className="not-prose my-10 rounded-2xl border border-gray-200 bg-white overflow-hidden">
      <div className="bg-navy-900 px-5 py-4 text-white">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">Interactive checklist</p>
        <p className="text-lg font-bold text-white">Cross-domain consent and attribution audit</p>
        <p className="text-sm text-blue-100/80 mt-1">Tick items as you verify them. Progress is saved in this browser.</p>
      </div>

      <div className="border-b border-gray-200 bg-white px-5 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-gray-200 p-1" role="radiogroup" aria-label="Filter by owner">
            {(['all', 'site', 'tags'] as const).map((f) => (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={filter === f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  filter === f ? 'bg-navy-900 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {f === 'all' ? 'All' : OWNER_LABEL[f]}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="font-semibold text-navy-900 tabular-nums">
              {completed}/{visible.length} done
            </span>
            <button type="button" onClick={reset} className="text-gray-500 hover:text-red-600 underline-offset-2 hover:underline">
              Reset
            </button>
          </div>
        </div>
        <div className="mt-3 h-2 rounded-full bg-gray-100 overflow-hidden" aria-hidden>
          <div
            className={`h-full rounded-full transition-all duration-300 ${pct === 100 ? 'bg-emerald-500' : 'bg-blue-600'}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {GROUPS.map((group) => {
          const items = group.items.filter((i) => filter === 'all' || i.owner === filter);
          if (!items.length) return null;
          const groupDone = items.filter((i) => done[i.id]).length;
          return (
            <section key={group.title} className="px-5 py-4">
              <div className="flex items-center justify-between mb-3">
                <p className="font-bold text-navy-900">{group.title}</p>
                <p className="text-xs text-gray-500 tabular-nums">
                  {groupDone}/{items.length}
                </p>
              </div>
              <ul className="space-y-2">
                {items.map((item) => {
                  const isDone = !!done[item.id];
                  const isOpen = open === item.id;
                  return (
                    <li key={item.id} className={`rounded-lg border transition-colors ${isDone ? 'border-emerald-200 bg-emerald-50/50' : 'border-gray-200'}`}>
                      <div className="flex items-start gap-3 p-3">
                        <input
                          id={`chk-${item.id}`}
                          type="checkbox"
                          checked={isDone}
                          onChange={() => toggle(item.id)}
                          className="mt-1 h-4 w-4 flex-shrink-0 rounded border-gray-300 text-emerald-600 focus:ring-blue-600 cursor-pointer"
                        />
                        <div className="flex-1 min-w-0">
                          <label
                            htmlFor={`chk-${item.id}`}
                            className={`block text-sm font-medium cursor-pointer ${isDone ? 'text-gray-500 line-through' : 'text-gray-900'}`}
                          >
                            {item.title}
                          </label>
                          <span className={`mt-1 inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full ${item.owner === 'site' ? 'bg-orange-50 text-orange-700' : 'bg-blue-50 text-blue-700'}`}>
                            {OWNER_LABEL[item.owner]}
                          </span>
                          {isOpen && <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.check}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : item.id)}
                          aria-expanded={isOpen}
                          className="flex-shrink-0 text-xs font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
                        >
                          {isOpen ? 'Hide' : 'How to check'}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      {pct === 100 && (
        <p className="border-t border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-800">
          All verified. Re-run the test matrix after any CMP, theme or store platform change.
        </p>
      )}
    </div>
  );
}
