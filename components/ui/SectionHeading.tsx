import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  id?: string;
}) {
  return (
    <Reveal className="mx-auto mb-8 max-w-2xl text-center">
      <p
        className={`mb-3 inline-flex items-center gap-2 text-sm font-bold ${
          light ? "text-blue-100" : "text-brand-blue"
        }`}
      >
        <span className="h-0.5 w-6 rounded bg-brand-red" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`text-3xl leading-snug font-bold sm:text-4xl ${
          light ? "text-white" : "text-brand-deep"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base sm:text-lg ${light ? "text-blue-100" : "text-muted"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
