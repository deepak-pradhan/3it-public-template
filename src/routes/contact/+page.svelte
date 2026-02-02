<script lang="ts">
	import { Mail, Phone, MapPin, Clock } from 'lucide-svelte';
	import { SEO, ContactForm } from '$lib/components';

	const contactInfo = [
		{
			icon: Mail,
			title: 'Email',
			content: 'hello@3it.services',
			href: 'mailto:hello@3it.services'
		},
		{
			icon: Phone,
			title: 'Phone',
			content: '+1 (555) 123-4567',
			href: 'tel:+15551234567'
		},
		{
			icon: MapPin,
			title: 'Office',
			content: '123 Tech Street, San Francisco, CA 94105',
			href: ''
		},
		{
			icon: Clock,
			title: 'Hours',
			content: 'Mon-Fri: 9am - 6pm PST',
			href: ''
		}
	];
</script>

<SEO
	title="Contact Us"
	description="Get in touch with our team. We'd love to hear from you and help you get started."
	keywords={['contact', 'support', 'help', 'sales']}
/>

<section class="section pt-32">
	<div class="container">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<p
				class="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary-light dark:bg-primary/20 rounded-full"
			>
				Get in Touch
			</p>
			<h1 class="text-4xl sm:text-5xl font-bold">
				Let's start a <span class="gradient-text">conversation</span>
			</h1>
			<p class="mt-6 text-lg text-text-muted dark:text-text-light-muted">
				Have a question or want to learn more? We'd love to hear from you. Fill out the form below
				and we'll get back to you as soon as possible.
			</p>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
			<!-- Contact Info -->
			<div class="lg:col-span-1">
				<div class="space-y-6">
					{#each contactInfo as info}
						<div class="flex items-start gap-4">
							<div
								class="w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0"
							>
								<svelte:component this={info.icon} class="w-5 h-5 text-primary" />
							</div>
							<div>
								<h3 class="font-semibold">{info.title}</h3>
								{#if info.href}
									<a
										href={info.href}
										class="text-text-muted dark:text-text-light-muted hover:text-primary transition-colors"
									>
										{info.content}
									</a>
								{:else}
									<p class="text-text-muted dark:text-text-light-muted">
										{info.content}
									</p>
								{/if}
							</div>
						</div>
					{/each}
				</div>

				<!-- Map placeholder -->
				<div
					class="mt-8 h-64 rounded-xl bg-bg-muted dark:bg-bg-dark-muted flex items-center justify-center"
				>
					<p class="text-text-muted dark:text-text-light-muted">Map Integration</p>
				</div>
			</div>

			<!-- Contact Form -->
			<div class="lg:col-span-2">
				<div class="card p-8">
					<ContactForm />
				</div>
			</div>
		</div>
	</div>
</section>
