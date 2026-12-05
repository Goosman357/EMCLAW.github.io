import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Download,
  ExternalLink,
  FileText,
  Film,
  FolderPlus,
  Scale,
  Search,
  X,
} from "lucide-react";
import { DOCKET } from "@/docket/library.config";
import type { DocketItem } from "@/docket/types";
import {
  downloadUrl,
  formatDate,
  isExternal,
  kindLabel,
  resolveUrl,
  youtubeEmbed,
} from "@/docket/media";

const SNIPPET = `{
  id: "motion",
  title: "Motion to Compel",
  file: "papers/motion-to-compel.pdf",
  kind: "pdf",
  category: "Pleadings",
  date: "2026-12-04",
  status: "Draft",
  notes: "What this document is, in one or two lines."
}`;

function KindMark({ kind }: { kind: DocketItem["kind"] }) {
  const className = "size-4 shrink-0";
  if (kind === "video") return <Film className={className} aria-hidden />;
  if (kind === "link") return <ExternalLink className={className} aria-hidden />;
  return <FileText className={className} aria-hidden />;
}

function useSameOriginFile(url: string | null) {
  const [state, setState] = useState<"unknown" | "ok" | "missing">("unknown");

  useEffect(() => {
    if (!url || isExternal(url)) {
      setState("unknown");
      return;
    }
    let dead = false;
    setState("unknown");
    fetch(url, { method: "HEAD" })
      .then((res) => {
        if (!dead) setState(res.ok ? "ok" : "missing");
      })
      .catch(() => {
        if (!dead) setState("unknown");
      });
    return () => {
      dead = true;
    };
  }, [url]);

  return state;
}

function Reader({ item, onClose }: { item: DocketItem; onClose: () => void }) {
  const url = resolveUrl(item);
  const openHref = downloadUrl(item);
  const reach = useSameOriginFile(url);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const embed = url && item.kind === "video" ? youtubeEmbed(url) : null;

  useEffect(() => {
    closeRef.current?.focus();
  }, [item.id]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <section
      aria-labelledby={titleId}
      className="fixed inset-0 z-30 flex flex-col bg-paper p-3 lg:sticky lg:top-6 lg:inset-auto lg:z-auto lg:h-[calc(100dvh-3rem)] lg:p-0"
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-card border border-ink bg-sheet">
        <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-seal">{kindLabel(item.kind)}</p>
            <h2 id={titleId} className="font-display text-2xl text-ink">
              {item.title}
            </h2>
            <p className="truncate text-sm text-muted">{item.download ?? item.file ?? item.href}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {openHref ? (
              <a
                href={openHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-card px-3 text-sm font-medium text-seal"
              >
                Open
                <ExternalLink className="size-4" aria-hidden />
              </a>
            ) : null}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close document"
              className="inline-flex size-11 items-center justify-center rounded-card text-ink"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">
          {!url ? (
            <p className="p-6 text-muted">This entry has no file and no link yet. Add file or href in the config.</p>
          ) : reach === "missing" ? (
            <div className="flex flex-1 flex-col justify-center gap-3 p-6">
              <h3 className="font-display text-2xl text-ink">This file is not next to the page yet.</h3>
              <p className="max-w-md text-muted">
                The config points at {item.file}. Add that exact file under the papers folder, or correct the path.
                Names are case-sensitive, and the path must not start with a slash.
              </p>
            </div>
          ) : embed ? (
            <iframe title={item.title} src={embed} className="min-h-0 w-full flex-1 border-0 bg-ink" allow="fullscreen" />
          ) : item.kind === "video" ? (
            <div className="flex min-h-0 flex-1 items-center bg-ink">
              <video key={url} controls playsInline preload="metadata" className="max-h-full w-full" src={url}>
                This browser cannot play the video. Use Open to download it.
              </video>
            </div>
          ) : item.kind === "image" ? (
            <div className="flex min-h-0 flex-1 items-center justify-center p-4">
              <img src={url} alt={item.title} className="max-h-full max-w-full object-contain" />
            </div>
          ) : item.kind === "pdf" || item.kind === "doc" ? (
            <iframe title={item.title} src={url} className="min-h-0 w-full flex-1 border-0 bg-sheet" />
          ) : (
            <div className="flex flex-1 flex-col justify-center gap-3 p-6">
              <h3 className="font-display text-2xl text-ink">This one downloads instead of previewing.</h3>
              <p className="max-w-md text-muted">
                Browsers will show a PDF or play an MP4 inside the page. Word files and ordinary links open in a new tab.
              </p>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-fit items-center gap-2 rounded-card bg-seal px-4 font-medium text-paper"
              >
                Open {item.title}
                <ExternalLink className="size-4" aria-hidden />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Chambers() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const searchId = useId();

  const categories = useMemo(() => {
    const seen: string[] = [];
    for (const item of DOCKET.items) {
      if (!seen.includes(item.category)) seen.push(item.category);
    }
    return seen;
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return DOCKET.items.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!needle) return true;
      const haystack = [item.title, item.notes, item.category, item.status, item.file, item.href, item.kind]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [category, query]);

  const selected = DOCKET.items.find((item) => item.id === selectedId) ?? null;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#documents"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-card focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to documents
      </a>
      <img
        src={`${import.meta.env.BASE_URL}miami-skyline.jpg`}
        alt="Downtown Miami in daylight, seen across Biscayne Bay"
        className="h-36 w-full object-cover object-[center_62%] sm:h-52"
      />
      <header className="border-b border-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2 text-sm font-medium uppercase tracking-wide text-seal">
              <Scale className="size-4" aria-hidden />
              South Hialeah Law Group
            </p>
            <h1 className="mt-1 font-display text-4xl text-ink">{DOCKET.matter}</h1>
            <p className="mt-1 max-w-xl text-muted">{DOCKET.intro}</p>
          </div>
          <div className="border border-ink px-3 py-2 sm:text-right">
            <p className="text-xs uppercase tracking-widest text-muted">Files</p>
            <p className="font-display text-xl tabular-nums text-ink">{DOCKET.caseNumber}</p>
            <p className="text-sm text-muted">{DOCKET.court}</p>
            <p className="text-sm text-ink">
              {DOCKET.role} · Updated {formatDate(DOCKET.updated)}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {DOCKET.showAttachGuide ? (
          <section className="mb-6 rounded-card border border-line bg-sheet">
            <button
              type="button"
              aria-expanded={guideOpen}
              onClick={() => setGuideOpen((open) => !open)}
              className="flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left"
            >
              <span className="flex items-center gap-2 font-medium text-ink">
                <FolderPlus className="size-4 text-seal" aria-hidden />
                How to attach a document
              </span>
              <span className="text-sm text-muted">{guideOpen ? "Hide" : "Show"}</span>
            </button>
            {guideOpen ? (
              <div className="space-y-4 border-t border-line px-4 py-4">
                <ol className="list-decimal space-y-2 pl-5 text-ink">
                  <li>
                    Put the file in the <span className="font-medium">papers</span> folder, next to index.html. Use a
                    plain name such as papers/motion-to-compel.pdf. Skip spaces. Match capitalization exactly.
                  </li>
                  <li>
                    Open <span className="font-medium">library.config.js</span>. The comments at the top are the
                    instructions. Copy one block inside items.
                  </li>
                  <li>
                    Set <span className="font-medium">file</span> to the path from index.html, with no leading slash:
                    "papers/motion-to-compel.pdf".
                  </li>
                  <li>
                    Commit and push. The homepage reads that file and adds a card. Open the card to read the PDF or
                    play the video on the page.
                  </li>
                </ol>
                <p className="text-sm text-muted">
                  GitHub Pages publishes only what is in the repository. There is no upload button on the site. A
                  project address looks like https://yourname.github.io/your-repo/, so a leading slash drops the repo
                  name and the file 404s. Video larger than 100 MB will be rejected by GitHub: use a YouTube href
                  instead. Word files download; PDF and MP4 preview here.
                </p>
                <pre className="max-w-full overflow-x-auto rounded-card bg-paper p-4 text-sm text-ink">{SNIPPET}</pre>
                <a
                  href="/chambers-file-github-pages.zip"
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-card bg-seal px-4 font-medium text-paper"
                >
                  <Download className="size-4" aria-hidden />
                  Download GitHub Pages folder
                </a>
              </div>
            ) : null}
          </section>
        ) : null}

        <div className={selected ? "grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : ""}>
          <div className="min-w-0">
            <div className="mb-4 flex flex-col gap-3">
              <label htmlFor={searchId} className="relative block">
                <span className="sr-only">Search documents</span>
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
                <input
                  id={searchId}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search title, notes, or status"
                  className="h-11 w-full rounded-card border border-line bg-sheet pr-3 pl-10 text-ink outline-none placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal"
                />
              </label>
              <div className="flex gap-2 overflow-x-auto">
                {["All", ...categories].map((name) => {
                  const count =
                    name === "All" ? DOCKET.items.length : DOCKET.items.filter((item) => item.category === name).length;
                  const pressed = category === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setCategory(name)}
                      className={
                        "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium " +
                        (pressed ? "border-ink bg-ink text-paper" : "border-line bg-sheet text-ink")
                      }
                    >
                      {name}
                      <span className={pressed ? "text-paper tabular-nums" : "text-muted tabular-nums"}>{count}</span>
                    </button>
                  );
                })}
              </div>
              <p aria-live="polite" className="text-sm text-muted">
                {filtered.length} of {DOCKET.items.length} documents
              </p>
            </div>

            <div id="documents" className={selected ? "grid gap-3" : "grid gap-3 sm:grid-cols-2"}>
              {filtered.length === 0 ? (
                <div className="rounded-card border border-line bg-sheet p-6 sm:col-span-2">
                  <p className="font-display text-2xl text-ink">Nothing in this workfile matches.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setCategory("All");
                    }}
                    className="mt-3 inline-flex h-11 items-center rounded-card border border-ink px-4 font-medium text-ink"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                filtered.map((item) => {
                  const pressed = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setSelectedId(item.id)}
                      className={
                        "flex h-full flex-col gap-3 rounded-card border bg-sheet p-4 text-left transition-colors duration-200 " +
                        (pressed ? "border-seal" : "border-line hover:border-ink")
                      }
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted">
                        <KindMark kind={item.kind} />
                        {kindLabel(item.kind)}
                      </span>
                      <span className="font-display text-xl text-ink">{item.title}</span>
                      <span className="line-clamp-2 text-sm text-muted">{item.notes}</span>
                      <span className="mt-auto text-sm tabular-nums text-ink">{formatDate(item.date)}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
          {selected ? <Reader item={selected} onClose={() => setSelectedId(null)} /> : null}
        </div>

        <footer className="mt-10 border-t border-line pt-4 text-sm text-muted">
          Click a card to read the file. Word and Excel open as a readable copy; Open downloads the original from your Drive folder.
        </footer>
      </main>
    </div>
  );
}
