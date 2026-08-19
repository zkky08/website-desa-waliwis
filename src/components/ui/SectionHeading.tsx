import clsx from "clsx";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <Reveal
      className={clsx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      {eyebrow && (
        <span
          className={clsx(
            "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]",
            light ? "text-accent-300" : "text-accent-600"
          )}
        >
          <span className={clsx("h-1.5 w-1.5 rounded-full", light ? "bg-accent-300" : "bg-accent-500")} />
          {eyebrow}
        </span>
      )}
      <h2
        className={clsx(
          "font-display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl",
          light ? "text-white" : "text-primary-950"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={clsx("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-primary-100/85" : "text-neutral-600")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
