import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { ContactIllustration } from '../components/Illustrations';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const interestOptions = ['Minchi Business', 'Minchi Apps', 'Minchi Pro', 'Not sure'] as const;

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [interest, setInterest] = useState<string>('Minchi Business');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get('name'),
      business: data.get('business'),
      email: data.get('email'),
      phone: data.get('phone'),
      interest: data.get('interest'),
      message: data.get('message'),
    };
    // Simulated submission — preserves form structure for backend integration.
    void payload;
    setTimeout(() => {
      setStatus('success');
      form.reset();
      setInterest('Minchi Business');
    }, 900);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's talk.</>}
        subtitle="Tell us about your business and which Minchi solution you're interested in. Our team will get back to you."
      />

      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] items-start">
            {/* Form */}
            <Reveal delay={1}>
              <div className="rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="mt-6 font-display text-2xl font-bold text-navy-800">Message sent.</h2>
                    <p className="mt-3 text-navy-500 max-w-sm">
                      Thank you for reaching out. Our team will be in touch shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:gap-3 transition-all duration-300"
                    >
                      Send another message
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Name" name="name" required placeholder="Jane Doe" />
                      <Field label="Business name" name="business" placeholder="Acme Ltd." />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Email" name="email" type="email" required placeholder="jane@acme.com" />
                      <Field label="WhatsApp" name="phone" type="tel" placeholder="+356 9999 0000" />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-3">
                        Interested in
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {interestOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setInterest(opt)}
                            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                              interest === opt
                                ? 'bg-navy-800 text-white'
                                : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                        <input type="hidden" name="interest" value={interest} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell us about your business and what you need..."
                        className="w-full rounded-xl border border-navy-100 bg-navy-50/40 px-4 py-3 text-navy-800 placeholder:text-navy-300 outline-none transition-all duration-300 focus:border-navy-300 focus:bg-white focus:ring-2 focus:ring-navy-100"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)] disabled:opacity-70"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Let's Talk
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>

                    {status === 'error' && (
                      <p className="text-sm text-red-500">Something went wrong. Please try again.</p>
                    )}
                  </form>
                )}
              </div>
            </Reveal>

            {/* Side illustration */}
            <Reveal delay={2}>
              <div className="lg:sticky lg:top-28">
                <div className="rounded-3xl bg-navy-50/50 p-8 border border-navy-100">
                  <ContactIllustration className="w-full" />
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">
                    Prefer to talk first? +94 777 640 240 WhatsApp
                  </h3>
                  <p className="mt-2 text-sm text-navy-500 leading-relaxed">
                    Share a few details and our team will reach out to understand your business and recommend the right Minchi solution.
                  </p>
                </div>
                <div className="mt-6 rounded-2xl bg-navy-800 p-6 text-white">
                  <p className="text-xs uppercase tracking-[0.18em] text-navy-300">Headquarters</p>
                  <p className="mt-2 font-display text-lg font-semibold">Minchi HQ</p>
                  <p className="mt-1 text-sm text-navy-200">Business. Refreshed.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
        {label}{required && <span className="gradient-brand-text"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-navy-100 bg-navy-50/40 px-4 py-3 text-navy-800 placeholder:text-navy-300 outline-none transition-all duration-300 focus:border-navy-300 focus:bg-white focus:ring-2 focus:ring-navy-100"
      />
    </div>
  );
}
