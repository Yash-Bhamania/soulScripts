
import { createBrowserRouter, RouterProvider } from "react-router";
import NotFound from "../components/common/NotFound/NotFound";

import MainLayout from "../layouts/MainLayout";
import Home from "../features/home/Home";
import About from "../features/about/About";
import Books from "../features/books/Books";
import Articles from "../features/articles/Articles";
import ArticleDetails from "../features/articles/ArticleDetails/ArticleDetails";
import Contact from "../features/contact/Contact";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "books",
          element: <Books />,
        },
        {
          path: "articles",
          element: <Articles />,
        },
        {
          path: "articles/:slug",
          element: <ArticleDetails />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);

const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;
