import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRouter from "../Protected/ProtectedRouter";
import Home from "../pages/Home";
import Layout from "../Layout/Layout";
import Notfound from "../pages/Notfound";
import ForgotPassword from "../pages/ForgotPassword";
import Profile from "../pages/Profile";
import ToyDetails from "../pages/ToyDetails";
import { ToastContainer } from "react-toastify";

const AppRouter = () => {
  const router = createBrowserRouter([
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
    { path: "/forgot-password", element: <ForgotPassword /> },
    { path: "/*", element: <Notfound /> },
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          path: "/",
          loader: () => fetch("/toy.json"),
          element: <Home />,
        },
        {
          index: true,
          path: "/profile",
          element: (
            <ProtectedRouter>
              <Profile />
            </ProtectedRouter>
          ),
        },
        {
          index: true,
          path: "/product/:id",
          loader: () => fetch("/toy.json"),
          element: (
            <ProtectedRouter>
              <ToyDetails />
            </ProtectedRouter>
          ),
        },
      ],
    },
  ]);

  return (
    <>
      <ToastContainer autoClose={3000} />,
      <RouterProvider router={router}></RouterProvider>
    </>
  );
};

export default AppRouter;
