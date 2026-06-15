import Image from "next/image";

type LogoProps = {
  className?: string;
  /** Taille de l'emblème */
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { px: 144, cls: "h-16 w-16" },
  md: { px: 320, cls: "h-36 w-36" },
  lg: { px: 384, cls: "h-48 w-48" },
} as const;

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const s = sizes[size];
  return (
    <Image
      src="/images/logo.png"
      alt="Ben Barber"
      width={s.px}
      height={s.px}
      priority={size === "sm"}
      className={`${s.cls} select-none object-contain ${className}`}
    />
  );
}
