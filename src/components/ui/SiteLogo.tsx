import { Sprout } from "lucide-react";
import clsx from "clsx";

export default function SiteLogo({
  logoUrl,
  className,
  iconClassName,
}: {
  logoUrl?: string | null;
  className?: string;
  iconClassName?: string;
}) {
  if (logoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoUrl}
        alt="Logo Desa Waliwis"
        className={clsx("flex-none object-contain", className)}
      />
    );
  }

  return (
    <span
      className={clsx(
        "flex flex-none items-center justify-center rounded-full bg-primary-700 text-white",
        className
      )}
    >
      <Sprout className={iconClassName} />
    </span>
  );
}
