/**
 * It helps to extract only the assets properties
 * of the specific request
 *
 * The most important attribute
 * 'url': It is the link downloader
 */
export type Release = {
	url: string
	name: string
	state: string
	size: number
	digest: string
	created_at: Date 
	updated_at: Date
}
