import {useLanguage} from "#/components/language/hook"
import {useTheme} from "#/components/theme/hook"
import {useState} from "react"
import Footer from "./footer"
import Header from "./header"
import ItemsList from "./components/items-list"
import GeneralSetting from "./components/g-settings"

const MainLayout = ({ children }: { children: React.ReactNode }) => {
	const {lang} = useLanguage()
	const {theme} = useTheme()
	// Only for mobile
	const [openAsocialItemsList, setOpenAsocialItemsList] = useState(false)
	const [openGeneralSetting, setOpenGeneralSetting] = useState(false)

	return (
		<div className="flex min-h-screen flex-col">
			<main className="flex-1 pb-20">
				<Header 
					lang={lang} 
					theme={theme} 
					setOpenAsocialItemsList={setOpenAsocialItemsList} 
					setOpenGeneralSetting={setOpenGeneralSetting} />
				<div className="pt-24 mx-5">
					{children}
				</div>
			</main>
			<Footer lang={lang} theme={theme} />

			{openAsocialItemsList && (
				<ItemsList 
					lang={lang}
					open={openAsocialItemsList}
					setOpen={setOpenAsocialItemsList}
				/>
			)}

			{openGeneralSetting && (
				<GeneralSetting
					lang={lang}
					open={openGeneralSetting}
					setOpen={setOpenGeneralSetting}
				/>
			)}
		</div>
	)
}

export default MainLayout
