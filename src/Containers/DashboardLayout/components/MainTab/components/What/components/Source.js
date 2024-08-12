import { Typography as MuiTypography, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ResetButton from "../../ResetButton";
import CollapseList from "./CollapseList";
import { setAllFilter } from "../../../../../../../Redux/Action/filterAction";
import { useTranslation } from "react-i18next";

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
}) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { vechiles, containers, containerGroupOptions, inputVechiles } =
    useSelector((state) => state.filterReducer);

  const [enableTab, setEnableTab] = useState(null);

  const handleAddVechile = (vechile, type = "vehicle") => {
    if (type === "vehicle") {
      setSelectedVechile([...selectedVechile, vechile]);
    } else if (type === "container") {
      setSelectedContainer([...stateSelectedContainer, vechile]);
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
        selectedData={selectedVechile}
        handleAddData={(data) => handleAddVechile(data, "vehicle")}
        handleRemoveData={(data) => handleRemoveVechile(data, "vehicle")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"BIN Lifter Truck"}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => {
          handleAddParentData("truck");
        }}
        parentSelected={stateDashboardType === "truck"}
        activeTab={"vehicle"}
      />

      <CollapseList
        selectedData={selectedVechile}
        handleAddData={(data) => handleAddVechile(data, "vehicle")}
        handleRemoveData={(data) => handleRemoveVechile(data, "vehicle")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"Container Disposal Truck"}
        handleSetTab={handleSetTab}
        data={inputVechiles}
        handleAddParentData={() => {
          handleAddParentData("input3");
        }}
        parentSelected={stateDashboardType === "input3"}
        activeTab={"input3"}
      />
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={(data) => handleAddVechile(data, "vehicle")}
        handleRemoveData={(data) => handleRemoveVechile(data, "vehicle")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"Container Disposal Truck"}
        handleSetTab={handleSetTab}
        data={inputVechiles}
        handleAddParentData={() => {
          handleAddParentData("input4");
        }}
        parentSelected={stateDashboardType === "input4"}
        activeTab={"input4"}
      />
      <CollapseList
        selectedData={stateSelectedContainer}
        handleAddData={(data) => handleAddVechile(data, "container")}
        handleRemoveData={(data) => handleRemoveVechile(data, "container")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"Containers"}
        handleSetTab={handleSetTab}
        data={containers}
        handleAddParentData={() => {
          handleAddParentData("container");
        }}
        parentSelected={stateDashboardType === "container"}
        activeTab={"container"}
        handleSelectAll={() => handleSelectAll("container")}
      />{" "}
      <CollapseList
        selectedData={stateContainerGroup}
        handleAddData={(data) => handleAddVechile(data, "containerGroup")}
        handleRemoveData={(data) => handleRemoveVechile(data, "containerGroup")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={"Containers Group"}
        handleSetTab={handleSetTab}
        data={containerGroupOptions}
        handleAddParentData={() => {
          handleAddParentData("containerGroup");
        }}
        parentSelected={stateDashboardType === "containerGroup"}
        activeTab={"containerGroup"}
      />{" "}
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={(data) => handleAddVechile(data, "vehicle")}
        handleRemoveData={(data) => handleRemoveVechile(data, "vehicle")}
        enableTab={enableTab}
        handleReset={handleReset}
        title={translate("Truck Weight")}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => {
          handleAddParentData("weightDisposal");
        }}
        parentSelected={stateDashboardType === "weightDisposal"}
        activeTab={"weightDisposal"}
      />

      <ResetButton handleReset={handleReset} />
    </Box>
  );
};

export default SourceComponent;
