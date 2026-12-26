/**
 * This 'type' is only for deserialize the api response
 */
export type Responsy<T> = {
	message: string
	content?: T
}
