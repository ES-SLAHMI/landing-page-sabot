import { readdir } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import path from 'node:path';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';

const root = path.resolve('public/media');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) await toWebp(full);
  }
}

async function toWebp(file) {
  const dest = file.replace(/\.(jpe?g|png)$/i, '.webp');
  const logo = path.basename(file).startsWith('logo');
  await sharp(file)
    .rotate()
    .resize({ width: logo ? 480 : 1600, withoutEnlargement: true })
    .webp({ quality: logo ? 82 : 76 })
    .toFile(dest);
  console.log('webp', path.relative(root, dest));
}

function compressVideo(input) {
  const output = input.replace(/\.mp4$/i, '.web.mp4');
  const args = [
    '-y',
    '-i',
    input,
    '-vf',
    "scale='min(720,iw)':-2",
    '-c:v',
    'libx264',
    '-crf',
    '28',
    '-preset',
    'veryfast',
    '-c:a',
    'aac',
    '-b:a',
    '96k',
    '-movflags',
    '+faststart',
    output,
  ];
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegPath, args, { stdio: 'inherit' });
    child.on('exit', (code) => (code === 0 ? resolve(output) : reject(new Error(`ffmpeg ${code}`))));
  });
}

await walk(root);

if (ffmpegPath) {
  for (const name of ['video-hero.mp4', 'video-detail.mp4']) {
    try {
      await compressVideo(path.join(root, name));
    } catch (error) {
      console.warn('video skipped', name, error.message);
    }
  }
}
