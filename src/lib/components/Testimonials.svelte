<script lang="ts">
	import { Quote } from 'lucide-svelte';

	interface Testimonial {
		quote: string;
		author: string;
		role?: string;
		company?: string;
		avatar?: string;
	}

	interface Props {
		title?: string;
		subtitle?: string;
		testimonials: Testimonial[];
	}

	let { title = '', subtitle = '', testimonials }: Props = $props();
</script>

<section class="section bg-bg-subtle dark:bg-bg-dark-subtle">
	<div class="container">
		{#if title || subtitle}
			<div class="text-center max-w-3xl mx-auto mb-16">
				{#if subtitle}
					<p class="text-primary font-medium mb-2">{subtitle}</p>
				{/if}
				{#if title}
					<h2 class="text-3xl sm:text-4xl font-bold">{title}</h2>
				{/if}
			</div>
		{/if}

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each testimonials as testimonial}
				<div class="card bg-bg-light dark:bg-bg-dark">
					<Quote class="w-8 h-8 text-primary/30 mb-4" />
					<blockquote class="text-text-body dark:text-text-light-body mb-6">
						"{testimonial.quote}"
					</blockquote>
					<div class="flex items-center gap-4">
						{#if testimonial.avatar}
							<img
								src={testimonial.avatar}
								alt={testimonial.author}
								class="w-12 h-12 rounded-full object-cover"
							/>
						{:else}
							<div
								class="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary font-semibold"
							>
								{testimonial.author.charAt(0)}
							</div>
						{/if}
						<div>
							<div class="font-semibold text-text-dark dark:text-text-light">
								{testimonial.author}
							</div>
							{#if testimonial.role || testimonial.company}
								<div class="text-sm text-text-muted dark:text-text-light-muted">
									{testimonial.role}{testimonial.role && testimonial.company
										? ' at '
										: ''}{testimonial.company}
								</div>
							{/if}
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
