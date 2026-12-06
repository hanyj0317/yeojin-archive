import fs from "node:fs";
import path from "node:path";

export interface ImageSize {
  width: number;
  height: number;
}

const cache = new Map<string, ImageSize | null>();

/**
 * public 폴더 이미지의 가로·세로 크기를 파일 헤더에서 읽는다(빌드 시 서버에서만 사용).
 * PNG, JPEG만 지원하며 읽지 못하면 null을 돌려준다.
 * 예: getImageSize("/images/projects/gilbut/thumbnail.png")
 */
export function getImageSize(publicPath: string): ImageSize | null {
  if (cache.has(publicPath)) return cache.get(publicPath)!;

  let size: ImageSize | null = null;
  try {
    const buffer = fs.readFileSync(path.join(process.cwd(), "public", publicPath));
    size = readPngSize(buffer) ?? readJpegSize(buffer);
  } catch {
    size = null;
  }
  cache.set(publicPath, size);
  return size;
}

function readPngSize(buffer: Buffer): ImageSize | null {
  const isPng = buffer.length > 24 && buffer.readUInt32BE(0) === 0x89504e47;
  if (!isPng) return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function readJpegSize(buffer: Buffer): ImageSize | null {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) return null;
    const marker = buffer[offset + 1];
    const length = buffer.readUInt16BE(offset + 2);
    // SOF0~SOF15 (DHT·DAC·JPG 표지 제외)에 크기 정보가 있다
    const isStartOfFrame =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isStartOfFrame) {
      return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
  return null;
}
