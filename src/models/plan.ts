export enum Member {
	FREE = "FREE",
	STANDARD = "STANDARD",
	PRO = "PRO"
}

export enum Period {
	WEEKLY = "WEEKLY",
	MONTHLY = "MONTHLY",
	ANNUALLY = "ANNUALLY"
}

export type Plan = {
	id: number
	subscription: Member
	price: number
	period: Period
}

export type LocalPlan = {
	id: number
	subscription: Member
	price: number
	period: Period
	start: string 
	end: string 
}
