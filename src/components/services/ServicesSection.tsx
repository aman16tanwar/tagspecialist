'use client';

import React from 'react';
import Link from 'next/link';
import { HiDatabase, HiArrowRight, HiLightningBolt, HiCheckCircle, HiBookOpen } from 'react-icons/hi';
import { IconType } from 'react-icons';
import { BIGQUERY_MONTHLY, OWN_CLOUD_BUILD, PLANS, usd } from '@/data/quoteRules';

interface BuyOption {
    label: string;
    price: string;
    note: string;
    cta: string;
    href: string;
    primary?: boolean;
}

interface Service {
    title: string;
    icon: IconType;
    tag?: string;
    description: string;
    features: string[];
    options: BuyOption[];
    guideLink?: string;
    guideLinkText?: string;
}

// Two services only. Server-side tracking is the lead offer; BigQuery builds on the data it collects.
// Stats are platform-official figures only (Meta, Google).
const stats = [
    { value: '13%', label: 'Lower cost per result', source: 'Meta, CAPI + Pixel' },
    { value: '8%', label: 'More attributed conversions', source: 'Meta, CAPI + Pixel' },
    { value: '5–17%', label: 'More conversions recovered', source: 'Google, Enhanced Conversions' },
];

const services: Service[] = [
    {
        title: 'Server-Side Tracking',
        icon: HiLightningBolt,
        tag: 'Main service',
        description:
            'Your conversions go from your own subdomain straight to Meta, Google Ads and GA4, which reduces the data lost to browser restrictions and some ad blockers.',
        features: [
            'Server-side GTM on your own first-party subdomain',
            'Meta Conversions API and Google Ads Enhanced Conversions',
            'TikTok, Microsoft, LinkedIn, Pinterest or Floodlight if you need them',
            'GA4 and dataLayer fixes so the data going out is right',
            'Consent Mode v2',
            'Monitoring and alerts after launch',
        ],
        options: [
            {
                label: 'Managed',
                price: `From ${usd(PLANS.starter.monthly)}/mo`,
                note: `Plus one-time setup from ${usd(PLANS.starter.setupFrom)}. I host, monitor and maintain it.`,
                cta: 'Get a price',
                href: '/quote',
                primary: true,
            },
            {
                label: 'Built in your Google Cloud',
                price: OWN_CLOUD_BUILD,
                note: 'You own the infrastructure. Fixed quote after a $150 session.',
                cta: 'Book a $150 session',
                href: '/book-audit?service=tracking',
            },
        ],
        guideLink: '/server-side-tagging-guide',
        guideLinkText: 'Read the server-side tagging guide',
    },
    {
        title: 'BigQuery Marketing Data',
        icon: HiDatabase,
        description:
            'Put your GA4 and CRM data side by side in BigQuery you own, and send the deals that actually closed back to your ad platforms.',
        features: [
            'GA4 → BigQuery export with clean reporting tables',
            'CRM data (HubSpot, Salesforce, Zoho, booking engines) joined with GA4',
            'Closed deals sent back to Google Ads and Meta as conversions',
            'Looker Studio dashboards',
            'Cost limits and export monitoring',
            'Runs in your own Google Cloud account, so the data stays yours',
        ],
        options: [
            {
                label: 'Add to a managed plan',
                price: `+${usd(BIGQUERY_MONTHLY)}/mo`,
                note: 'GA4 export, reporting tables and dashboard upkeep.',
                cta: 'Get a price',
                href: '/quote',
                primary: true,
            },
            {
                label: 'CRM join or full warehouse',
                price: 'Fixed quote',
                note: 'Scoped in a $150 session, credited toward the project.',
                cta: 'Book a $150 session',
                href: '/book-audit?service=data-engineering',
            },
        ],
    },
];

const ServicesSection: React.FC = () => {
    return (
        <section id="services" className="pt-20 pb-10 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-navy-900 mb-4 uppercase tracking-tighter">
                        Server-Side Tracking and BigQuery Services
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Server-side tracking is what I build every day. BigQuery is how you get more out of the data it collects.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto mb-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {stats.map((s) => (
                        <div key={s.label} className="text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                            <div className="text-4xl font-black text-blue-600 mb-1">{s.value}</div>
                            <div className="text-xs font-bold text-navy-900 uppercase tracking-widest">{s.label}</div>
                            <div className="text-[11px] text-gray-500 mt-1">{s.source}</div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 lg:max-w-6xl mx-auto gap-8 mb-8">
                    {services.map((service) => {
                        const Icon = service.icon;
                        const main = !!service.tag;
                        return (
                            <div
                                key={service.title}
                                className={`rounded-3xl p-8 border-2 flex flex-col ${main ? 'border-blue-600 bg-white shadow-xl' : 'border-gray-200 bg-gray-50'}`}
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className="p-4 bg-blue-50 rounded-2xl border border-gray-200">
                                        <Icon className="w-8 h-8 text-blue-600" />
                                    </div>
                                    {service.tag && (
                                        <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-blue-600 text-white">
                                            {service.tag}
                                        </span>
                                    )}
                                </div>

                                <h3 className="text-2xl font-black text-navy-900 mb-3 leading-tight">{service.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed font-medium">{service.description}</p>

                                <ul className="space-y-3 mb-6">
                                    {service.features.map((f) => (
                                        <li key={f} className="flex items-start gap-3">
                                            <HiCheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                                            <span className="text-sm text-navy-900 font-semibold">{f}</span>
                                        </li>
                                    ))}
                                </ul>

                                {service.guideLink && (
                                    <Link
                                        href={service.guideLink}
                                        className="inline-flex items-center gap-2 mb-6 text-xs font-bold text-blue-600 hover:text-blue-700"
                                    >
                                        <HiBookOpen className="w-4 h-4" />
                                        <span className="underline underline-offset-2">{service.guideLinkText}</span>
                                    </Link>
                                )}

                                <div className="mt-auto pt-6 border-t border-gray-200 grid sm:grid-cols-2 gap-3">
                                    {service.options.map((o) => (
                                        <div key={o.label} className="rounded-2xl border border-gray-200 bg-white p-4 flex flex-col">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">{o.label}</p>
                                            <p className="text-2xl font-black text-navy-900 mt-1">{o.price}</p>
                                            <p className="text-xs text-gray-600 mt-1 mb-4">{o.note}</p>
                                            <Link
                                                href={o.href}
                                                className={`mt-auto inline-flex items-center justify-center gap-2 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest transition-colors ${
                                                    o.primary
                                                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                                                        : 'border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white'
                                                }`}
                                            >
                                                {o.cta} <HiArrowRight />
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
