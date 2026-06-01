import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils";

type CardVariant = "light" | "dark" | "cream";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: CardVariant;
  hover?: boolean;
}

export function Card({
  children,
  className,
  variant = "light",
  hover = true,
}: CardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border transition-all duration-300 ease-out",
        hover && "hover:-translate-y-1",
        variant === "light" &&
          "border-gold/12 bg-white shadow-[0_4px_24px_-4px_rgba(15,15,15,0.08)] hover:border-gold/30 hover:shadow-[0_12px_40px_-8px_rgba(196,164,95,0.15)]",
        variant === "cream" &&
          "border-gold/10 bg-cream shadow-sm hover:border-gold/25 hover:shadow-md",
        variant === "dark" &&
          "border-gold/20 bg-dark-soft/90 shadow-lg backdrop-blur-sm hover:border-gold/40 hover:shadow-xl hover:shadow-black/25",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("p-5 sm:p-6 md:p-7 lg:p-8", className)}>{children}</div>
  );
}

export function CardImageHeader({
  src,
  alt,
  height = "h-44",
}: {
  src: string;
  alt: string;
  height?: string;
}) {
  return (
    <div className={cn("relative w-full overflow-hidden bg-dark-soft", height)}>
      <SafeImage
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="image-overlay-card" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </div>
  );
}
