import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { AboutIllustration } from '../components/Illustrations';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Minchi"
        title={<>Technology and professional services, working together.</>}
        subtitle="Minchi combines technology and professional services to help businesses manage information and operations more effectively."
      >
        <Reveal delay={4}>
          <div className="mt-12 max-w-xl">
            <AboutIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* Mission */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-3">
            {[
              {
                title: 'Technology-enabled',
                body: 'Proprietary technology sits at the core of everything we do — from gathering information to delivering organised records and reports.',
              },
              {
                title: 'People-powered',
                body: 'A dedicated operational team works alongside the technology, handling the processes that require human judgement and care.',
              },
              {
                title: 'Business-focused',
                body: 'We exist to help businesses stay informed and in control, so owners can spend more time running their business and less time managing information.',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="border-t border-navy-200 pt-6">
                  <span className="font-display text-sm font-bold gradient-brand-text">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-navy-800">{item.title}</h3>
                  <p className="mt-4 text-navy-500 leading-relaxed">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Two offerings summary */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800 max-w-2xl">
              Two ways to manage. One refreshed business.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal delay={1}>
              <div className="rounded-3xl bg-white border border-navy-100 p-8 lg:p-10 h-full">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Operate</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">We manage your information.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  A dedicated team handles gathering, extracting, processing and reporting your business information — alongside your existing team and professionals.
                </p>
                <Link to="/operate" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-8 lg:p-10 h-full relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">Minchi Business</span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">You manage your operations.</h3>
                  <p className="mt-3 text-navy-200 leading-relaxed">
                    A complete management solution including POS, giving your team the tools to run sales, stock, bills, staff and more — all connected.
                  </p>
                  <Link to="/business" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-3">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <p className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Business. <span className="gradient-brand-text">Refreshed.</span>
            </p>
          </Reveal>
          <Reveal delay={1}>
            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3"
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
