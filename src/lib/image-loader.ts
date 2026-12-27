import { asset } from "./asset";

type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (process.env.NEXT_PUBLIC_NETLIFY_IMAGES) {
    return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
  }
  return `${asset(src)}?w=${width}`;
}
