import {useLanguage} from "#/components/language/hook";
import {readStudentsReleases} from "#/views/downloads/helpers/fn";
import StudentDownloadsWindow from "#/views/downloads/student/main";
import {createFileRoute} from "@tanstack/react-router";
import getUserLocale from "get-user-locale";

export const Route = createFileRoute("/downloads/student/")({
	loader: async () => {
		const lang = localStorage.getItem('lang') ?? getUserLocale().split('-')[0]
		return await readStudentsReleases(lang)
	},
	component: StudentDownloadsWindow
})
