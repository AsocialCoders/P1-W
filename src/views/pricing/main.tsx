import {useLanguage} from "#/components/language/hook"
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "#/components/ui/card"
import {Label} from "#/components/ui/label"
import MainLayout from "#/layouts/main"
import getMsg from "#/lib/lang"
import {BadgeInfoIcon, DollarSignIcon, DownloadIcon, HeartIcon, ServerOffIcon, ShoppingCartIcon} from "lucide-react"
import {useLoaderData, useNavigate} from "@tanstack/react-router"
import type {Plan} from "#/models/plan"
import {Button} from "#/components/ui/button"
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from "#/components/ui/carousel"
import {useTheme} from "#/components/theme/hook"
import {Separator} from "#/components/ui/separator"
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "#/components/ui/accordion"
import {CommonFeatures, formattedPlans} from "./data"
import {useEffect, useState} from "react"
import {useMobile} from "#/utils/fn"
import {RELEASES_LINK} from "#/utils/var"

const PricingWindow = () => {
	const plans: Plan[] = useLoaderData({from : "/pricing/"})
	const {theme} = useTheme()
	const {lang} = useLanguage()
	const navigate = useNavigate()
	const [isMobile, setIsMobile] = useState<boolean>(useMobile())

	useEffect(() => {
		const onResize = () => {
			setIsMobile(useMobile())
		}

		window.addEventListener("resize", onResize)

		return () => window.removeEventListener("resize", onResize)
	}, [])

	if (plans.length === 0) {
		return <MainLayout>
			<div className="grid gap-y-10">
				<Label className="text-3xl justify-center items-center">
					<ShoppingCartIcon size={30} /> {getMsg("pricing", lang)}
				</Label>
				<div className="grid gap-y-2">
					<Button variant="outline" className="justify-self-center w-fit" onClick={() => navigate({reloadDocument: true})}>
						<ServerOffIcon />
					</Button>
					
					<Label className="justify-self-center text-xl">{getMsg("no-plans-available", lang)}</Label>
					<Label className="justify-self-center text-lg">{getMsg("try-again-later", lang)}</Label>
				</div>	
			</div>
		</MainLayout>
	}

	return (
		<MainLayout>
			<div className="grid gap-y-4">
				<Label className="text-3xl justify-center items-center">
					<ShoppingCartIcon size={30} /> {getMsg("pricing", lang)}
				</Label>
				<div className={`items-center ${isMobile ? "my-10" : "mx-10"}`}>
					<Carousel orientation={isMobile ? "vertical" : "horizontal"} opts={{align: "start"}}>
						<CarouselContent className={isMobile ? "my-3 h-[270px]" : ""}>
							{formattedPlans(plans).map((plan) => (
								<CarouselItem key={plan.id} className={`${isMobile ? "basis-1/2 pt-1 my-2" : "basis-1/3 mx-2 my-10"}`}>
									<Card className="inset-shadow-sm">
										<CardHeader>
											<CardTitle>{plan.subscription} {plan.period}</CardTitle>
										</CardHeader>
										<CardContent>
											<Label className="text-lg"><DollarSignIcon />{plan.price}</Label>
										</CardContent>
										<CardFooter className="grid gap-y-2">
											<Label>{getMsg("starts-from", lang)}: {plan.start}</Label>	
											<Label>{getMsg("ends-in", lang)}: {plan.end}</Label>
										</CardFooter>
									</Card>
								</CarouselItem>
						))}
						</CarouselContent>
						<CarouselNext />
						<CarouselPrevious />
					</Carousel>
				</div>
				
				<Button className="justify-self-center">
					<a className="flex items-center gap-x-2" href={RELEASES_LINK} target="_blank" rel="noopener noreferrer">
						<DownloadIcon />
						{getMsg("go-to-downloads", lang)}
					</a>
				</Button>
				<Label className="justify-self-center"><BadgeInfoIcon /> {getMsg("pay-from-app", lang)}</Label>
				
				<Separator className="my-2 p-1 rounded" />
				<div className="flex justify-center w-full">
					<Accordion defaultValue={"r0"} type="single" className="w-full mx-14">
						{CommonFeatures.map(( v, index )=> (
							<AccordionItem value={`r${index}`} key={v.label}>
								<AccordionTrigger>{getMsg(v.label, lang)}</AccordionTrigger>
								<AccordionContent>{getMsg(v.description, lang)}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</div>
				<Separator className="my-2 p-1 rounded" />
				<Label className="justify-center text-2xl">{getMsg("support-us", lang)} <HeartIcon color={"red"} /></Label>
				<div className="flex justify-center">
					<Card className={`w-50 inset-shadow-sm ${theme == "light" ? "inset-shadow-gray-300" : ""}`}>
						<CardContent className="flex justify-center">
							{theme == "light" ? (
								<a href="https://nowpayments.io/donation?api_key=ae496155-173e-4c66-9564-89c5d79259d2" target="_blank" rel="noreferrer noopener">
									<img src="https://nowpayments.io/images/embeds/donation-button-black.svg" alt="Crypto donation button by NOWPayments" />
								</a>
								) : (
								<a href="https://nowpayments.io/donation?api_key=ae496155-173e-4c66-9564-89c5d79259d2" target="_blank" rel="noreferrer noopener">
									<img src="https://nowpayments.io/images/embeds/donation-button-white.svg" alt="Cryptocurrency & Bitcoin donation button by NOWPayments" />
								</a>
							)}
						</CardContent>
					</Card>
				</div>
			</div>
		</MainLayout>
	)
}

export default PricingWindow
