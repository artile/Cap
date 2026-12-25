import {
	LOCKUP_WORD,
	MARK,
} from "../../../../packages/ui/src/components/icons/marks";

// Satori draws SVG images, not our React logo. Same exports as the file of Cap.
const toDataUri = (svg: string) =>
	`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
const paths = (d: string[], fill: string) =>
	`<g fill="${fill}" fill-rule="evenodd">${d.map((p) => `<path d="${p}"/>`).join("")}</g>`;

export const CAP_ICON_DATA_URI = toDataUri(
	`<svg width="560" height="560" xmlns="http://www.w3.org/2000/svg" viewBox="-72 -96.5 560 560"><rect x="-72" y="-96.5" width="560" height="560" rx="112" fill="#fff"/>${paths(MARK, "#006afa")}</svg>`,
);
export const CAP_WORDMARK_DATA_URI = toDataUri(
	`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="367" viewBox="432 0 1024 367">${paths(LOCKUP_WORD, "#030c24")}</svg>`,
);
export const CAP_WORDMARK_ASPECT = 1024 / 367;
export const CAP_WORDMARK_GAP = 0.18;
