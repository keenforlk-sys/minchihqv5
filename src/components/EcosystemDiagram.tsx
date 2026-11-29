interface RowProps {
  eyebrow: string;
  title: string;
  body: string;
  accent: 'gradient' | 'navy';
}

function ProductRow({ eyebrow, title, body, accent }: RowProps) {
  return (
    <div className="flex-1">
      <div className="flex items-center gap-2.5">
        <span className={`h-2 w-2 rounded-full ${accent === 'gradient' ? 'gradient-brand' : 'bg-navy-300'}`} />
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">{eyebrow}</span>
      </div>
      <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-800">{title}</h3>
      <p className="mt-2 max-w-md text-sm sm:text-base leading-relaxed text-navy-500">{body}</p>
    </div>
  );
}

/**
 * The Minchi Ecosystem, reduced to its clearest form:
 * two products, one platform, a single flow of information.
 */
export default function EcosystemDiagram() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-[2rem] border border-navy-100 bg-white p-8 sm:p-12">
        {/* Minchi Operate */}
        <ProductRow
          eyebrow="Minchi Operate"
          title="We manage your information"
          body="Our team keeps records, reports and compliance organised — better visibility while you run the business."
          accent="gradient"
        />

        {/* connector: Operate → hub */}
        <div className="my-8 flex items-center gap-4 pl-1">
          <div className="relative h-10 w-px bg-navy-100">
            <span className="animate-travel-y absolute -left-[3px] h-[7px] w-[7px] rounded-full gradient-brand" aria-hidden />
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy-300">Information flows down</span>
        </div>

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

        {/* connector: hub → Business */}
        <div className="my-8 flex items-center gap-4 pl-1">
          <div className="relative h-10 w-px bg-navy-100">
            <span
              className="animate-travel-y absolute -left-[3px] h-[7px] w-[7px] rounded-full gradient-brand"
              style={{ animationDelay: '1.2s' }}
              aria-hidden
            />
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy-300">Tools flow down</span>
        </div>

        {/* Minchi Business */}
        <ProductRow
          eyebrow="Minchi Business"
          title="You manage your operations"
          body="A complete solution, including POS, for your own team — sales, stock, staff and more in real time."
          accent="navy"
        />
      </div>
    </div>
  );
}
