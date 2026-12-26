import type {Dispatch, SetStateAction} from "react"
import {Dialog, DialogContent} from "../ui/dialog"
import {CardContent} from "../ui/card"
import {Label} from "../ui/label"

interface MiniDialogProps {
	text: string
	open: boolean,
	setOpen: Dispatch<SetStateAction<boolean>>
}

const MiniDialog = ({ text, open, setOpen }: MiniDialogProps ) => {
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent>
				<Label>{text}</Label>
			</DialogContent>
    </Dialog>
	)
}

export default MiniDialog 
