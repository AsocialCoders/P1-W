import getUserLocale from "get-user-locale"
import {createContext, useState} from "react"

type Langy = {
	lang: string
	setLang: React.Dispatch<React.SetStateAction<string>>
}

export const LanguageContext = createContext<Langy>({} as Langy)

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
	const [lang, setLang] = useState<string>(localStorage.getItem('lang') ?? getUserLocale().split('-')[0])

	return (
		<LanguageContext.Provider value={{ lang, setLang }}>
			{children}
		</LanguageContext.Provider>
	)
}
