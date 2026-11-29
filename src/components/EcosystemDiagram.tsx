interface RowProps {
  eyebrow: string;
  title: string;
  body: string;
  accent: 'gradient' | 'navy' | 'outline';
}

function ProductRow({ eyebrow, title, body, accent }: RowProps) {
  const dot =
    accent === 'gradient' ? 'gradient-brand' : accent === 'navy' ? 'bg-navy-300' : 'border-2 border-brand-orange bg-white';
  return (
    <div className="flex-1">
      <div className="flex items-center gap-2.5">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">{eyebrow}</span>
      </div>
      <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-800">{title}</h3>
      <p className="mt-2 max-w-md text-sm sm:text-base leading-relaxed text-navy-500">{body}</p>
    </div>
  );
}

function LinkLine({ label, delay = '0s' }: { label: string; delay?: string }) {
  return (
    <div className="my-8 flex items-center gap-4 pl-1">
      <div className="relative h-10 w-px bg-navy-100">
        <span
          className="animate-travel-y absolute -left-[3px] h-[7px] w-[7px] rounded-full gradient-brand"
          style={{ animationDelay: delay }}
          aria-hidden
        />
      </div>
      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy-300">{label}</span>
    </div>
  );
}

/**
 * The Minchi Ecosystem: three products, one platform.
 * Business → Apps → Pro, all flowing through Minchi.
 */
export default function EcosystemDiagram() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-[2rem] border border-navy-100 bg-white p-8 sm:p-12">
        {/* Minchi Business */}
        <ProductRow
          eyebrow="Minchi Business"
          title="We manage your information"
          body="Our team keeps records, reports and compliance organised — better visibility while you run the business."
          accent="gradient"
        />

        <LinkLine label="Information flows down" />

        {/* central hub */}
        <div className="flex items-center gap-5">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy-800">
            <span className="absolute -inset-1.5 rounded-2xl border border-navy-100" aria-hidden />
            <img src="/Minchi_Logo.png" alt="Minchi" className="relative h-9 w-9 object-contain" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-navy-800">Minchi</p>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-navy-400">One platform</p>
          </div>
        </div>

        <LinkLine label="Tools flow down" delay="0.8s" />

        {/* Minchi Apps */}
        <ProductRow
          eyebrow="Minchi Apps"
          title="You manage your operations"
          body="Complete business apps, including POS, for your own team — sales, stock, staff and more in real time."
          accent="navy"
        />

        <LinkLine label="Professionals support businesses" delay="1.6s" />

        {/* Minchi Pro */}
        <ProductRow
          eyebrow="Minchi Pro"
          title="Professionals supporting businesses"
          body="Accountants, auditors, tax consultants and advisors — partnering with us or serving clients on Minchi's organised information."
          accent="outline"
        />
      </div>
    </div>
  );
}
