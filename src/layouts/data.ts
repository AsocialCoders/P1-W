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
					title: getMsg("for-professors", lang),
					link: "/products/professors"
				},
				{
					title: getMsg("for-students", lang),
					link: "/products/students"
				}
			]
		},
		{
			title: getMsg("pricing", lang),
			link: "/pricing",
			icon: ShoppingCartIcon
		}
	]
}
