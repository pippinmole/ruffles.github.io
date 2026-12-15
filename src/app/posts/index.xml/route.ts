import { feedResponse } from '@/lib/feed';
import { site } from '@/lib/site';
import { getPosts } from '@/lib/source';

export const dynamic = 'force-static';

export const GET = () => feedResponse(`Blog: ${site.name}`, '/posts/index.xml', getPosts());
