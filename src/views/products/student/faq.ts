import getMsg from "#/lib/lang";
import type {FAQ} from "#/lib/utils";

export const StudentFAQ = (lang: string): FAQ[] => [
	{
		question: getMsg("p1-desk2-faq1", lang),
		answer: getMsg("p1-desk2-faq1-ans", lang)
	},
	{
		question: getMsg("p1-desk2-faq2", lang),
		answer: getMsg("p1-desk2-faq2-ans", lang)
	},
	{
		question: getMsg("p1-desk2-faq3", lang),
		answer: getMsg("p1-desk2-faq3-ans", lang)
	},
	{
		question: getMsg("p1-desk2-faq4", lang),
		answer: getMsg("p1-desk2-faq4-ans", lang)
	},
	{
		question: getMsg("p1-desk2-faq5", lang),
		answer: getMsg("p1-desk2-faq5-ans", lang)
	},
	{
		question: getMsg("p1-desk2-faq6", lang),
		answer: getMsg("p1-desk2-faq6-ans", lang)
	}
]
