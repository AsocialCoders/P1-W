import LoaderPage from '#/layouts/loader'
import {getPlansFeatures} from '#/utils/fetch'
import PricingWindow from '#/views/pricing/main'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/pricing/')({
	loader: async () => {
		return await getPlansFeatures()
	},
  component: PricingWindow,
	pendingComponent: LoaderPage,
	pendingMs: 0
})
