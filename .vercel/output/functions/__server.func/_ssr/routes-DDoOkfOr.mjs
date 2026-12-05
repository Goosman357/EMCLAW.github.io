import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as FolderPlus, c as ExternalLink, i as Scale, l as Download, o as Film, r as Search, s as FileText, t as X } from "../_libs/lucide-react.mjs";
import { n as DOCKET } from "./router-BMf2Imus.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DDoOkfOr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function publicPath(file) {
	const base = "/";
	return `${base.endsWith("/") ? base : `${base}/`}${file.replace(/^\//, "")}`;
}
function resolveUrl(item) {
	if (item.href) return item.href;
	if (!item.file) return null;
	return publicPath(item.file);
}
function downloadUrl(item) {
	if (item.download) return publicPath(item.download);
	return resolveUrl(item);
}
function isExternal(url) {
	return /^https?:\/\//i.test(url);
}
function youtubeEmbed(url) {
	try {
		const parsed = new URL(url);
		const host = parsed.hostname.replace(/^www\./, "");
		let id = null;
		if (host === "youtu.be") id = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
		else if (host === "youtube.com" || host === "m.youtube.com") {
			if (parsed.pathname.startsWith("/embed/")) id = parsed.pathname.split("/")[2] ?? null;
			else if (parsed.pathname.startsWith("/shorts/")) id = parsed.pathname.split("/")[2] ?? null;
			else id = parsed.searchParams.get("v");
		}
		if (!id) return null;
		return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
	} catch {
		return null;
	}
}
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function formatDate(iso) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
	if (!match) return iso;
	const month = MONTHS[Number(match[2]) - 1];
	if (!month) return iso;
	return `${month} ${Number(match[3])}, ${match[1]}`;
}
function kindLabel(kind) {
	if (kind === "pdf") return "PDF";
	if (kind === "video") return "Video";
	if (kind === "image") return "Image";
	if (kind === "doc") return "Document";
	return "Link";
}
var SNIPPET = `{
  id: "motion",
  title: "Motion to Compel",
  file: "papers/motion-to-compel.pdf",
  kind: "pdf",
  category: "Pleadings",
  date: "2026-12-04",
  status: "Draft",
  notes: "What this document is, in one or two lines."
}`;
function KindMark({ kind }) {
	const className = "size-4 shrink-0";
	if (kind === "video") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, {
		className,
		"aria-hidden": true
	});
	if (kind === "link") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
		className,
		"aria-hidden": true
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
		className,
		"aria-hidden": true
	});
}
function useSameOriginFile(url) {
	const [state, setState] = (0, import_react.useState)("unknown");
	(0, import_react.useEffect)(() => {
		if (!url || isExternal(url)) {
			setState("unknown");
			return;
		}
		let dead = false;
		setState("unknown");
		fetch(url, { method: "HEAD" }).then((res) => {
			if (!dead) setState(res.ok ? "ok" : "missing");
		}).catch(() => {
			if (!dead) setState("unknown");
		});
		return () => {
			dead = true;
		};
	}, [url]);
	return state;
}
function Reader({ item, onClose }) {
	const url = resolveUrl(item);
	const openHref = downloadUrl(item);
	const reach = useSameOriginFile(url);
	const closeRef = (0, import_react.useRef)(null);
	const titleId = (0, import_react.useId)();
	const embed = url && item.kind === "video" ? youtubeEmbed(url) : null;
	(0, import_react.useEffect)(() => {
		closeRef.current?.focus();
	}, [item.id]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-labelledby": titleId,
		className: "fixed inset-0 z-30 flex flex-col bg-paper p-3 lg:sticky lg:top-6 lg:inset-auto lg:z-auto lg:h-[calc(100dvh-3rem)] lg:p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-0 flex-1 flex-col overflow-hidden rounded-card border border-ink bg-sheet",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 border-b border-line px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-widest text-seal",
							children: kindLabel(item.kind)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: titleId,
							className: "font-display text-2xl text-ink",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm text-muted",
							children: item.download ?? item.file ?? item.href
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-1",
					children: [openHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: openHref,
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex h-11 items-center gap-2 rounded-card px-3 text-sm font-medium text-seal",
						children: ["Open", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
							className: "size-4",
							"aria-hidden": true
						})]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						ref: closeRef,
						type: "button",
						onClick: onClose,
						"aria-label": "Close document",
						className: "inline-flex size-11 items-center justify-center rounded-card text-ink",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-5",
							"aria-hidden": true
						})
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex min-h-0 flex-1 flex-col",
				children: !url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "p-6 text-muted",
					children: "This entry has no file and no link yet. Add file or href in the config."
				}) : reach === "missing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-col justify-center gap-3 p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl text-ink",
						children: "This file is not next to the page yet."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "max-w-md text-muted",
						children: [
							"The config points at ",
							item.file,
							". Add that exact file under the papers folder, or correct the path. Names are case-sensitive, and the path must not start with a slash."
						]
					})]
				}) : embed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: item.title,
					src: embed,
					className: "min-h-0 w-full flex-1 border-0 bg-ink",
					allow: "fullscreen"
				}) : item.kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex min-h-0 flex-1 items-center bg-ink",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						controls: true,
						playsInline: true,
						preload: "metadata",
						className: "max-h-full w-full",
						src: url,
						children: "This browser cannot play the video. Use Open to download it."
					}, url)
				}) : item.kind === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex min-h-0 flex-1 items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: url,
						alt: item.title,
						className: "max-h-full max-w-full object-contain"
					})
				}) : item.kind === "pdf" || item.kind === "doc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: item.title,
					src: url,
					className: "min-h-0 w-full flex-1 border-0 bg-sheet"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-col justify-center gap-3 p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl text-ink",
							children: "This one downloads instead of previewing."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-md text-muted",
							children: "Browsers will show a PDF or play an MP4 inside the page. Word files and ordinary links open in a new tab."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: url,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex h-11 w-fit items-center gap-2 rounded-card bg-seal px-4 font-medium text-paper",
							children: [
								"Open ",
								item.title,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
									className: "size-4",
									"aria-hidden": true
								})
							]
						})
					]
				})
			})]
		})
	});
}
function Chambers() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("All");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [guideOpen, setGuideOpen] = (0, import_react.useState)(false);
	const searchId = (0, import_react.useId)();
	const categories = (0, import_react.useMemo)(() => {
		const seen = [];
		for (const item of DOCKET.items) if (!seen.includes(item.category)) seen.push(item.category);
		return seen;
	}, []);
	const filtered = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		return DOCKET.items.filter((item) => {
			if (category !== "All" && item.category !== category) return false;
			if (!needle) return true;
			return [
				item.title,
				item.notes,
				item.category,
				item.status,
				item.file,
				item.href,
				item.kind
			].filter(Boolean).join(" ").toLowerCase().includes(needle);
		});
	}, [category, query]);
	const selected = DOCKET.items.find((item) => item.id === selectedId) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#documents",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-card focus:bg-ink focus:px-3 focus:py-2 focus:text-paper",
				children: "Skip to documents"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b border-ink",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-seal",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, {
									className: "size-4",
									"aria-hidden": true
								}), "Chambers File"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 font-display text-4xl text-ink",
								children: DOCKET.matter
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 max-w-xl text-muted",
								children: DOCKET.intro
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-ink px-3 py-2 sm:text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-widest text-muted",
								children: "Files"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl tabular-nums text-ink",
								children: DOCKET.caseNumber
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: DOCKET.court
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-ink",
								children: [
									DOCKET.role,
									" · Updated ",
									formatDate(DOCKET.updated)
								]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-6",
				children: [
					DOCKET.showAttachGuide ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mb-6 rounded-card border border-line bg-sheet",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": guideOpen,
							onClick: () => setGuideOpen((open) => !open),
							className: "flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2 font-medium text-ink",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, {
									className: "size-4 text-seal",
									"aria-hidden": true
								}), "How to attach a document"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: guideOpen ? "Hide" : "Show"
							})]
						}), guideOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 border-t border-line px-4 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "list-decimal space-y-2 pl-5 text-ink",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Put the file in the ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "papers"
											}),
											" folder, next to index.html. Use a plain name such as papers/motion-to-compel.pdf. Skip spaces. Match capitalization exactly."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Open ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "library.config.js"
											}),
											". The comments at the top are the instructions. Copy one block inside items."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Set ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "file"
											}),
											" to the path from index.html, with no leading slash: \"papers/motion-to-compel.pdf\"."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Commit and push. The homepage reads that file and adds a card. Open the card to read the PDF or play the video on the page." })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "GitHub Pages publishes only what is in the repository. There is no upload button on the site. A project address looks like https://yourname.github.io/your-repo/, so a leading slash drops the repo name and the file 404s. Video larger than 100 MB will be rejected by GitHub: use a YouTube href instead. Word files download; PDF and MP4 preview here."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "max-w-full overflow-x-auto rounded-card bg-paper p-4 text-sm text-ink",
									children: SNIPPET
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "/chambers-file-github-pages.zip",
									download: true,
									className: "inline-flex h-11 items-center gap-2 rounded-card bg-seal px-4 font-medium text-paper",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
										className: "size-4",
										"aria-hidden": true
									}), "Download GitHub Pages folder"]
								})
							]
						}) : null]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: selected ? "grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : "",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex flex-col gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: searchId,
										className: "relative block",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sr-only",
												children: "Search documents"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
												className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted",
												"aria-hidden": true
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: searchId,
												value: query,
												onChange: (event) => setQuery(event.target.value),
												placeholder: "Search title, notes, or status",
												className: "h-11 w-full rounded-card border border-line bg-sheet pr-3 pl-10 text-ink outline-none placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex gap-2 overflow-x-auto",
										children: ["All", ...categories].map((name) => {
											const count = name === "All" ? DOCKET.items.length : DOCKET.items.filter((item) => item.category === name).length;
											const pressed = category === name;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-pressed": pressed,
												onClick: () => setCategory(name),
												className: "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium " + (pressed ? "border-ink bg-ink text-paper" : "border-line bg-sheet text-ink"),
												children: [name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: pressed ? "text-paper tabular-nums" : "text-muted tabular-nums",
													children: count
												})]
											}, name);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										"aria-live": "polite",
										className: "text-sm text-muted",
										children: [
											filtered.length,
											" of ",
											DOCKET.items.length,
											" documents"
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								id: "documents",
								className: selected ? "grid gap-3" : "grid gap-3 sm:grid-cols-2",
								children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-card border border-line bg-sheet p-6 sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-2xl text-ink",
										children: "Nothing in this workfile matches."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setQuery("");
											setCategory("All");
										},
										className: "mt-3 inline-flex h-11 items-center rounded-card border border-ink px-4 font-medium text-ink",
										children: "Clear search"
									})]
								}) : filtered.map((item) => {
									const pressed = item.id === selectedId;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": pressed,
										onClick: () => setSelectedId(item.id),
										className: "flex h-full flex-col gap-3 rounded-card border bg-sheet p-4 text-left transition-colors duration-200 " + (pressed ? "border-seal" : "border-line hover:border-ink"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindMark, { kind: item.kind }), kindLabel(item.kind)]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-xl text-ink",
												children: item.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "line-clamp-2 text-sm text-muted",
												children: item.notes
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-auto text-sm tabular-nums text-ink",
												children: formatDate(item.date)
											})
										]
									}, item.id);
								})
							})]
						}), selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reader, {
							item: selected,
							onClose: () => setSelectedId(null)
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
						className: "mt-10 border-t border-line pt-4 text-sm text-muted",
						children: "Click a card to read the file. Word and Excel open as a readable copy; Open downloads the original from your Drive folder."
					})
				]
			})
		]
	});
}
var SplitComponent = Chambers;
//#endregion
export { SplitComponent as component };
