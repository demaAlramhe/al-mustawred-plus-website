"use client";

import { IMAGE_FALLBACK } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallback?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
}

export function SafeImage({
  src,
  alt,
  className,
  imgClassName,
  fallback = IMAGE_FALLBACK,
  loading = "lazy",
  fetchPriority,
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={cn(
          className,
          "bg-gradient-to-br from-dark-soft via-[#1a1814] to-dark"
        )}
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        onError={() => {
          if (currentSrc !== fallback) {
            setCurrentSrc(fallback);
          } else {
            setFailed(true);
          }
        }}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}
