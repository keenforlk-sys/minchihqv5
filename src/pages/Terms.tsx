import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Terms of Service.</>} subtitle="The terms that apply to the use of the Minchi website and services." />
      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
          <div className="space-y-10">
            {[
              { h: 'Acceptance', p: 'By accessing this website, you agree to these terms. If you do not agree, please discontinue use of the site.' },
              { h: 'Services', p: 'Minchi offers two solutions: Minchi Business, a technology-enabled business information management service, and Minchi Apps, a complete business apps solution including POS. The specific scope of any service is agreed with each client.' },
              { h: 'No regulated advice', p: 'Minchi Business provides information gathering, extraction, processing and reporting. It does not constitute accounting, auditing, tax, legal or other regulated professional advice. Such services should be obtained from qualified professionals.' },
              { h: 'Intellectual property', p: 'All content, illustrations, graphics and materials on this website are the property of Minchi and may not be reproduced without permission.' },
              { h: 'Contact', p: 'Questions about these terms can be directed to us through our contact page.' },
            ].map((s, i) => (
              <Reveal key={s.h} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="border-t border-navy-100 pt-6">
                  <h2 className="font-display text-xl font-semibold text-navy-800">{s.h}</h2>
                  <p className="mt-3 text-navy-500 leading-relaxed">{s.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
