import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import Reveal from '../components/Reveal';
import { InfoFlowIllustration, DeviceMockup } from '../components/Illustrations';
import EcosystemDiagram from '@/components/EcosystemDiagram';

export default function Home() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative pt-32 lg:pt-44 pb-20 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full opacity-[0.05] blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="absolute top-1/2 -left-32 h-72 w-72 rounded-full bg-navy-50 opacity-60 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-500 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
                Business. Refreshed.
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-7 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.98] tracking-tightest text-navy-800">
                Business.
                <br />
                <span className="gradient-brand-text">Refreshed.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-xl lg:text-2xl font-light text-navy-500 max-w-xl">
                A better way to manage your business.
              </p>
            </Reveal>
          </div>

          <Reveal delay={3}>
            <div className="mt-14 lg:mt-20">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-400">
                How would you like to manage your business?
              </p>
            </div>
          </Reveal>

          {/* Two choices */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Operate */}
            <Reveal delay={1}>
              <Link
                to="/operate"
                className="group relative block rounded-3xl bg-white border border-navy-100 p-8 lg:p-10 transition-all duration-500 hover:border-navy-200 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.18)] hover:-translate-y-1"
              >
                <div className="absolute top-6 right-6 inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-[11px] font-semibold text-navy-600">
                  <Sparkles className="h-3 w-3 text-brand-orange" />
                  Recommended for most businesses
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-800">
                    <img src="/Minchi_Logo.png" alt="" className="h-7 w-7 object-contain" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Operate</span>
                </div>
                <h2 className="mt-6 font-display text-3xl font-bold tracking-tightest text-navy-800">
                  We manage your information.
                </h2>
                <p className="mt-4 text-navy-500 leading-relaxed">
                  Our team manage your business information, giving you better reporting and visibility while you focus on running your business.
                </p>

                <div className="mt-8 h-40">
                  <InfoFlowIllustration className="h-full w-full" />
                </div>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 group-hover:gap-3">
                  Explore Operate
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>

            {/* Business */}
            <Reveal delay={2}>
              <Link
                to="/business"
                className="group relative block rounded-3xl bg-navy-800 p-8 lg:p-10 transition-all duration-500 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.4)] hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-20 blur-3xl gradient-brand" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white">
                      <img src="/Minchi_Logo.png" alt="" className="h-7 w-7 object-contain" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">Minchi Business</span>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold tracking-tightest text-white">
                    You manage your business.
                  </h2>
                  <p className="mt-4 text-navy-200 leading-relaxed">
                    A complete business management solution, including POS, for your own team.
                  </p>

                  <div className="mt-8 h-40">
                    <DeviceMockup className="h-full w-full" />
                  </div>

                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 group-hover:gap-3">
                    Explore Business
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Ecosystem ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The Minchi Ecosystem</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  One connected environment for your entire business.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed max-w-lg">
                  Minchi Operate manages your information while Minchi Business runs your operations — two products, one connected environment designed for modern companies.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="mt-8 space-y-3">
                  {[
                    'Operate — our team manages your information and reporting',
                    'Business — POS, sales, stock, bills, staff and more, run by your team',
                    'Both built on one platform, so everything stays connected',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="relative">
                <div className="absolute inset-0 grid-bg opacity-40 rounded-3xl" aria-hidden />
                <EcosystemDiagram />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Closing ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Two ways to manage.
              <br />
              <span className="gradient-brand-text">One refreshed business.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Whether you want a dedicated team handling your business information, or a complete system to manage operations yourself — Minchi gives you a better way forward.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
