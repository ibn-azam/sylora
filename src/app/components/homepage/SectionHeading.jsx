export default function SectionHeading({
  badge,
  title,
  description,
  align = "center",
  className = "",
}) {
  const isCentered = align === "center";

  return (
    <div
      className={`${isCentered ? "mx-auto max-w-2xl text-center" : "max-w-xl"} ${className}`}
    >
      <p className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand shadow-sm">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-accent"
        />
        {badge}
      </p>

      <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
