import { ENV, LANGUAGE_EXTENDED, SITE_DESCRIPTION, SITE_NAME, ACCENT_COLOR, URL, DEBUG } from './src/config';
// @ts-ignore
import { defineConfig, passthroughImageService } from 'astro/config';
import { astroCSPHashGenerator } from './src/utils/csp-hash';
import { fileURLToPath } from 'url';
import path from 'path';
import { unified } from '@astrojs/markdown-remark';
// import partytown from '@astrojs/partytown';
// import sentry from "@sentry/astro";
// import sitemap from '@astrojs/sitemap';
// @ts-ignore
import vercel from '@astrojs/vercel';
import webmanifest from 'astro-webmanifest';
const __dirname = path.dirname(fileURLToPath(import.meta.url));


// https://astro.build/config
export default defineConfig({
	site: URL || 'https://melanto.ro',
	output: 'static',
	compressHTML: ENV !== 'local' && ENV !== 'development' ? true : false,
	/*prefetch: {
		defaultStrategy: 'viewport'
	},*/
	redirects: {
		// '/old': '/new',
	},
	image: {
		service: passthroughImageService(),
		remotePatterns: [{
			protocol: 'https'
		}]
	},
	vite: {
		logLevel: DEBUG ? 'info' : 'silent',
		build: {
			// Never inline scripts or styles: the CSP in vercel.json only allows
			// files from 'self', so inlined scripts were blocked (mobile menu, video autoplay).
			assetsInlineLimit: 0
		},
		define: {
			__DATE__: `'${new Date().toISOString()}'`
		},
		resolve: {
			alias: {
				'~': path.resolve(__dirname, './src')
			}
		}
	},
	markdown: {
		syntaxHighlight: 'shiki',
		// Astro 7 renders Markdown with Sätteri by default; the remark/rehype
		// pipeline (and its footnote labels) now has to be requested explicitly.
		processor: unified({
			remarkRehype: {
				footnoteLabel: 'Note de subsol',
				footnoteBackLabel: 'Înapoi la conținut'
			}
		}),
		shikiConfig: {
			// Choose from Shiki's built-in themes (or add your own)
			// https://github.com/shikijs/shiki/blob/main/docs/themes.md
			theme: 'github-dark',
			// Add custom languages
			// Note: Shiki has countless langs built-in, including .astro!
			// https://github.com/shikijs/shiki/blob/main/docs/languages.md
			// import customLang from './custom.tmLanguage.json'
			langs: [
				// customLang,
			],
			// Enable word wrap to prevent horizontal scrolling
			wrap: true
		}
	},
	i18n: {
		defaultLocale: 'ro',
		locales: ['ro']
	},
	integrations: [
		webmanifest({
			name: SITE_NAME,
			short_name: SITE_NAME,
			lang: LANGUAGE_EXTENDED,
			dir: 'ltr',
			icon: 'public/favicon.svg',
			description: SITE_DESCRIPTION,
			start_url: '/',
			theme_color: ACCENT_COLOR,
			background_color: ACCENT_COLOR,
			display: 'standalone',
			config: {
				outfile: 'site.webmanifest',
				createFavicon: true,
				insertFaviconLinks: true,
				insertThemeColorMeta: false,
				insertManifestLink: true,
				crossOrigin: 'anonymous',
				insertAppleTouchLinks: true,
				iconPurpose: ['badge', 'maskable', 'monochrome']
			}
		}), /*partytown({
			config: {
				debug: true,
				forward: ['dataLayer.push']
			}
		}),*/ /*sitemap({
			customPages: ['https://melanto.ro/external-page2'],
			filter: page => {
				return page !== 'https://melanto.ro/dashboard/' && page !== 'https://melanto.ro/secret-vip-lounge-2/';
			},
			entryLimit: 10000,
			changefreq: 'weekly',
			priority: 0.7,
			//lastmod: new Date(GLOBAL_PUB_DATE),
			i18n: {
			defaultLocale: 'ro',
			locales: {
				ro: 'ro-RO'
			}
			}
		}),*/ /*sentry({
			dsn: "https://b6e5cfd61e6adc839414daf452e8c4e8@o4506599007911936.ingest.sentry.io/4506599013548032",
			replaysSessionSampleRate: 0,
			replaysOnErrorSampleRate: 0,
			sourceMapsUploadOptions: {
				project: "melanto-ro",
				authToken: process.env.SENTRY_AUTH_TOKEN,
			},
		})*/
		astroCSPHashGenerator,
	],
	adapter: vercel({
		webAnalytics: {
			enabled: true,
		},
		// maxDuration: 8,
	})
});
