import {useLanguage} from "#/components/language/hook"
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "#/components/ui/accordion"
import {Button} from "#/components/ui/button"
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "#/components/ui/card"
import {Label} from "#/components/ui/label"
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "#/components/ui/table"
import MainLayout from "#/layouts/main"
import getMsg from "#/lib/lang"
import {DownloadIcon, FeatherIcon, HeartIcon, ListTodoIcon, MessageCircleQuestionMarkIcon, MousePointerClickIcon, PackageIcon} from "lucide-react"
import {StudentFAQ} from "./faq"
import {useState} from "react"
import MiniDialog from "#/components/dialog/mini"
import {Separator} from "#/components/ui/separator"
import {useTheme} from "#/components/theme/hook"
import {PAGE_NAME, RELEASES_LINK} from "#/utils/var"

const AmarikuyStudentWindow = () => {
	const {lang} = useLanguage()
	const {theme} = useTheme()
	const studentsFAQ = StudentFAQ(lang)
	const [openDescription, setOpenDescription] = useState<boolean>(false)

	return (
		<MainLayout>
			<Label className="flex justify-center text-3xl items-center capitalize">
				<PackageIcon size={30} /> {PAGE_NAME.toLowerCase()} 
			</Label>
			<Label className="flex justify-center lowercase text-md opacity-50">{getMsg("for-students", lang)}</Label>
			
			<div className="flex justify-center">
					<Button variant="link" className="cursor-pointer" onClick={() => setOpenDescription(true)}>{getMsg("see-description", lang)}<MousePointerClickIcon /></Button>
			</div>
			
			<div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-4 md:my-10 my-5 gap-y-4">
				<Card className="shadow-xl">
					<CardHeader>
						<CardTitle className="flex font-bold text-lg items-center gap-x-2">
							<FeatherIcon />{getMsg("features", lang)}
						</CardTitle>
					</CardHeader>
					<Separator />
					<CardContent>
						<ul className="grid list-disc ml-4 gap-y-2">
							<li>{getMsg("p1-desk2-simple-login", lang)}</li>
							<li>{getMsg("p1-desk2-table", lang)}</li>
							<li>{getMsg("p1-desk2-export-data", lang)}</li>
						</ul>
					</CardContent>
					<CardFooter className="flex justify-center h-full">
						<Label>{getMsg("p1-desk2-free", lang)}</Label>
					</CardFooter>
				</Card>
				<Card className="shadow-xl">
					<CardHeader>
						<CardTitle className="flex font-bold text-lg items-center gap-x-2">
							<ListTodoIcon />{getMsg("requirements", lang)}
						</CardTitle>
					</CardHeader>
					<Separator />
					<CardContent>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>{getMsg("component", lang)}</TableHead>	
									<TableHead>{getMsg("minimum-specification", lang)}</TableHead>
									<TableHead>{getMsg("recommended-specification", lang)}</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								<TableRow>
									<TableCell>{getMsg("processor-cpu", lang)}</TableCell>
									<TableCell>{getMsg("p1-desk2-cpu-ms", lang)}</TableCell>
									<TableCell>{getMsg("p1-desk2-cpu-rs", lang)}</TableCell>
								</TableRow>
								<TableRow>
									<TableCell>{getMsg("memory-ram", lang)}</TableCell>
									<TableCell>{getMsg("p1-desk2-ram-ms", lang)}</TableCell>
									<TableCell>{getMsg("p1-desk2-ram-rs", lang)}</TableCell>
								</TableRow>
								<TableRow>
									<TableCell>{getMsg("storage-ssd-hdd", lang)}</TableCell>
									<TableCell>{getMsg("p1-desk2-ssd-hdd-ms", lang)}</TableCell>
									<TableCell>{getMsg("p1-desk2-ssd-hdd-rs", lang)}</TableCell>
								</TableRow>
								<TableRow>
									<TableCell>{getMsg("os", lang)}</TableCell>
									<TableCell>{getMsg("p1-desk2-os-ms", lang)}</TableCell>
									<TableCell>{getMsg("p1-desk2-os-rs", lang)}</TableCell>
								</TableRow>
							</TableBody>
						</Table>
					</CardContent>
				</Card>
			</div>
			<div className="flex justify-center my-4">
				<Card className="inset-shadow-sm w-50">
					<CardContent className="flex justify-center">
						<Button>
							<a className="flex items-center gap-x-2" href={RELEASES_LINK} target="_blank" rel="noopener noreferrer">
								<DownloadIcon />
								{getMsg("download", lang)}
							</a>
						</Button>
					</CardContent>
				</Card>
			</div>
			<Card className="shadow-xl">
				<CardHeader>
					<CardTitle className="flex font-bold text-lg items-center gap-x-2"><MessageCircleQuestionMarkIcon /> FAQ's</CardTitle>
				</CardHeader>
				<CardContent>
					<Accordion type="single" defaultValue={studentsFAQ[0].question}>
						{studentsFAQ.map((value) => (
							<AccordionItem key={value.question} value={value.question}>
								<AccordionTrigger className="font-bold">{value.question}</AccordionTrigger>
								<AccordionContent>{value.answer}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</CardContent>
			</Card>
			<Separator className="my-10 p-1 rounded" />
			<Label className="justify-center text-2xl mb-2">{getMsg("support-us", lang)} <HeartIcon color={"red"} /></Label>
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
			{openDescription && (
				<MiniDialog
					text={getMsg("p1-description", lang)}
					open={openDescription}
					setOpen={setOpenDescription}
				/>
			)}
		</MainLayout>
	)
}

export default AmarikuyStudentWindow
