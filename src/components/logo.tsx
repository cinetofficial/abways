import Image from "next/image";

// Official ABWAYS logo (from /public/logo.png), trimmed to the mark and wordmark.
// "light" swaps the dark lettering to white for navy backgrounds.
export function Logo({ variant = "dark", className = "h-8" }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <Image
      src={variant === "light" ? "/logo-wordmark-light.png" : "/logo-wordmark.png"}
      alt="ABWAYS"
      width={720}
      height={114}
      priority={variant === "dark"}
      className={`w-auto ${className}`}
    />
  );
}
