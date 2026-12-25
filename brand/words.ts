import ts from "typescript";
import { brand } from "./brand";

// "Cap" alone is the product or one video. These contexts say which.
const VIDEO_BEFORE =
	"(?:[Tt]his|[Tt]hat|[Aa]|[Aa]ny|[Ee]ach|[Ee]very|[Oo]ne|[Aa]nother|[Yy]our|[Nn]ew|[Tt]he|[Mm]y|first|next|same|[Dd]elete|[Dd]uplicate|[Mm]anage|[Ss]hare|[Mm]ove|[Rr]ename|[Rr]emove|[Tt]rim|[Ee]dit|1|shared|public|private|current|selected)";
const VIDEO_AFTER =
	"(?:titles?|deleted|duplicated|moved|ID|id|link|links|name|created at|belongs|upload is|uses|not found|updated|renamed|removed|is (?:private|password)|doesn't|isn't|has been|was|cannot|could not|must|already)";
const PRODUCT_AFTER =
	"(?:profile|recorder|deployment|app|apps|account|accounts|logo|team|desktop|Desktop|CLI|extension|Chrome|Infra|Developer|dashboard|API|server|web|user|users|support|plan|branding|for|Settings|Recording|Upload|Web|Mobile|mobile|on|open)";
const L = "(?<![\\w./:@#$%{}~\\\\-])";
const R = "(?![\\w/=\\\\-]|\\.(?:so|app|link|cap|exe|dmg)|:\\/)";

const VENDOR = "\u0000vendor";

const cased = (word: string, at: number, all: string) =>
	at === 0 || /[.!?]\s*$/.test(all.slice(0, at))
		? word[0]?.toUpperCase() + word.slice(1)
		: word;

/** The words a person sees, in our name. */
export const rebrand = (text: string): string =>
	text
		// Proper names of the vendor stay: its company, and contracts in its name.
		.replace(/\bCap(?= Software, Inc\.)/g, VENDOR)
		.replaceAll("agree to Cap's", `agree to ${brand.company}'s`)
		// The parts of the product have their own plain names.
		.replace(new RegExp(`${L}Cap (Pro|AI|CLI)${R}`, "g"), "$1")
		.replace(
			new RegExp(`${L}Cap ([Dd]esktop(?: app)?|app|extension)${R}`, "g"),
			(_, part) =>
				({ Desktop: "desktop app", desktop: "desktop" })[part as string] ??
				part,
		)
		.replace(
			new RegExp(`\\b([Kk]eep|[Rr]eopen) Cap${R}`, "g"),
			"$1 the recording app",
		)
		.replace(new RegExp(`${L}Cap Recording${R}`, "g"), (_, at, all) =>
			cased("recording", at, all),
		)
		.replace(new RegExp(`${L}Cap Upload${R}`, "g"), (_, at, all) =>
			cased("upload", at, all),
		)
		.replace(new RegExp(`${L}Caps${R}`, "g"), (_, at, all) =>
			cased("videos", at, all),
		)
		.replace(
			new RegExp(
				`(\\b${VIDEO_BEFORE}\\s+)Cap${R}(?!'s|’s|\\s+${PRODUCT_AFTER}\\b)`,
				"g",
			),
			"$1video",
		)
		.replace(
			new RegExp(`${L}Cap(?=\\s+${VIDEO_AFTER}\\b)`, "g"),
			(_, at, all) => cased("video", at, all),
		)
		.replace(new RegExp(`${L}Cap${R}`, "g"), brand.name)
		// "Search caps, spaces…", "Failed to delete cap": the same noun in lower case, only inside a sentence.
		.replace(
			/(?<=[A-Za-z}] )cap(s?)(?=[\s.,…?!"'`]|$)(?! (?:auth|login|upload|record|--))/g,
			"video$1",
		)
		.replaceAll("Beautiful screen recordings, owned by you.", brand.description)
		.replaceAll(VENDOR, "Cap")
		.replaceAll("hello@cap.so", brand.supportEmail);

/** Links that lead to the vendor. */
const LINKS: Record<string, string> = {
	"/terms": brand.termsUrl,
	"/privacy": brand.privacyUrl,
	"mailto:hello@cap.so": `mailto:${brand.supportEmail}`,
};

const isModule = (node: ts.Node): boolean =>
	ts.isImportDeclaration(node.parent) ||
	ts.isExportDeclaration(node.parent) ||
	ts.isExternalModuleReference(node.parent) ||
	ts.isLiteralTypeNode(node.parent);

/** Text that code reads, not people: names of modules, keys, classes, compared values. */
const isCode = (node: ts.Node): boolean => {
	const p = node.parent;
	if (!p) return false;
	if (ts.isCaseClause(p) || ts.isElementAccessExpression(p)) return true;
	if (ts.isPropertyAssignment(p) && p.name === node) return true;
	if (
		ts.isJsxAttribute(p) &&
		/^(className|id|key|href|src)$/.test(p.name.getText())
	)
		return true;
	if (
		ts.isCallExpression(p) &&
		/\b(require|import|Tag|Service|TaggedError|TaggedClass)\b/.test(
			p.expression.getText(),
		)
	)
		return true;
	return false;
};

/** Class lists written by hand beside our Button: the same corners and the same fill. */
export const restyle = (classes: string): string => {
	if (
		!/(^|\s)h-(7|8|9|10|11|\[3\dpx\])(\s|$)/.test(classes) ||
		!/(^|\s)(px|pl)-/.test(classes)
	)
		return classes;
	const next = classes.replace(/(^|\s)rounded-full(?=\s|$)/, "$1rounded-lg");
	return /(^|\s)bg-gray-12(\s|$)/.test(next)
		? next
				.replace(/(^|\s)bg-gray-12(?=\s|$)/, "$1bg-blue-9")
				.replace(/(^|\s)text-gray-1(?=\s|$)/, "$1text-white")
				.replace(/(^|\s)hover:bg-gray-11(?=\s|$)/, "$1hover:bg-blue-10")
		: next;
};

/** The blue of Cap, where it is written as a number. */
const BLUE = /#(?:4785ff|3b82f6)\b/gi;

export type Change = { line: number; from: string; to: string };

export const rebrandSource = (file: string, code: string) => {
	const source = ts.createSourceFile(
		file,
		code,
		ts.ScriptTarget.Latest,
		true,
		file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
	);
	const edits: { start: number; end: number; to: string }[] = [];
	const changes: Change[] = [];
	const visit = (node: ts.Node) => {
		if (
			ts.isStringLiteral(node) &&
			ts.isJsxAttribute(node.parent) &&
			node.parent.name.getText() === "href"
		) {
			const [path = "", query] = node.text.split("?");
			const link = LINKS[path];
			if (link)
				edits.push({
					start: node.getStart(source),
					end: node.end,
					to: JSON.stringify(query ? `${link}?${query}` : link),
				});
		}
		if (
			(ts.isStringLiteral(node) ||
				ts.isNoSubstitutionTemplateLiteral(node) ||
				ts.isJsxText(node) ||
				node.kind === ts.SyntaxKind.TemplateHead ||
				node.kind === ts.SyntaxKind.TemplateMiddle ||
				node.kind === ts.SyntaxKind.TemplateTail) &&
			!isModule(node)
		) {
			const start = ts.isJsxText(node) ? node.pos : node.getStart(source);
			const from = code.slice(start, node.end);
			const quote = ts.isJsxText(node) ? 0 : 1;
			const lead =
				from.slice(0, quote) + (from.slice(quote).match(/^\s*/)?.[0] ?? "");
			const inside =
				node.kind === ts.SyntaxKind.TemplateMiddle ||
				node.kind === ts.SyntaxKind.TemplateTail ||
				(ts.isJsxText(node) && node.pos > 0 && code[node.pos - 1] === "}");
			const body = from.slice(lead.length);
			// `${n} Cap${n === 1 ? "" : "s"}` and `${n} Caps moved`: a count of videos in the middle of a sentence.
			const words = isCode(node)
				? body
				: rebrand(
						inside
							? body
									.replace(/^Cap(?=\$\{)/, "video")
									.replace(/^Caps\b/, "videos")
							: body,
					);
			const end = words.match(/(["'`]|\$\{)?$/)?.[0] ?? "";
			const to =
				lead +
				restyle(words.slice(0, words.length - end.length)).replace(
					BLUE,
					"#0059b8",
				) +
				end;
			if (to !== from) {
				edits.push({ start, end: node.end, to });
				changes.push({
					line: source.getLineAndCharacterOfPosition(start).line + 1,
					from,
					to,
				});
			}
		}
		ts.forEachChild(node, visit);
	};
	visit(source);
	const out = edits
		.sort((a, b) => b.start - a.start)
		.reduce((s, e) => s.slice(0, e.start) + e.to + s.slice(e.end), code);
	return { out, changes };
};
