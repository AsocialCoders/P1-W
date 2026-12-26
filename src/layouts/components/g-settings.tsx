import {Sheet, SheetContent, SheetHeader, SheetTitle} from "#/components/ui/sheet"
import LanguageCombobox from "#/components/language/select"
import ModeToggle from "#/components/theme/mode-toggle"
import getMsg from "#/lib/lang"

interface GeneralSettingProps {
	lang: string
	open: boolean
	setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const GeneralSetting = ({ lang, open, setOpen }: GeneralSettingProps) => {

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetContent side="right" className="z-40" showCloseButton={false}>
				<SheetHeader>
					<SheetTitle>{getMsg("general-setting", lang)}</SheetTitle>
				</SheetHeader>
				<div className="grid m-5 gap-y-2">
					<LanguageCombobox />
					<ModeToggle side="bottom" />
				</div>
			</SheetContent>
		</Sheet>
	)
}

export default GeneralSetting
