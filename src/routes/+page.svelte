<script lang="ts">
	import { Zap, Shield, Rocket, Clock, Users, BarChart } from 'lucide-svelte';
	import { SEO, Hero, Features, Testimonials, CTA } from '$lib/components';

	const features = [
		{
			icon: Zap,
			title: 'Lightning Fast',
			description:
				'Built on modern technologies for blazing fast performance and optimal user experience.'
		},
		{
			icon: Shield,
			title: 'Secure by Default',
			description:
				'Enterprise-grade security with encryption, authentication, and compliance built-in.'
		},
		{
			icon: Rocket,
			title: 'Easy to Deploy',
			description: 'One-click deployment to any cloud provider with automatic scaling and updates.'
		},
		{
			icon: Clock,
			title: '24/7 Support',
			description: 'Round-the-clock expert support to help you succeed with our platform.'
		},
		{
			icon: Users,
			title: 'Team Collaboration',
			description: 'Built for teams with real-time collaboration, permissions, and audit logs.'
		},
		{
			icon: BarChart,
			title: 'Analytics & Insights',
			description: 'Powerful analytics dashboard to track performance and make data-driven decisions.'
		}
	];

	const testimonials = [
		{
			quote:
				'This platform has transformed how we build and deploy applications. The developer experience is unmatched.',
			author: 'Sarah Chen',
			role: 'CTO',
			company: 'TechStart Inc'
		},
		{
			quote:
				"We reduced our development time by 60% after switching. It's the best investment we've made.",
			author: 'Michael Torres',
			role: 'Lead Developer',
			company: 'Innovation Labs'
		},
		{
			quote:
				'The support team is incredible. They helped us migrate our entire infrastructure in just two days.',
			author: 'Emily Johnson',
			role: 'Engineering Manager',
			company: 'ScaleUp Co'
		}
	];
</script>

<SEO
	title="Home"
	description="Build faster, deploy smarter. The modern platform for exceptional digital experiences."
	keywords={['platform', 'development', 'deployment', 'cloud']}
/>

<Hero
	subtitle="Welcome to the Future"
	title="Build faster. <span class='gradient-text'>Deploy smarter.</span>"
	description="The modern platform for teams who want to create exceptional digital experiences without the complexity."
	primaryCta={{ label: 'Get Started Free', href: '/contact' }}
	secondaryCta={{ label: 'View Demo', href: '/demo' }}
/>

<Features
	subtitle="Why Choose Us"
	title="Everything you need to succeed"
	{features}
	columns={3}
/>

<Testimonials
	subtitle="What People Say"
	title="Trusted by thousands of teams"
	{testimonials}
/>

<CTA
	title="Ready to get started?"
	description="Join thousands of teams building exceptional products with our platform."
	primaryCta={{ label: 'Start Free Trial', href: '/contact' }}
	secondaryCta={{ label: 'Talk to Sales', href: '/contact' }}
	variant="gradient"
/>
