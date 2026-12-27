/*
 * Always returns true if the user accessed
 * from mobile
 */
export function useMobile(): boolean {
	return window.matchMedia('(max-width: 768px) and (pointer: coarse)').matches
}

export function formatSize(bytes: number) {
	const mb = bytes / 1024 ** 2

	return mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(2)} MB`
}
