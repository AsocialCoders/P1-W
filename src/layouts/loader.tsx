import {useLanguage} from "#/components/language/hook"
import SceneLoader from "#/components/scene/scene_loader"
import {Label} from "#/components/ui/label"
import getMsg from "#/lib/lang"
import {LoaderPinwheelIcon} from "lucide-react"

/**
 * Always appears before the critical page
 */
const LoaderPage = () => {
	const {lang} = useLanguage()

	return (
		<div className="grid min-h-screen place-items-center">
			<div className="scene-container">
				<SceneLoader />
			</div>
			
			<Label className="justify-self-center items-center text-2xl">
				{getMsg("loading", lang)} 
				<LoaderPinwheelIcon className="animate-spin" />
			</Label>
		</div>
	)
}

export default LoaderPage
