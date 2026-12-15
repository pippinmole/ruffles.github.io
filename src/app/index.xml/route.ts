import { feedResponse } from '@/lib/feed';
import { site } from '@/lib/site';
import { getPosts, getProjects } from '@/lib/source';

export const dynamic = 'force-static';

export const GET = () => feedResponse(site.name, '/index.xml', [...getPosts(), ...getProjects()]);
