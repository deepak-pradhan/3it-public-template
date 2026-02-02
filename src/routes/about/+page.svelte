<script lang="ts">
	import { Target, Heart, Lightbulb } from 'lucide-svelte';
	import { SEO, Hero, Features, CTA } from '$lib/components';

	const values = [
		{
			icon: Target,
			title: 'Mission Driven',
			description:
				'We exist to help businesses succeed in the digital age by providing powerful, easy-to-use tools.'
		},
		{
			icon: Heart,
			title: 'Customer First',
			description:
				'Every decision we make is guided by what will provide the most value to our customers.'
		},
		{
			icon: Lightbulb,
			title: 'Continuous Innovation',
			description:
				"We're always pushing boundaries and exploring new ways to solve complex problems."
		}
	];

	const team = [
		{ name: 'Alex Rivera', role: 'CEO & Founder', image: '' },
		{ name: 'Jordan Lee', role: 'CTO', image: '' },
		{ name: 'Sam Morgan', role: 'Head of Design', image: '' },
		{ name: 'Taylor Kim', role: 'Head of Engineering', image: '' }
	];
</script>

<SEO
	title="About Us"
	description="Learn about our mission, values, and the team behind the platform."
	keywords={['about', 'team', 'mission', 'values']}
/>

<Hero
	subtitle="Our Story"
	title="Building the future of <span class='gradient-text'>digital innovation</span>"
	description="We started with a simple idea: make powerful technology accessible to everyone. Today, we're helping thousands of teams build amazing products."
/>

<Features subtitle="What We Believe" title="Our core values" features={values} columns={3} />

<!-- Team Section -->
<section class="section">
	<div class="container">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<p class="text-primary font-medium mb-2">Our Team</p>
			<h2 class="text-3xl sm:text-4xl font-bold">Meet the people behind the product</h2>
		</div>

		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
			{#each team as member}
				<div class="text-center">
					<div
						class="w-32 h-32 mx-auto mb-4 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-3xl font-bold text-primary"
					>
						{member.name.charAt(0)}
					</div>
					<h3 class="text-lg font-semibold">{member.name}</h3>
					<p class="text-text-muted dark:text-text-light-muted">{member.role}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Stats Section -->
<section class="section bg-bg-subtle dark:bg-bg-dark-subtle">
	<div class="container">
		<div class="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
			<div>
				<div class="text-4xl font-bold text-primary">10K+</div>
				<div class="mt-2 text-text-muted dark:text-text-light-muted">Active Users</div>
			</div>
			<div>
				<div class="text-4xl font-bold text-primary">50M+</div>
				<div class="mt-2 text-text-muted dark:text-text-light-muted">API Requests/Day</div>
			</div>
			<div>
				<div class="text-4xl font-bold text-primary">99.9%</div>
				<div class="mt-2 text-text-muted dark:text-text-light-muted">Uptime</div>
			</div>
			<div>
				<div class="text-4xl font-bold text-primary">24/7</div>
				<div class="mt-2 text-text-muted dark:text-text-light-muted">Support</div>
			</div>
		</div>
	</div>
</section>

<CTA
	title="Want to join our team?"
	description="We're always looking for talented people to help us build the future."
	primaryCta={{ label: 'View Open Positions', href: '/careers' }}
	variant="dark"
/>
