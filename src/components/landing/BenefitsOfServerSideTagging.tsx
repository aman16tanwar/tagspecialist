'use client';

import { motion } from 'framer-motion';
import {
  HiShieldCheck,
  HiLightningBolt,
  HiChartBar,
  HiDatabase,
  HiGlobe,
  HiClock,
  HiEye,
  HiChevronDown,
  HiChevronUp,
} from 'react-icons/hi';
import { useState } from 'react';
import QuoteCtas from '@/components/cta/QuoteCtas';

interface FAQ {
  q: string;
  a: string;
}

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function BenefitsOfServerSideTagging() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const benefits = [
    {
      icon: HiChartBar,
      title: 'Capture More Complete Conversion Data',
      description:
        'Ad blockers and browser restrictions like ITP silently kill your conversion tracking. Server-side tagging bypasses these by routing data through your own server, capturing conversions that client-side tags miss entirely.',
      stat: '5–17%',
      statLabel: 'more conversions with Enhanced Conversions (Google)',
    },
    {
      icon: HiShieldCheck,
      title: 'Ad Blocker & ITP Bypass',
      description:
        'Some visitors run ad blockers that prevent your Meta Pixel, Google Ads tag, and GA4 from firing. Server-side tagging uses your first-party domain, which reduces the data lost to browser restrictions and some ad blockers.',
      stat: '1st-party',
      statLabel: 'requests go through your own subdomain',
    },
    {
      icon: HiLightningBolt,
      title: 'Faster Website Performance',
      description:
        'Every client-side tag adds JavaScript that slows your page load. Server-side tagging moves this processing off the browser — fewer scripts, faster page loads, better Core Web Vitals, and improved SEO rankings.',
      stat: 'Fewer',
      statLabel: 'third-party scripts in the browser',
    },
    {
      icon: HiGlobe,
      title: 'GDPR, CCPA & Privacy Compliance',
      description:
        'Control exactly what data is sent to third-party platforms. Strip PII, enforce consent decisions, and filter sensitive data on your server before it reaches Google, Meta, or TikTok. Centralized privacy control.',
      stat: '100%',
      statLabel: 'data control before third-party sharing',
    },
    {
      icon: HiDatabase,
      title: 'Better Ad Platform Performance',
      description:
        'More complete conversion data means ad platform algorithms optimize better. Google Ads Smart Bidding and Meta Advantage+ need accurate signals. Server-side tagging feeds them the data they need to lower your CPA.',
      stat: '13%',
      statLabel: 'lower cost per result, CAPI + Pixel (Meta, 2022)',
    },
    {
      icon: HiClock,
      title: 'Extended First-Party Cookie Lifespan',
      description:
        'Safari ITP limits client-side cookies to 7 days (or 24 hours from ads). Server-side tagging sets cookies from your domain with extended lifespans, maintaining user identity for accurate attribution across sessions.',
      stat: '7→400+',
      statLabel: 'days cookie lifespan (Safari)',
    },
    {
      icon: HiEye,
      title: 'Data Enrichment at the Server Level',
      description:
        'Enrich events with CRM data, customer segments, lifetime value, or product margins before sending to analytics — all without exposing sensitive data to the browser. Turn raw pageviews into actionable business insights.',
      stat: 'Real-time',
      statLabel: 'server-side data enrichment',
    },
  ];

  const comparisonRows = [
    { feature: 'Conversion data captured', clientSide: '60-70%', serverSide: '95-100%' },
    { feature: 'Ad blocker resilience', clientSide: 'None — blocked entirely', serverSide: 'Full bypass via first-party domain' },
    { feature: 'Cookie lifespan (Safari)', clientSide: '7 days (ITP limited)', serverSide: '400+ days (server-set)' },
    { feature: 'Page load impact', clientSide: 'High — multiple JS tags', serverSide: 'Minimal — single request' },
    { feature: 'Privacy compliance', clientSide: 'Limited — data sent to browser', serverSide: 'Full — centralized data control' },
    { feature: 'Data enrichment', clientSide: 'Not possible', serverSide: 'CRM, LTV, segment data at server' },
    { feature: 'Meta CAPI support', clientSide: 'Browser pixel only', serverSide: 'Direct server-to-server API' },
    { feature: 'Google Ads Enhanced Conversions', clientSide: 'Client-side only', serverSide: 'Server-side with hashed PII' },
  ];

  const faqs: FAQ[] = [
    {
      q: 'What is server-side tagging?',
      a: 'Server-side tagging moves your tracking and analytics data collection from the user\'s browser to a server you control. Instead of JavaScript tags firing in the browser (where they can be blocked), events are sent to your server first, then forwarded to platforms like GA4, Google Ads, and Meta — with full control over what data is shared.',
    },
    {
      q: 'What are the main benefits of server-side tagging?',
      a: 'The key benefits are: more complete conversion data (less lost to browser restrictions and some ad blockers), faster website performance (fewer client-side scripts), better privacy compliance (GDPR/CCPA), improved ad platform performance through more complete conversion signals, extended cookie lifespans for better attribution, and the ability to enrich data with CRM/business data at the server level.',
    },
    {
      q: 'What are the advantages of server-side tagging over client-side tagging?',
      a: 'The main advantages of server-side tagging over client-side tagging are: (1) first-party delivery reduces the data lost to browser restrictions and some ad blockers, (2) it processes data on a server you control instead of in the browser, giving you a centralized point to enforce consent, strip PII, and enrich events with CRM data, (3) it extends first-party cookie lifespans from Safari\'s 7-day ITP limit to 400+ days, (4) it reduces the JavaScript footprint on your site, improving Core Web Vitals and page load speed, and (5) it sends server-to-server conversion events via APIs (Meta CAPI, Google Ads Enhanced Conversions, TikTok Events API) that browsers cannot block. Google reports Enhanced Conversions recover 5-17% additional conversions, and Meta reports around 13% lower cost per action for advertisers running the Conversions API alongside the Pixel.',
    },
    {
      q: 'How much does server-side tagging improve conversion tracking?',
      a: 'It depends on how much signal your current setup is losing. This varies by industry and audience — sites with tech-savvy audiences (higher ad blocker usage) see even greater improvements. Google reports Enhanced Conversions recover 5-17% additional conversions.',
    },
    {
      q: 'Is server-side tagging worth the investment?',
      a: 'If you spend $10K+ per month on digital ads, server-side tagging is almost certainly worth it. Recovered conversion data means better algorithm optimization, lower CPAs, and more accurate attribution. Whether that pays back in the first month depends on your spend and how much signal you are currently losing.',
    },
    {
      q: 'Does server-side tagging replace Google Tag Manager?',
      a: 'No — server-side tagging works alongside your existing GTM setup. You keep your web container for sending events, and add a server container that processes and routes those events. It\'s an upgrade, not a replacement.',
    },
    {
      q: 'How does server-side tagging help with GDPR and CCPA?',
      a: 'Server-side tagging gives you a central chokepoint for data flowing to third parties. You can enforce consent decisions, strip personally identifiable information (PII), redact sensitive fields, and ensure only compliant data reaches platforms like Google and Meta — all before the data leaves your infrastructure.',
    },
    {
      q: 'How long does it take to implement server-side tagging?',
      a: 'A basic implementation takes 1-2 weeks. A full enterprise setup with Meta CAPI, Google Ads Enhanced Conversions, consent management, and data enrichment takes 3-4 weeks. At TagSpecialist, I handle everything end-to-end.',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-900 to-navy-800 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 rounded-full filter blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500 rounded-full filter blur-3xl" />
        </div>
        <div className="content-container py-16 lg:py-24 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-orange-400 font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Server-Side Tagging Guide
            </p>
            <h1 className="text-white text-[32px] lg:text-[52px] leading-[1.1] tracking-tight mb-6">
              Benefits of Server-Side Tagging:{' '}
              <span className="text-orange-400">Why Leading Brands Are Making the Switch</span>
            </h1>
            <p className="text-gray-300 text-lg lg:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
              Ad blockers hide some of your conversions. Browser restrictions shorten cookies to 7 days.
              Your ad platforms are optimizing on incomplete signals. Server-side tagging helps recover some of that signal.
            </p>
            <QuoteCtas more={{ href: '/server-side-tagging-guide', label: 'Read the full technical guide' }} />
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid sm:grid-cols-3 gap-4 mt-16 max-w-4xl mx-auto"
          >
            {[
              { value: '13%', label: 'Lower cost per result, CAPI + Pixel (Meta, 2022)' },
              { value: '5–17%', label: 'More conversions, Enhanced Conversions (Google)' },
              { value: '7 days', label: 'Safari limit on browser-set cookies' },
            ].map((stat, i) => (
              <div key={i} className="text-center bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-2xl lg:text-3xl font-heading font-bold text-orange-400">
                  {stat.value}
                </p>
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Answer-First Summary for AI/AEO */}
      <section className="py-10 bg-gray-50 border-b border-gray-200" data-speakable="true">
        <div className="content-container">
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 text-base leading-relaxed">
              <strong>The main benefits of server-side tagging</strong> are: capturing <strong>more complete conversion data</strong>, improving website performance through reduced client-side JavaScript, ensuring <strong>GDPR/CCPA privacy compliance</strong> with centralized data control, extending first-party cookie lifespans from <strong>7 days to 400+ days</strong>, improving ad platform performance (Google reports <strong>5-17% more conversions</strong> with Enhanced Conversions, and a 2022 Meta study found <strong>13% lower cost per result</strong> with CAPI and the Pixel together), and enabling server-level data enrichment before vendor transmission. Server-side tagging routes tracking data through your own server instead of loading scripts in the browser, giving you full control over what data reaches third-party platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="section-padding bg-white">
        <div className="content-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2>7 Key Benefits and Advantages of Server-Side Tagging</h2>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
              These advantages of server-side tagging directly translate to better marketing ROI and lower cost per acquisition.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{benefit.description}</p>
                    <div className="bg-navy-50 rounded-lg p-3 inline-flex items-center gap-3">
                      <span className="text-xl font-heading font-bold text-navy-900">
                        {benefit.stat}
                      </span>
                      <span className="text-sm text-gray-600">{benefit.statLabel}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-gray-50">
        <div className="content-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2>Server-Side vs Client-Side Tagging: Full Comparison</h2>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
              See exactly what you gain by moving from browser-based to server-based tracking.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto overflow-x-auto"
          >
            <table className="w-full bg-white rounded-xl shadow-sm border border-gray-200">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th className="text-left px-6 py-4 font-heading font-semibold rounded-tl-xl">Feature</th>
                  <th className="text-left px-6 py-4 font-heading font-semibold">Client-Side</th>
                  <th className="text-left px-6 py-4 font-heading font-semibold rounded-tr-xl">
                    Server-Side
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="px-6 py-4 font-semibold text-navy-900">{row.feature}</td>
                    <td className="px-6 py-4 text-gray-500">{row.clientSide}</td>
                    <td className="px-6 py-4 text-green-700 font-medium">{row.serverSide}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white">
        <div className="content-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2>How Server-Side Tagging Works</h2>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
              A simple shift in architecture that delivers outsized results.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Browser Sends Events to Your Server',
                description:
                  'Instead of sending data directly to Google, Meta, and TikTok from the browser (where it gets blocked), events go to your first-party server endpoint first.',
              },
              {
                step: '2',
                title: 'Server Processes & Enriches',
                description:
                  'Your server validates the data, enforces consent rules, strips PII, and enriches events with CRM data — all before any third party sees it.',
              },
              {
                step: '3',
                title: 'Server Sends to Platforms',
                description:
                  'Clean, enriched, consent-compliant data is sent server-to-server to Google Ads, Meta CAPI, GA4, TikTok, and others via their APIs.',
              },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-orange-500 text-white flex items-center justify-center mx-auto mb-4 text-xl font-heading font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Results */}
      <section className="section-padding bg-navy-900 text-white">
        <div className="content-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2 className="text-white">Real Results from Server-Side Tagging</h2>
            <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
              These are actual results from TagSpecialist implementations, not theoretical projections.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                client: 'DTC Fashion Brand',
                result: 'Attribution Rebuilt',
                detail: 'Server-side tagging plus first-party attribution surfaced conversions that client-side tracking was missing entirely.',
              },
              {
                client: 'B2B SaaS Company',
                result: '35% Lower CPL',
                detail: 'More conversion signal through server-side Meta CAPI and Google Ads Enhanced Conversions.',
              },
              {
                client: 'E-commerce (Shopify)',
                result: 'Server-Side CAPI Live',
                detail: 'Server-side CAPI implementation to recover conversions lost to iOS privacy limits and ad blockers.',
              },
            ].map((cs, i) => (
              <motion.div
                key={cs.client}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.15 }}
                className="bg-white/5 border border-white/10 rounded-xl p-8"
              >
                <p className="text-orange-400 font-heading font-semibold text-sm mb-2">
                  {cs.client}
                </p>
                <p className="text-3xl font-heading font-bold text-white mb-3">{cs.result}</p>
                <p className="text-gray-400">{cs.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="content-container max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2>Frequently Asked Questions About Server-Side Tagging</h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.05 }}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-heading font-semibold text-navy-900">{faq.q}</span>
                  {activeFaq === i ? (
                    <HiChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <HiChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                {activeFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="content-container text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-white mb-4">Ready to Recover Lost Conversions?</h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Book a 1-hour Tracking Debug Session ($150 USD). Bring your broken GTM, sGTM or GA4 setup, we debug it
              live, and you leave with it working or with a clear plan for what&apos;s left. The $150 is credited toward your project if you go ahead.
            </p>
            <QuoteCtas more={{ href: '/managed-tracking', label: 'See managed tracking plans' }} />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
