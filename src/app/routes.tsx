import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Champions } from "./components/Champions";
import { ChampionDetail } from "./components/ChampionDetail";
import { Stats } from "./components/Stats";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "champions",
        Component: Champions,
      },
      {
        path: "champions/:id",
        Component: ChampionDetail,
      },
      {
        path: "stats",
        Component: Stats,
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
]);
