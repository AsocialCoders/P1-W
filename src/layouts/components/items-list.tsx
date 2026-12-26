import {Sheet, SheetContent} from "#/components/ui/sheet"
import {useNavigate} from "@tanstack/react-router"
import getMsg from "#/lib/lang"
import {getNavItems} from "../data"
import {Button} from "#/components/ui/button"
import React, {useState} from "react"

interface ItemsListProps {
	lang: string
	open: boolean
	setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

/**
 * Just for mobile
 */
const ItemsList = ({ lang, open, setOpen }: ItemsListProps) => {
	const navigate = useNavigate()
	const navItems = getNavItems(lang)
	const [showProducts, setShowProducts] = useState<boolean>(false)

	function handle(name: string, link: string | undefined) {
		if (showProducts && getMsg("products", lang) == name) { setShowProducts(false) } 

		if (getMsg("products", lang) == name && !showProducts) {
			setShowProducts(true)
		} 

		if (getMsg("products", lang) != name) { navigate({ to: link, reloadDocument: true }) }
	}

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetContent side="left" className="z-40" showCloseButton={false}>
				<ul className="grid m-5 w-96 font-bold gap-y-4">
					{navItems.map(({ title, icon: Icon, link, sub }) => (
						<li key={title}>
							<Button 
								variant="link" 
								onClick={() => handle(title, link)}
								className="flex gap-x-2"
							>
								{Icon && (<Icon />)} {title}
							</Button>	
							{sub && showProducts && (
								<ul className="grid ml-12 gap-y-2">
									{sub.map((subValue) => (
										<React.Fragment key={subValue.title}>
											<li>
												{subValue.sub ? (<>{subValue.title}</>) : (<a href={subValue.link ?? "#"}>{subValue.title}</a>)}
											</li>
											{subValue.sub && (
											<ul className="ml-5">
												{subValue.sub?.map((megaSubValue) => (
													<li 
														key={`${subValue.title}-${megaSubValue.title}`}
													>
														<Button variant="link" onClick={() => handle(megaSubValue.title, megaSubValue.link)}>{megaSubValue.title}</Button>
													</li>
												))}
											</ul>
											)}
										</React.Fragment>
									))}
								</ul>
							)}
						</li>
					))}
				</ul>
			</SheetContent>
		</Sheet>
	)
}

export default ItemsList
