import type { APIRoute, GetStaticPaths } from 'astro';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';

const contentRoot = join(process.cwd(), 'content');
const mimeTypes: Record<string, string> = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif' };

async function filesIn(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => entry.isDirectory() ? filesIn(join(directory, entry.name)) : Promise.resolve(entry.isFile() ? [join(directory, entry.name)] : [])));
  return nested.flat();
}

export const getStaticPaths: GetStaticPaths = async () => {
  const files = await filesIn(contentRoot);
  return files.filter((file) => Object.hasOwn(mimeTypes, extname(file).toLowerCase())).map((file) => {
    const path = relative(contentRoot, file).split(sep).join('/');
    return { params: { path }, props: { file } };
  });
};

export const GET: APIRoute = async ({ props }) => {
  const file = props.file as string;
  const body = await readFile(file);
  const mimeType = mimeTypes[extname(file).toLowerCase()] ?? 'application/octet-stream';
  return new Response(body, { headers: { 'Content-Type': mimeType === 'image/svg+xml' ? `${mimeType}; charset=utf-8` : mimeType, 'Cache-Control': 'public, max-age=3600' } });
};
