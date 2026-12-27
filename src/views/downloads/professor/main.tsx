import {useLoaderData, useNavigate} from "@tanstack/react-router"
import DownloadsWindow from "../layout/main"
import {useLanguage} from "#/components/language/hook"
import MainLayout from "#/layouts/main"
import {Label} from "#/components/ui/label"
import {DownloadIcon, ServerOffIcon} from "lucide-react"
import getMsg from "#/lib/lang"
import {Button} from "#/components/ui/button"

const ProfessorDownloadsWindow = () => {
	const data = useLoaderData({ from: "/downloads/professor/" })
	const navigate = useNavigate()
	const {lang} = useLanguage()
	console.log(data)

	if (data.length == 0) {
		return <MainLayout>
			
			<div className="grid gap-y-10">
				<Label className="text-3xl justify-center items-center">
					<DownloadIcon size={30} /> {getMsg("download", lang)}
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

	return <DownloadsWindow data={data} lang={lang} />
}

export default ProfessorDownloadsWindow
