import { Typography as MuiTypography, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ResetButton from "../../ResetButton";
import CollapseList from "./CollapseList";
import { translate } from "../../../../../../../helpers/common";
import { setAllFilter } from "../../../../../../../Redux/Action/interactiveMapAction";

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 500,
  lineHeight: "18px",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));
const SourceComponent = ({
  selectedVechile,
  setSelectedVechile,
  stateDashboardType,
  setStateDashboardType,
  setSelectedContainer,
  stateSelectedContainer,
  stateVehicleGroup,
  setStateVehicleGroup,
  stateContainerGroup,
  setStateContainerGroup,
  stateContainerSite,
  setStateContainerSite,
  stateContainerMonitoring,
  setStateContainerMonitoring,
}) => {
  const dispatch = useDispatch();
  const {
    vechiles,
    containers,
    containerGroupOptions,

    containerMonitoringOptions,
    containerSiteOptions,
  } = useSelector((state) => state.mapReducer);
  const { Sites } = useSelector((state) => state.siteReducer);


  console.log(
    "ccc",
    containerGroupOptions,

    containerMonitoringOptions,
    containerSiteOptions
  );

  const [enableTab, setEnableTab] = useState(null);

  const handleAddVechile = (vechile, type = "vehicle") => {
    if (type === "vehicle") {
      setSelectedVechile([...selectedVechile, vechile]);
    } else if (type === "container") {
      setSelectedContainer([...stateSelectedContainer, vechile]);
    } else if (type === "containerMonitoring") {
      setStateContainerMonitoring([...stateContainerMonitoring, vechile]);
    } else if (type === "containerSite") {
      setStateContainerSite([...stateContainerSite, vechile]);
    } else {
      setStateContainerGroup([...stateContainerGroup, vechile]);
    }
  };
  const handleRemoveVechile = (vechile, type = "vehicle") => {
    if (type === "vehicle") {
      setSelectedVechile(selectedVechile.filter((el) => el !== vechile));
    } else if (type === "container") {
      setSelectedContainer(
        stateSelectedContainer.filter((el) => el !== vechile)
      );
    }else if(type==="containerMonitoring"){
      setStateContainerMonitoring(stateContainerMonitoring.filter((el)=>el !==vechile))
    } else if (type ==="containerSite"){
      setStateContainerSite(stateContainerSite.filter(el=>el !==vechile))
    } else {
      setStateContainerGroup(
        stateContainerGroup.filter((el) => el !== vechile)
      );
    }
  };
  const handleSetTab = (value) => {
    setEnableTab(value);
  };
  const handleReset = () => {
    setSelectedVechile([]);
  };
  const handleAddParentData = (type) => {
    setStateDashboardType(type);
  };

  const handleSelectAll = (type) => {
    if (
      type === "container" &&
      stateSelectedContainer.length !== containers.length
    ) {
      setSelectedContainer(containers.map((el) => el?.name ?? el));

      dispatch(
        setAllFilter({
          selectedContainers: containers.map((el) => el?.name ?? el),
        })
      );
    } else {
      setSelectedContainer([]);
    }
  };

  return (
    <Box>
      <CollapseList
        selectedData={stateContainerMonitoring}
        handleAddData={(data) => handleAddVechile(data, "containerMonitoring")}
        handleRemoveData={(data) =>
          handleRemoveVechile(data, "containerMonitoring")
        }
        enableTab={enableTab}
        handleReset={handleReset}
        title={translate("Containers Monitoring")}
        handleSetTab={handleSetTab}
        data={containerMonitoringOptions}
        handleAddParentData={() => {
          handleAddParentData("containerMonitoring");
        }}
        parentSelected={stateDashboardType === "containerMonitoring"}
        activeTab={"containerMonitoring"}
      />
      <CollapseList
        selectedData={stateContainerGroup}
        handleAddData={(data) => handleAddVechile(data, "containerGroup")}
        handleRemoveData={(data) => handleRemoveVechile(data, "containerGroup")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={translate("Containers Group")}
        handleSetTab={handleSetTab}
        data={containerGroupOptions}
        handleAddParentData={() => {
          handleAddParentData("containerGroup");
        }}
        parentSelected={stateDashboardType === "containerGroup"}
        activeTab={"containerGroup"}
      />
      <CollapseList
        selectedData={stateContainerSite}
        handleAddData={(data) => handleAddVechile(data, "containerSite")}
        handleRemoveData={(data) => handleRemoveVechile(data, "containerSite")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={translate("Container Site")}
        handleSetTab={handleSetTab}
        data={Sites}
        handleAddParentData={() => {
          handleAddParentData("containerSite");
        }}
        parentSelected={stateDashboardType === "containerSite"}
        activeTab={"containerSite"}
      />

      <ResetButton handleReset={handleReset} />
    </Box>
  );
};

export default SourceComponent;
