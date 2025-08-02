import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./routeTree";
import DashBoardPage from "../pages/DashBoardPage.jsx";
import { checkAuth } from "../utils/helper.js";

export const dashBoard = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: DashBoardPage,
  beforeLoad:checkAuth,
});
