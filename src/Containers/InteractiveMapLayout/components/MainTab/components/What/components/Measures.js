import { Box } from "@mui/system";
import React from "react";

import ResetButton from "../../ResetButton";
import { AltListItem } from "./ListItem";

const MeasuresComponent = ({
  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy,
  stateDashboardType,
}) => {
  const handleAddFilterType = (value) => {
    setStateGroupBy(value);
  };
  const handleReset = () => {
    setStateGroupBy({ name: "Vehicle", value: "plate" });
  };

  return (
    <Box maxHeight={"320px"} overflow={"auto"} pr={"12px"}>
      <Box>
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
      </Box>

      <ResetButton handleReset={handleReset} />
    </Box>
  );
};

export default MeasuresComponent;
