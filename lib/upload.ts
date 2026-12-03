import path from 'path';
import fs from 'node:fs/promises';

export function getUploadDir(): string {
  const uploadDir = process.env.UPLOAD_DIR!;
  if (uploadDir.startsWith('.')) {
    // turbopackIgnore: the upload directory comes from the environment and in
    // production sits outside the project, so the bundler must not try to
    // trace it - without this the whole project is pulled into the output and
    // the build fails on Next 16.4+.
    return path.join(/*turbopackIgnore: true*/ process.cwd(), uploadDir);
  }
  return uploadDir;
}

export function getFileUrl(fileName: string): string {
  const isProd = process.env.NODE_ENV === 'production';
  const base = (process.env.UPLOAD_BASE_URL || '').trim().replace(/\/+$/, '');
  if (isProd) return `${base}/${fileName}`;
  return `/uploads/${fileName}`;
}

export async function ensureUploadDir() {
  const dir = getUploadDir();
  await fs.mkdir(dir, { recursive: true });
}
