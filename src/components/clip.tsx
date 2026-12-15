'use client';

import { useEffect, useRef, useState } from 'react';

type ClipVideoProps = {
  src: string;
  label: string;
  width?: number;
  height?: number;
  className?: string;
};

/** A silent loop that plays while on screen. Stays paused for visitors who prefer reduced motion. */
export function ClipVideo({ src, label, width, height, className }: ClipVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    pausedByVisitor.current = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) video.pause();
        // play() rejects when the browser blocks autoplay; the button still works.
        else if (!pausedByVisitor.current) video.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    pausedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={src.replace(/\.mp4$/, '.webp')}
        width={width}
        height={height}
        aria-label={label}
        className={className}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} clip: ${label}`}
        className="absolute right-2 bottom-2 grid size-8 cursor-pointer place-items-center rounded-full bg-[#0a1230]/75 text-white hover:bg-[#0a1230]"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4.5 2.5v11l9-5.5z" />}
        </svg>
      </button>
    </>
  );
}
