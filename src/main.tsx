import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet, type RouteObject } from "react-router";
import { PageMetadata } from "./app/components/PageMetadata";
import App from "./app/App.tsx";
import { I18nProvider } from "./i18n/I18nProvider";
import "./styles/index.css";

// Homepage stays in the main bundle; other pages load on demand.
const page = (load: () => Promise<{ Component: ComponentType }>) => async () => load();

const pages: RouteObject[] = [
  { index: true, element: <App /> },
  { path: "features", lazy: page(() => import("./app/pages/FeaturesPage").then((m) => ({ Component: m.FeaturesPage }))) },
  { path: "how-it-works", lazy: page(() => import("./app/pages/HowItWorksPage").then((m) => ({ Component: m.HowItWorksPage }))) },
  { path: "security", lazy: page(() => import("./app/pages/SecurityPage").then((m) => ({ Component: m.SecurityPage }))) },
  { path: "use-cases", lazy: page(() => import("./app/pages/UseCasesPage").then((m) => ({ Component: m.UseCasesPage }))) },
  { path: "about", lazy: page(() => import("./app/pages/AboutPage").then((m) => ({ Component: m.AboutPage }))) },
  { path: "pricing", lazy: page(() => import("./app/pages/PricingPage").then((m) => ({ Component: m.PricingPage }))) },
  { path: "universities", lazy: page(() => import("./app/pages/UniversitiesPage").then((m) => ({ Component: m.UniversitiesPage }))) },
  { path: "universities/:slug", lazy: page(() => import("./app/pages/UniversityPage").then((m) => ({ Component: m.UniversityPage }))) },
  { path: "thank-you", lazy: page(() => import("./app/pages/ThankYouPage").then((m) => ({ Component: m.ThankYouPage }))) },
  { path: "*", lazy: page(() => import("./app/pages/NotFoundPage").then((m) => ({ Component: m.NotFoundPage }))) },
];

const router = createBrowserRouter([
  {
    element: <I18nProvider><PageMetadata /><Outlet /></I18nProvider>,
    // Shown only while a lazily loaded page is fetched on first visit.
    hydrateFallbackElement: <div style={{ minHeight: "100vh", background: "#FFFFFF" }} aria-hidden="true" />,
    children: [
      { path: "/", children: pages },
      { path: "/fr", children: pages },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
