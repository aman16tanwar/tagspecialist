'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiChevronDown, HiArrowRight, HiCheckCircle } from 'react-icons/hi';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '../brand/Logo';
import { PLANS, usd } from '@/data/quoteRules';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Two services only: server-side tracking leads, BigQuery builds on it.
  const setupPackages = [
    { name: 'Server-Side Tracking', desc: `Meta CAPI, Google Ads and GA4 through your own subdomain. Managed from ${usd(PLANS.starter.monthly)}/mo.`, timeline: 'Setup + monthly', icon: '⚡', id: 'server-side', popular: true, href: '/managed-tracking' },
    { name: 'BigQuery Marketing Data', desc: 'GA4 and CRM data in BigQuery you own, with closed deals sent back to the ad platforms.', timeline: 'Add-on or project', icon: '🗄️', id: 'bigquery', href: '/bigquery-specialist' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200' : 'bg-transparent'}`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center cursor-pointer"
            onClick={() => router.push('/')}
          >
            <Logo variant="full" theme="dark" />
          </motion.div>

          <div className="hidden lg:flex items-center space-x-10">
            <div
              className="relative"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button className="text-gray-900 hover:text-blue-600 transition-colors duration-300 font-black text-xs uppercase tracking-[0.2em] flex items-center gap-1 py-4">
                Services <HiChevronDown className={`transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isMegaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-[1000px] bg-white border border-gray-200 rounded-3xl shadow-2xl p-8 grid grid-cols-12 gap-8"
                  >
                    <div className="col-span-4 border-r border-gray-100 pr-8">
                      <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-6">Services</h3>
                      <div className="space-y-4">
                        {setupPackages.map((pkg) => (
                          <Link
                            key={pkg.id}
                            href={pkg.href}
                            className={`block p-4 rounded-2xl transition-all border ${pkg.popular ? 'bg-blue-50/50 border-blue-100' : 'hover:bg-gray-50 border-transparent'}`}
                            onClick={() => setIsMegaMenuOpen(false)}
                          >
                            <div className="mb-1">
                              <span className="text-lg">{pkg.icon}</span>
                            </div>
                            <div className="font-black text-navy-900 text-sm mb-1 uppercase tracking-tight flex items-center gap-2">
                              {pkg.name}
                              {pkg.popular && <span className="bg-blue-600 text-white text-[8px] px-2 py-0.5 rounded-full">POPULAR</span>}
                            </div>
                            <p className="text-[11px] text-gray-500 font-bold leading-tight mb-2">{pkg.desc}</p>
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{pkg.timeline}</span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-4 border-r border-gray-100 pr-8 flex flex-col">
                      <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-6">What Will It Cost?</h3>
                      <p className="text-sm text-gray-600 font-medium leading-relaxed mb-6">
                        Answer a few questions about your setup and get a price range for server-side tracking in about 2 minutes. No email needed.
                      </p>
                      <Link
                        href="/quote"
                        onClick={() => setIsMegaMenuOpen(false)}
                        className="mt-auto inline-flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl uppercase text-[10px] tracking-widest"
                      >
                        Get a Quote <HiArrowRight />
                      </Link>
                    </div>

                    <div className="col-span-4">
                      <div className="bg-navy-900 rounded-3xl p-6 text-white h-full flex flex-col">
                        <div className="text-2xl mb-4">🎯</div>
                        <h4 className="font-black text-lg mb-2 uppercase tracking-tighter">Not sure where to start?</h4>
                        <p className="text-blue-200 text-xs font-bold leading-relaxed mb-6">Book a 1-hour paid debug session ($150). We fix what we can live, and larger work gets a fixed-scope quote.</p>
                        <ul className="space-y-2 mb-8">
                          <li className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-100">
                            <HiCheckCircle className="text-blue-400 text-sm" /> Live Screen-Share
                          </li>
                          <li className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-100">
                            <HiCheckCircle className="text-blue-400 text-sm" /> Fixed While We Talk
                          </li>
                        </ul>
                        <Link
                          href="/book-audit"
                          onClick={() => setIsMegaMenuOpen(false)}
                          className="block w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-xl transition-all uppercase text-[10px] tracking-widest shadow-lg text-center"
                        >
                          Book a Paid Session →
                        </Link>

                        <div className="mt-auto pt-6 space-y-3 border-t border-white/10">
                          <p className="text-[9px] font-black text-blue-400 uppercase tracking-[0.3em] mb-1">Hire a Specialist</p>
                          <Link href="/server-side-tagging-specialist" className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-blue-300 hover:text-white transition-colors" onClick={() => setIsMegaMenuOpen(false)}>
                            Server-Side Tracking Specialist <HiArrowRight />
                          </Link>
                          <Link href="/google-tag-manager-specialist" className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-blue-300 hover:text-white transition-colors" onClick={() => setIsMegaMenuOpen(false)}>
                            Google Tag Manager Specialist <HiArrowRight />
                          </Link>
                          <Link href="/services" className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-blue-300 hover:text-white transition-colors" onClick={() => setIsMegaMenuOpen(false)}>
                            Detailed Pricing <HiArrowRight />
                          </Link>
                          <Link href="/case-studies" className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-blue-300 hover:text-white transition-colors" onClick={() => setIsMegaMenuOpen(false)}>
                            Client Results <HiArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/quote" className="text-blue-600 hover:text-blue-800 transition-colors duration-300 font-black text-xs uppercase tracking-[0.2em]">Get a Quote</Link>
            <Link href="/services#pricing" className="text-gray-900 hover:text-blue-600 transition-colors duration-300 font-black text-xs uppercase tracking-[0.2em]">Pricing</Link>
            <Link href="/case-studies" className="text-gray-900 hover:text-blue-600 transition-colors duration-300 font-black text-xs uppercase tracking-[0.2em]">Case Studies</Link>
            <Link href="/blogs" className="text-gray-900 hover:text-blue-600 transition-colors duration-300 font-black text-xs uppercase tracking-[0.2em]">Blog</Link>
            <Link href="/about" className="text-gray-900 hover:text-blue-600 transition-colors duration-300 font-black text-xs uppercase tracking-[0.2em]">About</Link>

            <Link href="/book-audit">
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="inline-block px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-xl transition-all shadow-lg hover:shadow-orange-500/25 uppercase text-[10px] tracking-widest"
              >
                Book a Paid Session
              </motion.span>
            </Link>
          </div>

          <button
            className="lg:hidden text-navy-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 bg-white border border-gray-200 rounded-[2rem] shadow-2xl overflow-hidden"
            >
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-4">Services</h3>
                  <div className="grid grid-cols-1 gap-3">
                    <Link href="/managed-tracking" onClick={() => setIsMobileMenuOpen(false)} className="block p-4 bg-blue-50 rounded-2xl font-black text-xs uppercase tracking-tight text-blue-700">Server-Side Tracking ⭐</Link>
                    <Link href="/bigquery-specialist" onClick={() => setIsMobileMenuOpen(false)} className="block p-4 bg-gray-50 rounded-2xl font-black text-xs uppercase tracking-tight">BigQuery Marketing Data</Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-4">Hire a Specialist</h3>
                  <div className="space-y-3">
                    <Link href="/server-side-tagging-specialist" onClick={() => setIsMobileMenuOpen(false)} className="block p-4 bg-gray-50 rounded-2xl font-black text-xs uppercase tracking-tight">Server-Side Tracking Specialist</Link>
                    <Link href="/google-tag-manager-specialist" onClick={() => setIsMobileMenuOpen(false)} className="block p-4 bg-gray-50 rounded-2xl font-black text-xs uppercase tracking-tight">Google Tag Manager Specialist</Link>
                  </div>
                </div>

                <div className="space-y-4">
                  <Link href="/services#pricing" onClick={() => setIsMobileMenuOpen(false)} className="block font-black text-sm uppercase tracking-widest text-navy-900">Pricing</Link>
                  <Link href="/case-studies" onClick={() => setIsMobileMenuOpen(false)} className="block font-black text-sm uppercase tracking-widest text-navy-900">Case Studies</Link>
                  <Link href="/blogs" onClick={() => setIsMobileMenuOpen(false)} className="block font-black text-sm uppercase tracking-widest text-navy-900">Blog</Link>
                  <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block font-black text-sm uppercase tracking-widest text-navy-900">About</Link>
                </div>

                <div className="pt-6 border-t border-gray-100 space-y-3">
                  <Link
                    href="/quote"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full py-4 border-2 border-blue-600 text-blue-700 font-black rounded-xl uppercase text-xs tracking-widest text-center"
                  >
                    Get a Quote in 2 Minutes
                  </Link>
                  <Link
                    href="/book-audit"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-xl uppercase text-xs tracking-widest shadow-lg text-center"
                  >
                    Book a Paid Session
                  </Link>
                </div>

                <div className="text-center space-y-2 pb-4">
                  <a href="mailto:hello@tagspecialist.io" className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">hello@tagspecialist.io</a>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">📍 Vancouver, BC, Canada</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
