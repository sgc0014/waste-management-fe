import React from "react";
import { Outlet } from "react-router-dom";
import { SideBar } from "../../Components";

const LayoutContainer = () => {
  return (
    <>
      <SideBar />
      <Outlet />
    </>
  );
};

export default LayoutContainer;
