import {useLanguage} from "#/components/language/hook"
import Scene from "#/components/scene/scene"
import {useTheme} from "#/components/theme/hook"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "#/components/ui/card"
import {Label} from "#/components/ui/label"
import MainLayout from "#/layouts/main"
import getMsg from "#/lib/lang"
import {PAGE_NAME} from "#/utils/var"

const HomeWindow = () => {
	const {lang} = useLanguage()
	const {theme} = useTheme()

	return (
		<MainLayout>
			<div className="grid gap-y-3">
				<Label className="hidden md:block justify-self-center font-bold tracking-widest text-4xl capitalize">{PAGE_NAME.toLowerCase()}</Label>
				<div className="scene-container h-92">
					<Scene />
				</div>
				<Card className={`inset-shadow-sm ${theme == "light" ? "inset-shadow-gray-200" : ""}`}>
					<CardHeader>
						<CardTitle>{getMsg("about", lang)}</CardTitle>
						<CardDescription>
							{getMsg("about-description", lang)}
						</CardDescription>
					</CardHeader>
				</Card>

				<Label className="justify-self-center uppercase mt-4 text-xl">{getMsg("the-two-apps", lang)}</Label>

				<div className="grid grid-cols-1 gap-y-3 md:grid-cols-2 gap-x-4">
					<Card>
						<CardHeader>
							<CardTitle>{getMsg("tta-professors", lang)}</CardTitle>
						</CardHeader>
						<CardContent>
							<Label>{getMsg("tta-professors-description", lang)}</Label>	
						</CardContent>
					</Card>
					<Card>
						<CardHeader>
							<CardTitle>{getMsg("tta-students", lang)}</CardTitle>
						</CardHeader>
						<CardContent>
							<Label>{getMsg("tta-students-description", lang)}</Label>	
						</CardContent>
					</Card>
				</div>

				<Label className="justify-self-center uppercase mt-4 text-xl">{getMsg("our-three-pillars", lang)}</Label>

				<div className="grid grid-cols-1 gap-y-3 md:grid-cols-3 gap-x-4">
					<Card>
						<CardHeader>
							<CardTitle>{getMsg("non-invasive-data", lang)}</CardTitle>
						</CardHeader>
						<CardContent>
							<Label>{getMsg("non-invasive-data-description", lang)}</Label>	
						</CardContent>
					</Card>
					<Card>
						<CardHeader>
							<CardTitle>{getMsg("automation", lang)}</CardTitle>
						</CardHeader>
						<CardContent>
							<Label>{getMsg("automation-description", lang)}</Label>	
						</CardContent>
					</Card>
					<Card>
						<CardHeader>
							<CardTitle>{getMsg("simplicity", lang)}</CardTitle>
						</CardHeader>
						<CardContent>
							<Label>{getMsg("simplicity-description", lang)}</Label>	
						</CardContent>
					</Card>
				</div>

				<Label className="justify-self-center mt-4 uppercase text-xl">{getMsg("how-it-works", lang)}</Label>

				<Card className="justify-self-center w-full md:w-1/2">
					<CardContent>
						<ol className="list-decimal mx-4">
							<li>{getMsg("hiw-1", lang)}</li>
							<li>{getMsg("hiw-2", lang)}</li>
							<li>{getMsg("hiw-3", lang)}</li>
						</ol>
					</CardContent>
				</Card>
			</div>
		</MainLayout>
	)
}

export default HomeWindow
