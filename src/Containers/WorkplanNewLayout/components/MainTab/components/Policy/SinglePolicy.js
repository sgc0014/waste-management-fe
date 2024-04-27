import { Stack, Button, Typography, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import {
  deleteWorkplanPolicySave,
  saveWorkplanPolicySave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { DeleteOutline, Edit } from "@mui/icons-material";
import pcSvg from "@/assets/images/pc.svg";
import pcSuccessSvg from "@/assets/images/pcSuccess.svg";
import { isEmpty } from "lodash";
import moment from "moment";
import CustomDialog from "@/Components/CustomDialog";
import { AddMoreTypes } from "./AddMoreTypes";
import { AddPolicyTo } from "./AddPolicyTo";
import { translate } from "@/helpers/common";

export const SinglePolicy = ({
  Vehicles,
  driverList,
  policy,
  create,
  setCreate,
  workplanPolicyLoading,
  setPolicyMode,
  setNameMode,
  setName,
  selectedPolicy,
  selectedCity,
  stateSelectedRegion,
  stateSelectedSite,
  selectedZone,
}) => {
  const dispatch = useDispatch();
  const [openDelete, setOpenDelete] = useState(false);

  const [vehicle, setVehicle] = useState([]);
  const [driver, setDriver] = useState([]);
  const [containerCities, setContainerCities] = useState([]);
  const [containerZones, setContainerZones] = useState([]);
  const [containerGroup, setContainerGroup] = useState([]);
  const [containerRegion, setContainerRegion] = useState([]);
  const [containerSite, setContainerSite] = useState([]);
  const [containers, setContainers] = useState([]);


  useEffect(() => {
    if (policy) {
      setVehicle(policy?.assigned_vehicles);
      setDriver(policy?.assigned_drivers);
      setContainerCities(policy?.cities);
      setContainerZones(policy?.zones);
      setContainerGroup(policy?.container_groups);
      setContainerRegion(policy?.regions);
      setContainerSite(policy?.sites);
      setContainers(policy?.containers);
    }
  }, [policy]);

  const handleCloseDeleteModal = (value) => {
    setOpenDelete(false);
  };

  const handleConfirmDelete = () => {
    dispatch(deleteWorkplanPolicySave(openDelete));
    setOpenDelete(false);
  };

  return (
    <Stack mt={"15px"} flexDirection={"column"}>
      <Stack flexDirection={"row"} gap={"5px"}>
        <CustomDialog
          onClose={handleCloseDeleteModal}
          open={openDelete}
          onConfirm={handleConfirmDelete}
          title={translate("Are you sure you want to delete the policy")+'?'}
        />
        <Box
          onClick={() => {}}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          width={"48px"}
          height={"48px"}
          sx={{ background: (theme) => theme.palette.grey7.main }}
          borderRadius={"7px"}
        >
          {selectedPolicy?.find((d) => d?.id === policy?.id) ? (
            <img src={pcSuccessSvg} alt="charger" />
          ) : (
            <img src={pcSvg} alt="charger" />
          )}
        </Box>
        <Stack
          flexDirection={"row"}
          justifyContent={"space-between"}
          width={"100%"}
        >
          <Box>
            <Box display={"inline-flex"} alignItems={"center"} gap={"5px"}>
              <Typography
                padding={"5px 10px"}
                borderRadius={"7px"}
                sx={{
                  color: (theme) =>
                    selectedPolicy?.find((d) => d?.id === policy?.id)
                      ? theme.palette.success.main
                      : "black",
                }}
                style={{ fontSize: "16px", fontWeight: 400 }}
              >
                {policy?.name ?? ""}
              </Typography>
              <>
                <Edit
                  fontSize="small"
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter({
                        editWorkplanPolicy: policy,
                        selectedManagedRoute: [],
                      })
                    );
                    setCreate(true);
                    setNameMode("saved");
                    setName(policy?.name);
                    setPolicyMode("view");
                    let newStateActiveTasks = [];
                    let newCollectedContainerNumber = [0, 100];
                    let newCollectedWeight = [0, 100];
                    let newWorkingHr = [0, 24];
                    if (policy?.collection_container_number !== null) {
                      newStateActiveTasks.push("collectedContainerNumber");
                      newCollectedContainerNumber[1] =
                        policy?.collection_container_number;
                    }
                    if (policy?.collection_container_weight !== null) {
                      newStateActiveTasks.push("collection_container_weight");
                      newCollectedWeight[1] =
                        policy?.collection_container_weight;
                    }
                    if (policy?.working_hour !== null) {
                      newStateActiveTasks.push("workingHours");
                      newWorkingHr[1] = policy?.working_hour;
                    }
                    dispatch(
                      setWorkplanAllFilter({
                        policyName: policy?.name,
                        is_overwrite_container_full_alarm:
                          policy?.is_overwrite_container_full_alarm,
                        selectedDriver: policy?.assigned_drivers ?? [],
                        selectedVechile: policy?.assigned_vehicles ?? [],
                        threshold:
                          policy?.reason_choice &&
                          policy?.reason_choice?.includes("MUST")
                            ? {
                                threshold_value: [0, 100],
                                threshold_type: "MUST_COLLECTED",
                              }
                            : {
                                threshold_value: [
                                  0,
                                  policy?.full_range ? policy?.full_range : 100,
                                ],
                                threshold_type: "FULL",
                              },
                        bestRoute: policy?.collection_container_number,
                        target: {
                          stateActiveTasks: newStateActiveTasks,
                          collectedContainerNumber: newCollectedContainerNumber,
                          collectedContainerPercentage: [0, 100],
                          collectedWeight: newCollectedWeight,
                          workingHours: newWorkingHr,
                          total_planned: policy?.total_planned ?? 100,
                        },
                        containers: policy?.containers,
                        container_groups: policy?.container_groups,
                        selectedManagedRoute: policy?.managed_routes ?? [],
                      })
                    );
                  }}
                  style={{ cursor: "pointer" }}
                />
                <DeleteOutline
                  fontSize="small"
                  onClick={() => {
                    if (!workplanPolicyLoading) {
                      setOpenDelete(policy);
                      return;
                    }
                    toast.info("Please wait");
                  }}
                  style={{ cursor: "pointer" }}
                />
              </>
            </Box>
            <Typography style={{ fontSize: "12px" }} color={"grey"}>
              {translate('Created')} {moment(policy?.created_at).format("DD/MM/YYYY")}
            </Typography>
          </Box>
          <Button
            style={{ flex: 1, maxWidth: "134px" }}
            variant="outlined"
            color={
              selectedPolicy?.find((d) => d?.id === policy?.id)
                ? "success"
                : "primary"
            }
            onClick={() => {
              dispatch(
                setWorkplanAllFilter({
                  selectedPolicy: selectedPolicy?.find(
                    (d) => d?.id === policy?.id
                  )
                    ? selectedPolicy.filter((d) => d?.id !== policy?.id)
                    : [...selectedPolicy, policy],
                })
              );
            }}
          >
            {selectedPolicy?.find((d) => d?.id === policy?.id)
              ? translate("Selected")
              : translate("Select")}
          </Button>
        </Stack>
      </Stack>
      <Stack mt={"10px"} flexDirection={"row"} gap={"5px"}>
        <AddMoreTypes
            selectedCity={selectedCity}
            stateSelectedRegion={stateSelectedRegion}
            stateSelectedSite={stateSelectedSite}
            selectedZone={selectedZone}
            container_groups_selected={containerGroup}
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
            dispatch(saveWorkplanPolicySave(finlalPolicy));
          }}
        />
        <AddMoreTypes
          selectedCity={selectedCity}
          stateSelectedRegion={stateSelectedRegion}
          stateSelectedSite={stateSelectedSite}
          selectedZone={selectedZone}
          container_groups_selected={containerGroup}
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
            dispatch(saveWorkplanPolicySave(finlalPolicy));
          }}
          driver={true}
        />
        <AddPolicyTo
          selectedCity={selectedCity}
          stateSelectedRegion={stateSelectedRegion}
          stateSelectedSite={stateSelectedSite}
          selectedZone={selectedZone}
          container_groups_selected={containerGroup}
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
            dispatch(saveWorkplanPolicySave(finlalPolicy));
          }}
        />
      </Stack>
    </Stack>
  );
};

export const StyledButton = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme }) => ({
  background: "rgba(245, 248, 250, 1)",
  border: "1px solid rgba(214, 214, 214, 1)",
  width: "100%",
}));
export const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));
