import { Box } from "@mui/system";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ResetButton from "../../ResetButton";
import { AltListItem, ListItem } from "./ListItem";
import {
  setFilter,
  setFilterControl,
  setAllFilter,
} from "../../../../../../../Redux/Action/filterAction";
import { useLocation } from "react-router-dom";
import CollapseList from "./CollapseList";

const MeasuresComponent = ({
  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy,
  stateDashboardType,
}) => {

  const filterState = useSelector((state) => state.filterReducer);

  const {
    filterControl: {
      totalLifts,
      totalBins,
      binPosition,
      binSize,
      binColor,
      binCapacity,
    },
    filterBy,
    group_by,
    containerFilterBy,
    input3FilterBy,
    vehicleOptions,
    driverOptions,
    selectedVechile,
    selectedDriverClass,
    truckWeightFilterBy
  } = useSelector((state) => state.filterReducer);

  const dispatch = useDispatch();
  // setFilterControl
  const measureOptions = [
    {
      name: "totalLifts",
      value: totalLifts,
      label: "Total Lifts",
    },
    {
      name: "totalBins",
      value: totalBins,
      label: stateDashboardType === 'truck' ? "Total Bins" : "Total Containers",
    },
  ];

  const handleAddFilterType = (value) => {
    setStateGroupBy(value);
  };
  const handleReset = () => {
    setStateGroupBy(
      { name: 'City', value: 'city' },
    );
    dispatch(
      setFilterControl({
        totalLifts: true,
        totalBins: true,
      })
    );
  };
  const location = useLocation();
  const filterByList =
    stateDashboardType === "truck"
      ? filterBy
      : stateDashboardType === "input3" || stateDashboardType === "input4"
        ? input3FilterBy
        : stateDashboardType === "weightDisposal"
          ? truckWeightFilterBy
          : containerFilterBy;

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

  const [enableTab, setEnableTab] = useState(null);

  const handleSetTab = (value) => {
    console.log("enableTab", value);

    setEnableTab(value);
  };
  return (
    <Box maxHeight={"320px"} overflow={"auto"} pr={"12px"}>
      <Box>
        {stateDashboardType === 'container' &&
          <>
            <CollapseList
              displaySelectedValue
              selectedData={selectedDriverClass ? driverOptions.filter(el => selectedDriverClass?.includes(el?.id)).map(el => el?.name) : []}
              handleAddData={(data, wholeData) =>
                handleAddVechile(wholeData?.id, 'selectedDriverClass')
              }
              handleRemoveData={(data, wholeData) =>
                handleRemoveVechile(wholeData?.id, 'selectedDriverClass')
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
              selectedData={selectedVechile}
              handleAddData={(data) =>
                handleAddVechile(data, 'selectedVechile')
              }
              handleRemoveData={(data) =>
                handleRemoveVechile(data, 'selectedVechile')
              }
              enableTab={enableTab}
              handleReset={handleReset}
              title={'Vehicle'}
              handleSetTab={handleSetTab}
              data={vehicleOptions}
              activeTab={'Vehicle'}
              handleAddParentData={() => { setEnableTab('Vehicle') }}
              handleRemoveParentData={() => { }}
              parentSelected={!!selectedVechile.length}
              showSelected={true}
              customValue={true}
            />
          </>
        }
        {!enableTab && filterByList?.map((filter) => (
          <AltListItem
            selected={stateGroupBy}
            value={filter}
            handleAddFilterType={handleAddFilterType}
          />
        )
        )}
      </Box>

      {!enableTab && (stateDashboardType === 'truck' || stateDashboardType === 'input3') &&
        <Box display={'flex'}

          flexDirection={'column'}>
          {measureOptions.map(option => (
            <ListItem {...option} />
          ))}
        </Box>
      }
      <ResetButton handleReset={handleReset} />
    </Box>
  );
};

export default MeasuresComponent;
