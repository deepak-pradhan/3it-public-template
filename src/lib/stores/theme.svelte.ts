import { browser } from '$app/environment';

function getInitialTheme(): 'light' | 'dark' {
	if (!browser) return 'light';
	const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
	if (stored) return stored;
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(value: 'light' | 'dark') {
	if (browser) {
		document.documentElement.classList.toggle('dark', value === 'dark');
		localStorage.setItem('theme', value);
	}
}

function createThemeStore() {
	let theme = $state<'light' | 'dark'>(getInitialTheme());

	if (browser) {
		applyTheme(theme);
	}

	return {
		get current() {
			return theme;
		},
		toggle() {
			const newTheme = theme === 'light' ? 'dark' : 'light';
			theme = newTheme;
			applyTheme(newTheme);
		},
		set(value: 'light' | 'dark') {
			theme = value;
			applyTheme(value);
		}
	};
}

export const themeStore = createThemeStore();
