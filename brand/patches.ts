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
		put: 'metadataBase: new URL(process.env.WEB_URL ?? "https://cast.myremo.ai"),\n\ttitle: brand.name,\n\tdescription: brand.description,\n\topenGraph: {\n\t\ttitle: brand.name,\n\t\tdescription: brand.description,\n\t\ttype: "website",\n\t\turl: "/",',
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
	{
		why: "The button of the web app: a filled blue one and a bordered one, 10px corners.",
		file: "packages/ui/src/components/Button.tsx",
		find: '\t"flex items-center justify-center transition-colors duration-200 rounded-full disabled:cursor-not-allowed cursor-pointer font-medium px-5 ring-offset-transparent relative gap-1",\n\t{\n\t\tdefaultVariants: {\n\t\t\tvariant: "primary",\n\t\t\tsize: "md",\n\t\t},\n\t\tvariants: {\n\t\t\tvariant: {\n\t\t\t\tprimary:\n\t\t\t\t\t"bg-gray-12 dark-button-shadow text-gray-1 disabled:bg-gray-6 disabled:text-gray-9",\n\t\t\t\tblue: "bg-blue-600 text-white disabled:border-gray-8 border border-blue-800 shadow-[0_1.50px_0_0_rgba(255,255,255,0.20)_inset] hover:bg-blue-700  disabled:bg-gray-7 disabled:text-gray-10",\n\t\t\t\tdestructive:\n\t\t\t\t\t"bg-red-500 text-white border-transparent hover:bg-red-600 disabled:bg-gray-7 disabled:border-gray-8 border disabled:text-gray-10",\n\t\t\t\toutline:\n\t\t\t\t\t"border border-gray-4 hover:border-gray-5 hover:bg-gray-3 text-gray-12 disabled:bg-gray-8",\n\t\t\t\tsecondary:\n\t\t\t\t\t"bg-gray-1 border border-gray-4 text-gray-12 shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-gray-2 hover:border-gray-5 disabled:bg-gray-3 disabled:text-gray-9",\n\t\t\t\twhite:\n\t\t\t\t\t"bg-gray-3 border border-gray-5 hover:border-gray-6 text-gray-12 hover:bg-gray-6 disabled:bg-gray-8",\n',
		put: '\t"flex items-center justify-center transition-colors duration-200 rounded-lg disabled:cursor-not-allowed cursor-pointer font-medium px-3.5 ring-offset-transparent relative gap-1.5 outline-hidden focus-visible:ring-2 focus-visible:ring-blue-8",\n\t{\n\t\tdefaultVariants: {\n\t\t\tvariant: "primary",\n\t\t\tsize: "md",\n\t\t},\n\t\tvariants: {\n\t\t\tvariant: {\n\t\t\t\tprimary: "brand-fill border border-blue-9 bg-blue-9 text-white hover:bg-blue-10 disabled:opacity-60",\n\t\t\t\tblue: "brand-fill border border-blue-9 bg-blue-9 text-white hover:bg-blue-10 disabled:opacity-60",\n\t\t\t\tdestructive:\n\t\t\t\t\t"brand-fill border border-red-600 bg-red-600 text-white hover:bg-red-700 disabled:opacity-60",\n\t\t\t\toutline: "brand-outline border border-gray-5 bg-gray-1 text-gray-12 hover:bg-gray-2 disabled:opacity-60 dark:bg-gray-3 dark:hover:bg-gray-4",\n\t\t\t\tsecondary: "brand-outline border border-gray-5 bg-gray-1 text-gray-12 hover:bg-gray-2 disabled:opacity-60 dark:bg-gray-3 dark:hover:bg-gray-4",\n\t\t\t\twhite: "brand-outline border border-gray-5 bg-gray-1 text-gray-12 hover:bg-gray-2 disabled:opacity-60 dark:bg-gray-3 dark:hover:bg-gray-4",\n',
	},
	{
		file: "packages/ui/src/components/Button.tsx",
		find: '\t\t\t\tgray: "bg-gray-5 hover:bg-gray-7 border gray-button-border gray-button-shadow text-gray-12 disabled:border-gray-7 disabled:bg-gray-8 disabled:text-gray-11",\n\t\t\t\tdark: "bg-gray-12 dark-button-shadow hover:bg-gray-11 border dark-button-border text-gray-1 disabled:cursor-not-allowed disabled:text-gray-10 disabled:bg-gray-7 disabled:border-gray-8",\n',
		put: '\t\t\t\tgray: "brand-outline border border-gray-5 bg-gray-1 text-gray-12 hover:bg-gray-2 disabled:opacity-60 dark:bg-gray-3 dark:hover:bg-gray-4",\n\t\t\t\tdark: "brand-fill border border-blue-9 bg-blue-9 text-white hover:bg-blue-10 disabled:opacity-60",\n',
	},
	{
		file: "packages/ui/src/components/Button.tsx",
		find: '\t\t\t\txs: "text-xs h-[32px]",\n\t\t\t\tsm: "text-sm h-[40px]",\n\t\t\t\tmd: "text-sm h-[44px]",\n\t\t\t\tlg: "text-md h-[48px]",',
		put: '\t\t\t\txs: "text-xs h-8",\n\t\t\t\tsm: "text-sm h-9",\n\t\t\t\tmd: "text-sm h-9",\n\t\t\t\tlg: "text-base h-10",',
	},
	{
		why: "Tailwind blue 400–700 becomes the blue of the web app; corners follow its --radius.",
		file: "packages/ui/style/tailwind.config.js",
		find: '\t\t\t\t\tblue: getColorScale("blue"),\n',
		put: '\t\t\t\t\tblue: {\n\t\t\t\t\t\t...getColorScale("blue"),\n\t\t\t\t\t\t400: "hsl(216 100% 65% / <alpha-value>)",\n\t\t\t\t\t\t500: "hsl(var(--brand-link) / <alpha-value>)",\n\t\t\t\t\t\t600: "hsl(var(--brand-action) / <alpha-value>)",\n\t\t\t\t\t\t700: "hsl(var(--brand-action-hover) / <alpha-value>)",\n\t\t\t\t\t\t800: "hsl(var(--brand-action-hover) / <alpha-value>)",\n\t\t\t\t\t},\n',
	},
	{
		file: "packages/ui/style/tailwind.config.js",
		find: "\t\t\textend: {\n\t\t\t\ttypography: {",
		put: '\t\t\textend: {\n\t\t\t\tbackgroundColor: { blue: { 500: "hsl(var(--brand-action) / <alpha-value>)" } },\n\t\t\t\tborderRadius: {\n\t\t\t\t\tsm: "6px",\n\t\t\t\t\tmd: "8px",\n\t\t\t\t\tlg: "10px",\n\t\t\t\t\txl: "14px",\n\t\t\t\t},\n\t\t\t\ttypography: {',
	},
	{
		why: "The font of the web app (SIL OFL). It has no Cyrillic, so Ukrainian takes the system font, as there. The overrides put the middle of a capital letter on the middle of its line; without them each label is up to 1px above its icon.",
		file: "apps/web/app/layout.tsx",
		find: '\tsrc: [\n\t\t{\n\t\t\tpath: "../public/fonts/NeueMontreal-Bold.woff2",\n\t\t\tweight: "700",\n\t\t\tstyle: "normal",\n\t\t},\n\t\t{\n\t\t\tpath: "../public/fonts/NeueMontreal-Regular.woff2",\n\t\t\tweight: "400",\n\t\t\tstyle: "normal",\n\t\t},\n\t\t{\n\t\t\tpath: "../public/fonts/NeueMontreal-Medium.woff2",\n\t\t\tweight: "500",\n\t\t\tstyle: "normal",\n\t\t},\n\t\t{\n\t\t\tpath: "../public/fonts/NeueMontreal-MediumItalic.woff2",\n\t\t\tweight: "500",\n\t\t\tstyle: "italic",\n\t\t},\n\t\t{\n\t\t\tpath: "../public/fonts/NeueMontreal-Italic.woff2",\n\t\t\tweight: "400",\n\t\t\tstyle: "italic",\n\t\t},\n\t\t{\n\t\t\tpath: "../public/fonts/NeueMontreal-BoldItalic.woff2",\n\t\t\tweight: "700",\n\t\t\tstyle: "italic",\n\t\t},\n\t],\n',
		put: '\tsrc: [\n\t\t{\n\t\t\tpath: "../public/fonts/CalSansVF.woff2",\n\t\t\tweight: "400 700",\n\t\t\tstyle: "normal",\n\t\t},\n\t],\n\tdeclarations: [\n\t\t{ prop: "ascent-override", value: "97.4%" },\n\t\t{ prop: "descent-override", value: "22%" },\n\t],\n\tfallback: ["Onest", "ui-sans-serif", "system-ui", "sans-serif"],\n\tadjustFontFallback: false,\n',
	},
	{
		file: "apps/web/components/paper-state/paper-state.module.css",
		find: "\t--paper: #fbfaf7;\n\t--ink: #20242c;\n\t--ink-soft: #6b7079;\n\t--accent: #4785ff;",
		put: "\t--paper: #fafafa;\n\t--ink: #262626;\n\t--ink-soft: #696969;\n\t--accent: #0059b8;",
	},
	{
		why: "A white card, as on the sign-in page of the web app.",
		file: "apps/web/app/(org)/login/form.tsx",
		find: "max-w-[432px] bg-gray-3 border border-gray-5 rounded-2xl",
		put: "max-w-[432px] bg-gray-1 border border-gray-4 shadow-xs rounded-2xl",
	},
	{
		file: "apps/web/app/(org)/signup/form.tsx",
		find: "max-w-[432px] bg-gray-3 border border-gray-5 rounded-2xl",
		put: "max-w-[432px] bg-gray-1 border border-gray-4 shadow-xs rounded-2xl",
	},
	{
		file: "apps/web/app/s/[videoId]/_components/AuthOverlay.tsx",
		find: "w-[90vw] bg-gray-3 relative",
		put: "w-[90vw] bg-gray-1 relative",
	},
	{
		why: "One filled button on a page.",
		file: "apps/web/app/(org)/dashboard/caps/record/RecordVideoPage.tsx",
		find: 'variant="primary"',
		put: 'variant="white"',
	},
	{
		file: "apps/web/components/paper-state/paper-state.module.css",
		find: "\tdisplay: inline-flex;\n\talign-items: center;\n\tjustify-content: center;\n\tgap: 8px;\n\tmin-height: 44px;\n\tpadding: 0 24px;\n\tborder: 1.5px solid var(--ink);\n\tborder-radius: 999px;\n\tbackground: var(--ink);\n\tcolor: var(--paper);\n\tfont: inherit;\n\tfont-size: 14.5px;\n\tfont-weight: 500;\n\ttext-decoration: none;\n\tcursor: pointer;\n\ttransition:\n\t\tbackground 0.18s ease,\n\t\tborder-color 0.18s ease,\n\t\tcolor 0.18s ease,\n\t\topacity 0.18s ease,\n\t\ttransform 0.18s ease;",
		put: "\tdisplay: inline-flex;\n\talign-items: center;\n\tjustify-content: center;\n\tgap: 8px;\n\tmin-height: 44px;\n\tpadding: 0 24px;\n\tborder: 1.5px solid var(--accent);\n\tborder-radius: 10px;\n\tbackground: var(--accent);\n\tcolor: var(--paper);\n\tfont: inherit;\n\tfont-size: 14.5px;\n\tfont-weight: 500;\n\ttext-decoration: none;\n\tcursor: pointer;\n\ttransition:\n\t\tbackground 0.18s ease,\n\t\tborder-color 0.18s ease,\n\t\tcolor 0.18s ease,\n\t\topacity 0.18s ease,\n\t\ttransform 0.18s ease;",
	},
	{
		file: "apps/web/components/paper-state/paper-state.module.css",
		find: "\tbackground: #353a45;\n\tborder-color: #353a45;",
		put: "\tbackground: #004fa3;\n\tborder-color: #004fa3;",
	},
	{
		why: "The title has its own row, whole; the logo and the link share the first one (Tao, 2026-12-25).",
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: '<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">',
		put: '<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: '<div className="flex min-w-0 items-center gap-3 lg:min-w-[400px] lg:flex-1">',
		put: '<div className="contents">',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: '\t\t\t\t\t\t\t{branding && <div className="h-7 w-px shrink-0 bg-gray-6" />}\n\t\t\t\t\t\t\t<div className="min-w-0 flex-1">',
		put: '\t\t\t\t\t\t\t<div className="order-last min-w-0 basis-full">',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: '"col-start-1 row-start-1 min-w-0 truncate",',
		put: '"col-start-1 row-start-1 min-w-0 break-words",',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: 'className="block w-full cursor-text truncate text-left leading-[inherit] outline-none"',
		put: 'className="block w-full cursor-text break-words text-left leading-[inherit] outline-none"',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: '"text-xl leading-7 font-normal sm:text-2xl sm:leading-8"',
		put: '"text-xl leading-7 font-medium sm:text-2xl sm:leading-8"',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/ShareHeader.tsx",
		find: '<Logo className="h-7 w-auto" />',
		put: '<Logo className="h-9 w-auto" />',
	},
	{
		file: "apps/web/app/embed/[videoId]/_components/EmbedVideo.tsx",
		find: '<Logo className="w-auto h-4" white={true} />',
		put: '<Logo className="w-auto h-5" white={true} />',
	},
	{
		file: "apps/web/app/(org)/login/form.tsx",
		find: 'import { Button, Input, LogoBadge } from "@cap/ui";',
		put: 'import { Button, Input, Logo } from "@cap/ui";',
	},
	{
		file: "apps/web/app/(org)/login/form.tsx",
		find: "const MotionLogoBadge = motion(LogoBadge);\n",
		put: "",
	},
	{
		file: "apps/web/app/(org)/login/form.tsx",
		find: '<MotionLogoBadge layout="position" className="size-12" />',
		put: '<Logo className="h-11 w-auto" />',
	},
	{
		file: "apps/web/app/(org)/signup/form.tsx",
		find: 'import { Button, Input, LogoBadge } from "@cap/ui";',
		put: 'import { Button, Input, Logo } from "@cap/ui";',
	},
	{
		file: "apps/web/app/(org)/signup/form.tsx",
		find: "const MotionLogoBadge = motion(LogoBadge);\n",
		put: "",
	},
	{
		file: "apps/web/app/(org)/signup/form.tsx",
		find: '<MotionLogoBadge layout="position" className="w-[72px] h-[72px]" />',
		put: '<Logo className="h-11 w-auto" />',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/AuthOverlay.tsx",
		find: "Input, LogoBadge }",
		put: "Input, Logo }",
	},
	{
		file: "apps/web/app/s/[videoId]/_components/AuthOverlay.tsx",
		find: '<LogoBadge className="mx-auto w-auto h-12" />',
		put: '<Logo className="mx-auto h-11 w-auto" />',
	},
	{
		file: "apps/web/app/(org)/dashboard/_components/Navbar/Desktop.tsx",
		find: '"w-[96px] h-8",',
		put: 'sidebarCollapsed ? "w-8 h-8" : "w-[127px] h-8",',
	},
	{
		why: "One icon family with one stroke weight: the lucide outline of the web app for each solid Font Awesome icon.",
		file: "apps/web/components/FontAwesomeIcon.tsx",
		find: "\tconst [width, height, , , paths] = icon.icon;\n",
		put: '\tconst Line = LINE_ICONS[icon.iconName];\n\tif (Line)\n\t\treturn (\n\t\t\t<Line\n\t\t\t\tdata-icon={icon.iconName}\n\t\t\t\twidth="1em"\n\t\t\t\theight="1em"\n\t\t\t\taria-hidden="true"\n\t\t\t\tclassName={`svg-inline--fa fa-${icon.iconName} ${className ?? ""}`}\n\t\t\t\tstyle={style}\n\t\t\t/>\n\t\t);\n\tconst paths = icon.icon[4];\n',
	},
	{
		why: "The play triangle: its centre of mass on the centre of the button.",
		file: "apps/web/components/FontAwesomeIcon.tsx",
		find: "viewBox={`0 0 ${width} ${height}`}",
		put: "viewBox={opticalBox(icon)}",
	},
	{
		file: "apps/web/components/FontAwesomeIcon.tsx",
		find: 'import type { CSSProperties } from "react";\n',
		put: 'import type { CSSProperties } from "react";\nimport { LINE_ICONS, opticalBox } from "./line-icons";\n',
	},
	{
		why: "The triangle of a voice note: centred by its mass. The motion wrapper cancels `translate-x-px`, so the box of the glyph holds the shift.",
		file: "apps/web/app/s/[videoId]/_components/media-comment/VoiceNotePill.tsx",
		find: '\t\twidth="10"\n\t\theight="12"\n\t\tviewBox="0 0 10 12"\n\t\tfill="currentColor"\n\t\taria-hidden="true"\n\t>\n\t\t<path d="M0 1.14',
		put: '\t\twidth="14"\n\t\theight="12"\n\t\tviewBox="-3.3 -0.32 14 12"\n\t\tfill="currentColor"\n\t\taria-hidden="true"\n\t>\n\t\t<path d="M0 1.14',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/media-comment/VoiceNotePill.tsx",
		find: 'className={playing ? "" : "translate-x-px"}',
		put: 'className="grid"',
	},
	{
		why: "Outline icons, as in the rest of the row.",
		file: "apps/web/app/s/[videoId]/_components/media-comment/record-actions.tsx",
		find: '\tif (kind === "voice") {\n\t\treturn (\n\t\t\t<svg viewBox="0 0 16 16" className="size-4 fill-current" aria-hidden>\n\t\t\t\t<title>Voice</title>\n\t\t\t\t<path d="M8 2a2 2 0 0 0-2 2v4a2 2 0 1 0 4 0V4a2 2 0 0 0-2-2ZM4.4 7.4a.6.6 0 0 0-1.2 0 4.8 4.8 0 0 0 4.2 4.76V13.4H5.8a.6.6 0 1 0 0 1.2h4.4a.6.6 0 1 0 0-1.2H8.6v-1.24a4.8 4.8 0 0 0 4.2-4.76.6.6 0 1 0-1.2 0 3.6 3.6 0 1 1-7.2 0Z" />\n\t\t\t</svg>\n\t\t);\n\t}\n\tif (kind === "camera") {\n\t\treturn (\n\t\t\t<svg viewBox="0 0 16 16" className="size-4 fill-current" aria-hidden>\n\t\t\t\t<title>Camera</title>\n\t\t\t\t<path d="M2.5 4A1.5 1.5 0 0 0 1 5.5v5A1.5 1.5 0 0 0 2.5 12h6A1.5 1.5 0 0 0 10 10.5v-5A1.5 1.5 0 0 0 8.5 4h-6Zm9.2 2.4 2.6-1.5c.3-.2.7 0 .7.4v5.4c0 .4-.4.6-.7.4l-2.6-1.5V6.4Z" />\n\t\t\t</svg>\n\t\t);\n\t}\n\treturn (\n\t\t<svg viewBox="0 0 16 16" className="size-4 fill-current" aria-hidden>\n\t\t\t<title>Screen</title>\n\t\t\t<path d="M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4Zm3.2 9.4h5.6a.6.6 0 1 1 0 1.2H5.2a.6.6 0 1 1 0-1.2Z" />\n\t\t</svg>\n\t);',
		put: '\tconst Icon = { screen: Monitor, camera: Video, voice: Mic }[kind];\n\treturn <Icon className="size-4" aria-hidden />;',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/media-comment/record-actions.tsx",
		find: 'import type { RecordIntentKind } from "../timeline/TimelineComposer";\n',
		put: 'import { Mic, Monitor, Video } from "lucide-react";\nimport type { RecordIntentKind } from "../timeline/TimelineComposer";\n',
	},
	{
		why: "This icon has a box of 32, the others 24: the same line on the screen.",
		file: "apps/web/app/(org)/dashboard/_components/AnimatedIcons/Cap.tsx",
		find: 'strokeWidth="2"',
		put: 'strokeWidth="2.67"',
	},
	{
		why: "A fieldset does not centre its row in a minimum height, so equal padding does it.",
		file: "apps/web/app/(org)/dashboard/caps/components/Folder.tsx",
		find: '"gap-2 px-4 py-3.5 min-h-[94px]"',
		put: '"gap-2 px-4 py-[21px]"',
	},
	{
		why: "The button has its own gap.",
		file: "apps/web/app/(org)/dashboard/caps/components/web-recorder-dialog/RecordingButton.tsx",
		find: 'className="size-[0.8rem] mr-1.5"',
		put: 'className="size-3.5"',
	},
	{
		file: "apps/web/app/(org)/dashboard/caps/components/SharingDialog.tsx",
		find: 'className="size-3 mr-1"',
		put: 'className="size-3"',
	},
	{
		file: "apps/web/app/(org)/dashboard/caps/components/SharingDialog.tsx",
		find: 'className="size-3.5 mr-1"',
		put: 'className="size-3.5"',
	},
	{
		why: "A line of 19.5px puts the counter half a pixel above its icon.",
		file: "apps/web/app/s/[videoId]/_components/tabs/Activity/Analytics.tsx",
		find: "text-[13px] font-medium tabular-nums",
		put: "text-[13px] leading-5 font-medium tabular-nums",
	},
	{
		why: "The play triangle of a video comment: the shift was 1px, it needs 1.5px.",
		file: "apps/web/app/s/[videoId]/_components/media-comment/VideoCommentCard.tsx",
		find: 'viewBox="0 0 10 12"\n\t\t\t\t\t\t\t\tfill="currentColor"\n\t\t\t\t\t\t\t\tclassName="translate-x-px"',
		put: 'viewBox="-0.43 -0.32 10 12"\n\t\t\t\t\t\t\t\tfill="currentColor"\n\t\t\t\t\t\t\t\tclassName="translate-x-px overflow-visible"',
	},
	{
		why: "This triangle was too far to the right.",
		file: "apps/web/app/s/[videoId]/_components/timeline/TimelineBranch.tsx",
		find: 'viewBox="0 0 12 12" className="size-4 fill-current" aria-hidden>\n\t\t<title>Video comment',
		put: 'viewBox="0.6 0 12 12" className="size-4 fill-current" aria-hidden>\n\t\t<title>Video comment',
	},
	{
		why: "An outline icon, as in the rest of the control bar.",
		file: "apps/web/app/s/[videoId]/_components/timeline/TimelineView.tsx",
		find: '\t\t\t\t\t\t\t<svg\n\t\t\t\t\t\t\t\tviewBox="0 0 16 16"\n\t\t\t\t\t\t\t\tclassName="size-4 fill-current"\n\t\t\t\t\t\t\t\taria-hidden\n\t\t\t\t\t\t\t>\n\t\t\t\t\t\t\t\t<title>Add comment</title>\n\t\t\t\t\t\t\t\t<path d="M8 1.5c-3.6 0-6.5 2.5-6.5 5.6 0 1.8 1 3.4 2.5 4.4-.1.8-.5 1.6-1.1 2.3-.2.2 0 .6.3.6 1.4-.1 2.6-.6 3.5-1.3.4.1.8.1 1.3.1 3.6 0 6.5-2.5 6.5-5.6S11.6 1.5 8 1.5Zm.6 3.4v1.5h1.5a.6.6 0 1 1 0 1.2H8.6v1.5a.6.6 0 1 1-1.2 0V7.6H5.9a.6.6 0 1 1 0-1.2h1.5V4.9a.6.6 0 1 1 1.2 0Z" />\n\t\t\t\t\t\t\t</svg>\n',
		put: '\t\t\t\t\t\t\t<MessageCirclePlus className="size-4" aria-hidden />\n',
	},
	{
		file: "apps/web/app/s/[videoId]/_components/timeline/TimelineView.tsx",
		find: 'import { motion, useReducedMotion } from "motion/react";\n',
		put: 'import { MessageCirclePlus } from "lucide-react";\nimport { motion, useReducedMotion } from "motion/react";\n',
	},
	{
		why: "The three buttons on a card: one icon size, 14px.",
		file: "apps/web/app/(org)/dashboard/caps/components/CapCard/CapCard.tsx",
		find: 'className="text-gray-12 size-4"\n\t\t\t\t\t\t\t\t\ticon={faLink}',
		put: 'className="text-gray-12 size-3.5"\n\t\t\t\t\t\t\t\t\ticon={faLink}',
	},
	{
		file: "apps/web/app/(org)/login/ViewerAccountNotice.tsx",
		find: 'import { Button, LogoBadge } from "@cap/ui";',
		put: 'import { Button, Logo } from "@cap/ui";',
	},
	{
		file: "apps/web/app/(org)/login/ViewerAccountNotice.tsx",
		find: '<LogoBadge className="w-auto h-12" />',
		put: '<Logo className="mx-auto h-11 w-auto" />',
	},
	{
		file: "apps/web/app/(org)/login/ViewerAccountNotice.tsx",
		find: 'text-center rounded-xl border bg-gray-3 border-gray-6"',
		put: 'text-center rounded-xl border bg-gray-1 border-gray-4 shadow-xs"',
	},
];
