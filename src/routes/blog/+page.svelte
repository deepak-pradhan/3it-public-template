<script lang="ts">
	import { Calendar, User, ArrowRight } from 'lucide-svelte';
	import { SEO } from '$lib/components';

	interface BlogPost {
		slug: string;
		title: string;
		excerpt: string;
		author: string;
		date: string;
		category: string;
		image?: string;
	}

	const posts: BlogPost[] = [
		{
			slug: 'getting-started-with-modern-web-development',
			title: 'Getting Started with Modern Web Development',
			excerpt:
				'Learn the fundamentals of modern web development with this comprehensive guide covering the latest tools and best practices.',
			author: 'Alex Rivera',
			date: '2026-01-28',
			category: 'Tutorial'
		},
		{
			slug: 'building-scalable-applications',
			title: 'Building Scalable Applications: A Complete Guide',
			excerpt:
				'Discover the architecture patterns and strategies used by top companies to build applications that scale to millions of users.',
			author: 'Jordan Lee',
			date: '2026-01-25',
			category: 'Architecture'
		},
		{
			slug: 'the-future-of-ai-in-software-development',
			title: 'The Future of AI in Software Development',
			excerpt:
				'Explore how artificial intelligence is transforming the way we write, test, and deploy code in modern software development.',
			author: 'Sam Morgan',
			date: '2026-01-22',
			category: 'AI & ML'
		},
		{
			slug: 'optimizing-performance-for-web-apps',
			title: 'Optimizing Performance for Web Applications',
			excerpt:
				'A deep dive into performance optimization techniques that will make your web applications lightning fast.',
			author: 'Taylor Kim',
			date: '2026-01-18',
			category: 'Performance'
		},
		{
			slug: 'securing-your-application',
			title: 'Security Best Practices for Modern Applications',
			excerpt:
				'Essential security practices every developer should know to protect their applications from common vulnerabilities.',
			author: 'Alex Rivera',
			date: '2026-01-15',
			category: 'Security'
		},
		{
			slug: 'introduction-to-serverless',
			title: 'Introduction to Serverless Architecture',
			excerpt:
				'Learn how serverless architecture can help you build and deploy applications faster while reducing operational overhead.',
			author: 'Jordan Lee',
			date: '2026-01-12',
			category: 'Cloud'
		}
	];

	const categories = ['All', 'Tutorial', 'Architecture', 'AI & ML', 'Performance', 'Security', 'Cloud'];
	let selectedCategory = $state('All');

	let filteredPosts = $derived(
		selectedCategory === 'All'
			? posts
			: posts.filter((post) => post.category === selectedCategory)
	);

	function formatDate(dateStr: string): string {
		return new Date(dateStr).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<SEO
	title="Blog"
	description="Insights, tutorials, and updates from our team. Stay up to date with the latest in technology and development."
	keywords={['blog', 'articles', 'tutorials', 'development']}
/>

<section class="section pt-32">
	<div class="container">
		<div class="text-center max-w-3xl mx-auto mb-16">
			<p
				class="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary-light dark:bg-primary/20 rounded-full"
			>
				Our Blog
			</p>
			<h1 class="text-4xl sm:text-5xl font-bold">
				Insights & <span class="gradient-text">Updates</span>
			</h1>
			<p class="mt-6 text-lg text-text-muted dark:text-text-light-muted">
				Stay up to date with the latest news, tutorials, and insights from our team.
			</p>
		</div>

		<!-- Category Filter -->
		<div class="flex flex-wrap justify-center gap-2 mb-12">
			{#each categories as category}
				<button
					onclick={() => (selectedCategory = category)}
					class="px-4 py-2 rounded-full text-sm font-medium transition-colors {selectedCategory ===
					category
						? 'bg-primary text-white'
						: 'bg-bg-muted dark:bg-bg-dark-muted text-text-body dark:text-text-light-body hover:bg-primary/10'}"
				>
					{category}
				</button>
			{/each}
		</div>

		<!-- Blog Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each filteredPosts as post}
				<article class="card group">
					<!-- Image Placeholder -->
					<div
						class="h-48 -mx-6 -mt-6 mb-6 rounded-t-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
					>
						<span class="text-4xl font-bold text-primary/30">{post.title.charAt(0)}</span>
					</div>

					<div class="flex items-center gap-4 mb-4">
						<span
							class="px-3 py-1 text-xs font-medium text-primary bg-primary/10 dark:bg-primary/20 rounded-full"
						>
							{post.category}
						</span>
					</div>

					<h2 class="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
						<a href="/blog/{post.slug}">{post.title}</a>
					</h2>

					<p class="text-text-muted dark:text-text-light-muted mb-4 line-clamp-3">
						{post.excerpt}
					</p>

					<div
						class="flex items-center justify-between text-sm text-text-muted dark:text-text-light-muted"
					>
						<div class="flex items-center gap-4">
							<span class="flex items-center gap-1">
								<User class="w-4 h-4" />
								{post.author}
							</span>
							<span class="flex items-center gap-1">
								<Calendar class="w-4 h-4" />
								{formatDate(post.date)}
							</span>
						</div>
					</div>

					<a
						href="/blog/{post.slug}"
						class="mt-4 inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
					>
						Read More
						<ArrowRight class="w-4 h-4" />
					</a>
				</article>
			{/each}
		</div>

		{#if filteredPosts.length === 0}
			<div class="text-center py-12">
				<p class="text-text-muted dark:text-text-light-muted">
					No posts found in this category.
				</p>
			</div>
		{/if}
	</div>
</section>
