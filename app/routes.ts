import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("personal", "routes/personal.tsx"),
  route("business", "routes/business.tsx"),
  route("about", "routes/about.tsx"),
  route("newsroom", "routes/newsroom.tsx"),
  route("contact", "routes/contact.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("terms", "routes/terms.tsx"),
] satisfies RouteConfig;