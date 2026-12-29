import { Outlet, createRootRoute } from '@tanstack/react-router'
import LanguageProvider from '#/components/language/provider'
import ThemeProvider from '#/components/theme/provider'
import {useGLTF} from '@react-three/drei'

useGLTF.preload("/models/procto.glb")
useGLTF.preload("/models/llama.glb")

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
	
  return (
    <LanguageProvider>
			<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
				<Outlet />
			</ThemeProvider>
    </LanguageProvider>
  )
}
