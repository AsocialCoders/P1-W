import {useContext} from "react"
import {LanguageContext} from "./provider"
import getUserLocale from "get-user-locale"

export const useLanguage = () => {
  const context = useContext(LanguageContext)
 
  if (context === undefined)
    throw new Error("useLanguage must be used within a LanguageProvider")

	if (!localStorage.getItem('lang')) {
		localStorage.setItem('lang', getUserLocale().split('-')[0])
	}

  return context
}
