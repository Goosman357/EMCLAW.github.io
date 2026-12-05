import { DOCKET } from "./library.config.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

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

function el(tag, attrs, kids) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (key === "class") node.className = value;
    else if (key === "html") node.innerHTML = value;
    else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
    else if (value === true) node.setAttribute(key, "");
    else if (value != null && value !== false) node.setAttribute(key, String(value));
  }
  for (const kid of kids || []) node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  return node;
}

function formatDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!match) return iso || "";
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${Number(match[3])}, ${match[1]}` : iso;
}

function kindLabel(kind) {
  if (kind === "pdf") return "PDF";
  if (kind === "video") return "Video";
  if (kind === "image") return "Image";
  if (kind === "doc") return "Document";
  return "Link";
}

function itemUrl(item) {
  return item.href || item.file || "";
}

function youtubeEmbed(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    let id = null;
    if (host === "youtu.be") id = parsed.pathname.split("/").filter(Boolean)[0] || null;
    else if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/embed/") || parsed.pathname.startsWith("/shorts/")) {
        id = parsed.pathname.split("/")[2] || null;
      } else id = parsed.searchParams.get("v");
    }
    return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null;
  } catch {
    return null;
  }
}

function svg(path) {
  const ns = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(ns, "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("width", "16");
  icon.setAttribute("height", "16");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "2");
  icon.setAttribute("aria-hidden", "true");
  const shape = document.createElementNS(ns, "path");
  shape.setAttribute("d", path);
  icon.append(shape);
  return icon;
}

const ICONS = {
  scale: "M12 3v18M3 7l9-4 9 4M6 21h12M7 7l-4 8a4 4 0 0 0 8 0L7 7zm10 0l-4 8a4 4 0 0 0 8 0l-4-8z",
  search: "M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm10 2-5.5-5.5",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
  film: "M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4",
};

const state = { query: "", category: "All", selectedId: null, guideOpen: false };

function render() {
  const root = document.getElementById("app");
  root.replaceChildren();
  document.title = `${DOCKET.matter} · South Hialeah Law Group`;

  const categories = [];
  for (const item of DOCKET.items) if (!categories.includes(item.category)) categories.push(item.category);

  const needle = state.query.trim().toLowerCase();
  const filtered = DOCKET.items.filter((item) => {
    if (state.category !== "All" && item.category !== state.category) return false;
    if (!needle) return true;
    return [item.title, item.notes, item.category, item.status, item.file, item.href, item.kind]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(needle);
  });

  const selected = DOCKET.items.find((item) => item.id === state.selectedId) || null;

  const chips = el("div", { class: "chips" }, [
    ...["All", ...categories].map((name) => {
      const count = name === "All" ? DOCKET.items.length : DOCKET.items.filter((item) => item.category === name).length;
      return el(
        "button",
        {
          class: "chip",
          type: "button",
          "aria-pressed": state.category === name ? "true" : "false",
          onclick: () => {
            state.category = name;
            render();
          },
        },
        [name, el("span", {}, [String(count)])],
      );
    }),
  ]);

  const cards = el("div", { class: "cards", id: "documents" }, []);
  if (filtered.length === 0) {
    cards.append(
      el("div", { class: "empty" }, [
        el("h2", {}, ["Nothing in this workfile matches."]),
        el(
          "button",
          {
            class: "ghost",
            type: "button",
            onclick: () => {
              state.query = "";
              state.category = "All";
              render();
            },
          },
          ["Clear search"],
        ),
      ]),
    );
  } else {
    for (const item of filtered) {
      cards.append(
        el(
          "button",
          {
            class: "card",
            type: "button",
            "aria-pressed": item.id === state.selectedId ? "true" : "false",
            onclick: () => {
              state.selectedId = item.id;
              render();
              const bar = document.querySelector(".icon-btn");
              if (bar) bar.focus();
            },
          },
          [
            el("span", { class: "card-top" }, [
              el("span", { class: "kind" }, [svg(item.kind === "video" ? ICONS.film : ICONS.file), kindLabel(item.kind)]),
            ]),
            el("h2", {}, [item.title]),
            el("p", { class: "notes" }, [item.notes]),
            el("span", { class: "card-foot" }, [el("span", { class: "date" }, [formatDate(item.date)])]),
          ],
        ),
      );
    }
  }

  const search = el("label", { class: "search" }, [
    svg(ICONS.search),
    el("span", { class: "sr" }, ["Search documents"]),
    (() => {
      const input = el("input", {
        type: "search",
        placeholder: "Search title, notes, or status",
        value: state.query,
        oninput: (event) => {
          state.query = event.target.value;
          render();
          const next = document.querySelector(".search input");
          if (next) {
            next.focus();
            const pos = state.query.length;
            next.setSelectionRange(pos, pos);
          }
        },
      });
      return input;
    })(),
  ]);

  const list = el("div", {}, [
    search,
    chips,
    el("p", { class: "count", "aria-live": "polite" }, [`${filtered.length} of ${DOCKET.items.length} documents`]),
    cards,
  ]);

  const layout = el("div", { class: selected ? "layout open" : "layout" }, [list]);
  if (selected) layout.append(reader(selected));

  const guide = DOCKET.showAttachGuide
    ? el("section", { class: "guide" }, [
        el(
          "button",
          {
            class: "guide-toggle",
            type: "button",
            "aria-expanded": state.guideOpen ? "true" : "false",
            onclick: () => {
              state.guideOpen = !state.guideOpen;
              render();
            },
          },
          [el("strong", {}, ["How to attach a document"]), state.guideOpen ? "Hide" : "Show"],
        ),
        ...(state.guideOpen
          ? [
              el("div", { class: "guide-body" }, [
                el("ol", {}, [
                  el("li", {}, [
                    "Put the file in the papers folder, next to index.html. Use a plain name such as papers/motion-to-compel.pdf. Skip spaces. Match capitalization exactly.",
                  ]),
                  el("li", {}, [
                    "Open library.config.js. The comments at the top are the instructions. Copy one block inside items.",
                  ]),
                  el("li", {}, [
                    'Set file to the path from index.html, with no leading slash: "papers/motion-to-compel.pdf".',
                  ]),
                  el("li", {}, [
                    "Commit and push. The homepage reads that file and adds a card. Open the card to read the PDF or play the video on the page.",
                  ]),
                ]),
                el("p", { class: "note" }, [
                  "GitHub Pages publishes only what is in the repository. There is no upload button on the site. A project address looks like https://yourname.github.io/your-repo/, so a leading slash drops the repo name and the file 404s. Video larger than 100 MB will be rejected by GitHub: use a YouTube href instead. Word files download; PDF and MP4 preview here.",
                ]),
                el("pre", {}, [SNIPPET]),
              ]),
            ]
          : []),
      ])
    : el("span", {}, []);

  root.append(
    el("a", { class: "skip", href: "#documents" }, ["Skip to documents"]),
    el("img", { class: "skyline", src: "miami-skyline.jpg", alt: "Downtown Miami in daylight, seen across Biscayne Bay" }),
    el("header", { class: "top" }, [
      el("div", { class: "wrap top-row" }, [
        el("div", {}, [
          el("p", { class: "kicker" }, [svg(ICONS.scale), "South Hialeah Law Group"]),
          el("h1", {}, [DOCKET.matter]),
          el("p", { class: "intro" }, [DOCKET.intro]),
        ]),
        el("div", { class: "stamp" }, [
          el("p", { class: "label" }, ["Files"]),
          el("p", { class: "case" }, [DOCKET.caseNumber]),
          el("p", { class: "quiet" }, [DOCKET.court]),
          el("p", {}, [`${DOCKET.role} · Updated ${formatDate(DOCKET.updated)}`]),
        ]),
      ]),
    ]),
    el("main", { class: "wrap" }, [
      guide,
      layout,
      el("p", { class: "foot" }, [
        "Select a card to open the sample. Word and Excel open as a readable copy. Open downloads the original.",
      ]),
    ]),
  );
}

function reader(item) {
  const url = itemUrl(item);
  const openHref = item.download || url;
  const embed = item.kind === "video" ? youtubeEmbed(url) : null;
  const stage = el("div", { class: "stage" });

  if (!url) {
    stage.append(el("div", { class: "fallback" }, [el("h3", {}, ["This entry has no file and no link yet."])]));
  } else if (embed) {
    stage.append(el("iframe", { title: item.title, src: embed, allow: "fullscreen" }));
  } else if (item.kind === "video") {
    const video = el("video", { controls: true, playsinline: true, preload: "metadata", src: url });
    stage.append(video);
  } else if (item.kind === "image") {
    stage.append(el("img", { src: url, alt: item.title }));
  } else if (item.kind === "pdf" || item.kind === "doc") {
    stage.append(el("iframe", { title: item.title, src: url }));
  } else {
    stage.append(
      el("div", { class: "fallback" }, [
        el("h3", {}, ["This one downloads instead of previewing."]),
        el("p", { class: "note" }, ["Browsers will show a PDF or play an MP4 inside the page. Word files and ordinary links open in a new tab."]),
        el("a", { class: "btn", href: url, target: "_blank", rel: "noreferrer" }, [`Open ${item.title}`]),
      ]),
    );
  }

  if (url && !/^https?:/i.test(url)) {
    fetch(url, { method: "HEAD" }).then((res) => {
      if (res.ok) return;
      stage.replaceChildren(
        el("div", { class: "fallback" }, [
          el("h3", {}, ["This file is not next to the page yet."]),
          el("p", { class: "note" }, [
            `The config points at ${item.file}. Add that exact file under the papers folder, or correct the path. Names are case-sensitive, and the path must not start with a slash.`,
          ]),
        ]),
      );
    });
  }

  return el("section", { class: "reader", "aria-label": item.title }, [
    el("div", { class: "reader-bar" }, [
      el("div", {}, [
        el("p", { class: "kicker" }, [kindLabel(item.kind)]),
        el("h2", {}, [item.title]),
        el("p", { class: "path" }, [item.notes || item.file || item.href || ""]),
      ]),
      el("div", { class: "reader-actions" }, [
        url ? el("a", { class: "linkish", href: openHref, target: "_blank", rel: "noreferrer" }, ["Open"]) : "",
        el(
          "button",
          {
            class: "icon-btn",
            type: "button",
            "aria-label": "Close document",
            onclick: () => {
              state.selectedId = null;
              render();
            },
          },
          ["Close"],
        ),
      ]),
    ]),
    stage,
  ]);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.selectedId) {
    state.selectedId = null;
    render();
  }
});

render();
