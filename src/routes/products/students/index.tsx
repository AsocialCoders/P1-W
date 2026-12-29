import LoaderPage from "#/layouts/loader";
import AmarikuyStudentWindow from "#/views/products/student/main";
import {createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute('/products/students/')({
	component: AmarikuyStudentWindow,
	pendingComponent: LoaderPage,
	pendingMs: 0
})
