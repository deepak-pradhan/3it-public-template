<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';

	interface Props {
		title: string;
		description?: string;
		primaryCta?: { label: string; href: string };
		secondaryCta?: { label: string; href: string };
		variant?: 'default' | 'gradient' | 'dark';
	}

	let {
		title,
		description = '',
		primaryCta,
		secondaryCta,
		variant = 'default'
	}: Props = $props();

	const variants = {
		default: 'bg-bg-subtle dark:bg-bg-dark-subtle',
		gradient: 'bg-gradient-to-r from-primary to-secondary text-white',
		dark: 'bg-bg-dark text-white dark:bg-bg-dark-muted'
	};

	const buttonVariants = {
		default: { primary: 'btn-primary', secondary: 'btn-secondary' },
		gradient: { primary: 'bg-white text-primary hover:bg-gray-100', secondary: 'btn-outline border-white text-white hover:bg-white hover:text-primary' },
		dark: { primary: 'bg-white text-bg-dark hover:bg-gray-100', secondary: 'btn-outline border-white text-white hover:bg-white hover:text-bg-dark' }
	};
</script>

<section class="section">
	<div class="container">
		<div class="rounded-2xl p-8 sm:p-12 lg:p-16 {variants[variant]}">
			<div class="max-w-3xl mx-auto text-center">
				<h2 class="text-3xl sm:text-4xl font-bold {variant !== 'default' ? '' : ''}">
					{title}
				</h2>

				{#if description}
					<p
						class="mt-4 text-lg {variant === 'default'
							? 'text-text-muted dark:text-text-light-muted'
							: 'opacity-90'}"
					>
						{description}
					</p>
				{/if}

				{#if primaryCta || secondaryCta}
					<div class="mt-8 flex flex-wrap gap-4 justify-center">
						{#if primaryCta}
							<a href={primaryCta.href} class="btn btn-lg {buttonVariants[variant].primary} group">
								{primaryCta.label}
								<ArrowRight
									class="w-5 h-5 transition-transform group-hover:translate-x-1"
								/>
							</a>
						{/if}
						{#if secondaryCta}
							<a href={secondaryCta.href} class="btn btn-lg {buttonVariants[variant].secondary}">
								{secondaryCta.label}
							</a>
						{/if}
					</div>
				{/if}
			</div>
		</div>
	</div>
</section>
