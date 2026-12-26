import getMsg from "#/lib/lang"
import {HomeIcon, PackageIcon, ShoppingCartIcon, type LucideIcon} from "lucide-react"

export type NavbarData = {
	title: string
	description?: string
	icon?: LucideIcon
	link?: string
	sub?: NavbarData[]
}

export function getNavItems(lang: string): NavbarData[] {
	return [
		{
			title: getMsg("home", lang),
			icon: HomeIcon,
			link: "/"
		},
		{
			title: getMsg("products", lang),
			icon: PackageIcon,
			sub: [
				{
					title: "Amarikuy",
					description: getMsg("p1-description", lang),
					sub: [
						{
							title: getMsg("for-professors", lang),
							link: "/products/amarikuy/professors"
						},
						{
							title: getMsg("for-students", lang),
							link: "/products/amarikuy/students"
						}

					]
				}
			]
		},
		{
			title: "pricing",
			link: "/pricing",
			icon: ShoppingCartIcon
		}
	]
}
