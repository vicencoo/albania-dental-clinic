"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cx } from "@/lib/style";

export interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  video?: string;
}

const PHOTO_MS = 5000;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function HeroShowcase({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoMs, setVideoMs] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const current = slides[active];
  const next = () => setActive((i) => (i + 1) % slides.length);

  useEffect(() => {
    if (paused || current.video || reducedMotion()) return;
    const id = setTimeout(
      () => setActive((i) => (i + 1) % slides.length),
      PHOTO_MS,
    );
    return () => clearTimeout(id);
  }, [active, paused, current.video, slides.length]);

  useEffect(() => {
    if (current.video && videoRef.current) videoRef.current.currentTime = 0;
  }, [active, current.video]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (current.video && !reducedMotion()) video.play().catch(() => {});
    else video.pause();
  }, [active, current.video]);

  const progressMs = current.video ? videoMs : PHOTO_MS;

  return (
    <div
      className="flex flex-col gap-4 sm:flex-row"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
        if (e.key === "ArrowLeft" || e.key === "ArrowUp")
          setActive((i) => (i - 1 + slides.length) % slides.length);
      }}
    >
      <div
        className="arch relative aspect-4/5 flex-1 bg-brand-obsidian-soft shadow-soft"
        style={{ "--arch-v": "40%" } as CSSProperties}
      >
        {slides.map((slide, i) => {
          const cls = cx(
            "absolute inset-0 size-full object-cover transition-opacity duration-1000",
            i === active ? "opacity-100" : "opacity-0",
          );
          return slide.video ? (
            <video
              key={slide.src}
              ref={videoRef}
              src={slide.video}
              poster={slide.src}
              muted
              playsInline
              preload="metadata"
              aria-label={slide.alt}
              className={cls}
              onLoadedMetadata={(e) =>
                setVideoMs(e.currentTarget.duration * 1000)
              }
              onEnded={next}
            />
          ) : (
            <Image
              key={slide.src}
              src={slide.src}
              alt={i === active ? slide.alt : ""}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 34rem, 90vw"
              className={cls}
            />
          );
        })}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-brand-white/30"
        />
      </div>

      <div className="grid grid-cols-6 gap-2 sm:flex sm:w-20 sm:flex-col sm:justify-center sm:gap-3">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={slide.label}
            aria-current={i === active}
            className={cx(
              "relative aspect-square overflow-clip rounded-xl ring-1 transition duration-300",
              i === active
                ? "opacity-100 ring-brand-leaf"
                : "opacity-55 ring-white/10 hover:opacity-90",
            )}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
            {i === active && progressMs > 0 && (
              <span
                key={`${active}-${progressMs}`}
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-0.75 origin-left bg-brand-leaf"
                style={{
                  animation: `grow-x ${progressMs}ms linear both`,
                  animationPlayState:
                    paused && !current.video ? "paused" : "running",
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export interface GalleryItem {
  src: string;
  alt: string;
}

/**
 * Endless strip that never stops drifting. Drag (mouse), swipe or trackpad-scroll it in either
 * direction forever: the items are rendered twice and the position wraps around the halfway point.
 */
export function HeroGallery({
  items,
  label,
}: {
  items: GalleryItem[];
  label: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // `pos` is the source of truth (fractional); scrollLeft is only its rounded mirror.
    let pos = track.scrollLeft;
    let dragX: number | null = null;
    let touching = false;
    let frame = 0;

    const apply = () => {
      const half = track.scrollWidth / 2;
      if (half > 0) pos = ((pos % half) + half) % half || half;
      track.scrollLeft = pos;
    };

    const tick = () => {
      if (!touching && !reducedMotion()) {
        pos += 0.5;
        apply();
      }
      frame = requestAnimationFrame(tick);
    };

    // Native scrolling (swipe, trackpad): adopt the new position and keep it in the loop.
    const onScroll = () => {
      if (Math.abs(track.scrollLeft - pos) <= 1) return;
      pos = track.scrollLeft;
      apply();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dragX = e.clientX;
      track.setPointerCapture(e.pointerId);
      track.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (dragX === null) return;
      pos -= e.clientX - dragX;
      dragX = e.clientX;
      apply();
    };
    const onUp = () => {
      dragX = null;
      track.style.cursor = "";
    };
    const handlers: [string, EventListener][] = [
      ["scroll", onScroll],
      ["touchstart", () => (touching = true)],
      ["touchend", () => (touching = false)],
      ["touchcancel", () => (touching = false)],
      ["dragstart", (e) => e.preventDefault()],
      ["pointerdown", onDown as EventListener],
      ["pointermove", onMove as EventListener],
      ["pointerup", onUp],
      ["pointercancel", onUp],
    ];
    handlers.forEach(([type, fn]) =>
      track.addEventListener(type, fn, { passive: type !== "dragstart" }),
    );
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      handlers.forEach(([type, fn]) => track.removeEventListener(type, fn));
    };
  }, []);

  const strip = (hidden: boolean) =>
    items.map((item) => (
      <div
        key={`${hidden}-${item.src}`}
        aria-hidden={hidden || undefined}
        className="relative h-36 w-52 shrink-0 overflow-clip rounded-2xl ring-1 ring-white/10 sm:h-44 sm:w-64"
      >
        <Image
          src={item.src}
          alt={hidden ? "" : item.alt}
          fill
          sizes="256px"
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
    ));

  return (
    <div
      ref={trackRef}
      role="region"
      aria-label={label}
      className="cursor-grab overflow-x-auto mask-[linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] scrollbar-none [&::-webkit-scrollbar]:hidden"
    >
      <div className="flex w-max *:mr-4">
        {strip(false)}
        {strip(true)}
      </div>
    </div>
  );
}
