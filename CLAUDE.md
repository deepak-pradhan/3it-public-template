# CLAUDE.md

Guidance for Claude Code when working with this public website template.

## Overview

3IT Services Public Template - a standardized SvelteKit marketing website template for all 3IT projects.

## Commands

```bash
# Development
npm run dev

# Build
npm run build

# Type checking
npm run check

# Lint/Format
npm run lint
npm run format
```

## Architecture

**Component-based structure:**
```
Routes (pages) → Components (reusable UI) → Stores (state)
```

**Key patterns:**
- Svelte 5 runes: `$state`, `$derived`, `$props`
- TypeScript interfaces for all data
- Light/dark theme with system preference detection
- SEO-optimized with meta tags and Open Graph

## Adding Features

### New Page
1. Create `src/routes/newpage/+page.svelte`
2. Add nav item in `src/routes/+layout.svelte`
3. Add SEO component at the top of the page

### New Component
1. Create `src/lib/components/NewComponent.svelte`
2. Export from `src/lib/components/index.ts`
3. Use in pages: `import { NewComponent } from '$lib/components'`

### Adding Blog Posts
1. Add post data to `src/routes/blog/+page.svelte` posts array
2. Create individual post page at `src/routes/blog/[slug]/+page.svelte` (if needed)

## Code Style

- TypeScript with strict mode
- Svelte 5 runes syntax (not legacy `$:`)
- Tailwind utility classes
- Interface-first data modeling

## Component Patterns

### State with $state
```svelte
<script lang="ts">
  let count = $state(0);
  let items = $state<Item[]>([]);
</script>
```

### Props with $props
```svelte
<script lang="ts">
  interface Props {
    title: string;
    items: Item[];
  }
  let { title, items }: Props = $props();
</script>
```

### Derived state
```svelte
<script lang="ts">
  let items = $state<Item[]>([]);
  let count = $derived(items.length);
</script>
```

## Styling

- Use `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline` for buttons
- Use `.card` for card containers
- Use `.section` for page sections with consistent spacing
- Use `.container` for max-width and padding
- Use `.gradient-text` for gradient text effects
- Theme colors defined in `src/app.css` `@theme` block
- Dark mode: prefix classes with `dark:` or use CSS variables

## Theme System

Dark mode is handled via:
1. `themeStore` in `$lib/stores/theme.svelte.ts`
2. CSS variables in `src/app.css`
3. `dark:` Tailwind variants

Toggle theme:
```svelte
<script>
  import { themeStore } from '$lib/stores/theme.svelte';
</script>

<button onclick={() => themeStore.toggle()}>
  Toggle Theme
</button>
```

## SEO

Every page should include the SEO component:
```svelte
<SEO
  title="Page Title"
  description="Page description for search engines"
  keywords={['keyword1', 'keyword2']}
/>
```

## Available Components

- **Header**: Responsive navigation with mobile menu and theme toggle
- **Footer**: Multi-column footer with contact info
- **Hero**: Hero section with title, description, and CTAs
- **Features**: Feature grid with icons
- **CTA**: Call-to-action section with variants
- **Testimonials**: Testimonial cards
- **ContactForm**: Form with validation
- **SEO**: Meta tags and Open Graph

## Testing

- Use Playwright for E2E tests
- Add test files as `*.test.ts`
