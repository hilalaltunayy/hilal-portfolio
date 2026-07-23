import fs from "node:fs";
import path from "node:path";

const publicRoot = path.join(process.cwd(), "public");

export function hasPublicAsset(assetPath: string) {
  return fs.existsSync(path.join(publicRoot, assetPath.replace(/^\//, "")));
}
