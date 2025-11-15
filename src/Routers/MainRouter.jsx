import React from "react";
import {Outlet } from "react-router";
import Header from "../Pages/Header."; // <-- Pay attention here
import Footer from "../Pages/Footer"; // <-- Pay attention here


const MainRouter = () => {
  return (
    <div>
      <Header></Header>
      <div className="min-h-screen">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default MainRouter;