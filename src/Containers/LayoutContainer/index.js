import React from "react";
import { SideBar } from "../../Components";
import styles from "./layout.module.css";
import Loader from "./loader";

const LayoutContainer = ({ children }) => {
  return (
    <div className={styles.layout_root}>
      <SideBar />
      {children}
    </div>
  );
};

export default LayoutContainer;
