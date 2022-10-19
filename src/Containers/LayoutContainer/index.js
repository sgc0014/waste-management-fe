import React from "react";
import { Header, SideBar } from "../../Components";

const LayoutContainer = (props) => {
  const { children } = props;
  return (
    <>
      {/* <Header /> */}
      <SideBar />
      {/* {children} */}
    </>
  );
};

export default LayoutContainer;
