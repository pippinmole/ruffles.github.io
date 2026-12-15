import { loader } from 'fumadocs-core/source';
import { defineCollections } from 'fumadocs-mdx/macro';
import { z } from 'zod';

const postCollection = defineCollections({
  type: 'doc',
  dir: 'content/posts',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    /** Let the content use the full page width, for media-heavy posts. */
    wide: z.boolean().default(false),
  }),
});

const projectCollection = defineCollections({
  type: 'doc',
  dir: 'content/project',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** Still being worked on, so `date` is when it started. */
    ongoing: z.boolean().default(false),
    /** Position in project lists, lowest first. */
    order: z.number(),
    stack: z.array(z.string()),
    cover: z.object({ src: z.string(), alt: z.string(), video: z.string().optional() }).optional(),
  }),
});

export const posts = loader({
  baseUrl: '/posts',
  source: postCollection.toFumadocsSource(),
});

export const projects = loader({
  baseUrl: '/project',
  source: projectCollection.toFumadocsSource(),
});

export type Post = (typeof posts)['$inferPage'];
export type Project = (typeof projects)['$inferPage'];

/** Newest first. */
export const getPosts = () =>
  posts.getPages().toSorted((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const getProjects = () =>
  projects.getPages().toSorted((a, b) => a.data.order - b.data.order);
