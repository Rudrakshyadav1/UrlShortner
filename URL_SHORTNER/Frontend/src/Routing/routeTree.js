import { createRootRoute } from "@tanstack/react-router"
import RootLayout from '../RootLayout.jsx'
import { homepage } from './homepage.js'
import { dashBoard } from "./dashboard.js"
import { authRoute } from './authroute.js'
export const rootRoute = createRootRoute({
  component: RootLayout
})

export const routeTree = rootRoute.addChildren({
  homepage,
  authRoute,
  dashBoard
})
