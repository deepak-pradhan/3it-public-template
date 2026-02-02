<script lang="ts">
	import { Mail, MapPin, Phone } from 'lucide-svelte';

	interface FooterLink {
		label: string;
		href: string;
	}

	interface FooterColumn {
		title: string;
		links: FooterLink[];
	}

	interface Props {
		brand?: string;
		tagline?: string;
		columns?: FooterColumn[];
		email?: string;
		phone?: string;
		address?: string;
	}

	let {
		brand = 'Brand',
		tagline = 'Building amazing products',
		columns = [],
		email = '',
		phone = '',
		address = ''
	}: Props = $props();

	const currentYear = new Date().getFullYear();
</script>

<footer class="bg-bg-subtle dark:bg-bg-dark-subtle border-t border-border-light dark:border-border-dark">
	<div class="container py-16">
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
			<!-- Brand Column -->
			<div class="lg:col-span-1">
				<a href="/" class="text-xl font-bold text-text-dark dark:text-text-light">
					{brand}
				</a>
				<p class="mt-4 text-text-muted dark:text-text-light-muted">
					{tagline}
				</p>

				<!-- Contact Info -->
				{#if email || phone || address}
					<div class="mt-6 space-y-3">
						{#if email}
							<a
								href="mailto:{email}"
								class="flex items-center gap-3 text-text-body dark:text-text-light-body hover:text-primary transition-colors"
							>
								<Mail class="w-5 h-5" />
								{email}
							</a>
						{/if}
						{#if phone}
							<a
								href="tel:{phone}"
								class="flex items-center gap-3 text-text-body dark:text-text-light-body hover:text-primary transition-colors"
							>
								<Phone class="w-5 h-5" />
								{phone}
							</a>
						{/if}
						{#if address}
							<div class="flex items-start gap-3 text-text-body dark:text-text-light-body">
								<MapPin class="w-5 h-5 mt-0.5 shrink-0" />
								{address}
							</div>
						{/if}
					</div>
				{/if}
			</div>

			<!-- Link Columns -->
			{#each columns as column}
				<div>
					<h3 class="font-semibold text-text-dark dark:text-text-light mb-4">
						{column.title}
					</h3>
					<ul class="space-y-3">
						{#each column.links as link}
							<li>
								<a
									href={link.href}
									class="text-text-muted dark:text-text-light-muted hover:text-primary transition-colors"
								>
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<!-- Bottom Bar -->
		<div
			class="mt-12 pt-8 border-t border-border-light dark:border-border-dark flex flex-col sm:flex-row justify-between items-center gap-4"
		>
			<p class="text-text-muted dark:text-text-light-muted text-sm">
				&copy; {currentYear} {brand}. All rights reserved.
			</p>
			<div class="flex gap-6">
				<a
					href="/privacy"
					class="text-sm text-text-muted dark:text-text-light-muted hover:text-primary transition-colors"
				>
					Privacy Policy
				</a>
				<a
					href="/terms"
					class="text-sm text-text-muted dark:text-text-light-muted hover:text-primary transition-colors"
				>
					Terms of Service
				</a>
			</div>
		</div>
	</div>
</footer>
