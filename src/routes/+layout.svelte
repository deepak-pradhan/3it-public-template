<script lang="ts">
	import '../app.css';
	import { Header, Footer } from '$lib/components';

	const navItems = [
		{ label: 'Home', href: '/' },
		{ label: 'About', href: '/about' },
		{ label: 'Blog', href: '/blog' },
		{ label: 'Contact', href: '/contact' }
	];

	const footerColumns = [
		{
			title: 'Product',
			links: [
				{ label: 'Features', href: '/#features' },
				{ label: 'Pricing', href: '/pricing' },
				{ label: 'Integrations', href: '/integrations' },
				{ label: 'Changelog', href: '/changelog' }
			]
		},
		{
			title: 'Company',
			links: [
				{ label: 'About', href: '/about' },
				{ label: 'Blog', href: '/blog' },
				{ label: 'Careers', href: '/careers' },
				{ label: 'Contact', href: '/contact' }
			]
		},
		{
			title: 'Resources',
			links: [
				{ label: 'Documentation', href: '/docs' },
				{ label: 'Help Center', href: '/help' },
				{ label: 'Community', href: '/community' },
				{ label: 'API', href: '/api' }
			]
		}
	];

	interface Props {
		children: import('svelte').Snippet;
	}

	let { children }: Props = $props();
</script>

<Header brand="3IT" {navItems} />

<main>
	{@render children()}
</main>

<Footer
	brand="3IT"
	tagline="Building exceptional digital experiences for modern businesses."
	columns={footerColumns}
	email="hello@3it.services"
	phone="+1 (555) 123-4567"
	address="123 Tech Street, San Francisco, CA 94105"
/>
