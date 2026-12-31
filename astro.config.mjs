import mdx from "@astrojs/mdx";

import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

//import remarkMath from "remark-math";
//import rehypeKatex from "rehype-katex";

import { satteri } from "@astrojs/markdown-satteri";
//import node from "@astrojs/node";
import partytown from "@astrojs/partytown";
import edgeoneAdapter from "@edgeone/astro";
import {
	firaCodeHalf,
	sarasaMonoSc,
} from "@grassblock/astro-sarasa-mono-with-firacode";
import expressiveCode from "astro-expressive-code";
import satteriKatex from "satteri-katex";
import { mdastDetectMathPlugin } from "@/plugins/satteri/math-detector.ts";
import { mdastModifiedTimePlugin } from "@/plugins/satteri/modified-time.mjs";
import { hastPostTable } from "@/plugins/satteri/post-table.ts";
import { mdastSpoilerPlugin } from "@/plugins/satteri/spoiler.ts";
import { mdastReadingTimePlugin } from "@/plugins/satteri/wordcount.js";

export default defineConfig({
	site: "https://lab.gb0.dev",
	base: "/",
	trailingSlash: "ignore",
	redirects: {
		// for the old routes still can be accessed
		"/post/[...slug]": "/blog/[...slug]",
		"/index.xml": "/rss.xml",
		"/feed.rss": "/rss.xml",
	},

	build: {
		format: "directory",
	},

	markdown: {
		shikiConfig: {
			theme: "nord",
			wrap: true,
		},
		processor: satteri({
			features: { math: true, rawHtml: true },
			mdastPlugins: [
				mdastDetectMathPlugin,
				satteriKatex(),
				mdastReadingTimePlugin,
				mdastModifiedTimePlugin,
				mdastSpoilerPlugin,
			],
			hastPlugins: [hastPostTable],
		}),
	},

	image: {
		responsiveStyles: true,
		layout: "constrained",
	},

	fonts: [
		{
			provider: firaCodeHalf(),
			name: "Fira Code Half",
			cssVariable: "--font-latin",
			weights: ["300 700"],
			styles: ["normal"],
			fallbacks: [],
			optimizedFallbacks: false,
		},
		{
			provider: sarasaMonoSc(),
			name: "Sarasa Mono SC",
			cssVariable: "--font-cjk",
			weights: [300, 400, 600, 700],
			styles: ["normal", "italic"],
			fallbacks: [],
			optimizedFallbacks: false,
		},
	],

	i18n: {
		locales: [
			"en",
			{
				path: "zh-cn",
				codes: ["zh-CN"],
			},
		],
		defaultLocale: "zh-cn",
		routing: {
			prefixDefaultLocale: false,
		},
	},

	integrations: [sitemap(), expressiveCode(), mdx(), partytown()],

	//adapter: node({
	//	mode: "standalone",
	//}),
	adapter: edgeoneAdapter(),
});
