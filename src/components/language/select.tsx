import getMsg, {LangyData, type Value} from "#/lib/lang";
import {Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList} from "../ui/combobox";
import {useLanguage} from "./hook";

export default function LanguageCombobox() {
	const { lang, setLang } = useLanguage()

	function handleLang(valy: string) {
		localStorage.setItem('lang', valy)
		setLang(valy)
	}

	return (
		<Combobox
			items={LangyData}
			value={LangyData.find((value) => lang == value.value) ?? {} as Value}
			defaultValue={ LangyData.find((value) => ( localStorage.getItem('lang') ?? "" ) == value.value) ?? {} as Value }
			onValueChange={(value) => handleLang(value?.value ?? "en")}
			itemToStringLabel={(itemValue: Value) => itemValue.label}
			isItemEqualToValue={(a: Value, b: Value) => a.value === b.value}
		>
			<ComboboxInput placeholder={getMsg("search-lang", lang)} className="w-auto" />
			<ComboboxContent className="pointer-events-auto">
				<ComboboxEmpty>
					{getMsg("no-lang-found", lang)}
				</ComboboxEmpty>
				<ComboboxList>
					{(langy: Value) => (
						<ComboboxItem key={langy.label} value={langy}>
							{langy.label}
						</ComboboxItem>
					)}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	)
}
