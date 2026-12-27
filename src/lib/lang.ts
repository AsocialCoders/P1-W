import es from "./lang/es.json"
import en from "./lang/en.json"
import ru from "./lang/ru.json"
import zh from "./lang/zh.json"

const translations: Record<string, Record<string, string>> = { es, en, ru, zh }

export type Value = { value: string, label: string }

export default function getMsg(key: string, lang: string): string {
	return translations[lang]?.[key] ?? key
}

export const LangyData: Value[] = [
	{
		value: "en",
		label: "English"
	},
	{
		value: "es",
		label: "Español"
	},
	{
		value: "ru",
		label: "Русский"
	},
	{
		value: "zh",
		label: "中文"
	}
] 
