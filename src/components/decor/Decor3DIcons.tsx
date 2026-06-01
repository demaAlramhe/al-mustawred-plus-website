/** أيقونات 3D إيزومترية خفيفة — SVG فقط، بدون مكتبات ثقيلة */

const grad = (id: string) => (
  <>
    <linearGradient id={`${id}-top`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#d4bc7a" />
      <stop offset="100%" stopColor="#c4a45f" />
    </linearGradient>
    <linearGradient id={`${id}-side`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#9a7d3c" />
      <stop offset="100%" stopColor="#5c4a24" />
    </linearGradient>
    <linearGradient id={`${id}-front`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#c4a45f" />
      <stop offset="100%" stopColor="#7a6230" />
    </linearGradient>
    <linearGradient id={`${id}-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#2a2a2a" />
      <stop offset="100%" stopColor="#0f0f0f" />
    </linearGradient>
  </>
);

export function Container3D({ className }: { className?: string }) {
  const id = "cnt";
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      className={className}
      aria-hidden
    >
      <defs>{grad(id)}</defs>
      {/* قاعدة */}
      <path
        d="M8 72 L60 92 L112 72 L60 52 Z"
        fill={`url(#${id}-dark)`}
        opacity="0.9"
      />
      {/* جسم أمامي */}
      <path d="M18 32 L18 72 L60 88 L60 48 Z" fill={`url(#${id}-front)`} />
      {/* جانب */}
      <path d="M60 48 L60 88 L102 72 L102 32 Z" fill={`url(#${id}-side)`} />
      {/* سقف */}
      <path d="M18 32 L60 48 L102 32 L60 16 Z" fill={`url(#${id}-top)`} />
      {/* خطوط حاوية */}
      <path
        d="M24 44 L24 68 M36 50 L36 74 M48 56 L48 80"
        stroke="#0f0f0f"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      <path
        d="M72 38 L72 62 M84 44 L84 68 M96 50 L96 74"
        stroke="#0f0f0f"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Box3D({ className }: { className?: string }) {
  const id = "box";
  return (
    <svg viewBox="0 0 100 90" fill="none" className={className} aria-hidden>
      <defs>{grad(id)}</defs>
      <path d="M12 55 L50 72 L88 55 L50 38 Z" fill={`url(#${id}-dark)`} opacity="0.85" />
      <path d="M22 28 L22 58 L50 72 L50 42 Z" fill={`url(#${id}-front)`} />
      <path d="M50 42 L50 72 L78 58 L78 28 Z" fill={`url(#${id}-side)`} />
      <path d="M22 28 L50 42 L78 28 L50 14 Z" fill={`url(#${id}-top)`} />
      <path
        d="M38 48 L62 48"
        stroke="#f4f0e8"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Cart3D({ className }: { className?: string }) {
  const id = "cart";
  return (
    <svg viewBox="0 0 110 95" fill="none" className={className} aria-hidden>
      <defs>{grad(id)}</defs>
      {/* عجلات */}
      <circle cx="28" cy="78" r="10" fill={`url(#${id}-dark)`} />
      <circle cx="28" cy="78" r="5" fill={`url(#${id}-side)`} />
      <circle cx="78" cy="78" r="10" fill={`url(#${id}-dark)`} />
      <circle cx="78" cy="78" r="5" fill={`url(#${id}-side)`} />
      {/* سلة */}
      <path d="M20 38 L20 62 L88 62 L88 38 Z" fill={`url(#${id}-front)`} />
      <path d="M20 38 L54 22 L88 38 L54 54 Z" fill={`url(#${id}-top)`} />
      <path d="M14 30 L96 30 L88 38 L20 38 Z" fill={`url(#${id}-side)`} />
      {/* مقبض */}
      <path
        d="M38 30 Q54 8 70 30"
        stroke={`url(#${id}-top)`}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GrowthArrow3D({ className }: { className?: string }) {
  const id = "grw";
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden>
      <defs>{grad(id)}</defs>
      {/* عمود */}
      <path d="M18 82 L38 82 L38 42 L18 42 Z" fill={`url(#${id}-side)`} />
      <path d="M18 42 L38 42 L38 22 L18 22 Z" fill={`url(#${id}-front)`} />
      <path d="M42 62 L62 62 L62 32 L42 32 Z" fill={`url(#${id}-side)`} />
      <path d="M42 32 L62 32 L62 12 L42 12 Z" fill={`url(#${id}-front)`} />
      <path d="M66 48 L86 48 L86 18 L66 18 Z" fill={`url(#${id}-side)`} />
      <path d="M66 18 L86 18 L86 4 L66 4 Z" fill={`url(#${id}-top)`} />
      {/* سهم */}
      <path
        d="M52 8 L88 8 L88 28 L78 18 L52 44 Z"
        fill={`url(#${id}-top)`}
      />
      <path d="M78 8 L88 8 L88 28 Z" fill={`url(#${id}-side)`} opacity="0.8" />
    </svg>
  );
}

export type Decor3DType = "container" | "box" | "cart" | "growth";

export function Decor3DIcon({
  type,
  className,
}: {
  type: Decor3DType;
  className?: string;
}) {
  switch (type) {
    case "container":
      return <Container3D className={className} />;
    case "box":
      return <Box3D className={className} />;
    case "cart":
      return <Cart3D className={className} />;
    case "growth":
      return <GrowthArrow3D className={className} />;
  }
}
