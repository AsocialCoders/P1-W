/*
 * Always returns true if the user accessed
 * from mobile
 */
export function useMobile(): boolean {
	return window.matchMedia('(max-width: 768px) and (pointer: coarse)').matches
}
