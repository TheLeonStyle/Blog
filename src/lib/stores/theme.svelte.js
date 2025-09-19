export const theme = $state({ current: 'dark' });

export const themeStore = {
	setDark: () => (theme.current = 'dark'),
	setLight: () => (theme.current = 'light')
};
