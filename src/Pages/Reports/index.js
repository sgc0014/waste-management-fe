import React from "react";
import { useSelector } from "react-redux";
import ContainerReport from "./components/Container/containerReport";
import TruckReport from "./components/TruckBin";
import Input3Report from "./components/InputReport/";
import Weight from "./components/Weight";
import Input4Report from "./components/Input4Report";

function Report() {
  const { dashboardType } = useSelector((state) => state.filterReducer);
  console.log("dashboardType", dashboardType);

  return (
    <div>
      {dashboardType === "truck" ? (
        <TruckReport />
      ) : dashboardType === "weightDisposal" ? (
        <Weight />
      ) : dashboardType === "input4" ? (
        <Input4Report />
      ) : dashboardType === "input3" ? (
        <Input3Report />
      ) : (
        <ContainerReport />
      )}
    </div>
  );
}

export default Report;
