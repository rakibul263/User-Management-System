import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayouts from "./layouts/MainLayouts.jsx";
import Home from "./components/Home.jsx";
import AddUser from "./components/AddUser.jsx";
import EditUser from "./components/EditUser.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    children: [
      {
        index: true,
        loader: () =>
          fetch("https://user-management-server-eight-iota.vercel.app/users"),
        Component: Home,
      },
      {
        path: "addUser",
        Component: AddUser,
      },
      {
        path: "editUser/:id",
        loader: ({ params }) =>
          fetch(
            `https://user-management-server-eight-iota.vercel.app/users/${params.id}`
          ),
        Component: EditUser,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
