import { readFile } from "node:fs/promises";
import path from "node:path";

export type OgFont = {
	name: string;
	data: ArrayBuffer;
	weight: 300 | 400 | 500;
	style: "normal";
};

/** Cal Sans has no Cyrillic: Onest gives it. The share image has one face, so the serif is the same. */
export const OG_SANS = "Cal Sans, Onest";
export const OG_SERIF = OG_SANS;
export const OG_MONO = "DM Mono";

let fontsPromise: Promise<OgFont[]> | null = null;

const loadFont = async (
	name: string,
	file: string,
	weight: OgFont["weight"],
): Promise<OgFont> => {
	const data = await readFile(
		path.join(process.cwd(), "lib", "og", "fonts", file),
	);
	return {
		name,
		data: data.buffer.slice(
			data.byteOffset,
			data.byteOffset + data.byteLength,
		) as ArrayBuffer,
		weight,
		style: "normal",
	};
};

export const loadOgFonts = () => {
	fontsPromise ??= Promise.all([
		loadFont("Cal Sans", "CalSans-Regular.ttf", 400),
		loadFont("Cal Sans", "CalSans-Medium.ttf", 500),
		loadFont("Onest", "Onest-Regular.ttf", 400),
		loadFont("Onest", "Onest-Medium.ttf", 500),
		loadFont(OG_MONO, "DMMono-Regular.ttf", 400),
		loadFont(OG_MONO, "DMMono-Medium.ttf", 500),
	]).catch((error) => {
		fontsPromise = null;
		throw error;
	});
	return fontsPromise;
};
