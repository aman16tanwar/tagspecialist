import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi';
import { SCOPING_FEE, usd } from '@/data/quoteRules';

// The call to action for every server-side service page (dark backgrounds): price first,
// paid session second, plus an optional third text link.
export default function QuoteCtas({
  service = 'tracking',
  more,
}: {
  service?: string;
  more?: { href: string; label: string };
}) {
  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/quote"
          className="bg-orange-500 text-white px-8 py-4 rounded-md font-heading font-semibold hover:bg-orange-600 transition-all shadow-lg inline-flex items-center justify-center gap-2 group"
        >
          Get a price
          <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link
          href={`/book-audit?service=${service}`}
          className="bg-white/10 text-white border-2 border-white/20 px-8 py-4 rounded-md font-heading font-semibold hover:bg-white/20 transition-all text-center"
        >
          Book a {usd(SCOPING_FEE)} debug session
        </Link>
      </div>
      {more && (
        <p className="mt-5 text-center">
          <Link href={more.href} className="text-blue-200 hover:text-white underline underline-offset-4 text-sm font-semibold">
            {more.label}
          </Link>
        </p>
      )}
    </>
  );
}
