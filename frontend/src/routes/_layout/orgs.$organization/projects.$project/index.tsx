import { createFileRoute, notFound } from "@tanstack/react-router";
import { match } from "ts-pattern";
import { NamespacesPage } from "@/app/namespaces-page";

export const Route = createFileRoute(
	"/_layout/orgs/$organization/projects/$project/",
)({
	component: match(__APP_TYPE__)
		.with("cloud", () => RouteComponent)
		.otherwise(() => () => {
			throw notFound();
		}),
});

function RouteComponent() {
	return <NamespacesPage from="/orgs/$organization/projects/$project" />;
}
