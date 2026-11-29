interface ConnectorProps {
  vertical?: boolean;
  reverse?: boolean;
  delay?: string;
}

/* A hairline rail with one gradient light travelling along it. */
function Connector({ vertical = false, reverse = false, delay = '0s' }: ConnectorProps) {
  const anim = {
    animationDelay: delay,
    animationDirection: reverse ? ('reverse' as const) : ('normal' as const),
  };
  return vertical ? (
    <div className="relative mx-auto h-12 w-px bg-navy-100">
      <span
        className="animate-travel-y absolute -left-[3px] h-[7px] w-[7px] rounded-full gradient-brand"
        style={anim}
        aria-hidden
      />
    </div>
  ) : (
    <div className="relative hidden h-px min-w-[48px] flex-1 bg-navy-100 lg:block lg:flex-none lg:w-14">
      <span
        className="animate-travel-x absolute -top-[3px] h-[7px] w-[7px] rounded-full gradient-brand"
        style={anim}
        aria-hidden
      />
    </div>
  );
}

interface ProductCardProps {
  eyebrow: string;
  title: string;
  desc: string;
  chips: string[];
  accent: 'gradient' | 'navy';
}

function ProductCard({ eyebrow, title, desc, chips, accent }: ProductCardProps) {
  return (
    <div className="flex-1 rounded-3xl border border-navy-100 bg-white p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
      <div className="flex items-center gap-2.5">
        <span className={`h-2 w-2 rounded-full ${accent === 'gradient' ? 'gradient-brand' : 'bg-navy-800/40'}`} />
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">{eyebrow}</span>
      </div>
      <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-navy-800">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-navy-500">{desc}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              accent === 'gradient'
                ? 'border-brand-orange/25 text-navy-600'
                : 'border-navy-100 text-navy-600'
            }`}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Ecosystem diagram: Minchi Operate and Minchi Business joined
 * through one central hub. Stacks vertically on mobile, sits
 * side by side on desktop.
 */
export default function EcosystemDiagram() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-0">
        <ProductCard
          eyebrow="Minchi Operate"
          title="We manage your information"
          desc="Our team handles your records, reporting and compliance — better visibility while you run the business."
          chips={['Records', 'Reports', 'Insights', 'Tax', 'Finance', 'Compliance']}
          accent="gradient"
        />

        <Connector vertical />
        <Hub />
        <Connector vertical reverse delay="0.8s" />

        <ProductCard
          eyebrow="Minchi Business"
          title="You manage your operations"
          desc="A complete solution, including POS, for your own team — sales, stock, staff and more in real time."
          chips={['POS', 'Sales', 'Stock', 'Staff', 'Bills', 'Assets']}
          accent="navy"
        />
      </div>

      <div className="mt-8 flex items-center justify-center gap-3 rounded-full border border-navy-100 bg-white/70 px-6 py-3 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" aria-hidden />
        <p className="text-center text-xs sm:text-sm font-medium text-navy-500">
          Information flows between both — one connected Minchi ecosystem
        </p>
      </div>
    </div>
  );
}

function Hub() {
  return (
    <div className="flex shrink-0 flex-col items-center py-2 lg:py-0 lg:px-2">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-navy-800 shadow-[0_20px_50px_-16px_rgba(21,22,42,0.35)]">
        <span className="absolute -inset-2.5 rounded-full border border-navy-100" aria-hidden />
        <span className="absolute -inset-2.5 rounded-full opacity-40 blur-md gradient-brand animate-pulse-soft" aria-hidden />
        <img src="/Minchi_Logo.png" alt="Minchi" className="relative h-12 w-12 object-contain" />
      </div>
      <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-400">One platform</p>
    </div>
  );
}
