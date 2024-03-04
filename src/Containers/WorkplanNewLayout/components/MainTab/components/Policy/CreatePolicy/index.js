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
import { translate } from "@/helpers/common";
import { Check, DeleteOutline, Edit } from "@mui/icons-material";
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
  const { driverList } = useSelector((state) => state.workplanReducer);
  const dispatch = useDispatch();
  const {
    wasteOrigin,
    workplanPolicyLoading,
    editWorkplanPolicy,
    policyName: name,
  } = useSelector((state) => state.workplanReducer);

  const { thresholdTab: value } = useSelector((state) => state.workplanReducer);

  const [vehicle, setVehicle] = useState([]);
  const [driver, setDriver] = useState([]);
  const [containerCities, setContainerCities] = useState([]);
  const [containerZones, setContainerZones] = useState([]);
  const [containerGroup, setContainerGroup] = useState([]);
  const [containerRegion, setContainerRegion] = useState([]);
  const [containerSite, setContainerSite] = useState([]);
  const [containers, setContainers] = useState([]);

  console.log("vehicle", vehicle, "driver", driver);

  useEffect(() => {
    if (editWorkplanPolicy) {
      setVehicle(editWorkplanPolicy?.assigned_vehicles);
      setDriver(editWorkplanPolicy?.assigned_drivers);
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
    // setValue(newValue);
    dispatch(
      setWorkplanAllFilter({
        policyName: value,
      })
    );
  };

  const [nameMode, setNameMode] = useState("view");
  const [policyMode, setPolicyMode] = useState("edit");
  const [enteredName, setEnteredName] = useState("");

  useEffect(() => {
    setEnteredName(name);
  }, [name]);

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
                <Box display={"flex"} flexDirection={"column"} mb={'8px'}>
                  <Typography style={{ fontWeight: 600 }}>
                    Start creating a New Policy
                  </Typography>
                </Box>

                <Stack gap={"14px"} width={"100%"}>
                  <Stack gap={'4px'} width={"100%"}>
                    <Box  display={"flex"} alignItems={'center'} gap={'4px'}>

                    <Typography>Policy Name</Typography>
                    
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
                      onChange={(e) => setEnteredName(e.target.value)}
                    />
                  </Stack>
                  <Stack gap={'4px'} width={"100%"}>
                    <Typography>Assign Vehicle</Typography>

                    <AddMoreTypes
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
                      selectHeader={'Vehicle Id'}
                      header={''}
                      selected={vehicle}
                      handleClickOption={(data) => {
                        setVehicle(data);
                      }}
                    />
                  </Stack>
                  <Stack gap={'4px'} width={"100%"}>
                    <Typography>Assign Driver</Typography>

                    <AddMoreTypes
                      title={"Add Driver"}
                      selectHeader={'Driver'}

                      header={''}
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
                  <Stack gap={'4px'} width={"100%"}>
                  <Typography>Apply Policy to...</Typography>

                    <AddPolicyTo
                      altDesign={true}
                      selectHeader={'Select... '}
                      header={''}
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
                      handleApply={(data) => {
                        setContainerGroup(data["container_groups"] ?? []);
                        setContainerCities(data["cities"] ?? []);
                        setContainerZones(data["zones"] ?? []);
                        setContainerRegion(data["regions"] ?? []);
                        setContainerSite(data["sites"] ?? []);
                        setContainers(data["container"] ?? []);
                      }}
                    />
                  </Stack>
                </Stack>
                <Button
                  onClick={() => {
                    setNameMode("saved");
                    setName(enteredName);
                    setPolicyMode("view");
                    dispatch(
                      setWorkplanAllFilter({
                        policyName: enteredName,
                      })
                    );
                  }}
                  variant="contained"
                  color={"success"}
                >
                  {name && !!name.length ? "Saved" : "Save"}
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
                        {nameMode === "view" ? (
                          <Typography
                            sx={{
                              color: (theme) => theme.palette.success.main,
                              padding: 0,
                            }}
                            style={{ fontSize: "16px", fontWeight: 400 }}
                          >
                            {name?.length > 1 ? name : ` `}
                          </Typography>
                        ) : nameMode === "edit" ? (
                          <StyledTextField
                            placeholder="Set Name"
                            value={enteredName}
                            onChange={(e) => setEnteredName(e.target.value)}
                            sx={{
                              "& fieldset": { border: "none" },
                            }}
                            disableUnderline={false}
                          />
                        ) : (
                          <Typography
                            padding={"0"}
                            borderRadius={"7px"}
                            sx={{
                              color: (theme) => theme.palette.success.main,
                            }}
                            style={{ fontSize: "16px", fontWeight: 400 }}
                          >
                            {name ? name : "Policy 1"}
                          </Typography>
                        )}

                        {nameMode === "view" || nameMode === "saved" ? (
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
                          : ""}
                      </Typography>
                    </Box>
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
              <Box
                sx={{
                  justifySelf: "flex-end",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "right",
                  gap: "10px",
                  padding: "11px 0 0 0",
                  background: "#fff",
                }}
                position={"absolute"}
                bottom={"0px"}
                width={"96%"}
                left={0}
                right={'7px'}
              >
                {
                  <ContainedButton
                    bgColor={value === 2 ? "#5E5E5E" : undefined}
                    onClick={() => {
                      if (value !== 2) {
                        dispatch(
                          setWorkplanAllFilter({
                            thresholdTab: value + 1,
                          })
                        );
                      } else {
                        if (!workplanPolicyLoading) {
                          dispatch(
                            saveWorkplanPolicySave(null, () => {
                              setCreate(false);
                            })
                          );
                        }
                      }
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
