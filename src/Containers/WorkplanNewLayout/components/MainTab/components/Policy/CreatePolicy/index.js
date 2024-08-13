import { BackButton, ContainedButton } from "@/Components/Buttons";
import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import {
  resetWorkplanPolicy,
  saveWorkplanPolicySave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import errorSvg from "@/assets/images/error.svg";
import greenSuccessSvg from "@/assets/images/greenSuccess.svg";
import pcSuccessSvg from "@/assets/images/pcSuccess.svg";
import policyImg from "@/assets/images/policy.png";
import successSvg from "@/assets/images/success.svg";
import { Check, DeleteOutline, Edit } from "@mui/icons-material";
import { toast } from "react-toastify";

import {
  Button,
  Typography as MuiTypography,
  Stack,
  TextField,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import moment from "moment";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Logic from "../components/Logic";
import SelectedSource from "../components/SelectedSource";
import Target from "../components/Target";
import ThresholdAdd from "../components/Threshold/AddThreshold";
import { AddMoreTypes } from "../AddMoreTypes";
import { AddPolicyTo } from "../AddPolicyTo";
import { getAllContainersCount } from "@/API/Container/Container";
import { containsForbiddenSymbols } from "@/Helper";
import ConfrimModal from "@/Components/ConfirmModal/ConfirmModal";
import CustomDialog from "@/Components/CustomDialog";
import { useTranslation } from "react-i18next";

const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  size: "small",

  maxWidth: "300px",
  width: "max-content",
  backgroundColor: "transparent",
  border: "none",
  outline: "none",

  "& .css-1t8l2tu-MuiInputBase-input-MuiOutlinedInput-input": {
    padding: "7px 10px",
  },

  "&:hover": {
    border: "none",
    outline: "none",
  },
}));
export const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "22.5px",
}));

function CreatePolicy({
  setActiveTab,
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateGroupBy,
  setStateGroupBy,
  stateDashboardType,
  setStateDashboardType,
  selectedCity = [],
  selectedRegion = [],
  selectedSite = [],
  selectedZone = [],
}) {
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { driverList, containersCountLoading } = useSelector(
    (state) => state.workplanReducer
  );
  const dispatch = useDispatch();
  const {
    wasteOrigin,
    workplanPolicyLoading,
    editWorkplanPolicy,
    policyName: name,
    managedRoute,
  } = useSelector((state) => state.workplanReducer);
  const {t:translate} = useTranslation()

  const { thresholdTab: value, target } = useSelector(
    (state) => state.workplanReducer
  );
  const { AuthData } = useSelector((state) => state.authReducer);

  const [vehicle, setVehicle] = useState([]);
  const [driver, setDriver] = useState([]);
  const [containerCities, setContainerCities] = useState([]);
  const [containerZones, setContainerZones] = useState([]);
  const [containerGroup, setContainerGroup] = useState([]);
  const [containerRegion, setContainerRegion] = useState([]);
  const [containerSite, setContainerSite] = useState([]);
  const [containers, setContainers] = useState([]);
  const [nameMode, setNameMode] = useState("view");
  const [policyMode, setPolicyMode] = useState("edit");

  const [enteredName, setEnteredName] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    setEnteredName(name);
  }, [name]);

  const checkIfInValidPolicy =
    enteredName.length === 0 ||
    vehicle.length === 0 ||
    driver.length === 0 ||
    containerGroup.length +
      (containerCities.length +
        containerZones.length +
        containerRegion.length +
        containerSite.length +
        containers.length) ===
      0;
  const [disableField, setDisableField] = useState(checkIfInValidPolicy);

  console.log("vehicle", vehicle, "driver", driver);

  useEffect(() => {
    if (editWorkplanPolicy) {
      setVehicle(editWorkplanPolicy?.assigned_vehicles ?? []);
      setDriver(editWorkplanPolicy?.assigned_drivers ?? []);
      setContainerCities(editWorkplanPolicy?.cities ?? []);
      setContainerZones(editWorkplanPolicy?.zones ?? []);
      setContainerGroup(editWorkplanPolicy?.container_groups ?? []);
      setContainerRegion(editWorkplanPolicy?.regions ?? []);
      setContainerSite(editWorkplanPolicy?.sites ?? []);
      setContainers(editWorkplanPolicy?.containers ?? []);
      setPolicyMode("view");
      setDisableField(false);
    }
  }, [editWorkplanPolicy]);

  // const [value, setValue] = useState(0);
  const handleChange = (event, newValue) => {
    // setValue(newValue);
    dispatch(
      setWorkplanAllFilter({
        thresholdTab: newValue,
      })
    );
  };
  const setCreate = (value) => {
    // setValue(newValue);
    dispatch(
      setWorkplanAllFilter({
        createPolicy: value,
      })
    );
  };
  const setName = (value) => {
    dispatch(
      setWorkplanAllFilter({
        policyName: value,
      })
    );
  };
  useEffect(() => {
    dispatch(
      setWorkplanAllFilter({
        containersCountLoading: true,
      })
    );
    console.log("params==>", {
      containers,
      containerGroup,
      containerRegion,
      containerSite,
      containerZones,
      containerCities,
    });
    if (
      containerCities.length ||
      containerZones.length ||
      containerSite.length ||
      containerRegion.length ||
      containerGroup.length ||
      containers.length
    ) {
     
      getAllContainersCount({
        city: containerCities
          ? containerCities.map((el) => el?.id).join(",")
          : [],
        zone: containerZones
          ? containerZones.map((el) => el?.id).join(",")
          : [],
        site: containerSite ? containerSite.map((el) => el?.id).join(",") : [],
        region: containerRegion
          ? containerRegion.map((el) => el?.id).join(",")
          : [],
        group: containerGroup
          ? containerGroup.map((el) => el?.id).join(",")
          : [],
        container: containers ? containers.map((el) => el?.id).join(",") : [],
        customerId: AuthData?.userDetails?.customer_id ?? null,
      })
        .then((res) => {
          dispatch(
            setWorkplanAllFilter({
              target: {
                ...target,
                collectedContainerNumber:
               ( target?.collectedContainerNumber[1] === 0 || target?.collectedContainerNumber[1] >= res?.data?.max_container_count )
                ? [0, res?.data?.max_container_count]
                : [0, target?.collectedContainerNumber[1]],
              },
              containersCountLoading: false,
              containersCount: res?.data?.max_container_count,
            })
          );
        })
        .catch((err) => {
          dispatch(
            setWorkplanAllFilter({
              containersCount: 0,
            })
          );
          dispatch(
            setWorkplanAllFilter({
              target: {
                ...target,
                collectedContainerNumber: [0, 0],
              },
            })
          );
        });
    }
  }, [
    containerGroup,
    containerCities,
    containerZones,
    containerRegion,
    containerSite,
    containers
  ]);

  const savePolicy= (updateType='GRACEFUL') => {
    if (!containersCountLoading) {
      if (value !== 2) {
        dispatch(
          setWorkplanAllFilter({
            thresholdTab: value + 1,
          })
        );
      } else {
        if (!workplanPolicyLoading) {
          dispatch(
            setWorkplanAllFilter({
              assigned_containerCities: containerCities,
              assigned_containerZones: containerZones,
              assigned_containerGroup: containerGroup,
              assigned_containerRegion: containerRegion,
              assigned_containerSite: containerSite,
              assigned_containers: containers,
              assigned_driver: driver,
              assigned_vehicle: vehicle,
              policy_update_type: updateType
            })
          );
          dispatch(
            saveWorkplanPolicySave(null, () => {
              setCreate(false);
            })
          );
        }
      }
    } else {
      toast.info(
        "Collected container is loading. Please wait"
      );
    }
  }

  return (
    <Box display={"flex"} alignItems={"start"} pr={"10px"}>
      <Box width={"38%"} minHeight={"405px"}>
        {
          <Box padding={"21px"}>
            <BackButton
              bgColor="#7239EA"
              onClick={() => {
                dispatch(resetWorkplanPolicy());
                setCreate(false);
              }}
            >
              {translate("Back")}
            </BackButton>
            {policyMode === "edit" ? (
              <Stack m={"0"} justifyContent={"center"}>
                <Box display={"flex"} flexDirection={"column"} mb={"8px"}>
                  <Typography style={{ fontWeight: 600 }}>
                    {translate('Start creating a New Policy')}
                  </Typography>
                </Box>

                <Stack gap={"14px"} width={"100%"}>
                  <Stack gap={"4px"} width={"100%"}>
                    <Box display={"flex"} alignItems={"center"} gap={"4px"}>
                      <Typography>{translate('Policy Name')}</Typography>
                    </Box>

                    <TextField
                      InputProps={{
                        disableUnderline: true,
                        style: { border: "none" },
                      }}
                      variant="standard"
                      style={{ background: "#f5f8fa", padding: "7px" }}
                      placeholder="Policy 01"
                      fullWidth
                      value={enteredName}
                      onChange={(e) =>{
                        if (containsForbiddenSymbols(e.target.value)) {
                          toast.error(
                            translate(
                              "Forbidden symbol detected in name. Please remove it"
                            )
                          );
                        }
                         setEnteredName(e.target.value)}}
                    />
                  </Stack>
                  <Stack gap={"4px"} width={"100%"}>
                    <Typography>{translate('Assign Vehicle')}</Typography>

                    <AddMoreTypes
                      vehicle={vehicle}
                      selectedCity={selectedCity}
                      stateSelectedRegion={selectedRegion}
                      stateSelectedSite={selectedSite}
                      selectedZone={selectedZone}
                      options={
                        Vehicles
                          ? Vehicles.map((d) => ({
                              ...d,
                              name: String(d?.vehicle_name),
                              value: String(d?.vehicle_name),
                            }))
                          : []
                      }
                      altDesign={true}
                      title={"Add Vehicle Id"}
                      selectHeader={translate("Vehicle Id")}
                      header={""}
                      selected={vehicle}
                      handleClickOption={(data) => {
                        setVehicle(data);
                      }}
                    />
                  </Stack>
                  <Stack gap={"4px"} width={"100%"}>
                    <Typography>{translate('Assign Driver')}</Typography>

                    <AddMoreTypes
                      vehicle={vehicle}
                      selectedCity={selectedCity}
                      stateSelectedRegion={selectedRegion}
                      stateSelectedSite={selectedSite}
                      selectedZone={selectedZone}
                      title={"Add Driver"}
                      selectHeader={translate("Driver")}
                      header={""}
                      selected={driver}
                      options={
                        driverList
                          ? driverList.map((d) => ({
                              ...d,
                              name:
                                String(d?.first_name) + String(d?.last_name),
                              id: d?.id,
                            }))
                          : []
                      }
                      handleClickOption={(data) => {
                        setDriver(data);

                        console.log("vehicle driver 1", data);
                      }}
                      driver={true}
                      altDesign={true}
                    />
                  </Stack>
                  <Stack gap={"4px"} width={"100%"}>
                    <Typography>{translate("Apply Policy to")}...</Typography>
                    {console.log(
                      "data",
                      containerGroup,
                      containerCities,
                      containerZones,
                      containerRegion,
                      containerSite,
                      containers
                    )}
                    <AddPolicyTo
                      altDesign={true}
                      selectHeader={translate("Select")+ "... "}
                      header={""}
                      selected={[]}
                      options={
                        driverList
                          ? driverList.map((d) => ({
                              ...d,
                              name:
                                String(d?.first_name) + String(d?.last_name),
                              value: d?.id,
                            }))
                          : []
                      }
                      selectedCity={selectedCity}
                      stateSelectedRegion={selectedRegion}
                      stateSelectedSite={selectedSite}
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
                        data["containers"] && setContainers(data["containers"]);
                      }}
                    />
                  </Stack>
                </Stack>
                <Button
                  onClick={() => {
                    if (containsForbiddenSymbols(enteredName)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                      return
                    }
                    if (!checkIfInValidPolicy) {
                      setPolicyMode("view");
                      setDisableField(false);
                      dispatch(
                        setWorkplanAllFilter({
                          policyName: enteredName,
                        })
                      );
                    }
                  }}
                  variant="contained"
                  color={"success"}
                  sx={{
                    maxWidth: "48px",
                    mt: "5px",
                    opacity: checkIfInValidPolicy ? 0.4 : 1,
                  }}
                >
                  {"Save"}
                </Button>
              </Stack>
            ) : (
              <Stack justifyContent={"center"}>
                <Stack flexDirection={"row"} gap={"5px"}>
                  <Box
                    onClick={() => {}}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                    width={"48px"}
                    height={"48px"}
                    sx={{
                      background: (theme) => theme.palette.grey7.main,
                    }}
                    borderRadius={"7px"}
                  >
                    <img src={pcSuccessSvg} alt="charger" />
                  </Box>
                  <Stack
                    flexDirection={"row"}
                    justifyContent={"space-between"}
                    width={"100%"}
                  >
                    <Box>
                      <Box
                        display={"inline-flex"}
                        alignItems={"center"}
                        gap={"5px"}
                      >
                        {
                          <Typography
                            sx={{
                              color: (theme) => theme.palette.success.main,
                              padding: 0,
                            }}
                            style={{ fontSize: "16px", fontWeight: 400 }}
                          >
                            {name?.length > 1 ? name : ` `}
                          </Typography>
                        }

                        {nameMode === "view" ? (
                          <>
                            {<Check fontSize="small" color="success" />}
                            <Edit
                              fontSize="small"
                              onClick={() => setPolicyMode("edit")}
                              style={{ cursor: "pointer" }}
                            />
                            <DeleteOutline
                              fontSize="small"
                              onClick={() => setPolicyMode("edit")}
                              style={{ cursor: "pointer" }}
                            />
                          </>
                        ) : (
                          <Box>
                            <img
                              src={name ? greenSuccessSvg : successSvg}
                              alt="success"
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                setNameMode("saved");
                                setName(enteredName);
                              }}
                            />
                            <img
                              src={errorSvg}
                              alt="error"
                              onClick={() => setEnteredName("")}
                              style={{ cursor: "pointer" }}
                            />
                          </Box>
                        )}
                      </Box>
                      <Typography style={{ fontSize: "12px" }} color={"grey"}>
                        {editWorkplanPolicy?.created_at
                          ? moment(editWorkplanPolicy?.created_at).format(
                              "YYYY-MM-DD"
                            )
                          : moment().format("YYYY-MM-DD")}
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
                <Stack pt={"5px"} width={"100%"}>
                  <Stack width={"100%"}>
                    <AddMoreTypes
                      vehicle={vehicle}
                      selectedCity={selectedCity}
                      stateSelectedRegion={selectedRegion}
                      stateSelectedSite={selectedSite}
                      selectedZone={selectedZone}
                      options={
                        Vehicles
                          ? Vehicles.map((d) => ({
                              ...d,
                              name: String(d?.vehicle_name),
                              value: String(d?.vehicle_name),
                            }))
                          : []
                      }
                      altDesign={true}
                      title={"Add Vehicle Id"}
                      selectHeader={`${translate("Assigned Vehicles")} (${
                        vehicle.length
                      })`}
                      header={""}
                      selected={vehicle}
                      handleClickOption={(data) => {
                        setVehicle(data);
                      }}
                      viewMode={true}
                    />
                  </Stack>
                  <Stack width={"100%"}>
                    <AddMoreTypes
                      vehicle={vehicle}
                      selectedCity={selectedCity}
                      stateSelectedRegion={selectedRegion}
                      stateSelectedSite={selectedSite}
                      selectedZone={selectedZone}
                      viewMode={true}
                      title={"Add Driver"}
                      selectHeader={`${translate("Assigned Drivers")} (${
                        driver.length
                      })`}
                      header={""}
                      selected={driver}
                      options={
                        driverList
                          ? driverList.map((d) => ({
                              ...d,
                              name:
                                String(d?.first_name) + String(d?.last_name),
                              id: d?.id,
                            }))
                          : []
                      }
                      handleClickOption={(data) => {
                        setDriver(data);
                      }}
                      driver={true}
                      altDesign={true}
                    />
                  </Stack>
                  <Stack width={"100%"}>
                    <AddPolicyTo
                      altDesign={true}
                      selectHeader={`${translate('Policy Applied to')} (${
                        containerGroup.length +
                        containerCities.length +
                        containerZones.length +
                        containerRegion.length +
                        containerSite.length +
                        containers.length
                      }) `}
                      header={""}
                      selected={[]}
                      options={
                        driverList
                          ? driverList.map((d) => ({
                              ...d,
                              name:
                                String(d?.first_name) + String(d?.last_name),
                              value: d?.id,
                            }))
                          : []
                      }
                      selectedCity={selectedCity}
                      stateSelectedRegion={selectedRegion}
                      stateSelectedSite={selectedSite}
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
                      }}
                      viewMode={true}
                    />
                  </Stack>
                </Stack>
              </Stack>
            )}
          </Box>
        }
      </Box>
      <Box
        borderLeft={"1px solid rgba(235, 235, 235, 1)"}
        width={"67%"}
        position={"relative"}
      >
        <Box position={"relative"}>
          {(disableField || containersCountLoading) && (
            <Box
              position={"absolute"}
              zIndex={999999}
              top={0}
              bottom={0}
              left={0}
              right={0}
              style={{ background: "#ffffff8a" }}
              onClick={() => {
                if (containersCountLoading) {
                  toast.info("Collected Container Count loading Please wait ");
                } else {
                  toast.info(
                    "Please provide the all basic policy info and save "
                  );
                }
              }}
            ></Box>
          )}
          <Box p={"10px"}>
            <StyledTabs
              value={value}
              onChange={handleChange}
              whatSection={true}
            >
              <StyledTab
                whereSection={true}
                label={
                  <Typography sx={{ textAlign: "center" }}>
                    {translate("Reason")}
                  </Typography>
                }
              />
              <StyledTab
                whereSection={true}
                label={
                  <Typography sx={{ textAlign: "center" }}>
                    {translate("Target")}
                  </Typography>
                }
              />

              <StyledTab
                whereSection={true}
                label={
                  <Typography sx={{ textAlign: "center" }}>
                    {translate("Logic")}
                  </Typography>
                }
              />
            </StyledTabs>
          </Box>

          <Box height={"58vh"} paddingBottom={"45px"} overflow={"auto"}>
            <Box p={"0 20px"}>
              {value === 0 ? (
                <ThresholdAdd />
              ) : value === 1 ? (
                <>
                  <Target
                    handleReset={handleReset}
                    stateSelectedMeasure={stateSelectedMeasure}
                    setSelectedMeasure={setSelectedMeasure}
                    setActiveTab={setActiveTab}
                    containerGroup={containerGroup}
                    containerCities={containerCities}
                    containerZones={containerZones}
                    containerRegion={containerRegion}
                    containerSite={containerSite}
                    containers={containers}
                  />
                </>
              ) : value === 2 ? (
                <Logic
                  handleReset={handleReset}
                  stateGroupBy={stateGroupBy}
                  setStateGroupBy={setStateGroupBy}
                  setActiveTab={setActiveTab}
                />
              ) : (
                <></>
              )}
              <Box>
                <SelectedSource
                  origin={wasteOrigin}
                  stateDashboardType={stateDashboardType}
                  setStateDashboardType={setStateDashboardType}
                />
              </Box>
              
       <CustomDialog
        onClose={()=>savePolicy('FORCE')}
        open={showConfirmModal}
        onConfirm={()=> savePolicy('GRACEFUL')}
        title={"Perform Graceful or Force Update?"}
          YesButtonTitle="Graceful"
        NoButtonTitle="Force"
      /> 
      
                   <Box
                sx={{
                  justifySelf:localStorage.getItem("language") === "he" ? "left" : "flex-end",
                  display: "flex",
                  alignItems: "center",
                  justifyContent:
                    localStorage.getItem("language") === "he"
                      ? "left"
                      : "right",
                  gap: "10px",
                  padding: "11px 0 0 0",
                  background: "#fff",
                }}
                position={"absolute"}
                bottom={"0px"}
                width={"96%"}
                left={0}
                right={"7px"}
              >
                {
                  <ContainedButton
                    bgColor={value === 2 ? "#5E5E5E" : undefined}
                    onClick={() => {
                     setShowConfirmModal(true)
                    }}
                  >
                    {value === 2
                      ? workplanPolicyLoading
                        ? "Saving"
                        : translate("Save Policy")
                      : value === 0
                      ? translate("Set Target")
                      : value === 1
                      ? translate("Set Logic")
                      : translate("Next Step")}
                  </ContainedButton>
                }
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
export default CreatePolicy;
