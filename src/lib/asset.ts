export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(src: string): string {
  if (!src) return src;
  if (src.startsWith("http") || src.startsWith("data:")) return src;
  if (BASE_PATH && src.startsWith("/") && !src.startsWith(`${BASE_PATH}/`)) {
    return `${BASE_PATH}${src}`;
  }
  return src;
}
