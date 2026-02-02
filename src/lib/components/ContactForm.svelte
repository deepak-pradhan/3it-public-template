<script lang="ts">
	import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-svelte';

	interface Props {
		action?: string;
		submitLabel?: string;
		onsubmit?: (data: FormData) => Promise<void>;
	}

	let { action = '/api/contact', submitLabel = 'Send Message', onsubmit }: Props = $props();

	let form = $state({
		name: '',
		email: '',
		subject: '',
		message: ''
	});

	let errors = $state<Record<string, string>>({});
	let status = $state<'idle' | 'submitting' | 'success' | 'error'>('idle');
	let statusMessage = $state('');

	function validate(): boolean {
		errors = {};

		if (!form.name.trim()) {
			errors.name = 'Name is required';
		}

		if (!form.email.trim()) {
			errors.email = 'Email is required';
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
			errors.email = 'Please enter a valid email';
		}

		if (!form.subject.trim()) {
			errors.subject = 'Subject is required';
		}

		if (!form.message.trim()) {
			errors.message = 'Message is required';
		} else if (form.message.length < 10) {
			errors.message = 'Message must be at least 10 characters';
		}

		return Object.keys(errors).length === 0;
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();

		if (!validate()) return;

		status = 'submitting';

		try {
			if (onsubmit) {
				const formData = new FormData();
				formData.append('name', form.name);
				formData.append('email', form.email);
				formData.append('subject', form.subject);
				formData.append('message', form.message);
				await onsubmit(formData);
			} else {
				const response = await fetch(action, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(form)
				});

				if (!response.ok) {
					throw new Error('Failed to send message');
				}
			}

			status = 'success';
			statusMessage = 'Thank you! Your message has been sent successfully.';
			form = { name: '', email: '', subject: '', message: '' };
		} catch {
			status = 'error';
			statusMessage = 'Something went wrong. Please try again later.';
		}
	}
</script>

<form onsubmit={handleSubmit} class="space-y-6">
	<div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
		<!-- Name -->
		<div>
			<label for="name" class="block text-sm font-medium mb-2">Name</label>
			<input
				type="text"
				id="name"
				bind:value={form.name}
				placeholder="John Doe"
				class={errors.name ? 'border-danger' : ''}
			/>
			{#if errors.name}
				<p class="mt-1 text-sm text-danger">{errors.name}</p>
			{/if}
		</div>

		<!-- Email -->
		<div>
			<label for="email" class="block text-sm font-medium mb-2">Email</label>
			<input
				type="email"
				id="email"
				bind:value={form.email}
				placeholder="john@example.com"
				class={errors.email ? 'border-danger' : ''}
			/>
			{#if errors.email}
				<p class="mt-1 text-sm text-danger">{errors.email}</p>
			{/if}
		</div>
	</div>

	<!-- Subject -->
	<div>
		<label for="subject" class="block text-sm font-medium mb-2">Subject</label>
		<input
			type="text"
			id="subject"
			bind:value={form.subject}
			placeholder="How can we help?"
			class={errors.subject ? 'border-danger' : ''}
		/>
		{#if errors.subject}
			<p class="mt-1 text-sm text-danger">{errors.subject}</p>
		{/if}
	</div>

	<!-- Message -->
	<div>
		<label for="message" class="block text-sm font-medium mb-2">Message</label>
		<textarea
			id="message"
			bind:value={form.message}
			rows="5"
			placeholder="Tell us more about your project..."
			class={errors.message ? 'border-danger' : ''}
		></textarea>
		{#if errors.message}
			<p class="mt-1 text-sm text-danger">{errors.message}</p>
		{/if}
	</div>

	<!-- Status Messages -->
	{#if status === 'success'}
		<div
			class="flex items-center gap-3 p-4 rounded-lg bg-accent/10 text-accent border border-accent/20"
		>
			<CheckCircle class="w-5 h-5 shrink-0" />
			<p>{statusMessage}</p>
		</div>
	{:else if status === 'error'}
		<div
			class="flex items-center gap-3 p-4 rounded-lg bg-danger/10 text-danger border border-danger/20"
		>
			<AlertCircle class="w-5 h-5 shrink-0" />
			<p>{statusMessage}</p>
		</div>
	{/if}

	<!-- Submit Button -->
	<button
		type="submit"
		disabled={status === 'submitting'}
		class="btn btn-primary btn-lg w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
	>
		{#if status === 'submitting'}
			<Loader2 class="w-5 h-5 animate-spin" />
			Sending...
		{:else}
			<Send class="w-5 h-5" />
			{submitLabel}
		{/if}
	</button>
</form>
