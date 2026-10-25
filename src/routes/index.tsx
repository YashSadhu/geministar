import { createFileRoute, redirect } from "@tanstack/react-router";

// The app itself is the original single-file build served from /app.html
// (all logic kept as-is). "/" redirects there.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ href: "/app.html" });
  },
});
