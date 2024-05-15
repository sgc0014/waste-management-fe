import { Stack, Button, Typography, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import {
  deleteWorkplanPolicySave,
  fetchSelectedPolicy,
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
import { getLinkedDriver } from "@/Redux/Action/driverAction";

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
  const [quickEditPolicy, setQuickEditPolicy] = useState();
  const [openPopup, setOpenPopup] = useState(false);

  useEffect(() => {
    if (openPopup) {
      dispatch(
        fetchSelectedPolicy(policy, false, (res) => {
          setQuickEditPolicy(res);
        })
      );
    }
  }, [openPopup]);

  useEffect(() => {
    if (policy && !openPopup && !quickEditPolicy) {
      policy?.assigned_vehicles &&
        !!policy?.assigned_vehicles.length &&
        setVehicle(policy?.assigned_vehicles);
      policy?.assigned_drivers &&
        !!policy?.assigned_drivers.length &&
        setDriver(policy?.assigned_drivers);
      policy?.cities &&
        !!policy?.cities.length &&
        setContainerCities(policy?.cities);
      policy?.zones &&
        !!policy?.zones.length &&
        setContainerZones(policy?.zones);
      policy?.container_groups &&
        !!policy?.container_groups.length &&
        setContainerGroup(policy?.container_groups);
      policy?.regions &&
        !!policy?.regions.length &&
        setContainerRegion(policy?.regions);
      policy?.sites &&
        !!policy?.sites.length &&
        setContainerSite(policy?.sites);
      policy?.containers &&
        !!policy?.containers.length &&
        setContainers(policy?.containers);
    }
  }, [policy, openPopup]);

  useEffect(() => {
    if (quickEditPolicy) {
     
     
      quickEditPolicy?.assigned_vehicles &&
        !!quickEditPolicy?.assigned_vehicles.length &&
        setVehicle(quickEditPolicy?.assigned_vehicles);
      quickEditPolicy?.assigned_drivers &&
        !!quickEditPolicy?.assigned_drivers.length &&
        setDriver(quickEditPolicy?.assigned_drivers);
      quickEditPolicy?.cities &&
        !!quickEditPolicy?.cities.length &&
        setContainerCities(quickEditPolicy?.cities);
      quickEditPolicy?.zones &&
        !!quickEditPolicy?.zones.length &&
        setContainerZones(quickEditPolicy?.zones);
      quickEditPolicy?.container_groups &&
        !!quickEditPolicy?.container_groups.length &&
        setContainerGroup(quickEditPolicy?.container_groups);
      quickEditPolicy?.regions &&
        !!quickEditPolicy?.regions.length &&
        setContainerRegion(quickEditPolicy?.regions);
      quickEditPolicy?.sites &&
        !!quickEditPolicy?.sites.length &&
        setContainerSite(quickEditPolicy?.sites);
      quickEditPolicy?.containers &&
        !!quickEditPolicy?.containers.length &&
        setContainers(quickEditPolicy?.containers);
    }
  }, [quickEditPolicy]);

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
          title={translate("Are you sure you want to delete the policy") + "?"}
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
                    setCreate(true);
                    setNameMode("saved");
                    setName(policy?.name);
                    setPolicyMode("view");
                    dispatch(fetchSelectedPolicy(policy));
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
              {translate("Created")}{" "}
              {moment(policy?.created_at).format("DD/MM/YYYY")}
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
              if (selectedPolicy?.find((d) => d?.id === policy?.id)) {
                dispatch(
                  setWorkplanAllFilter({
                    selectedPolicy: selectedPolicy.filter(
                      (d) => d?.id !== policy?.id
                    ),
                  })
                );
                return;
              }

              dispatch(fetchSelectedPolicy(policy, true));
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
        quickEditPolicy={quickEditPolicy}
          setOpenPopup={setOpenPopup}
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
              ...quickEditPolicy,
              assigned_vehicles: data,
            };
            console.log("vehicle 1", data, finlalPolicy);
            setVehicle(data);
            dispatch(saveWorkplanPolicySave(finlalPolicy));
          }}
        />
        <AddMoreTypes
          vehicle={vehicle}
        quickEditPolicy={quickEditPolicy}

          setOpenPopup={setOpenPopup}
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
              ...quickEditPolicy,
              assigned_drivers: data,
            };
            console.log("vehicle driver 1", data);
            setDriver(data);
            dispatch(saveWorkplanPolicySave(finlalPolicy));
          }}
          driver={true}
        />
        <AddPolicyTo
          setOpenPopup={setOpenPopup}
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
              ...quickEditPolicy,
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
