<script lang="ts">
	import type { Component } from 'svelte';

	interface Feature {
		icon?: Component;
		title: string;
		description: string;
	}

	interface Props {
		title?: string;
		subtitle?: string;
		features: Feature[];
		columns?: 2 | 3 | 4;
	}

	let { title = '', subtitle = '', features, columns = 3 }: Props = $props();

	const gridCols = {
		2: 'md:grid-cols-2',
		3: 'md:grid-cols-2 lg:grid-cols-3',
		4: 'md:grid-cols-2 lg:grid-cols-4'
	};
</script>

<section class="section">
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

		<div class="grid grid-cols-1 {gridCols[columns]} gap-8">
			{#each features as feature}
				<div class="card group">
					{#if feature.icon}
						<div
							class="w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
						>
							<svelte:component
								this={feature.icon}
								class="w-6 h-6 text-primary"
							/>
						</div>
					{/if}
					<h3 class="text-xl font-semibold mb-2">{feature.title}</h3>
					<p class="text-text-muted dark:text-text-light-muted">
						{feature.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
