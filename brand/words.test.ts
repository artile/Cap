import { expect, test } from "bun:test";
import { brand } from "./brand";
import { rebrand, rebrandSource, restyle } from "./words";

const n = brand.name;
test.each([
	["Sign in to Cap", `Sign in to ${n}`],
	["Delete Cap", "Delete video"],
	["This Cap is private", "This video is private"],
	[
		"Archived Caps are hidden from My Caps",
		"Archived videos are hidden from My videos",
	],
	["Upgrade to Cap Pro", "Upgrade to Pro"],
	["Failed to delete cap", "Failed to delete video"],
	[
		"Ask the owner to reopen Cap and finish",
		"Ask the owner to reopen the recording app and finish",
	],
	["Email hello@cap.so", `Email ${brand.supportEmail}`],
	["read and agree to Cap's ", `read and agree to ${brand.company}'s `],
	// Not ours to rename.
	["Cap Software, Inc. 2026", "Cap Software, Inc. 2026"],
	["https://cap.so/s/1", "https://cap.so/s/1"],
	["CAP_API_KEY Capture recap", "CAP_API_KEY Capture recap"],
	["run cap auth login", "run cap auth login"],
])("%s", (from, to) => expect(rebrand(from)).toBe(to));

test("code stays, words change", () => {
	const { out } = rebrandSource(
		"a.tsx",
		'import { Cap } from "./Cap";\nconst x = kind === "cap" ? <A className="cap" href="/terms" title="Share this Cap" label="Defaults for new caps">{n} Caps</A> : `${n} Caps moved`;',
	);
	expect(out).toBe(
		`import { Cap } from "./Cap";\nconst x = kind === "cap" ? <A className="cap" href="${brand.termsUrl}" title="Share this video" label="Defaults for new videos">{n} videos</A> : \`\${n} videos moved\`;`,
	);
});

test("a hand-made button gets our corners and our blue", () => {
	expect(
		restyle("px-4 h-9 rounded-full bg-gray-12 text-gray-1 hover:bg-gray-11"),
	).toBe("px-4 h-9 rounded-lg bg-blue-9 text-white hover:bg-blue-10");
	// An avatar and a dot are round.
	expect(restyle("size-9 rounded-full bg-gray-12")).toBe(
		"size-9 rounded-full bg-gray-12",
	);
	const { out } = rebrandSource(
		"a.tsx",
		'<a className="h-8 rounded-full px-3" style={{ color: "#4785FF" }} />',
	);
	expect(out).toBe(
		'<a className="h-8 rounded-lg px-3" style={{ color: "#0059b8" }} />',
	);
});
