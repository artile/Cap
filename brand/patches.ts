/**
 * The few places where a word is not enough. Each text must occur once in its file: when upstream
 * changes it, the build stops here and says so.
 */
export type Patch = {
	file: string;
	find: string;
	put: string;
	why?: string;
	done?: boolean;
};

export const patches: Patch[] = [
	{
		why: "The links row of a signed-out visitor: only Log in.",
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: '\t\t\t\t<div className="hidden items-center gap-5 md:flex">\n\t\t\t\t\t{SIGNED_OUT_LINKS.map((link) => (\n\t\t\t\t\t\t<a\n\t\t\t\t\t\t\tkey={link.href}\n\t\t\t\t\t\t\thref={`${link.href}?ref=video_${data.id}`}\n\t\t\t\t\t\t\tclassName="text-[13px] text-gray-10 transition-colors hover:text-gray-12"\n\t\t\t\t\t\t>\n\t\t\t\t\t\t\t{link.label}\n\t\t\t\t\t\t</a>\n\t\t\t\t\t))}\n\t\t\t\t</div>\n',
		put: "",
	},
	{
		why: "No sign-up button.",
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: '\t\t\t\t\t<Button\n\t\t\t\t\t\tvariant="dark"\n\t\t\t\t\t\tsize="xs"\n\t\t\t\t\t\thref={`/signup?ref=video_${data.id}`}\n\t\t\t\t\t\tclassName="h-8 rounded-full px-3 text-xs"\n\t\t\t\t\t>\n\t\t\t\t\t\tGet Cap free\n\t\t\t\t\t</Button>\n',
		put: "",
	},
	{
		why: "The constant of the removed links.",
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: 'const SIGNED_OUT_LINKS = [\n\t{ label: "Download", href: "/download" },\n\t{ label: "Blog", href: "/blog" },\n\t{ label: "Pricing", href: "/pricing" },\n];\n\n',
		put: "",
	},
	{
		why: "The logo leads to our site.",
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: "href={`/?ref=video_${data.id}`}",
		put: "href={brand.site}",
	},
	{
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: 'import { buildEnv, NODE_ENV } from "@cap/env";\n',
		put: 'import { brand } from "../../../../../../brand/brand";\nimport { buildEnv, NODE_ENV } from "@cap/env";\n',
	},
	{
		why: "The badge of an embed leads to the page of the video, not to the vendor.",
		file: "apps/web/app/embed/[videoId]/_components/EmbedVideo.tsx",
		find: 'window.open("https://cap.so", "_blank");',
		put: 'window.open(`/s/${data.id}`, "_blank");',
	},
	{
		file: "apps/web/app/embed/[videoId]/_components/EmbedVideo.tsx",
		find: '\t\t\t\t\t\t\t\t\t\t<span className="text-xs md:text-sm text-white/80">\n\t\t\t\t\t\t\t\t\t\t\tPowered by\n\t\t\t\t\t\t\t\t\t\t</span>\n',
		put: "",
	},
	{
		file: "apps/web/app/layout.tsx",
		find: 'metadataBase: new URL("https://cap.so"),\n\ttitle: "Cap — Beautiful screen recordings, owned by you.",\n\tdescription:\n\t\t"Cap is the open source alternative to Loom. Lightweight, powerful, and cross-platform. Record and share in seconds.",\n\topenGraph: {\n\t\ttitle: "Cap — Beautiful screen recordings, owned by you.",\n\t\tdescription:\n\t\t\t"Cap is the open source alternative to Loom. Lightweight, powerful, and cross-platform. Record and share in seconds.",\n\t\ttype: "website",\n\t\turl: "https://cap.so",',
		put: 'metadataBase: new URL(process.env.WEB_URL ?? "https://v.myremo.ai"),\n\ttitle: brand.name,\n\tdescription: brand.description,\n\topenGraph: {\n\t\ttitle: brand.name,\n\t\tdescription: brand.description,\n\t\ttype: "website",\n\t\turl: "/",',
	},
	{
		file: "apps/web/app/layout.tsx",
		find: 'alt: "Cap — Beautiful screen recordings, owned by you.",',
		put: "alt: brand.name,",
	},
	{
		file: "apps/web/app/layout.tsx",
		find: '\t\ttitle: "Cap — Beautiful screen recordings, owned by you.",\n\t\tdescription:\n\t\t\t"Cap is the open source alternative to Loom. Lightweight, powerful, and cross-platform. Record and share in seconds.",\n\t\timages: ["/api/og"],',
		put: '\t\ttitle: brand.name,\n\t\tdescription: brand.description,\n\t\timages: ["/android-chrome-512x512.png"],',
	},
	{
		file: "apps/web/app/layout.tsx",
		find: 'import type { Metadata } from "next";\n',
		put: 'import type { Metadata } from "next";\nimport { brand } from "../../../brand/brand";\n',
	},
	{
		why: "The copyright and the licence stay one click away (AGPL-3.0, section 5d).",
		file: "apps/web/app/(org)/dashboard/_components/Navbar/Items.tsx",
		find: "\t\t\t\t\t\t\t\tCap Software, Inc. {new Date().getFullYear()}\n",
		put: '\t\t\t\t\t\t\t\t<a href={`${SOURCE_CODE_URL}#license`} target="_blank" rel="noreferrer" className="hover:underline">\n\t\t\t\t\t\t\t\t\tSource code and licence\n\t\t\t\t\t\t\t\t</a>\n',
	},
	{
		file: "apps/web/app/(org)/dashboard/_components/Navbar/Items.tsx",
		find: 'import { buildEnv } from "@cap/env";\n',
		put: 'import { buildEnv } from "@cap/env";\nimport { SOURCE_CODE_URL } from "@/lib/source-code-url";\n',
	},
	{
		why: "The chat and the downloads of the vendor are not our support.",
		file: "apps/web/app/(org)/dashboard/_components/Navbar/Top.tsx",
		find: '\t\t\t{\n\t\t\t\tname: "Chat Support",\n\t\t\t\ticon: <MessageCircleMoreIcon />,\n\t\t\t\tonClick: () => window.open("https://cap.link/discord", "_blank"),\n\t\t\t\ticonClassName: "text-gray-11 group-hover:text-gray-12",\n\t\t\t\tshowCondition: true,\n\t\t\t},\n\t\t\t{\n\t\t\t\tname: "Download App",\n\t\t\t\ticon: <DownloadIcon />,\n\t\t\t\tonClick: () => window.open("https://cap.so/download", "_blank"),\n\t\t\t\ticonClassName: "text-gray-11 group-hover:text-gray-12",\n\t\t\t\tshowCondition: true,\n\t\t\t},\n\t\t\t{\n\t\t\t\tname: themeLabel,',
		put: "\t\t\t{\n\t\t\t\tname: themeLabel,",
	},
	{
		file: "apps/web/app/(org)/dashboard/caps/components/web-recorder-dialog/web-recorder-dialog-header.tsx",
		find: '\t\t\t\t\t<svg\n\t\t\t\t\t\tclassName="w-[92px] h-auto block dark:hidden"\n\t\t\t\t\t\txmlns="http://www.w3.org/2000/svg"\n\t\t\t\t\t\tfill="none"\n\t\t\t\t\t\tviewBox="0 0 103 40"\n\t\t\t\t\t\taria-label="Cap Logo"\n\t\t\t\t\t>\n\t\t\t\t\t\t<title>Cap Logo</title>\n\t\t\t\t\t\t<rect\n\t\t\t\t\t\t\twidth="39.5"\n\t\t\t\t\t\t\theight="39.5"\n\t\t\t\t\t\t\tx="0.25"\n\t\t\t\t\t\t\ty="0.25"\n\t\t\t\t\t\t\tfill="#fff"\n\t\t\t\t\t\t\trx="7.75"\n\t\t\t\t\t\t></rect>\n\t\t\t\t\t\t<rect\n\t\t\t\t\t\t\twidth="39.5"\n\t\t\t\t\t\t\theight="39.5"\n\t\t\t\t\t\t\tx="0.25"\n\t\t\t\t\t\t\ty="0.25"\n\t\t\t\t\t\t\tstroke="#E7EAF0"\n\t\t\t\t\t\t\tstrokeWidth="0.5"\n\t\t\t\t\t\t\trx="7.75"\n\t\t\t\t\t\t></rect>\n\t\t\t\t\t\t<path\n\t\t\t\t\t\t\tfill="#4785FF"\n\t\t\t\t\t\t\td="M20 36c8.837 0 16-7.163 16-16S28.837 4 20 4 4 11.164 4 20s7.164 16 16 16"\n\t\t\t\t\t\t></path>\n\t\t\t\t\t\t<path\n\t\t\t\t\t\t\tfill="#ADC9FF"\n\t\t\t\t\t\t\td="M20 33c7.18 0 13-5.82 13-13S27.18 7 20 7 7 12.82 7 20s5.82 13 13 13"\n\t\t\t\t\t\t></path>\n\t\t\t\t\t\t<path\n\t\t\t\t\t\t\tfill="#fff"\n\t\t\t\t\t\t\td="M20 30c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10 4.477 10 10 10"\n\t\t\t\t\t\t></path>\n\t\t\t\t\t\t<path\n\t\t\t\t\t\t\tfill="#12161F"\n\t\t\t\t\t\t\td="M58.416 30.448c-5.404 0-9.212-3.864-9.212-10.36 0-6.384 3.668-10.416 9.268-10.416 5.068 0 7.784 2.66 8.624 7.168l-3.808.196c-.476-2.604-2.072-4.2-4.816-4.2-3.388 0-5.488 2.828-5.488 7.252 0 4.48 2.156 7.196 5.46 7.196 2.94 0 4.508-1.708 4.956-4.564l3.808.196c-.784 4.676-3.752 7.532-8.792 7.532m16.23-.112c-3.137 0-5.209-1.484-5.209-4.088 0-2.576 1.596-3.948 4.872-4.592l4.956-.98c0-2.1-.98-3.192-2.856-3.192-1.764 0-2.716.812-3.052 2.324l-3.668-.168c.588-3.136 2.996-4.928 6.72-4.928 4.256 0 6.44 2.24 6.44 6.216v5.432c0 .812.28 1.036.84 1.036h.476V30c-.224.056-.812.112-1.288.112-1.624 0-2.828-.588-3.136-2.436-.728 1.596-2.632 2.66-5.096 2.66m.727-2.604c2.38 0 3.892-1.512 3.892-3.78v-.84l-3.864.784c-1.596.308-2.24.98-2.24 2.016 0 1.176.784 1.82 2.212 1.82M86.874 34.2V15.048h3.444l.056 2.212c.868-1.652 2.52-2.548 4.48-2.548 4.256 0 6.356 3.5 6.356 7.812s-2.128 7.812-6.384 7.812c-1.904 0-3.556-.924-4.368-2.38V34.2zm7.112-6.776c2.184 0 3.5-1.82 3.5-4.9s-1.316-4.9-3.5-4.9-3.528 1.652-3.528 4.9 1.316 4.9 3.528 4.9"\n\t\t\t\t\t\t></path>\n\t\t\t\t\t</svg>\n',
		put: '\t\t\t\t\t<Logo className="w-[104px] h-auto" />\n',
	},
	{
		file: "apps/web/app/(org)/dashboard/caps/components/web-recorder-dialog/web-recorder-dialog-header.tsx",
		find: 'import clsx from "clsx";\n',
		put: 'import { Logo } from "@cap/ui";\nimport clsx from "clsx";\n',
	},
	{
		why: "No download page on our server.",
		file: "apps/web/app/(org)/dashboard/caps/components/EmptyCapState.tsx",
		find: '\t\t\t\t\t<Button\n\t\t\t\t\t\thref="/download"\n\t\t\t\t\t\tclassName="flex relative gap-2 justify-center items-center px-4 h-9"\n\t\t\t\t\t\tsize="sm"\n\t\t\t\t\t\tvariant="dark"\n\t\t\t\t\t>\n\t\t\t\t\t\t<FontAwesomeIcon className="size-3.5" icon={faDownload} />\n\t\t\t\t\t\tDownload Cap\n\t\t\t\t\t</Button>\n',
		put: "",
	},
	{
		file: "apps/web/components/paper-state/PaperState.tsx",
		find: '\t\t<svg\n\t\t\txmlns="http://www.w3.org/2000/svg"\n\t\t\tfill="none"\n\t\t\tviewBox="0 0 103 40"\n\t\t\theight="28"\n\t\t\taria-hidden="true"\n\t\t>\n\t\t\t<path\n\t\t\t\tfill="#4785FF"\n\t\t\t\td="M20 36c8.837 0 16-7.163 16-16S28.837 4 20 4 4 11.164 4 20s7.164 16 16 16"\n\t\t\t/>\n\t\t\t<path\n\t\t\t\tfill="#ADC9FF"\n\t\t\t\td="M20 33c7.18 0 13-5.82 13-13S27.18 7 20 7 7 12.82 7 20s5.82 13 13 13"\n\t\t\t/>\n\t\t\t<path\n\t\t\t\tfill="#fff"\n\t\t\t\td="M20 30c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10 4.477 10 10 10"\n\t\t\t/>\n\t\t\t<path\n\t\t\t\tfill="currentColor"\n\t\t\t\td="M58.416 30.448c-5.404 0-9.212-3.864-9.212-10.36 0-6.384 3.668-10.416 9.268-10.416 5.068 0 7.784 2.66 8.624 7.168l-3.808.196c-.476-2.604-2.072-4.2-4.816-4.2-3.388 0-5.488 2.828-5.488 7.252 0 4.48 2.156 7.196 5.46 7.196 2.94 0 4.508-1.708 4.956-4.564l3.808.196c-.784 4.676-3.752 7.532-8.792 7.532m16.23-.112c-3.137 0-5.209-1.484-5.209-4.088 0-2.576 1.596-3.948 4.872-4.592l4.956-.98c0-2.1-.98-3.192-2.856-3.192-1.764 0-2.716.812-3.052 2.324l-3.668-.168c.588-3.136 2.996-4.928 6.72-4.928 4.256 0 6.44 2.24 6.44 6.216v5.432c0 .812.28 1.036.84 1.036h.476V30c-.224.056-.812.112-1.288.112-1.624 0-2.828-.588-3.136-2.436-.728 1.596-2.632 2.66-5.096 2.66m.727-2.604c2.38 0 3.892-1.512 3.892-3.78v-.84l-3.864.784c-1.596.308-2.24.98-2.24 2.016 0 1.176.784 1.82 2.212 1.82M86.874 34.2V15.048h3.444l.056 2.212c.868-1.652 2.52-2.548 4.48-2.548 4.256 0 6.356 3.5 6.356 7.812s-2.128 7.812-6.384 7.812c-1.904 0-3.556-.924-4.368-2.38V34.2zm7.112-6.776c2.184 0 3.5-1.82 3.5-4.9s-1.316-4.9-3.5-4.9-3.528 1.652-3.528 4.9 1.316 4.9 3.528 4.9"\n\t\t\t/>\n\t\t</svg>\n',
		put: '\t\t<Logo className="h-7 w-auto" />\n',
	},
	{
		file: "apps/web/components/paper-state/PaperState.tsx",
		find: "import styles from",
		put: 'import { Logo } from "@cap/ui";\nimport styles from',
	},
	{
		file: "apps/web/app/(org)/dashboard/caps/components/SelectedCapsBar.tsx",
		find: '(count === 1 ? "Cap" : "Caps")',
		put: '(count === 1 ? "video" : "videos")',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/call-to-action/CallToActionDialog.tsx",
		find: '?? "https://cap.so"',
		put: '?? "https://myremotely.ai"',
	},
	{
		file: "apps/web/actions/video/upload.ts",
		find: "const videoTitle = `Cap ${",
		put: "const videoTitle = `${",
	},
	{
		file: "apps/web/lib/share-video-metadata.ts",
		find: "const title = `${name} | Cap Recording`;",
		put: "const title = name;",
	},
	{
		file: "apps/web/lib/oembed.ts",
		find: '\tprovider_name: "Cap";',
		put: "\tprovider_name: string;",
	},
	{
		file: "apps/web/lib/share-video-metadata.ts",
		find: "`${name} | Cap Screenshot`",
		put: "name",
	},
	{
		why: "/api/og draws the desktop app of the vendor.",
		file: "apps/web/app/layout.tsx",
		find: 'url: "/api/og",\n\t\t\t\twidth: 1200,\n\t\t\t\theight: 630,',
		put: 'url: "/android-chrome-512x512.png",\n\t\t\t\twidth: 512,\n\t\t\t\theight: 512,',
	},
	{
		file: "apps/web/app/layout.tsx",
		find: 'card: "summary_large_image"',
		put: 'card: "summary"',
	},
	{
		why: "Contracts and compliance claims of the vendor. The settings of a self-hosted server have no tab for this page.",
		file: "apps/web/app/(org)/dashboard/settings/organization/security/page.tsx",
		find: "\tconst [user, query] = await Promise.all([getCurrentUser(), searchParams]);\n",
		put: '\tif (!buildEnv.NEXT_PUBLIC_IS_CAP) redirect("/dashboard/settings/organization");\n\tconst [user, query] = await Promise.all([getCurrentUser(), searchParams]);\n',
	},
	{
		file: "apps/web/app/(org)/dashboard/settings/organization/security/page.tsx",
		find: 'import type { Metadata } from "next";\n',
		put: 'import { buildEnv } from "@cap/env";\nimport type { Metadata } from "next";\n',
	},
];
