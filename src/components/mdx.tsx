import type { MDXComponents } from 'mdx/types';
import Image from 'next/image';
import type { ComponentProps, ReactNode } from 'react';

import { ClipVideo } from './clip';

type MediaProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Caps the displayed height in pixels, for tall or low-detail images. */
  maxHeight?: number;
};

function MediaFrame({
  width,
  height,
  caption,
  maxHeight,
  children,
}: Omit<MediaProps, 'src' | 'alt'> & { children: ReactNode }) {
  const maxWidth = maxHeight ? Math.round((maxHeight / height) * width) : width;

  return (
    <figure className="not-prose my-8 break-inside-avoid">
      <div
        className="border-line bg-panel relative overflow-hidden rounded-lg border"
        style={{ maxWidth }}
      >
        {children}
      </div>
      {caption && <figcaption className="text-muted mt-2 text-[0.95rem]">{caption}</figcaption>}
    </figure>
  );
}

function Figure({ src, alt, ...frame }: MediaProps) {
  return (
    <MediaFrame {...frame}>
      <Image
        src={src}
        alt={alt}
        width={frame.width}
        height={frame.height}
        className="block h-auto w-full"
      />
    </MediaFrame>
  );
}

function Clip({ src, alt, controls, ...frame }: MediaProps & { controls?: boolean }) {
  const { width, height } = frame;

  return (
    <MediaFrame {...frame}>
      {controls ? (
        // oxlint-disable-next-line jsx-a11y/media-has-caption -- the recordings have no speech
        <video
          src={src}
          poster={src.replace(/\.mp4$/, '.webp')}
          width={width}
          height={height}
          aria-label={alt}
          className="block h-auto w-full"
          controls
          playsInline
          preload="none"
        />
      ) : (
        <ClipVideo
          src={src}
          label={alt}
          width={width}
          height={height}
          className="block h-auto w-full"
        />
      )}
    </MediaFrame>
  );
}

function YouTube({ id, title }: { id: string; title: string }) {
  return (
    // oxlint-disable-next-line react/iframe-missing-sandbox -- the player is cross-origin and needs scripts
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}`}
      title={title}
      loading="lazy"
      allow="encrypted-media; fullscreen; picture-in-picture"
      className="border-line my-8 aspect-video w-full rounded-lg border"
    />
  );
}

function Gallery({ children }: { children: ReactNode }) {
  return (
    <div className="mt-8 gap-5 sm:columns-2 lg:columns-3 [&>figure]:mt-0 [&>figure]:mb-5">
      {children}
    </div>
  );
}

/** Fumadocs passes the language icon as a prop, which is not a valid attribute here. */
function Pre({ icon: _icon, ...props }: ComponentProps<'pre'> & { icon?: string }) {
  return <pre {...props} />;
}

export const mdxComponents = { Figure, Clip, YouTube, Gallery, pre: Pre } satisfies MDXComponents;
