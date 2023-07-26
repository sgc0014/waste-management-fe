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
} from "../../../../../../../Redux/Action/filterAction";
import { useLocation } from "react-router-dom";

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));

const ClassesComponent = ({
  stateSelectedMeasure,
  setSelectedMeasure,
  stateDashboardType,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
}) => {
  const filterState = useSelector((state) => state.filterReducer);
  const {
    filterControl: {
      binPosition,
      binSize,
      binColor,
      binCapacity,
      fullness,
      status,
      size,
      type,
    },
    measureOptions,
    interactiveClassOptions,
    containerMeasureOptions,
    capacityOptions,
    binColorOptions,
    binSizeOptions,
    binPositionOptions,
    liftStatusOptions,
    fullnessOptions,
    statusOptions,
    typeOptions,
    sizeOptions,

    liftTypeOptions,
    containerWeightOptions,
    containerCapacityOptions,
    containerTypeOptions,
    containerStatusOptions,
    containerCapacity,
    containerWeight,
    containerType,
    containerStatus,
    containerCollectedOptions,
    serialsList,
    vehicleOptions,
    driverOptions,
    selectedVehicleClass,
    selectedDriverClass,
  } = filterState;

  const location = useLocation();
  console.log("SERIALS==========>", serialsList, liftTypeOptions);
  console.log("listoptions=======>", liftStatusOptions);

  const dispatch = useDispatch();
  const checkifAlreadyExists = (value) => {
    console.log(
      "tempcheck",
      value,
      stateSelectedMeasure,
      stateSelectedContainerMeasures
    );
    return stateDashboardType === "truck"
      ? stateSelectedMeasure.includes(value)
      : stateSelectedContainerMeasures.includes(value);
  };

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
    stateDashboardType === "truck"
      ? setSelectedMeasure([...stateSelectedMeasure, option?.value])
      : setStateSelectedContainerMeasures([
        ...stateSelectedContainerMeasures,
        option?.value,
      ]);
  };

  const handleRemoveParentData = (option) => {
    console.log("optionss=>", option);
    dispatch(
      setFilterControl({
        [option?.filterName]: false,
      })
    );
    stateDashboardType === "truck"
      ? setSelectedMeasure(
        stateSelectedMeasure?.filter((value) => value !== option?.value)
      )
      : setStateSelectedContainerMeasures(
        stateSelectedContainerMeasures?.filter(
          (value) => value !== option?.value
        )
      );
  };

  console.log("MEASURE OPTIONS", measureOptions);
  const newOptions = measureOptions?.map((el) => {
    if (el?.name?.toLowerCase().includes("capacity")) {
      return {
        ...el,
        options: capacityOptions,
        filterName: "binCapacity",
        filterValue: binCapacity,
        showOnlyName: "selectedCapacityOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("position")) {
      return {
        ...el,
        options: binPositionOptions,
        filterName: "binPosition",
        filterValue: binPosition,
        showOnlyName: "selectBinPositionOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("size")) {
      return {
        ...el,
        options: binSizeOptions,
        filterName: "binSize",
        filterValue: binSize,
        showOnlyName: "selectBinSizeOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("color")) {
      return {
        ...el,
        options: binColorOptions,
        filterName: "binColor",
        filterValue: binColor,
        showOnlyName: "selectBinColorOptions",
      };
    }
    return el;
  });

  const newOptions1 = containerMeasureOptions?.map((el) => {
    if (el?.name?.toLowerCase().includes("capacity")) {
      return {
        ...el,
        options: containerCapacityOptions,
        filterName: "containerCapacity",
        filterValue: containerCapacity,
        showOnlyName: "selectedContainerCapacityOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("weight")) {
      return {
        ...el,
        options: containerWeightOptions,
        filterName: "containerWeight",
        filterValue: containerWeight,
        showOnlyName: "selectContainerWeightOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("type")) {
      return {
        ...el,
        options: containerTypeOptions,
        filterName: "containerType",
        filterValue: containerType,
        showOnlyName: "selectContainerTypeOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("status")) {
      return {
        ...el,
        options: containerStatusOptions,
        filterName: "containerStatus",
        filterValue: containerStatus,
        showOnlyName: "selectContainerStatusOptions",
        singleSelect: true,
      };
    }
    return el;
  });

  const newOptions2 = interactiveClassOptions?.map((el) => {
    if (el?.name.toLowerCase().includes("fullness")) {
      return {
        ...el,
        options: fullnessOptions,
        filterName: "Fullness",
        filterValue: fullness,
        showOnlyName: "selectFullnessOptions",
      };
    }
    if (el?.name.toLowerCase().includes("status")) {
      return {
        ...el,
        options: statusOptions,
        filterName: "Status",
        filterValue: status,
        showOnlyName: "selectStatusOptions",
      };
    }
    if (el?.name.toLowerCase().includes("size")) {
      return {
        ...el,
        options: sizeOptions,
        filterName: "Size",
        filterValue: size,
        showOnlyName: "selectSizeOptions",
      };
    }
    if (el?.name.toLowerCase().includes("type")) {
      return {
        ...el,
        options: typeOptions,
        filterName: "Type",
        filterValue: type,
        showOnlyName: "selectTypeOptions",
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
    setSelectedMeasure([
      "Home_Waste_Bin_Position",
      "Home_Waste_Bin_Capacity",
      "Home_Waste_Bin_Color",
      "Home_Waste_Bin_Size",
    ]);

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
  console.log("stateDashboardType==>", stateDashboardType);
  return (
    <Box>
      {stateDashboardType === "truck" ? (
        <Box display={"flex"} flexDirection={"column"}>
          {newOptions.map((option, index) => (
            <>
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
              {console.log(
                "filterState[option?.showOnlyName]",
                filterState[option?.showOnlyName]
              )}
            </>
          ))}
          <CollapseList
            displaySelectedValue
            selectedData={filterState["selectLiftStatusOptions"]}
            handleAddData={(data) =>
              handleAddVechile(data, "selectLiftStatusOptions")
            }
            handleRemoveData={(data) =>
              handleRemoveVechile(data, "selectLiftStatusOptions")
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Lift Status"}
            handleSetTab={handleSetTab}
            data={liftStatusOptions}
            activeTab={"Lift Status"}
            handleAddParentData={() => { }}
            handleRemoveParentData={() => { }}
            parentSelected={true}
            showSelected={true}
            disableMainTab={true}
          />
          <CollapseList
            displaySelectedValue
            selectedData={filterState["selectLiftTypeOptions"]}
            handleAddData={(data) =>
              handleAddVechile(data, "selectLiftTypeOptions", true)
            }
            handleRemoveData={(data) =>
              handleRemoveVechile(data, "selectLiftTypeOptions")
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Lift Type"}
            handleSetTab={handleSetTab}
            data={liftTypeOptions}
            activeTab={"Lift Type"}
            handleAddParentData={() => { }}
            handleRemoveParentData={() => { }}
            parentSelected={true}
            showSelected={true}
            disableMainTab={true}
            singleSelect={true}
          />
        </Box>
      ) : stateDashboardType === "input3" ? (
        <Box display={"flex"} flexDirection={"column"}>
          {newOptions.map((option, index) => (
            <>
              {!(option.name === "Position" || option.name === "Capacity") && (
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
              )}
            </>
          ))}
          <CollapseList
            displaySelectedValue
            selectedData={filterState["selectLiftStatusOptions"]}
            handleAddData={(data) =>
              handleAddVechile(data, "selectLiftStatusOptions")
            }
            handleRemoveData={(data) =>
              handleRemoveVechile(data, "selectLiftStatusOptions")
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Lift Status"}
            handleSetTab={handleSetTab}
            data={containerCollectedOptions}
            activeTab={"Lift Status"}
            handleAddParentData={() => { }}
            handleRemoveParentData={() => { }}
            parentSelected={true}
            showSelected={true}
            disableMainTab={true}
          />
          <CollapseList
            displaySelectedValue
            selectedData={filterState["selectLiftTypeOptions"]}
            handleAddData={(data) =>
              handleAddVechile(data, "selectLiftTypeOptions", true)
            }
            handleRemoveData={(data) =>
              handleRemoveVechile(data, "selectLiftTypeOptions")
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Lift Type"}
            handleSetTab={handleSetTab}
            data={liftTypeOptions}
            activeTab={"Lift Type"}
            handleAddParentData={() => { }}
            handleRemoveParentData={() => { }}
            parentSelected={true}
            showSelected={true}
            disableMainTab={true}
            singleSelect={true}
          />
          <CollapseList
            displaySelectedValue
            selectedData={filterState["selectSerial"]}
            handleAddData={(data) => handleAddVechile(data, "selectSerial")}
            handleRemoveData={(data) =>
              handleRemoveVechile(data, "selectSerial")
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={"Serial"}
            handleSetTab={handleSetTab}
            data={serialsList}
            activeTab={"Serial"}
            handleAddParentData={() => { }}
            handleRemoveParentData={() => { }}
            parentSelected={true}
            showSelected={true}
            disableMainTab={true}
            singleSelect={true}
          />
        </Box>
      ) : (
        <Box display={"flex"} flexDirection={"column"}>
          <CollapseList
            displaySelectedValue
            selectedData={selectedDriverClass}
            handleAddData={(data) =>
              handleAddVechile(data, 'selectedDriverClass')
            }
            handleRemoveData={(data) =>
              handleRemoveVechile(data, 'selectedDriverClass')
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={'Driver'}
            handleSetTab={handleSetTab}
            data={driverOptions}
            activeTab={'Driver'}
            handleAddParentData={() => { setEnableTab('Driver') }}
            handleRemoveParentData={() => { }}
            parentSelected={!!selectedDriverClass.length}
            showSelected={true}
            customValue={true}
          />
          <CollapseList
            displaySelectedValue
            selectedData={selectedVehicleClass}
            handleAddData={(data) =>
              handleAddVechile(data, 'selectedVehicleClass')
            }
            handleRemoveData={(data) =>
              handleRemoveVechile(data, 'selectedVehicleClass')
            }
            enableTab={enableTab}
            handleReset={handleReset}
            title={'Vehicle'}
            handleSetTab={handleSetTab}
            data={vehicleOptions}
            activeTab={'Vehicle'}
            handleAddParentData={() => { setEnableTab('Vehicle') }}
            handleRemoveParentData={() => { }}
            parentSelected={!!selectedVehicleClass.length}
            showSelected={true}
            customValue={true}
          />
          {newOptions1.map((option, index) => (
            <CollapseList
              key={index}
              displaySelectedValue
              selectedData={filterState[option?.showOnlyName]}
              handleAddData={(data) =>
                handleAddVechile(
                  data,
                  option?.showOnlyName,
                  option?.singleSelect ?? false
                )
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
            />
          ))}
        </Box>
      )}
      <ResetButton handleReset={handleReset} />
    </Box>
  );
};
export default ClassesComponent;
