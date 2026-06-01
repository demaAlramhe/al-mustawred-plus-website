import { Decor3DIcon, type Decor3DType } from "@/components/decor/Decor3DIcons";
import { cn } from "@/lib/utils";

type Position = "top-start" | "top-end" | "bottom-start" | "bottom-end";

export interface DecorItem {
  type: Decor3DType;
  position: Position;
  size?: "sm" | "md" | "lg";
}

interface SectionDecorProps {
  items: DecorItem[];
  /** فاتح = cream sections، غامق = dark sections */
  tone?: "light" | "dark";
  className?: string;
}

const POSITION: Record<Position, string> = {
  "top-start": "top-4 start-4 md:top-8 md:start-8",
  "top-end": "top-4 end-4 md:top-8 md:end-8",
  "bottom-start": "bottom-4 start-4 md:bottom-8 md:start-8",
  "bottom-end": "bottom-4 end-4 md:bottom-8 md:end-8",
};

const SIZES = {
  sm: "h-16 w-16 md:h-20 md:w-20",
  md: "h-20 w-20 md:h-28 md:w-28",
  lg: "h-24 w-24 md:h-32 md:w-32",
};

export function SectionDecor({
  items,
  tone = "light",
  className,
}: SectionDecorProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      {items.map((item, i) => (
        <div
          key={`${item.type}-${item.position}-${i}`}
          className={cn(
            "decor-3d-item absolute hidden sm:block",
            POSITION[item.position],
            SIZES[item.size ?? "md"],
            tone === "light" ? "opacity-[0.14]" : "opacity-[0.1]",
            i % 2 === 0 ? "decor-float-a" : "decor-float-b"
          )}
        >
          <Decor3DIcon type={item.type} className="h-full w-full drop-shadow-lg" />
        </div>
      ))}
    </div>
  );
}
