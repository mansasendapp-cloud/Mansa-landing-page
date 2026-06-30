import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { Suspense } from "react";

import type { Route } from "./+types/root";
import "./app.css";
import SitePreloader from "~/components/layout/SitePreloader";
import "./lib/i18n"; // <--- ADD THIS LINE (Import i18n)

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="font-sans antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <SitePreloader />
      {/* Wrap Outlet in Suspense so translations load properly */}
      <Suspense fallback={<div className="h-screen flex items-center justify-center text-[#1c75bc] font-bold">Loading...</div>}>
        <Outlet />
      </Suspense>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#03060d] text-white">
      <div className="text-center p-8">
        <h1 className="text-6xl font-extrabold text-[#1c75bc] mb-4">{message}</h1>
        <p className="text-gray-400 mb-6">{details}</p>
        {stack && (
          <pre className="text-left w-full max-w-2xl p-4 bg-white/5 rounded-xl overflow-x-auto text-xs text-gray-400">
            <code>{stack}</code>
          </pre>
        )}
        <a href="/" className="ms-btn-primary mt-6 inline-flex">Go Home</a>
      </div>
    </main>
  );
}