import sharp from 'sharp';

const source = 'public/media/arrangement.jpg';
const meta = await sharp(source).metadata();
const width = meta.width;
const height = meta.height;
console.log('source', width, height);

const crops = {
  camel: { left: 0.0, top: 0.42, width: 0.4, height: 0.24 },
  noir: { left: 0.3, top: 0.42, width: 0.4, height: 0.24 },
  marron: { left: 0.58, top: 0.4, width: 0.42, height: 0.26 },
  beige: { left: 0.0, top: 0.56, width: 0.78, height: 0.42 },
};

for (const [name, crop] of Object.entries(crops)) {
  const region = {
    left: Math.round(crop.left * width),
    top: Math.round(crop.top * height),
    width: Math.round(crop.width * width),
    height: Math.round(crop.height * height),
  };
  await sharp(source).extract(region).webp({ quality: 80 }).toFile(`public/media/crop-${name}.webp`);
  console.log(name, region);
}
