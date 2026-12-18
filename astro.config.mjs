// @ts-check
// The hytte documentation: Starlight (Astro), built from the Markdown in
// src/content/docs and published to GitHub Pages at docs.hyttechat.com by
// .github/workflows/docs.yml. Links between pages are site-absolute
// (/install/docker/), so starlight-links-validator can check them.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
	site: 'https://docs.hyttechat.com',
	base: '/',
	integrations: [
		starlight({
			title: 'hytte',
			description: 'A warm little cabin for your team: self-hosted, end-to-end encrypted team chat in a single binary.',
			logo: { src: './src/assets/mark.svg' },
			favicon: '/favicon.svg',
			head: [
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.hyttechat.com/social.png' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
				{ tag: 'script', attrs: { src: '/gh-meta.js', defer: true } },
			],
			customCss: ['./src/styles/hytte.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/hytte-chat/hytte' }],
			editLink: { baseUrl: 'https://github.com/hytte-chat/hytte-docs/edit/main/' },
			lastUpdated: true,
			// A link to a page or heading that isn't there fails the build.
			plugins: [starlightLinksValidator()],
			sidebar: [
				{
					label: 'Getting started',
					items: [
						{ label: 'Quick start', slug: 'start/quick-start' },
						{ label: 'First steps', slug: 'start/first-steps' },
					],
				},
				{
					label: 'Install',
					items: [
						{ label: 'Binary, script or go install', slug: 'install/binary' },
						{ label: 'Docker', slug: 'install/docker' },
						{ label: 'Debian, RPM and systemd', slug: 'install/systemd' },
						{ label: 'HTTPS and certificates', slug: 'install/https' },
						{ label: 'Behind a reverse proxy', slug: 'install/reverse-proxy' },
						{ label: 'Quick tunnels', slug: 'install/tunnels' },
						{ label: 'A stable URL with Cloudflare', slug: 'install/cloudflare-tunnel' },
						{ label: 'Command-line options', slug: 'install/options' },
					],
				},
				{
					label: 'Using hytte',
					items: [
						{ label: 'Channels and DMs', slug: 'use/conversations' },
						{ label: 'Messages', slug: 'use/messages' },
						{ label: 'Threads and mentions', slug: 'use/threads-mentions' },
						{ label: 'Audio & video huddles', slug: 'use/huddles' },
						{ label: 'Disposable rooms', slug: 'use/disposable-rooms' },
						{ label: 'Link previews', slug: 'use/link-previews' },
						{ label: 'Notifications', slug: 'use/notifications' },
						{ label: 'Search', slug: 'use/search' },
						{ label: 'Your profile', slug: 'use/profile' },
						{ label: 'On your phone', slug: 'use/mobile' },
						{ label: 'Desktop app', slug: 'use/desktop' },
						{ label: 'Terminal client (hytte-tui)', slug: 'use/tui' },
					],
				},
				{
					label: 'Security',
					items: [
						{ label: 'Security model', slug: 'security/model' },
						{ label: 'Signing in and two-factor', slug: 'security/sign-in' },
						{ label: 'Recovery key', slug: 'security/recovery-key' },
						{ label: 'Safety numbers', slug: 'security/safety-numbers' },
						{ label: 'How the encryption works', slug: 'security/encryption' },
					],
				},
				{
					label: 'Admin',
					items: [
						{ label: 'Accounts and roles', slug: 'admin/accounts' },
						{ label: 'The admin panel', slug: 'admin/panel' },
						{ label: 'Bots and webhooks (hytte-bot)', slug: 'admin/bots' },
						{ label: 'Email invites (SMTP)', slug: 'admin/email' },
					],
				},
				{
					label: 'Operations',
					items: [
						{ label: 'Data and backups', slug: 'operations/backups' },
						{ label: 'Updates', slug: 'operations/updates' },
						{ label: 'Troubleshooting', slug: 'operations/troubleshooting' },
					],
				},
				{
					label: 'Project',
					items: [
						{ label: 'Development', slug: 'project/development' },
						{ label: 'Reporting a vulnerability', slug: 'project/vulnerabilities' },
						{ label: 'License and credits', slug: 'project/credits' },
					],
				},
			],
		}),
	],
});
