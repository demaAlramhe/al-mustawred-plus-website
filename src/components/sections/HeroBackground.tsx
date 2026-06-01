"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { HERO_VIDEOS, IMAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

export function HeroBackground() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string>(HERO_VIDEOS.primary);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      if (reduced.matches) {
        setVideoEnabled(false);
        return;
      }
      setVideoEnabled(true);
    };

    update();
    reduced.addEventListener("change", update);

    const onScroll = () => {
      const el = parallaxRef.current;
      if (!el || reduced.matches) return;
      const y = Math.min(window.scrollY, window.innerHeight);
      el.style.transform = `translate3d(0, ${y * 0.42}px, 0) scale(1.12)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      reduced.removeEventListener("change", update);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleVideoError = () => {
    if (videoSrc === HERO_VIDEOS.primary) {
      setVideoSrc(HERO_VIDEOS.fallback);
      return;
    }
    setVideoEnabled(false);
  };

  const showImage = !videoEnabled || !videoReady;

  return (
    <div className="absolute inset-0 overflow-hidden bg-dark">
      <div
        ref={parallaxRef}
        className="hero-parallax-layer absolute inset-x-0 top-[-12%] h-[124%] will-change-transform"
      >
        {/* صورة احتياطية + parallax */}
        <SafeImage
          src={IMAGES.hero}
          alt=""
          className={cn(
            "h-full w-full transition-opacity duration-1000",
            showImage ? "opacity-100 animate-hero-zoom" : "opacity-0"
          )}
          imgClassName="object-center"
          loading="eager"
          fetchPriority="high"
        />

        {videoEnabled && (
          <video
            key={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={IMAGES.hero}
            src={videoSrc}
            onCanPlay={() => setVideoReady(true)}
            onError={handleVideoError}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
              videoReady ? "opacity-100" : "opacity-0"
            )}
          />
        )}
      </div>

      {/* Overlay سينمائي */}
      <div className="pointer-events-none absolute inset-0 bg-dark/80" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark/95 via-dark/75 to-dark" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_15%,rgba(196,164,95,0.14)_0%,transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#0F0F0F_100%)]" />
      <div className="pattern-grid pointer-events-none absolute inset-0 opacity-25" />

      {/* تمويه خفيف لإحساس الحركة */}
      {videoEnabled && videoReady && (
        <div className="pointer-events-none absolute inset-0 bg-dark/10 backdrop-blur-[1px]" />
      )}
    </div>
  );
}
