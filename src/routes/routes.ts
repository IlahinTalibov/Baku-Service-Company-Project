import { RouteObject } from "react-router-dom";
import Home from "../pages/home/Home";
import MainRoot from "../components/roots/main-root/MainRoot";
import About from "../pages/about/About";

const ROUTES: RouteObject[] = [
  {
    path: "/",
    element: MainRoot(),
    children: [
      {
        path: "",
        element: Home(),
      },
      {
        path: "/about",
        element: About(),
      },
    ],
  },
];

export default ROUTES;
