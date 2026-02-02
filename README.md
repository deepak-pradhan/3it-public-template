# 3IT Public Website Template

A modern, responsive SvelteKit template for public-facing marketing websites. Built with Svelte 5, Tailwind CSS v4, and TypeScript.

## Features

- **Modern Stack**: SvelteKit 2.x + Svelte 5 (runes) + Tailwind CSS v4
- **Dark Mode**: System preference detection with manual toggle
- **SEO Ready**: Meta tags, Open Graph, Twitter Cards
- **Responsive**: Mobile-first design with breakpoints
- **Components**: Pre-built marketing components
- **Type Safe**: Full TypeScript support

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server runs at `http://localhost:5200`.

## Project Structure

```
src/
├── app.html          # HTML template
├── app.css           # Global styles and theme
├── lib/
│   ├── components/   # Reusable components
│   │   ├── Header.svelte
│   │   ├── Footer.svelte
│   │   ├── Hero.svelte
│   │   ├── Features.svelte
│   │   ├── CTA.svelte
│   │   ├── Testimonials.svelte
│   │   ├── ContactForm.svelte
│   │   ├── SEO.svelte
│   │   └── index.ts
│   ├── stores/       # Svelte stores
│   │   └── theme.svelte.ts
│   └── utils/        # Utility functions
│       └── cn.ts
└── routes/           # Pages
    ├── +layout.svelte
    ├── +page.svelte        # Home
    ├── about/+page.svelte
    ├── contact/+page.svelte
    └── blog/+page.svelte
```

## Components

### Layout Components

#### Header
```svelte
<Header
  brand="Brand Name"
  navItems={[
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' }
  ]}
/>
```

#### Footer
```svelte
<Footer
  brand="Brand Name"
  tagline="Your tagline here"
  columns={footerColumns}
  email="hello@example.com"
  phone="+1 (555) 123-4567"
  address="123 Main St, City"
/>
```

#### Hero
```svelte
<Hero
  subtitle="Optional subtitle"
  title="Main <span class='gradient-text'>Title</span>"
  description="Description text"
  primaryCta={{ label: 'Get Started', href: '/contact' }}
  secondaryCta={{ label: 'Learn More', href: '/about' }}
/>
```

### Marketing Components

#### Features
```svelte
<script>
  import { Zap, Shield, Rocket } from 'lucide-svelte';

  const features = [
    { icon: Zap, title: 'Fast', description: 'Lightning fast performance' },
    { icon: Shield, title: 'Secure', description: 'Enterprise-grade security' },
    { icon: Rocket, title: 'Scalable', description: 'Grows with your business' }
  ];
</script>

<Features
  subtitle="Why Choose Us"
  title="Our Features"
  {features}
  columns={3}
/>
```

#### CTA
```svelte
<CTA
  title="Ready to get started?"
  description="Join thousands of happy customers"
  primaryCta={{ label: 'Start Now', href: '/signup' }}
  secondaryCta={{ label: 'Contact Sales', href: '/contact' }}
  variant="gradient"  <!-- 'default' | 'gradient' | 'dark' -->
/>
```

#### Testimonials
```svelte
<Testimonials
  subtitle="What People Say"
  title="Customer Stories"
  testimonials={[
    {
      quote: "Amazing product!",
      author: "John Doe",
      role: "CEO",
      company: "Acme Inc"
    }
  ]}
/>
```

### Form Components

#### ContactForm
```svelte
<ContactForm
  action="/api/contact"
  submitLabel="Send Message"
/>
```

### SEO

```svelte
<SEO
  title="Page Title"
  description="Page description"
  keywords={['keyword1', 'keyword2']}
  image="/og-image.jpg"
  type="website"
/>
```

## Theming

### Colors
Edit theme colors in `src/app.css`:

```css
@theme {
  --color-primary: #3b82f6;
  --color-secondary: #6366f1;
  --color-accent: #10b981;
  /* ... */
}
```

### Dark Mode
The template includes automatic dark mode based on system preferences, plus a manual toggle. Access via:

```svelte
<script>
  import { themeStore } from '$lib/stores/theme.svelte';
</script>

<button onclick={() => themeStore.toggle()}>
  {themeStore.current === 'dark' ? 'Light' : 'Dark'}
</button>
```

## Customization

### Adding Pages
1. Create `src/routes/newpage/+page.svelte`
2. Add navigation link in `src/routes/+layout.svelte`
3. Include SEO component

### Styling
- Global styles in `src/app.css`
- Use Tailwind utilities
- Custom classes: `.btn`, `.card`, `.section`, `.container`

### Fonts
Edit font import in `src/app.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet" />
```

## Deployment

Build and deploy to any static host:

```bash
npm run build
```

The build output is in the `build/` directory.

## License

MIT
