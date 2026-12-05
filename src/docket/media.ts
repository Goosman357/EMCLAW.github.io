import type { DocketItem } from "./types";

export function publicPath(file: string): string {
  const base = import.meta.env.BASE_URL ?? "/";
  const prefix = base.endsWith("/") ? base : `${base}/`;
  return `${prefix}${file.replace(/^\//, "")}`;
}

export function resolveUrl(item: DocketItem): string | null {
  if (item.href) return item.href;
  if (!item.file) return null;
  return publicPath(item.file);
}

export function downloadUrl(item: DocketItem): string | null {
  if (item.download) return publicPath(item.download);
  return resolveUrl(item);
}

export function isExternal(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export function youtubeEmbed(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    let id: string | null = null;
    if (host === "youtu.be") {
      id = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) {
        id = parsed.pathname.split("/")[2] ?? null;
      } else if (parsed.pathname.startsWith("/shorts/")) {
        id = parsed.pathname.split("/")[2] ?? null;
      } else {
        id = parsed.searchParams.get("v");
      }
    }
    if (!id) return null;
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
  } catch {
    return null;
  }
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return iso;
  return `${month} ${Number(match[3])}, ${match[1]}`;
}

export function kindLabel(kind: DocketItem["kind"]): string {
  if (kind === "pdf") return "PDF";
  if (kind === "video") return "Video";
  if (kind === "image") return "Image";
  if (kind === "doc") return "Document";
  return "Link";
}

export function statusClass(status: string): string {
  if (status === "Filed") return "border-seal bg-seal text-paper";
  if (status === "Exhibit") return "border-ink bg-ink text-paper";
  if (status === "Internal") return "border-line bg-paper text-ink";
  return "border-line bg-sheet text-muted";
}
