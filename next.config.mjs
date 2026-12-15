import { createMDX } from 'fumadocs-mdx/next';

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  // GitHub Pages serves /posts/foo/ from posts/foo/index.html.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default createMDX()(config);
