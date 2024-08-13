import logicSvg from "@/assets/images/logic.svg";
import thresholdSvg from "@/assets/images/threshold.svg";
import { Box, Grid, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import { AddMoreTypes } from "@/Containers/WorkplanNewLayout/components/MainTab/components/Policy/AddMoreTypes";
import { AddPolicyTo } from "@/Containers/WorkplanNewLayout/components/MainTab/components/Policy/AddPolicyTo";
import {
  fetchDefaultSuccess,
  fetchSelectedPolicy,
  saveWorkplanPolicySave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { useDispatch, useSelector } from "react-redux";
import { getLinkedVehicle } from "@/Redux/Action/fleetAction";
import { getLinkedDriver } from "@/Redux/Action/driverAction";
import { getCityLinked } from "@/Redux/Action/cityAction";
import { getLinkedZone } from "@/Redux/Action/zoneAction";
import { getRegionLinked } from "@/Redux/Action/regionAction";
import { getSiteLinked } from "@/Redux/Action/siteAction";
import { getLinkedContainersGroups } from "@/API/Container/ContainerGroup";
import { GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS, GET_ALL_CONTAINER_LIMITED_SUCCESS } from "@/Redux/Action/types";
import { getLinkedContainers } from "@/API/Container/Container";
import CustomDialog from "@/Components/CustomDialog";
import { useTranslation } from "react-i18next";

function PolicyTab({ policy, handleWorkplanPolicy, handleEdit, taskList }) {
  const { selectedZone, selectedCity, selectedRegion, selectedSite } =
    useSelector((state) => state.workplanReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { driverList } = useSelector((state) => state.workplanReducer);
  const { AuthData } = useSelector((state) => state.authReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const dispatch = useDispatch();

  const [vehicle, setVehicle] = useState([]);
  const [driver, setDriver] = useState([]);
  const [containerCities, setContainerCities] = useState([]);
  const [containerZones, setContainerZones] = useState([]);
  const [containerGroup, setContainerGroup] = useState([]);
  const [containerRegion, setContainerRegion] = useState([]);
  const [containerSite, setContainerSite] = useState([]);
  const [containers, setContainers] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    if (policy) {
      policy?.assigned_vehicles && setVehicle(policy?.assigned_vehicles);
      policy?.assigned_drivers && setDriver(policy?.assigned_drivers);
      policy?.cities && setContainerCities(policy?.cities);
      policy?.zones && setContainerZones(policy?.zones);
      policy?.container_groups && setContainerGroup(policy?.container_groups);
      policy?.regions && setContainerRegion(policy?.regions);
      policy?.sites && setContainerSite(policy?.sites);
      policy?.containers && setContainers(policy?.containers);
    }
  }, [policy]);

  useEffect(() => {


  dispatch(
    getLinkedVehicle({
      cityIds: [],
      zoneIds: [],
      siteIds: [],
      regionIds: [],
      customerIds: [],
    })
  );
  dispatch(
    getLinkedDriver({
      
      vehicleIds:policy?.assigned_vehicles?.map(
        (el) => el?.id
      ),
      })
  );

  dispatch(
    getCityLinked({
      cityIds: [],
      zoneIds: Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      siteIds: Sites?.filter((el) =>
        selectedSite?.includes(el?.name)
      )?.map((el) => el?.id),
      regionIds: Region?.filter((el) =>
        selectedRegion?.includes(el?.name)
      )?.map((el) => el?.id),
      customerIds: [],
    })
  );
  dispatch(
    getLinkedZone({
      cityIds: Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      zoneIds:[],
      siteIds: Sites?.filter((el) =>
        selectedSite?.includes(el?.name)
      )?.map((el) => el?.id),
      regionIds: Region?.filter((el) =>
        selectedRegion?.includes(el?.name)
      )?.map((el) => el?.id),
      customerIds: [],
    })
  );
  dispatch(
    getRegionLinked({
      cityIds: Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      zoneId: Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      siteIds: Sites?.filter((el) =>
        selectedSite?.includes(el?.name)
      )?.map((el) => el?.id),
      regionIds: [],
      customerIds: [],
    })
  );
  dispatch(
    getSiteLinked({
      cityIds: Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      zoneIds: Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
        (el) => el?.id
      ),
      siteIds: [],
      regionIds: Region?.filter((el) =>
        selectedRegion?.includes(el?.name)
      )?.map((el) => el?.id),
      customerIds: [],
    })
  );
  getLinkedContainersGroups(
    [],
    Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
      (el) => el?.id
    ),
    Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
      (el) => el?.id
    ),
    Region?.filter((el) => selectedRegion?.includes(el?.name))?.map(
      (el) => el?.id
    ),
    Sites?.filter((el) => selectedSite?.includes(el?.name))?.map(
      (el) => el?.id
    ),
    AuthData
  ).then((response) => {
    dispatch(
      fetchDefaultSuccess({
        containerGroupOptions: response?.data?.results.map(
          (elem) => ({ name: elem?.name, value: elem?.id })
        ) ?? [],
        containergroupResponse: response?.data?.results ?? []
      })
    );
    dispatch({
      type: GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS,
      payload: response?.data?.results,
    });
  });
  getLinkedContainers(
    [],
    Sites?.filter((el) => selectedSite?.includes(el?.name))?.map(
      (el) => el?.id
    ),
    Region?.filter((el) => selectedRegion?.includes(el?.name))?.map(
      (el) => el?.id
    ),
   
    Cities?.filter((el) => selectedCity?.includes(el?.name))?.map(
      (el) => el?.id
    ),
    Zones?.filter((el) => selectedZone?.includes(el?.name))?.map(
      (el) => el?.id
    ),
    AuthData
  )
    .then((response) => {
      dispatch({
        type: GET_ALL_CONTAINER_LIMITED_SUCCESS,
        payload: response?.data?.results,
      });
    })
    .catch((error) => {});

}, [policy]);

const savePolicy = (updateType)=>{
  dispatch(
    setWorkplanAllFilter({
      policy_update_type: updateType
    })
  );
  dispatch(saveWorkplanPolicySave(showConfirmModal,()=>{
    setShowConfirmModal(false)
  }));

}
const {t:translate} = useTranslation()

  return (
    <div>
      {" "}
      <Grid container spacing={4}>
        <Grid item container xs={4}>
          <Box width={"100%"}>
            <Box
              display={"flex"}
              justifyContent={"space-between"}
              alignItems={"center"}
            >
              <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                <img
                  src={thresholdSvg}
                  alt="clock"
                  style={{ marginRight: "7px" }}
                />
                <Typography> {translate("Reason")}</Typography>
              </Box>
              <Typography
                sx={{
                  textDecoration: "underline",
                  cursor: "pointer",
                  textAlign: "right",
                }}
                id="edit"
                onClick={() => {
                  handleWorkplanPolicy(policy);
                  handleEdit("analytic");
                  dispatch(
                    setWorkplanAllFilter({
                      thresholdTab: 0,
                    })
                  );
                  dispatch(fetchSelectedPolicy(policy));

                }}
              >
                {translate("Edit")}
              </Typography>
            </Box>

            <Box>
              <Box pt={"15px"} component={"ul"} color={"lightgrey"}>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <Typography color="grey.dark" fontSize={"15px"}>
                    {translate('Collection Reason')}:
                  </Typography>
                  <span style={{ color: "lightgrey" }}>
                    {(policy?.reason_choice
                      ? policy?.reason_choice?.includes("FULL")
                        ? translate("Full")
                        : translate("Must Collected")
                      : "") ?? ""}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  {policy?.reason_choice &&
                  policy?.reason_choice?.includes("FULL") ? (
                    <>
                      <Typography color="grey.dark" fontSize={"15px"}>
                       {translate('Full container')}:
                      </Typography>
                      <span style={{ color: "lightgrey" }}>
                        {policy?.full_range}%
                      </span>
                    </>
                  ) : (
                    <></>
                  )}
                </li>
              </Box>
            </Box>
          </Box>
          <Box width={"100%"}>
            <Box>
              <Box
                display={"flex"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                  <img
                    src={thresholdSvg}
                    alt="clock"
                    style={{ marginRight: "7px" }}
                  />
                  <Typography> {translate("Target")}</Typography>
                </Box>

                <Typography
                  sx={{
                    textDecoration: "underline",
                    cursor: "pointer",
                    textAlign: "right",
                  }}
                  id="edit"
                  onClick={() => {
                    handleEdit("analytic");
                    handleWorkplanPolicy(policy);
                    dispatch(
                      setWorkplanAllFilter({
                        thresholdTab: 1,
                      })
                    );
                  dispatch(fetchSelectedPolicy(policy));

                  }}
                >
                  {translate("Edit")}
                </Typography>
              </Box>

              <Box>
                <Box pt={"5px"} component={"ul"} color={"lightgrey"}>
                  {taskList.map((task) => (
                    <li
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      <Typography color="grey.dark" fontSize={"15px"}>
                        {task?.name}:
                      </Typography>
                      <span style={{ color: "lightgrey" }}>
                        {policy[task?.value] ?? ""}
                      </span>
                    </li>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Grid>

        <Grid item container xs={4}>
          <Box width={"100%"}>
            <Box>
              <Box
                display={"flex"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                  <img
                    src={logicSvg}
                    alt="clock"
                    style={{ marginRight: "7px" }}
                  />

                  <Typography> {translate("Logic")}</Typography>
                </Box>
                <Typography
                  sx={{
                    textDecoration: "underline",
                    cursor: "pointer",
                    textAlign: "right",
                  }}
                  id="edit"
                  onClick={() => {
                    handleEdit("analytic");
                    handleWorkplanPolicy(policy);
                    dispatch(
                      setWorkplanAllFilter({
                        thresholdTab: 2,
                      })
                    );
                  dispatch(fetchSelectedPolicy(policy));

                  }}
                >
                  {translate("Edit")}
                </Typography>
              </Box>

              <Box>
                <Box pt={"5px"} component={"ul"} color={"lightgrey"}>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      paddingBottom: "5px",
                    }}
                  >
                    <Typography color="grey.dark" fontSize={"15px"}>
                      {translate('Fastest Route')}:
                    </Typography>
                    <span style={{ color: "lightgrey" }}>
                      {policy?.fastest_route ? translate("Enable") : translate("Disable")}
                    </span>
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "start",
                      flexDirection: "column",
                      gap: "5px",
                      paddingBottom: "5px",
                    }}
                  >
                    <Typography color="grey.dark" fontSize={"15px"}>
                      {translate('Managed Route')}:
                    </Typography>
                    {policy?.managed_routes &&
                      policy?.managed_routes.map((route) => (
                        <span style={{ color: "lightgrey" }}>
                          start: {route?.start_point_address?.name ?? ""} | end:{" "}
                          {route?.end_point_address?.name ?? ""}
                        </span>
                      ))}
                  </li>
                </Box>
              </Box>
            </Box>
          </Box>
        </Grid>
        <CustomDialog
        onClose={()=>savePolicy('FORCE')}
        open={showConfirmModal}
        onConfirm={()=> savePolicy('GRACEFUL')}
        title={"Perform Graceful or Force Update?"}
          YesButtonTitle="Graceful"
        NoButtonTitle="Force"
      /> 
        <Grid item container xs={4}>
          <Box width={"100%"}>
            <AddMoreTypes
                    vehicle={vehicle}

               selectedCity={selectedCity}
               stateSelectedRegion={selectedRegion}
               stateSelectedSite={selectedSite}
               selectedZone={selectedZone}
               container_groups_selected={containerGroup}
              altDesign={true}
              title={"Add Vehicle Id"}
              selected={vehicle}
              options={
                Vehicles
                  ? Vehicles.map((d) => ({
                      ...d,
                      name: String(d?.vehicle_name),
                      id: String(d?.id),
                    }))
                  : []
              }
              handleClickOption={(data) => {
                let finlalPolicy = {
                  ...policy,
                  assigned_vehicles: data,
                };
                console.log("vehicle 1", data, finlalPolicy);
                setVehicle(data);
                setShowConfirmModal(finlalPolicy);

              }}
            />
            <AddMoreTypes
                    vehicle={vehicle}

              selectedCity={selectedCity}
              stateSelectedRegion={selectedRegion}
              stateSelectedSite={selectedSite}
              selectedZone={selectedZone}
              altDesign={true}
              title={"Add Driver"}
              selected={driver}
              options={
                driverList
                  ? driverList.map((d) => ({
                      ...d,
                      name: String(d?.first_name) + String(d?.last_name),
                      id: d?.id,
                    }))
                  : []
              }
              handleClickOption={(data) => {
                let finlalPolicy = {
                  ...policy,
                  assigned_drivers: data,
                };
                console.log("vehicle driver 1", data);
                setDriver(data);
                setShowConfirmModal(finlalPolicy);

              }}
              driver={true}
            />
            <AddPolicyTo
              altDesign={true}
              policy={policy}
              title={"Add Driver"}
              container_groups_selected={containerGroup}
              selectedCity={selectedCity}
              stateSelectedRegion={selectedRegion}
              stateSelectedSite={selectedSite}
              selectedZone={selectedZone}
              cities_selected={containerCities}
              zones_selected={containerZones}
              regions_selected={containerRegion}
              sites_selected={containerSite}
              containers_selected={containers}
              handleApply={(data) => {
                data["container_groups"] &&
                  setContainerGroup(data["container_groups"]);
                data["cities"] && setContainerCities(data["cities"]);
                data["zones"] && setContainerZones(data["zones"]);
                data["regions"] && setContainerRegion(data["regions"]);
                data["sites"] && setContainerSite(data["sites"]);
                data["container"] && setContainers(data["container"]);
                let finlalPolicy = {
                  ...policy,
                  [Object.keys(data)[0]]: data[Object.keys(data)[0]],
                };
                setShowConfirmModal(finlalPolicy);

              }}
            />
          </Box>
        </Grid>
      </Grid>
    </div>
  );
}

export default PolicyTab;
