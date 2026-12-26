import type {Plan} from "#/models/plan";
import type {Responsy} from "#/models/response";
import {API_DOMAIN} from "./var";

/**
 * It's retrieves all kind of plans such as: price, period, limit_size and type of subscription.
 */
export async function getPlansFeatures(): Promise<Plan[]> {
	const url = `https://${API_DOMAIN}/v1/mnd/plans` 
	try {
		const response = await fetch(url)

		if (!response.ok) {
			return [] as Plan[]
		}

		const result: Responsy<Plan[]> = await response.json()
		return result.content ?? [] as Plan[]
	} catch (err) {
		console.error(err)
		return [] as Plan[]
	}
	
}
