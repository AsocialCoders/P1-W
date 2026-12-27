import {Button} from "#/components/ui/button"
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "#/components/ui/table"
import MainLayout from "#/layouts/main"
import getMsg from "#/lib/lang"
import type {Release} from "#/models/release"
import {DownloadIcon} from "lucide-react"
import {downloadRelease} from "../helpers/fn"
import {formatSize} from "#/utils/fn"
import {Label} from "#/components/ui/label"

interface DownloadsWindowProps {
	data: Release[]
	lang: string
}

const DownloadsWindow = ({data, lang}: DownloadsWindowProps) => {
	async function handleUrlForDownload(url: string) {
		await downloadRelease(url, lang)	
	}

	return (
		<MainLayout>
			<div className="mx-5">
				<Label className="text-3xl justify-center items-center mb-10">
					<DownloadIcon size={30} /> {getMsg("download", lang)}
				</Label>
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>
								{getMsg("name", lang)}
							</TableHead>
							<TableHead>
								{getMsg("size", lang)}
							</TableHead>
							<TableHead>
								{getMsg("download", lang)}
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{data.map(value => (
							<TableRow key={value.digest}>
								<TableCell className="line-clamp-1">{value.name}</TableCell>
								<TableCell>{formatSize(value.size)}</TableCell>
								<TableCell>
									<Button variant="ghost" onClick={() => handleUrlForDownload(value.url)}>
										<DownloadIcon />
									</Button>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>
		</MainLayout>
	)
}

export default DownloadsWindow
