/**
 * Puts our name and marks on the source tree before `next build`. The tree of the fork stays close
 * to upstream: nothing here is committed as an edit of a file of Cap.
 *   bun brand/apply.ts [--check]   --check: report, write nothing
 */
import {
	appendFileSync,
	cpSync,
	readdirSync,
	readFileSync,
	writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { patches } from "./patches";
import { rebrandSource } from "./words";

const root = join(import.meta.dir, "..");
const check = process.argv.includes("--check");

/** What a visitor or a signed-in person can open on our server. */
const SCOPE =
	/^(apps\/web\/(app\/(\(org\)|s|embed|c|cli|mcp|api\/(og|video|oembed))\/|app\/(layout|not-found|global-error)\.tsx$|actions\/|components\/(ui|paper-state|tools)?\/?[A-Z][^/]*\.tsx$|lib\/(og\/|share-|Notification|oembed))|packages\/ui\/src\/|packages\/database\/(emails|auth)\/|packages\/web-backend\/src\/)/;
/** Contracts, billing and claims of Cap Software, Inc. are not ours to sign; our server never opens them. */
const NOT_OURS =
	/__tests__|\.test\.|signed-baa|SignedBaa|ComplianceCard|infra-|Infra|checkout|billing\/|CancelPlan|cap-friday|loom|Loom|pro-gift|deletion|payment|Testimonials/;

const files = [
	...["apps/web", "packages"].flatMap((dir) =>
		(readdirSync(join(root, dir), { recursive: true }) as string[])
			.map((file) => `${dir}/${file}`)
			.filter(
				(file) =>
					/\.tsx?$/.test(file) &&
					!/(^|\/)(node_modules|\.next|dist)\//.test(file),
			),
	),
	...new Set(
		patches.map((p) => p.file).filter((file) => !/\.tsx?$/.test(file)),
	),
];
let phrases = 0;
const touched = new Set<string>();
for (const file of files) {
	const wanted = patches.filter((p) => p.file === file);
	const inScope =
		/\.tsx?$/.test(file) && SCOPE.test(file) && !NOT_OURS.test(file);
	if (!inScope && !wanted.length) continue;
	const before = readFileSync(join(root, file), "utf8");
	let code = before;
	for (const p of wanted) {
		if (code.split(p.find).length !== 2)
			throw new Error(
				`brand/patches.ts: ${file} must hold this text once:\n${p.find}`,
			);
		code = code.replace(p.find, () => p.put);
		p.done = true;
	}
	if (inScope) {
		const { out, changes } = rebrandSource(file, code);
		phrases += changes.length;
		code = out;
	}
	if (code === before) continue;
	touched.add(file);
	if (!check) writeFileSync(join(root, file), code);
}
const missed = patches.filter((p) => !p.done);
if (missed.length)
	throw new Error(
		`brand/patches.ts: no file ${missed.map((p) => p.file).join(", ")}`,
	);
if (!check) {
	appendFileSync(
		join(root, "apps/web/app/globals.css"),
		readFileSync(join(import.meta.dir, "theme.css")),
	);
	cpSync(join(import.meta.dir, "overlay"), root, { recursive: true });
	// `@cap/ui` is its own TypeScript project: it may not import from this folder.
	cpSync(
		join(import.meta.dir, "brand.ts"),
		join(root, "packages/ui/src/components/icons/brand.ts"),
	);
}
console.log(
	`brand: ${phrases} phrases in ${touched.size} files${check ? " (check only)" : ""}`,
);
