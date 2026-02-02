import { browser } from '$app/environment';

function createThemeStore() {
	let theme = $state<'light' | 'dark'>('light');

	if (browser) {
		const stored = localStorage.getItem('theme');
		const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		theme = (stored as 'light' | 'dark') || (prefersDark ? 'dark' : 'light');
		applyTheme(theme);
	}

	function applyTheme(value: 'light' | 'dark') {
		if (browser) {
			document.documentElement.classList.toggle('dark', value === 'dark');
			localStorage.setItem('theme', value);
		}
	}

	return {
		get current() {
			return theme;
		},
		toggle() {
			theme = theme === 'light' ? 'dark' : 'light';
			applyTheme(theme);
		},
		set(value: 'light' | 'dark') {
			theme = value;
			applyTheme(theme);
		}
	};
}

export const themeStore = createThemeStore();
