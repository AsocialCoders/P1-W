import getMsg from "#/lib/lang"
import type {Assets} from "#/models/asset"
import type {Release} from "#/models/release"
import {GITHUB_API_DOMAIN, GITHUB_API_TOKEN, PROFESSOR_REPO, STUDENT_REPO} from "#/utils/var"
import {toast} from "sonner"

export async function readStudentsReleases(lang: string) {
	const url = `https://${GITHUB_API_DOMAIN}/repos/AsocialCoders/${STUDENT_REPO}/releases`
	return await fetch((url), {
		headers: {
			Authorization: `Bearer ${GITHUB_API_TOKEN}`,
			"Content-Type": "application/json"
		}
	})
	.then(async (value) => {
		const data: Assets[] = await value.json()
		return data.flatMap(subValue => subValue.assets)
	})
	.catch((err) => { 
		console.error(err) 
		toast.error(getMsg("releases-not-found", lang))
		return [] as Release[] 
	})
}

export async function readProfessorsReleases(lang: string) {
	const url = `https://${GITHUB_API_DOMAIN}/repos/AsocialCoders/${PROFESSOR_REPO}/releases`

	return await fetch(url, {
		headers: {
			Authorization: `Bearer ${GITHUB_API_TOKEN}`,
			"Content-Type": "application/json"
		}
	})
	.then(async (value) => {
		const data: Assets[] = await value.json()
		return data.flatMap(subValue => subValue.assets)
	})
	.catch((err) => { 
		console.error(err) 
		toast.error(getMsg("releases-not-found", lang))
		return [] as Release[] 
	})
}

export async function downloadRelease(url: string, lang: string) {
	await fetch(url, {
		headers: {
			Authorization: `Bearer ${GITHUB_API_TOKEN}`,
			"Content-Type": "application/json"
		}
	})
	.then((value) => {
		if (value.ok) {
			toast.success(getMsg("downloaded", lang))
		} else {
			toast.error(getMsg("downloaded-err", lang))
		}
	})
	.catch((err) => {
		console.error(err)
		toast.error(getMsg("downloaded-err", lang))
	})
}
