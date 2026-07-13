"use client";

// Hero — custom widget of the "renger" theme (RANGEEN).
// Rendered by the storefront when a merchant drops it onto a page while this
// theme is active. Props: the builder widget object ({ id, name, data }) —
// read your settings from widget.data.settings (shape = widget.json defaults).

interface WidgetProps {
  widget: {
    id: string;
    name: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: { settings?: Record<string, any> };
  };
}

export default function Hero({ widget }: WidgetProps) {
  const s = widget?.data?.settings || {};
  const bg = s.bgColor || "#d6006e";
  const kicker = s.kicker || "EID COLLECTION";
  const title = s.title || "DRESS LOUD.";
  const text =
    s.text ||
    "New sarees, three-pieces and kurtis in the boldest colours of the season.";
  const ctaLabel = s.ctaLabel || "Shop the drop";
  const ctaHref = s.ctaHref || "/categories";

  return (
    <section className="w-full" style={{ backgroundColor: bg, color: "#ffffff" }}>
      <div className="mx-auto flex max-w-7xl flex-col justify-center px-6 py-16 sm:px-10 lg:py-24">
        <span className="text-xs font-bold uppercase tracking-[0.18em] opacity-90">
          {kicker}
        </span>
        <h1
          className="mt-4 leading-[0.96]"
          style={{
            fontFamily: '"Archivo Black", Archivo, sans-serif',
            letterSpacing: "-0.02em",
            fontSize: "clamp(48px, 8vw, 84px)",
          }}
        >
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed opacity-90 sm:text-lg">
          {text}
        </p>
        <div className="mt-8">
          <a
            href={ctaHref}
            className="inline-flex items-center rounded-full bg-white px-8 py-4 text-sm font-bold"
            style={{ color: bg }}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
