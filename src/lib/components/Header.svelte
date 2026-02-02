<script lang="ts">
	import { Menu, X, Sun, Moon } from 'lucide-svelte';
	import { themeStore } from '$lib/stores/theme.svelte';

	interface NavItem {
		label: string;
		href: string;
	}

	interface Props {
		brand?: string;
		navItems?: NavItem[];
	}

	let { brand = 'Brand', navItems = [] }: Props = $props();
	let mobileMenuOpen = $state(false);

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}
</script>

<header
	class="fixed top-0 left-0 right-0 z-50 bg-bg-light/80 dark:bg-bg-dark/80 backdrop-blur-lg border-b border-border-light dark:border-border-dark"
>
	<div class="container">
		<nav class="flex items-center justify-between h-16">
			<!-- Brand -->
			<a href="/" class="text-xl font-bold text-text-dark dark:text-text-light">
				{brand}
			</a>

			<!-- Desktop Navigation -->
			<div class="hidden md:flex items-center gap-8">
				{#each navItems as item}
					<a
						href={item.href}
						class="text-text-body dark:text-text-light-body hover:text-primary transition-colors"
					>
						{item.label}
					</a>
				{/each}
			</div>

			<!-- Actions -->
			<div class="flex items-center gap-4">
				<!-- Theme Toggle -->
				<button
					onclick={() => themeStore.toggle()}
					class="p-2 rounded-lg hover:bg-bg-muted dark:hover:bg-bg-dark-muted transition-colors"
					aria-label="Toggle theme"
				>
					{#if themeStore.current === 'dark'}
						<Sun class="w-5 h-5 text-text-light-body" />
					{:else}
						<Moon class="w-5 h-5 text-text-body" />
					{/if}
				</button>

				<!-- CTA Button -->
				<a href="/contact" class="btn btn-primary hidden sm:inline-flex">Get Started</a>

				<!-- Mobile Menu Button -->
				<button
					onclick={toggleMobileMenu}
					class="md:hidden p-2 rounded-lg hover:bg-bg-muted dark:hover:bg-bg-dark-muted transition-colors"
					aria-label="Toggle menu"
				>
					{#if mobileMenuOpen}
						<X class="w-6 h-6 text-text-dark dark:text-text-light" />
					{:else}
						<Menu class="w-6 h-6 text-text-dark dark:text-text-light" />
					{/if}
				</button>
			</div>
		</nav>

		<!-- Mobile Navigation -->
		{#if mobileMenuOpen}
			<div class="md:hidden py-4 border-t border-border-light dark:border-border-dark">
				<div class="flex flex-col gap-4">
					{#each navItems as item}
						<a
							href={item.href}
							class="text-text-body dark:text-text-light-body hover:text-primary transition-colors py-2"
							onclick={() => (mobileMenuOpen = false)}
						>
							{item.label}
						</a>
					{/each}
					<a href="/contact" class="btn btn-primary w-full mt-2">Get Started</a>
				</div>
			</div>
		{/if}
	</div>
</header>
