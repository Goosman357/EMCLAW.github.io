import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, _ as createFileRoute, b as require_jsx_runtime, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BMf2Imus.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-9ie-Br9v.css";
var APP_NAME = "Chambers File";
var Route$1 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "theme-color",
				content: "#f3efe6"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;1,400&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-paper font-sans text-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
/**
* CHAMBERS FILE — configuration
* ------------------------------
* This is the only file you edit to change what the homepage shows.
* The comments are the instructions. The page does not have a settings
* screen, on purpose: GitHub Pages can only show files that are saved
* in the repository.
*
* HOW A DOCUMENT GETS ON THE HOMEPAGE
* 1. Put the file in the papers/ folder, next to index.html.
*    The Drive downloads already live there, under papers/ and papers/originals/.
* 2. Copy one of the items below and change the fields.
* 3. Set file to the path FROM index.html, with no leading slash:
*       file: "papers/motion-to-compel.pdf"
*    A leading slash breaks a GitHub project site
*    (https://yourname.github.io/your-repo/).
* 4. Commit and push. Click a card to read it on the page.
*
* Word and Excel files cannot be drawn by the browser. Those cards open
* an HTML copy (file) and the Open link downloads the original (download).
* PDF cards open the PDF itself.
*
* KINDS: pdf | video | image | doc | link
* STATUS: Draft | Filed | Exhibit | Internal
* DATE: YYYY-MM-DD
* Do not delete the DOCKET export. The page reads that name.
*/
var DOCKET = {
	matter: "Your documents",
	court: "Drive download",
	caseNumber: "31",
	role: "Paralegal workfile",
	updated: "2026-12-04",
	intro: "Click a card to read it. The names are the ones from your Drive download.",
	showAttachGuide: true,
	items: [
		{
			id: "insurance-letter",
			title: "Insurance Letter",
			file: "papers/insurance-letter.pdf",
			kind: "pdf",
			category: "Rodriguez",
			date: "2026-10-30",
			status: "Internal",
			notes: "Rodriguez Case/Insurance Letter.pdf"
		},
		{
			id: "legal-request-rodriguez",
			title: "Legal Request Rodriguez",
			file: "papers/legal-request-rodriguez.pdf",
			kind: "pdf",
			category: "Rodriguez",
			date: "2026-10-30",
			status: "Internal",
			notes: "Rodriguez Case/Legal Request Rodriguez.pdf"
		},
		{
			id: "publix-preservation-letter",
			title: "Publix Preservation Letter",
			file: "papers/publix-preservation-letter.pdf",
			kind: "pdf",
			category: "Rodriguez",
			date: "2026-10-30",
			status: "Internal",
			notes: "Rodriguez Case/Publix Preservation Letter.pdf"
		},
		{
			id: "lr-refresh-1-1-ec-1",
			title: "LR Refresh 1-1 EC (1)",
			file: "papers/lr-refresh-1-1-ec-1.html",
			download: "papers/originals/lr-refresh-1-1-ec-1.docx",
			kind: "doc",
			category: "Non-probate",
			date: "2026-09-09",
			status: "Internal",
			notes: "Non-probate/LR Refresh 1-1 EC(1).docx"
		},
		{
			id: "research-for-clients",
			title: "Research for Clients",
			file: "papers/research-for-clients.html",
			download: "papers/originals/research-for-clients.docx",
			kind: "doc",
			category: "Non-probate",
			date: "2026-09-11",
			status: "Internal",
			notes: "Non-probate/Research for Clients.docx"
		},
		{
			id: "lr-refresh-2",
			title: "LR Refresh 2",
			file: "papers/lr-refresh-2.html",
			download: "papers/originals/lr-refresh-2.docx",
			kind: "doc",
			category: "Non-probate",
			date: "2026-09-25",
			status: "Internal",
			notes: "Non-probate/LR Refresh 2.docx"
		},
		{
			id: "legal-memorandum-florida-edits",
			title: "Legal Memorandum Florida edits",
			file: "papers/legal-memorandum-florida-edits.html",
			download: "papers/originals/legal-memorandum-florida-edits.docx",
			kind: "doc",
			category: "Non-probate",
			date: "2026-09-29",
			status: "Internal",
			notes: "Non-probate/Legal Memorandum Florida edits.docx"
		},
		{
			id: "conflicts-checks",
			title: "Conflicts Checks",
			file: "papers/conflicts-checks.html",
			download: "papers/originals/conflicts-checks.docx",
			kind: "doc",
			category: "Non-probate",
			date: "2026-10-10",
			status: "Internal",
			notes: "Non-probate/Conflicts Checks.docx"
		},
		{
			id: "westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-3",
			title: "Westlaw Edge - List of 20 items from Eric Cassidy All History-3",
			file: "papers/westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-3.pdf",
			kind: "pdf",
			category: "Research History",
			date: "2026-09-08",
			status: "Internal",
			notes: "Research History/Westlaw Edge - List of 20 items from Eric Cassidy All History-3.pdf"
		},
		{
			id: "research-history-for-clients-questions34",
			title: "Research History For Clients questions34",
			file: "papers/research-history-for-clients-questions34.pdf",
			kind: "pdf",
			category: "Research History",
			date: "2026-09-11",
			status: "Internal",
			notes: "Research History/REsearchHistory For Clients questions34.pdf"
		},
		{
			id: "westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-4",
			title: "Westlaw Edge - List of 20 items from Eric Cassidy All History-4",
			file: "papers/westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-4.pdf",
			kind: "pdf",
			category: "Research History",
			date: "2026-09-11",
			status: "Internal",
			notes: "Research History/Westlaw Edge - List of 20 items from Eric Cassidy All History-4.pdf"
		},
		{
			id: "westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-5",
			title: "Westlaw Edge - List of 20 items from Eric Cassidy All History-5",
			file: "papers/westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-5.pdf",
			kind: "pdf",
			category: "Research History",
			date: "2026-09-18",
			status: "Internal",
			notes: "Research History/Westlaw Edge - List of 20 items from Eric Cassidy All History-5.pdf"
		},
		{
			id: "westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-6",
			title: "Westlaw Edge - List of 20 items from Eric Cassidy All History-6",
			file: "papers/westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-6.pdf",
			kind: "pdf",
			category: "Research History",
			date: "2026-09-25",
			status: "Internal",
			notes: "Research History/Westlaw Edge - List of 20 items from Eric Cassidy All History-6.pdf"
		},
		{
			id: "westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-7",
			title: "Westlaw Edge - List of 20 items from Eric Cassidy All History-7",
			file: "papers/westlaw-edge-list-of-20-items-from-eric-cassidy-all-history-7.pdf",
			kind: "pdf",
			category: "Research History",
			date: "2026-10-06",
			status: "Internal",
			notes: "Research History/Westlaw Edge - List of 20 items from Eric Cassidy All History-7.pdf"
		},
		{
			id: "billable-hours-chart-blank",
			title: "Billable Hours Chart (blank)",
			file: "papers/billable-hours-chart-blank.html",
			download: "papers/originals/billable-hours-chart-blank.xlsx",
			kind: "doc",
			category: "Billable hours",
			date: "2026-09-08",
			status: "Internal",
			notes: "Billable hours/Billable Hours Chart -Blank-9fc68e3b-44e6-4b12-89bf-3521493e908e.xlsx"
		},
		{
			id: "billable-hours-chart-blank-1",
			title: "Billable Hours Chart (blank) (1)",
			file: "papers/billable-hours-chart-blank-1.html",
			download: "papers/originals/billable-hours-chart-blank-1.xlsx",
			kind: "doc",
			category: "Billable hours",
			date: "2026-09-11",
			status: "Internal",
			notes: "Billable hours/Billable Hours Chart -Blank-9fc68e3b-44e6-4b12-89bf-3521493e908e(1).xlsx"
		},
		{
			id: "billable-hours-chart-blank-1-1",
			title: "Billable Hours Chart (blank) (1) (1)",
			file: "papers/billable-hours-chart-blank-1-1.html",
			download: "papers/originals/billable-hours-chart-blank-1-1.xlsx",
			kind: "doc",
			category: "Billable hours",
			date: "2026-09-11",
			status: "Internal",
			notes: "Billable hours/Billable Hours Chart -Blank-9fc68e3b-44e6-4b12-89bf-3521493e908e(1)(1).xlsx"
		},
		{
			id: "billable-hours-chart-lm-research-for-clients",
			title: "Billable Hours Chart LM Research for Clients",
			file: "papers/billable-hours-chart-lm-research-for-clients.pdf",
			kind: "pdf",
			category: "Billable hours",
			date: "2026-09-11",
			status: "Internal",
			notes: "Billable hours/BillableHoursChartLMRESEARCHFORCLIENTS.pdf"
		},
		{
			id: "billable-hours-chart-blank-2",
			title: "Billable Hours Chart (blank) (2)",
			file: "papers/billable-hours-chart-blank-2.html",
			download: "papers/originals/billable-hours-chart-blank-2.xlsx",
			kind: "doc",
			category: "Billable hours",
			date: "2026-09-18",
			status: "Internal",
			notes: "Billable hours/Billable Hours Chart -Blank-9fc68e3b-44e6-4b12-89bf-3521493e908e(2).xlsx"
		},
		{
			id: "billable-hours-92526",
			title: "Billable Hours 92526",
			file: "papers/billable-hours-92526.html",
			download: "papers/originals/billable-hours-92526.xlsx",
			kind: "doc",
			category: "Billable hours",
			date: "2026-09-25",
			status: "Internal",
			notes: "Billable hours/Billable Hours 92526.xlsx"
		},
		{
			id: "billable-hours-92526-1",
			title: "Billable Hours 92526 (1)",
			file: "papers/billable-hours-92526-1.html",
			download: "papers/originals/billable-hours-92526-1.xlsx",
			kind: "doc",
			category: "Billable hours",
			date: "2026-10-06",
			status: "Internal",
			notes: "Billable hours/Billable Hours 92526(1).xlsx"
		},
		{
			id: "billable-hours-92526-2",
			title: "Billable Hours 92526 (2)",
			file: "papers/billable-hours-92526-2.html",
			download: "papers/originals/billable-hours-92526-2.xlsx",
			kind: "doc",
			category: "Billable hours",
			date: "2026-10-30",
			status: "Internal",
			notes: "Billable hours/Billable Hours 92526(2).xlsx"
		},
		{
			id: "cali-lesson-certificate-9126",
			title: "CALI Lesson Certificate 9126",
			file: "papers/cali-lesson-certificate-9126.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-09-01",
			status: "Internal",
			notes: "Cali/CALI Lesson Certificate 9126.pdf"
		},
		{
			id: "cali-lesson-certificate-9126-2",
			title: "CALI Lesson Certificate 9126 2",
			file: "papers/cali-lesson-certificate-9126-2.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-09-01",
			status: "Internal",
			notes: "Cali/CALI Lesson Certificate 9126 2.pdf"
		},
		{
			id: "cali-lesson-certificate-9126-3",
			title: "CALI Lesson Certificate 9126 3",
			file: "papers/cali-lesson-certificate-9126-3.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-09-01",
			status: "Internal",
			notes: "Cali/CALI Lesson Certificate 9126 3.pdf"
		},
		{
			id: "cali-lesson-certificate-9126-4",
			title: "CALI Lesson Certificate 9126 4",
			file: "papers/cali-lesson-certificate-9126-4.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-09-01",
			status: "Internal",
			notes: "Cali/CALI Lesson Certificate 9126 4.pdf"
		},
		{
			id: "cali-lesson-certificate-9426-1",
			title: "CALI Lesson Certificate 9426 1",
			file: "papers/cali-lesson-certificate-9426-1.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-09-04",
			status: "Internal",
			notes: "Cali/CALI Lesson Certificate 9426 1.pdf"
		},
		{
			id: "cali-lesson-certificate-9426-2",
			title: "CALI Lesson Certificate 9426 2",
			file: "papers/cali-lesson-certificate-9426-2.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-09-04",
			status: "Internal",
			notes: "Cali/CALI Lesson Certificate 9426 2.pdf"
		},
		{
			id: "cali-lesson-certificate-91126",
			title: "CALI Lesson Certificate 91126",
			file: "papers/cali-lesson-certificate-91126.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-09-11",
			status: "Internal",
			notes: "Cali/CALI Lesson Certificate 91126.pdf"
		},
		{
			id: "100226-2",
			title: "100226 2",
			file: "papers/100226-2.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-10-02",
			status: "Internal",
			notes: "Cali/100226 2.pdf"
		},
		{
			id: "cali-lesson-certificate-100226",
			title: "CALI Lesson Certificate 100226",
			file: "papers/cali-lesson-certificate-100226.pdf",
			kind: "pdf",
			category: "CALI",
			date: "2026-10-02",
			status: "Internal",
			notes: "Cali/CALI Lesson Certificate 100226.pdf"
		}
	]
};
var $$splitComponentImporter = () => import("./routes-DDoOkfOr.mjs");
var rootRouteChildren = { IndexRoute: createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: () => ({ meta: [{ title: `${DOCKET.matter} · Chambers File` }, {
		name: "description",
		content: DOCKET.intro
	}] })
}).update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$1
}) };
var routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { DOCKET as n, router_exports as t };
