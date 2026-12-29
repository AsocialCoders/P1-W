import LoaderPage from "#/layouts/loader";
import {readProfessorsReleases} from "#/views/downloads/helpers/fn";
import ProfessorDownloadsWindow from "#/views/downloads/professor/main";
import {createFileRoute} from "@tanstack/react-router";
import getUserLocale from "get-user-locale";

export const Route = createFileRoute("/downloads/professor/")({
	loader: async () => {
		const lang = localStorage.getItem('lang') ?? getUserLocale().split('-')[0]
		return await readProfessorsReleases(lang)	
	},
	component: ProfessorDownloadsWindow,
	pendingComponent: LoaderPage,
	pendingMs: 0
})
