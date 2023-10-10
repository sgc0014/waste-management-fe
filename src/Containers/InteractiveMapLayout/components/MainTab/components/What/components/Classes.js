import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { IconButton, Typography as MuiTypography, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import DoneIcon from "@mui/icons-material/Done";
import ResetButton from "../../ResetButton";
import CollapseList from "./CollapseList";
import {
  setFilter,
  setFilterControl,
  setAllFilter,
} from "../../../../../../../Redux/Action/interactiveMapAction";
import { useLocation } from "react-router-dom";

const ClassesComponent = ({
  stateSelectedMeasure,
  setSelectedMeasure,
  stateDashboardType,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
}) => {
  const filterState = useSelector((state) => state.interactiveMapReducer);
  const { allContainerType } = useSelector((state) => state.containerReducer);
  const {
    filterControl: { fullness, status, type, size },

    classesOptions,
    fullnessOptions,
    statusOptions,
    typeOptions,
    sizeOptions,
  } = filterState;

  console.log("stateSelectedMeasure", stateSelectedMeasure);
  const dispatch = useDispatch();
  const checkifAlreadyExists = (value) => stateSelectedMeasure.includes(value);

  const [enableTab, setEnableTab] = useState(null);
  console.log("enableTab", enableTab);
  const handleAddVechile = (option, showOnlyName, single = false) => {
    if (!single) {
      dispatch(
        setFilter({
          name: showOnlyName,
          value: [...filterState[showOnlyName], option],
        })
      );
    } else {
      dispatch(
        setFilter({
          name: showOnlyName,
          value: [option],
        })
      );
    }
  };
  const handleRemoveVechile = (option, showOnlyName) => {
    dispatch(
      setFilter({
        name: showOnlyName,
        value: filterState[showOnlyName].filter((el) => el !== option),
      })
    );
  };
  const handleSetTab = (value) => {
    console.log("enableTab", value);

    setEnableTab(value);
  };

  const handleAddParentData = (option) => {
    console.log(option);
    dispatch(
      setFilterControl({
        [option?.filterName]: true,
      })
    );
    setSelectedMeasure([...stateSelectedMeasure, option?.value]);
  };

  const handleRemoveParentData = (option) => {
    dispatch(
      setAllFilter({
        [option?.filterName]: false,
      })
    );
    setSelectedMeasure(
      stateSelectedMeasure?.filter((value) => value !== option?.value)
    );
  };

  const newOptions = classesOptions?.map((el) => {
    if (el?.name?.toLowerCase().includes("fullness")) {
      return {
        ...el,
        options: fullnessOptions,
        filterName: "fullness",
        filterValue: fullness,
        showOnlyName: "selectedFullnessOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("status")) {
      return {
        ...el,
        options: statusOptions,
        filterName: "status",
        filterValue: status,
        showOnlyName: "selectedStatusOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("type")) {
      return {
        ...el,
        options: allContainerType?.results ? allContainerType?.results : [],
        filterName: "type",
        filterValue: type,
        showOnlyName: "selectedTypeOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("size")) {
      return {
        ...el,
        options: sizeOptions,
        filterName: "size",
        filterValue: size,
        showOnlyName: "selectedSizeOptions",
      };
    }
    return el;
  });

  const handleReset = () => {
    let finalFilterControl = {};
    let filterFinalControl = {};
    newOptions.forEach((option) => {
      finalFilterControl = {
        ...finalFilterControl,
        [option?.filterName]: true,
      };
      filterFinalControl = {
        ...filterFinalControl,
        [option?.showOnlyName]: [],
      };
    });

    setSelectedMeasure(["Fullness", "Status", "Type", "Size"]);

    dispatch(
      setFilterControl({
        ...finalFilterControl,
      })
    );
    dispatch(
      setAllFilter({
        ...filterFinalControl,
      })
    );
  };

  console.log("STATE SELECTEDMEASURE", stateSelectedMeasure);
  return (
    <Box>
      <Box display={"flex"} flexDirection={"column"}>
        {newOptions?.map((option, index) => (
          <CollapseList
            key={index}
            displaySelectedValue
            selectedData={filterState[option?.showOnlyName]}
            handleAddData={(data) =>
              handleAddVechile(data, option?.showOnlyName)
            }
            handleRemoveData={(data) =>
              handleRemoveVechile(data, option?.showOnlyName)
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={option?.name}
            handleSetTab={handleSetTab}
            data={option?.options}
            activeTab={option?.name}
            handleAddParentData={() => handleAddParentData(option)}
            handleRemoveParentData={() => handleRemoveParentData(option)}
            parentSelected={checkifAlreadyExists(option?.value)}
            showSelected={true}
            customValue={true}
          />
        ))}
      </Box>

      <ResetButton handleReset={handleReset} />
    </Box>
  );
};
export default ClassesComponent;
