import HomeWindow from '#/views/home/main'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: HomeWindow })
