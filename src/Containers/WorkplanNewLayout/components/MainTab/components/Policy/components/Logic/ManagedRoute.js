import { fetchWorkplanRoutesSave } from "@/Redux/Action/workplanAction";
import { Box } from "@mui/system";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CollapseList from "./CollapseList";
import { SingleRoute } from "./SingleRoute";
import { getAllLocationWithLimitedData } from "@/Redux/Action/locationAction";
import _ from 'lodash'
import { useTranslation } from "react-i18next";


export const ManagedRoute = ({
  enableTab,
  handleReset,
  handleSetTab,
  setParentSelected,
  parentSelected,
  setEnableTab,
}) => {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch()
  const { managedRoute } = useSelector((state) => state.workplanReducer);

  const [addRoute, setAddRoute] = React.useState("list");
  const [addRouteStatus, setAddRouteStatus] = React.useState("choose");
  const [routeList, setRouteList] = React.useState([]);
  console.log("routeList", routeList);
  const { Locations } = useSelector((state) => state.locationReducer);



  useEffect(() => {
   if(_.isEmpty(Locations)){
    dispatch(getAllLocationWithLimitedData())
   }
  }, [])

  useEffect(() => {
    setRouteList(managedRoute);
  }, [managedRoute]);

  useEffect(() => {
    dispatch(fetchWorkplanRoutesSave())
  }, [])
  

  const addNewRoute = () => {
    setRouteList((prev) => [
      {
        start_point_address: null,
        end_point_address: null,
        name: "Route " + prev.length + 1,
        id: "new " + prev.length + 1,
      },
      ...prev,
    ]);
  };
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
        addNewRoute={addNewRoute}
      >
        {routeList &&
          routeList.map((route) => (
            <SingleRoute
              route={route}
              key={route?.id}
              addNewRoute={addNewRoute}
              setRouteList={setRouteList}
            
            />
          ))}
      </CollapseList>
    </Box>
  );
};
