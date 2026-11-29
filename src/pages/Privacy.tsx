import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Privacy Policy.</>} subtitle="How Minchi handles information you share with us." />
      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
          <div className="space-y-10">
            {[
              { h: 'Overview', p: 'Minchi is committed to protecting the privacy of visitors and customers. This policy describes what information we collect and how it is used.' },
              { h: 'Information we collect', p: 'When you contact us through our forms, we collect the details you provide — including your name, business name, email, phone, area of interest and message.' },
              { h: 'How we use information', p: 'We use the information you share to respond to enquiries, understand your business needs, and recommend the appropriate Minchi solution. We do not sell your information to third parties.' },
              { h: 'Data retention', p: 'We retain enquiry information only as long as necessary to fulfil the purpose for which it was collected, in line with applicable data protection requirements.' },
              { h: 'Contact', p: 'If you have questions about this policy or how your information is handled, please reach out through our contact page.' },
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
