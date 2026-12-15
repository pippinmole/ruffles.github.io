import { ImageResponse } from 'next/og';

import { ogSize } from '@/lib/og';
import { site } from '@/lib/site';
import { getPosts, getProjects } from '@/lib/source';

type Card = { title: string; text?: string; cover?: string };

export const dynamic = 'force-static';
export const dynamicParams = false;

/** Every share image, keyed by its path under /og. */
const cards = new Map<string, Card>([
  ['home.jpg', { title: site.name, text: site.tagline }],
  ['posts.jpg', { title: 'Blog' }],
  ['project.jpg', { title: 'Projects' }],
  ...getPosts().map(({ url, data }): [string, Card] => [
    `${url.slice(1)}.jpg`,
    { title: data.title },
  ]),
  ...getProjects().map(({ url, data }): [string, Card] => [
    `${url.slice(1)}.jpg`,
    { title: data.title, text: data.description, cover: data.cover?.src },
  ]),
]);

export const generateStaticParams = () =>
  Array.from(cards.keys(), (path) => ({ path: path.split('/') }));

const display = {
  fontFamily: 'Display',
  letterSpacing: '-0.025em',
  lineHeight: 1.05,
  textWrap: 'balance',
} as const;

/** Scales an image to cover a box. JPEG, because ImageResponse can't draw WebP. */
async function cover(file: string, width: number, height: number) {
  const image = Bun.file(file).image();
  const source = await image.metadata();
  const scale = Math.max(width / source.width, height / source.height);
  const w = Math.ceil(source.width * scale);
  const h = Math.ceil(source.height * scale);

  return {
    width,
    height,
    backgroundImage: `url(${await image.resize(w, h).jpeg({ quality: 95 }).dataurl()})`,
    backgroundSize: `${w}px ${h}px`,
    backgroundPosition: `${(width - w) / 2}px ${(height - h) / 2}px`,
  };
}

/** Title over the empty sky of the farm scene. */
async function FarmCard({ title, text }: Card) {
  const { width, height } = ogSize;
  return (
    <div
      style={{
        ...(await cover('src/assets/farm.jpg', width, height)),
        display: 'flex',
      }}
    >
      <div
        style={{
          width,
          height,
          display: 'flex',
          flexDirection: 'column',
          padding: '56px 64px',
          color: '#ffffff',
          // Dims the clouds behind the text.
          backgroundImage: 'linear-gradient(#0a2a7ae6 25%, #0a2a7a00 60%)',
        }}
      >
        {title !== site.name && <div style={{ fontSize: 30, marginBottom: 16 }}>{site.name}</div>}
        <div style={{ ...display, fontSize: title.length > 16 ? 68 : 92, maxWidth: 1060 }}>
          {title}
        </div>
        {text && <div style={{ fontSize: 34, marginTop: 20, maxWidth: 1000 }}>{text}</div>}
      </div>
    </div>
  );
}

/** Title beside the project's own screenshot. */
async function CoverCard({ title, text, cover: src }: Card) {
  const panel = 464;
  return (
    <div style={{ ...ogSize, display: 'flex', background: '#0a1230', color: '#e8eefc' }}>
      <div
        style={{
          width: panel,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 32px 56px 48px',
        }}
      >
        <div style={{ fontSize: 30 }}>{site.name}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ ...display, fontSize: 52 }}>{title}</div>
          <div style={{ fontSize: 28, lineHeight: 1.35, marginTop: 20, color: '#a6b3d8' }}>
            {text}
          </div>
        </div>
      </div>
      <div style={await cover(`public${src}`, ogSize.width - panel, ogSize.height)} />
    </div>
  );
}

export async function GET(_request: Request, { params }: RouteContext<'/og/[...path]'>) {
  const card = cards.get((await params).path.join('/'));
  if (!card) return new Response(null, { status: 404 });

  const [displayFont, mediumFont] = await Promise.all(
    ['display', 'medium'].map((name) =>
      Bun.file(`src/assets/fonts/archivo-${name}.ttf`).arrayBuffer(),
    ),
  );
  const png = new ImageResponse(await (card.cover ? CoverCard(card) : FarmCard(card)), {
    ...ogSize,
    fonts: [
      { name: 'Medium', data: mediumFont!, weight: 500 },
      { name: 'Display', data: displayFont!, weight: 800 },
    ],
  });

  // As PNGs these would be several times larger, and some apps skip heavy images.
  const jpeg = await new Bun.Image(await png.arrayBuffer()).jpeg({ quality: 85 }).blob();
  return new Response(jpeg);
}
