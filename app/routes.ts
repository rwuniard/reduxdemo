import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { moviesRoutes } from "./routes/movies.routes";

export default [
  index("routes/home.tsx"),
  route("songs", "routes/songs.tsx"),
  ...moviesRoutes,
] satisfies RouteConfig;
