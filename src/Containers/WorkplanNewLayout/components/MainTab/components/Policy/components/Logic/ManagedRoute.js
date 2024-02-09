import { Box } from "@mui/system";
import React from "react";
import CollapseList from "./CollapseList";
import { translate } from "@/helpers/common";
import { SingleRoute } from "./SingleRoute";

export const ManagedRoute = ({
  enableTab,
  handleReset,
  handleSetTab,
  setParentSelected,
  parentSelected,
  setEnableTab,
}) => {
  const [addRoute, setAddRoute] = React.useState("list");
  const [addRouteStatus, setAddRouteStatus] = React.useState("choose");

  return (
    <Box>
      <CollapseList
        displaySelectedValue
        selectedData={[]}
        handleAddData={(data) => {}}
        handleRemoveData={(data) => {}}
        enableTab={enableTab}
        handleReset={handleReset}
        title={translate("Managed Route")}
        handleSetTab={handleSetTab}
        activeTab={"Managed Route"}
        handleAddParentData={() => {
          setParentSelected([...parentSelected, "Managed Route"]);
        }}
        handleRemoveParentData={() => {
          setParentSelected((prev) =>
            prev.filter((el) => el !== "Managed Route")
          );
        }}
        parentSelected={parentSelected.includes("Managed Route")}
        showSelected={true}
        disableMainTab={true}
        customValue={true}
        setAddRoute={setAddRoute}
        addRoute={addRoute}
        setAddRouteStatus={setAddRouteStatus}
        noOverflow
      >
        <SingleRoute />
      </CollapseList>
    </Box>
  );
};
