import LoaderPage from '#/layouts/loader'
import HomeWindow from '#/views/home/main'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ 
	component: HomeWindow,
	pendingComponent: LoaderPage,
	pendingMs: 0,
})
