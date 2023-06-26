import { Box } from "@mui/system";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

import ResetButton from "../../ResetButton";
import { AltListItem, ListItem } from "./ListItem";
import {
  setFilter,
  setFilterControl,
  setAllFilter,
} from "../../../../../../../Redux/Action/filterAction";
import { useLocation } from "react-router-dom";

const MeasuresComponent = ({
  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy,
  stateDashboardType,
}) => {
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
      label: "Total Bins",
    },
  ];

  const handleAddFilterType = (value) => {
    setStateGroupBy(value);
  };
  const handleReset = () => {
    setStateGroupBy({ name: "Vehicle", value: "plate" });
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
      : stateDashboardType === "input3"
      ? input3FilterBy
      : containerFilterBy;
  return (
    <Box maxHeight={"320px"} overflow={"auto"} pr={"12px"}>
      <Box>
        {location.pathname.includes("interactivemap") ? (
          <>
            <AltListItem
              selected={stateGroupBy}
              value={{ name: "Collected Reason", value: "collected_reason" }}
              handleAddFilterType={handleAddFilterType}
            />
            <AltListItem
              selected={stateGroupBy}
              value={{ name: "Total Collected", value: "total_collected" }}
              handleAddFilterType={handleAddFilterType}
            />
            <AltListItem
              selected={stateGroupBy}
              value={{
                name: "Total Unplanned Collected",
                value: "total_unplanned_collected",
              }}
              handleAddFilterType={handleAddFilterType}
            />
            <AltListItem
              selected={stateGroupBy}
              value={{
                name: "Total Not Collected",
                value: "total_not_collected",
              }}
              handleAddFilterType={handleAddFilterType}
            />
          </>
        ) : (
          filterByList?.map((filter) => (
            <AltListItem
              selected={stateGroupBy}
              value={filter}
              handleAddFilterType={handleAddFilterType}
            />
          ))
        )}
      </Box>

      {stateDashboardType === "truck" && (
        <Box display={"flex"} flexDirection={"column"}>
          {measureOptions.map((option) => (
            <ListItem {...option} />
          ))}
        </Box>
      )}
      <ResetButton handleReset={handleReset} />
    </Box>
  );
};

export default MeasuresComponent;
