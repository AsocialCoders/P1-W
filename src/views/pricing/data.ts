import type {LocalPlan, Plan} from "#/models/plan";
import {addDays, addMonths, addWeeks, format} from "date-fns"

export const CommonFeatures: {label: string, description: string}[] = [
		{ label: "req-analytics", description: "req-analytics-description" },
		{ label: "req-locking-window", description: "req-locking-window-description" },
		{ label: "req-locking-network", description: "req-locking-network-description" },
		{ label: "req-report-data", description: "req-report-data-description" }
]

export function formattedPlans(plans: Plan[]) {
	return plans.map(plan => {
		const today = new Date()
		const start = format(today, "dd/MM/yyyy, p")
		let end: string = format(addDays(today, 7), "dd/MM/yyyy, p") 
		switch (plan.id) {
			case 3:
				end = format(addWeeks(today, 4), "dd/MM/yyyy, p")
			break
			case 4:
				end = format(addMonths(today, 12), "dd/MM/yyyy, p") 
			break
		}
		const tmpLocalPlan: LocalPlan = {
			id: plan.id,
			subscription: plan.subscription,
			period: plan.period,
			price: plan.price,
			start,
			end
		}

		return tmpLocalPlan
	})	
}
