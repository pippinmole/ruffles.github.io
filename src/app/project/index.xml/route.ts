import { feedResponse } from '@/lib/feed';
import { site } from '@/lib/site';
import { getProjects } from '@/lib/source';

export const dynamic = 'force-static';

export const GET = () =>
  feedResponse(`Projects: ${site.name}`, '/project/index.xml', getProjects());
