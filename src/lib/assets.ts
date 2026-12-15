import avatarUrl from "../assets/images/kashif-avatar.jpg";

/**
 * Every image is imported through Vite so the single-file build can inline it.
 * That keeps the portfolio fully self-contained — no external asset requests.
 */
const galleryFiles = import.meta.glob<string>("../assets/images/gallery/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const projectFiles = import.meta.glob<string>("../assets/images/projects/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});
const serviceFiles = import.meta.glob<string>("../assets/images/services/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});
const iconFiles = import.meta.glob<string>("../assets/icons/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

const baseName = (path: string) => (path.split("/").pop() ?? "").replace(/\.[^.]+$/, "");

function toMap(modules: Record<string, string>) {
  const out: Record<string, string> = {};
  for (const [path, url] of Object.entries(modules)) out[baseName(path)] = url;
  return out;
}

export const avatar = avatarUrl;
export const icons = toMap(iconFiles);
export const projectShots = toMap(projectFiles);
export const serviceCovers = toMap(serviceFiles);

/** 12 gallery photos, sorted kashif-gallery-01 … kashif-gallery-12. */
export const galleryPhotos: string[] = Object.keys(galleryFiles)
  .sort()
  .map((key) => galleryFiles[key]);

export function galleryPhoto(n: string) {
  // n is "01" … "12"
  const index = Number(n) - 1;
  return galleryPhotos[index] ?? galleryPhotos[0];
}
