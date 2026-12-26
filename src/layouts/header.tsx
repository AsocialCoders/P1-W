import LanguageCombobox from "#/components/language/select"
import ModeToggle from "#/components/theme/mode-toggle"
import {Button} from "#/components/ui/button"
import {Label} from "#/components/ui/label"
import {NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger} from "#/components/ui/navigation-menu"
import getMsg from "#/lib/lang"
import {useNavigate} from "@tanstack/react-router"
import type {CommonLayoutComponentsProps} from "."
import {getNavItems} from "./data"
import {ChevronsUpDownIcon, ListTreeIcon, PackageIcon, ShoppingCartIcon} from "lucide-react"
import {PAGE_NAME} from "#/utils/var"

interface HeaderProps extends CommonLayoutComponentsProps {
	setOpenAsocialItemsList: React.Dispatch<React.SetStateAction<boolean>>
	setOpenGeneralSetting: React.Dispatch<React.SetStateAction<boolean>>
}

const Header = ({lang, theme, setOpenAsocialItemsList, setOpenGeneralSetting}: HeaderProps) => {
	const navigate = useNavigate()

	return (
		<div className={`flex fixed top-0 left-0 right-0 md:justify-between items-center z-20 ${theme == "dark" ? "bg-black" : "bg-white"}`}>
			<div className="md:hidden grid grid-cols-3 items-center w-full px-2 my-2">
				<div className="flex justify-start">
					<Button className="py-4 px-8" onClick={() => setOpenAsocialItemsList(true)}>
						<ListTreeIcon />
					</Button>
				</div>
					
				<div className="flex justify-self-center">
					<img src="/logo.svg" className="h-9" />	
				</div>
				<Button className="justify-self-end py-4 px-8" onClick={() => setOpenGeneralSetting(true)}>
					<ChevronsUpDownIcon />	
				</Button>
			</div>
			<NavigationMenu className="hidden md:flex">
				
				{/*Not mobile*/}
				<NavigationMenuList className="hidden md:flex space-x-2">
					<NavigationMenuItem>
						<NavigationMenuLink className="text-xl" href="/">
							<img src="/logo.svg" alt={PAGE_NAME} className="h-8 w-auto"/>
						</NavigationMenuLink>
					</NavigationMenuItem>
					<NavigationMenuItem >
						<NavigationMenuTrigger className="flex text-xl items-center gap-x-2"><PackageIcon /> {getMsg("products", lang)}</NavigationMenuTrigger>
						<NavigationMenuContent>
						<ul className="w-96">
							{getNavItems(lang)[1].sub?.map(value => (
								<NavigationMenuLink title={value.title} key={value.title} href={value.link ?? "#"} className="grid">
									<Label className="text-lg">{value.title}</Label>
									{value.description ?? ""}
									{value.sub && (
										<div className="flex gap-x-1">
											{value.sub.map((subValue) => (
												<Button 
													key={subValue.link}
													variant="outline"
													onClick={() => navigate({ to: subValue.link })}>
													{subValue.title}
												</Button>	
											))}
										</div>
									)}
								</NavigationMenuLink>
							))}
						</ul>
						</NavigationMenuContent>
					</NavigationMenuItem>
					<NavigationMenuItem>
						<NavigationMenuLink className="flex text-xl items-center gap-x-2" href="/pricing" ><ShoppingCartIcon /> {getMsg("pricing", lang)}</NavigationMenuLink>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>
			<div className="hidden md:flex items-center gap-x-1 md:gap-x-5 mx-2">
				<LanguageCombobox />
				<ModeToggle side="bottom" />
			</div>
		</div>
	)
}

export default Header
