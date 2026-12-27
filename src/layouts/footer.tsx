import {Button} from "#/components/ui/button"
import {GithubIcon, MailIcon} from "lucide-react"
import type {CommonLayoutComponentsProps} from "."
import {Label} from "#/components/ui/label"
import {CORP_REPOSITORY, EMAIL, GITHUB_LINK, PAGE_NAME} from "#/utils/var"
import getMsg from "#/lib/lang"

const Footer = ({ lang, theme }: CommonLayoutComponentsProps) => {
	return (
		<footer className={`grid md:grid-cols-3 bottom-0 left-0 right-0 bg-purple-900 p-4 border border-t-2 border-dashed gap-y-2 ${theme == "dark" ? "opacity-50" : ""}`}>
			<div className="grid gap-y-1">
				<Label className="capitalize justify-center md:justify-start">© 2026 {PAGE_NAME.toLowerCase()}</Label>
				<Label className="justify-center md:justify-start">{getMsg("supported-by", lang)}: {CORP_REPOSITORY}</Label>
			</div>
			
			<div className="flex justify-center">
			<Button variant="link">
				<a href={GITHUB_LINK} target="_blank" rel="noopener noreferrer">
					<GithubIcon />
				</a>
			</Button>
			</div>
			<Label className="justify-center md:justify-self-end items-center"> <MailIcon size={15} /> {EMAIL} </Label>
		</footer>
	)
}

export default Footer
