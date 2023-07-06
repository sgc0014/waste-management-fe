import React from "react";
import { useSelector } from "react-redux";
import ContainerReport from "./components/Container/containerReport";
import TruckReport from "./components/truckReport";
import Input3Report from "./components/input3Report";

function Report() {
  const { dashboardType } = useSelector((state) => state.filterReducer);
  console.log("dashboardType", dashboardType);

  const language = localStorage.getItem('language') ?? 'en'

  return (
    <div dir={language.includes('he') ? 'rtl' : 'ltl'} >

      {dashboardType === "truck" ? (
        <TruckReport />
      ) : dashboardType === "input3" ? (
        <Input3Report />
      ) : (
        <ContainerReport />
      )}
    </div>
  );
}

export default Report;
