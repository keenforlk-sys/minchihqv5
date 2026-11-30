import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe2, Cpu, Handshake, Compass, ShieldCheck, Crown, Users, Briefcase } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { AboutIllustration } from '../components/Illustrations';

const values = [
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
];

const teamGroups = [
  {
    icon: Cpu,
    name: 'Technology team',
    desc: 'Engineers and product builders who design and maintain the Minchi platform — the systems that collect, process and organise business information.',
  },
  {
    icon: BriefcaseIcon,
    name: 'Operations team',
    desc: 'Information professionals who work directly with businesses: gathering records, verifying data and preparing the reports Minchi is known for.',
  },
  {
    icon: Handshake,
    name: 'Professional network',
    desc: 'Accountants, auditors, tax consultants, HR consultants and lawyers who collaborate with Minchi — extending our reach into every professional discipline.',
  },
];

function BriefcaseIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <rect width="20" height="14" x="2" y="7" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

const managementTeam = [
  {
    name: 'Founder & CEO',
    role: 'Chief Executive Officer',
    icon: 'crown',
    bio: 'Sets the vision and overall direction of Minchi — bringing technology and professional services together to refresh how businesses manage information.',
  },
  {
    name: 'COO',
    role: 'Chief Operating Officer',
    icon: 'compass',
    bio: 'Leads day-to-day operations and the information processing team, ensuring every business receives consistent, high-quality service.',
  },
  {
    name: 'CIO',
    role: 'Chief Information Officer',
    icon: 'cpu',
    bio: 'Oversees the technology platform and AI capabilities — the systems that collect, process and organise business information at scale.',
  },
  {
    name: 'Head of Partnerships',
    role: 'Professional Network',
    icon: 'handshake',
    bio: 'Builds and nurtures the network of accountants, auditors, consultants and advisors who collaborate with Minchi and its businesses.',
  },
];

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
            {values.map((item, i) => (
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

      {/* MinchiHQ */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">MinchiHQ</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  The home of Minchi.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  MinchiHQ is where the company behind the Minchi products comes together — strategy, technology, operations and partnerships. It is the centre that keeps every Minchi product aligned around one goal: a better way to manage business.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 space-y-4">
                  {[
                    { icon: Building2, text: 'One company, One product, One Ecosystem' },
                    { icon: Compass, text: 'Product direction and partnerships guided from one place' },
                    { icon: ShieldCheck, text: 'Standards for quality, security and service across everything we deliver' },
                  ].map((f) => (
                    <div key={f.text} className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-4">
                      <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                      <span className="text-sm text-navy-700">{f.text}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-5 w-5 text-brand-orange" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">The company</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">Built on one belief.</h3>
                  <p className="mt-4 text-navy-200 leading-relaxed">
                    Businesses shouldn't drown in unorganised information. With the right mix of technology and people, every business — and every professional who serves them — can work from records they trust.
                  </p>
                  <p className="mt-4 text-navy-200 leading-relaxed">
                    Minchi exists to make that the default: organised information, shared freely between the people who earn it and the professionals who put it to work.
                  </p>
                  <p className="mt-6 font-display text-2xl font-semibold tracking-tightest text-white">
                    Business. <span className="gradient-brand-text">Refreshed.</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Management team */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Leadership</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                The management team.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                The leadership that sets the direction of Minchi — across strategy, technology, operations and partnerships.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {managementTeam.map((m, i) => (
              <Reveal key={m.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    {m.icon === 'crown' && <Crown className="h-8 w-8 text-brand-orange transition-colors duration-300" />}
                    {m.icon === 'compass' && <Compass className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                    {m.icon === 'cpu' && <Cpu className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                    {m.icon === 'users' && <Users className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                    {m.icon === 'handshake' && <Handshake className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy-800">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold gradient-brand-text">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team groups */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The team</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                The people behind Minchi.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                Minchi is delivered by three groups working as one — technology, operations and a professional network.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {teamGroups.map((t, i) => (
              <Reveal key={t.name} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <t.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{t.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings summary */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800 max-w-2xl">
              Business. Apps. Pro. One ecosystem.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <Reveal delay={1}>
              <div className="rounded-3xl bg-white border border-navy-100 p-8 lg:p-10 h-full">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Business</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">We manage your information.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  A dedicated team handles gathering, extracting, processing and reporting your business information — connecting staff and management with their professional network.
                </p>
                <Link to="/business" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-8 lg:p-10 h-full relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">Minchi Apps</span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">You manage your operations.</h3>
                  <p className="mt-3 text-navy-200 leading-relaxed">
                    Complete business apps including POS, giving your team the supporting tools to run sales, stock, bills, staff and more — all connected.
                  </p>
                  <Link to="/apps" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-3">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="rounded-3xl bg-white border-2 border-brand-orange/20 p-8 lg:p-10 h-full">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Pro</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">Leverage Minchi.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  Partner with us, serve your own clients on organised information, or collaborate in the professional network built around the businesses Minchi serves.
                </p>
                <Link to="/pro" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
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
