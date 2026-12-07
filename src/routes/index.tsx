import { createFileRoute } from "@tanstack/react-router";
import { TenkoshiApp } from "@/components/TenkoshiApp";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <TenkoshiApp />;
}
