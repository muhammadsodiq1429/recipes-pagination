import { lazy, memo } from "react";
import { useRoutes } from "react-router-dom";
const Home = lazy(() => import("./pages/home"));
const Shop = lazy(() => import("./pages/shop"));
const Layout = lazy(() => import("./pages/layout"));
import Palestine from "./components/palestine";

const App = () => {
  return (
    <div className="h-[500vh]">
      <Palestine />
      {useRoutes([
        {
          path: "/",
          element: <Layout />,
          children: [
            { index: true, element: <Home /> },
            { path: "shop", element: <Shop /> },
          ],
        },
      ])}
    </div>
  );
};

export default memo(App);
