<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';

	interface Props {
		title: string;
		subtitle?: string;
		description?: string;
		primaryCta?: { label: string; href: string };
		secondaryCta?: { label: string; href: string };
		centered?: boolean;
	}

	let {
		title,
		subtitle = '',
		description = '',
		primaryCta,
		secondaryCta,
		centered = true
	}: Props = $props();
</script>

<section class="section pt-32 pb-20">
	<div class="container">
		<div class={centered ? 'text-center max-w-4xl mx-auto' : ''}>
			{#if subtitle}
				<p
					class="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary-light dark:bg-primary/20 rounded-full"
				>
					{subtitle}
				</p>
			{/if}

			<h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
				{@html title}
			</h1>

			{#if description}
				<p
					class="mt-6 text-lg sm:text-xl text-text-muted dark:text-text-light-muted max-w-2xl {centered
						? 'mx-auto'
						: ''}"
				>
					{description}
				</p>
			{/if}

			{#if primaryCta || secondaryCta}
				<div class="mt-10 flex flex-wrap gap-4 {centered ? 'justify-center' : ''}">
					{#if primaryCta}
						<a href={primaryCta.href} class="btn btn-primary btn-lg group">
							{primaryCta.label}
							<ArrowRight
								class="w-5 h-5 transition-transform group-hover:translate-x-1"
							/>
						</a>
					{/if}
					{#if secondaryCta}
						<a href={secondaryCta.href} class="btn btn-secondary btn-lg">
							{secondaryCta.label}
						</a>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</section>
