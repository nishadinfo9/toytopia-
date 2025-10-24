import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
// import { ToastContainer } from "react-toastify";

const Layout = () => {
  return (
    <>
      {/* <ToastContainer autoClose={3000} /> */}
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
