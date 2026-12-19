import type { RouteObject } from "react-router";
import { Privacy } from "./pages/Privacy";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Products } from "./pages/Products";
import { ProductDetail } from "./pages/ProductDetail";
import { Production } from "./pages/Production";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";
import { Articles } from "./pages/Articles";
import { Article } from "./pages/Article";

const pages: RouteObject[] = [
  { index: true, Component: Home },
  { path: "about", Component: About },
  { path: "products", Component: Products },
  { path: "products/:id", Component: ProductDetail },
  { path: "production", Component: Production },
  { path: "contact", Component: Contact },
  { path: "articles", Component: Articles },
  { path: "articles/:slug", Component: Article },
  { path: "privacy", Component: Privacy },
  { path: "*", Component: NotFound },
];

// English at the root, Indonesian under /id with the same pages.
export const routes: RouteObject[] = [
  { path: "/id", Component: Root, children: pages },
  { path: "/", Component: Root, children: pages },
];

/** Language-neutral paths of every page, used for prerendering and the sitemap. */
export const pagePaths = ["/", "/about", "/products", "/production", "/contact", "/articles", "/privacy"];
