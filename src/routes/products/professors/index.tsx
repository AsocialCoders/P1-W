import LoaderPage from "#/layouts/loader";
import AmarikuyProfessorWindow from "#/views/products/professor/main";
import {createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute('/products/professors/')({
	component: AmarikuyProfessorWindow,
	pendingComponent: LoaderPage,
	pendingMs: 0
})
