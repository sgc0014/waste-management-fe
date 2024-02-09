import {
  Typography as MuiTypography,
  Paper,
  styled,
  TextField,
  InputAdornment,
  Stack,
  Button,
  Popover,
  FormControlLabel,
} from "@mui/material";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/Css/LocationTable.css";

import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useEffect, useState } from "react";

import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import {
  deleteWorkplanPolicySave,
  fetchWorkplanPolicySave,
  fetchWorkplanPolicyStart,
  saveWorkplanPolicySave,
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";
import { useDispatch, useSelector } from "react-redux";
import styles from "../../../../layout.module.css";
import { Form } from "react-bootstrap";

import Wrapper from "../Wrapper";

import { toast } from "react-toastify";
import Logic from "./components/Logic";
import Target from "./components/Target";
import {
  ArrowForward,
  Check,
  Delete,
  DeleteOutline,
  Edit,
  KeyboardArrowRight,
  Search,
} from "@mui/icons-material";

import successSvg from "@/assets/images/success.svg";
import pcSvg from "@/assets/images/pc.svg";
import pcSuccessSvg from "@/assets/images/pcSuccess.svg";
import errorSvg from "@/assets/images/error.svg";
import greenSuccessSvg from "@/assets/images/greenSuccess.svg";
import policyImg from "@/assets/images/policy.png";
import ThresholdAdd from "./components/Threshold/AddThreshold";
import CustomSelect from "@/Components/CustomSelect";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { isArray, isEmpty } from "lodash";
import { ContainedButton, FillButton } from "@/Components/Buttons";
import SelectedSource from "./components/SelectedSource";
import moment from "moment";
import CustomDialog from "@/Components/CustomDialog";

const Typography5 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600,
}));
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
const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "22.5px",
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: "400",
  lineHeight: "18px",
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 500,
  lineHeight: "18px",
}));

function Policy({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateGroupBy,
  setStateGroupBy,

  stateDashboardType,
  setStateDashboardType,
}) {
  const dispatch = useDispatch();
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { driverList, wasteOrigin, workplanPolicyLoading, workplanPolicy ,selectedPolicy} =
    useSelector((state) => state.workplanReducer);
  console.log("workplanPolicy", workplanPolicy);

  const { thresholdTab: value, allSelectedRuleList } = useSelector(
    (state) => state.workplanReducer
  );
  const anchorRef = React.useRef(null);

  // const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    console.log("currentTab", newValue);
    // setValue(newValue);

    dispatch(
      setWorkplanAllFilter({
        thresholdTab: newValue,
      })
    );
  };

  useEffect(() => {
    dispatch(fetchWorkplanPolicySave());
  }, []);

  const Icon = (color = "#7239EA") => {
    return (
      <svg
        width="15"
        height="16"
        viewBox="0 0 15 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.55263 7.2H1.97368V12.8H3.55263V7.2ZM8.28947 7.2H6.71053V12.8H8.28947V7.2ZM15 14.4H0V16H15V14.4ZM13.0263 7.2H11.4474V12.8H13.0263V7.2ZM7.5 1.808L11.6132 4H3.38684L7.5 1.808ZM7.5 0L0 4V5.6H15V4L7.5 0Z"
          fill={color}
        />
      </svg>
    );
  };

  const [nameMode, setNameMode] = useState("view");
  const [policyMode, setPolicyMode] = useState("edit");
  const [enteredName, setEnteredName] = useState("");
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");

  const PolicyIcon = (color = "#7239EA") => {
    return (
      <svg
        width="74"
        height="79"
        viewBox="0 0 15 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.55263 7.2H1.97368V12.8H3.55263V7.2ZM8.28947 7.2H6.71053V12.8H8.28947V7.2ZM15 14.4H0V16H15V14.4ZM13.0263 7.2H11.4474V12.8H13.0263V7.2ZM7.5 1.808L11.6132 4H3.38684L7.5 1.808ZM7.5 0L0 4V5.6H15V4L7.5 0Z"
          fill={color}
        />
      </svg>
    );
  };

  const [create, setCreate] = useState(false);

  return (
    <div ref={anchorRef}>
      <Box>
        <Box
          onClick={() => {
            setActiveTab(activeTab === "analytic" ? null : "analytic");

            setTimeout(() => {
              toggleExpand(activeTab ? false : true);
            }, 600);
          }}
          position={"relative"}
          className={clsx(styles.normalBox, {
            [styles.active]: activeTab === "analytic",
          })}
        >
          {Icon(activeTab !== "analytic" ? "black" : undefined)}

          <Typography1
            sx={{
              color: (theme) =>
                activeTab === "analytic" ? theme.palette.primary.main : "black",
            }}
          >
            {translate("Workplan Policy")}
          </Typography1>
        </Box>
      </Box>
      <Wrapper
        expand={expand}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={"analytic"}
        placement={"bottom"}
      >
        <Box
          component={Paper}
          p={"20px"}
          sx={{ borderRadius: "30px" }}
          width={"1021px"}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
          dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
        >
          <Box display={"flex"} alignItems={"start"} pr={"10px"}>
            <Box width={create ? "33%" : "45%"} minHeight={"405px"}>
              {!create ? (
                <Box mb={"15px"}>
                  <Box
                    display={"flex"}
                    justifyContent={"space-between"}
                    alignItems={"center"}
                  >
                    <Typography5>
                      {translate("My Workplan Policies")}(
                      {workplanPolicy.length})
                    </Typography5>
                    <TextField
                      sx={{ maxWidth: "160px" }}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search />
                          </InputAdornment>
                        ),
                        style: {
                          height: "33px",
                        },
                      }}
                      placeholder={translate("Search")}
                    />
                  </Box>

                  <Box
                    pt={"20px"}
                    maxHeight={"337px"}
                    overflow={"auto"}
                    pr={"26px"}
                  >
                    {workplanPolicy &&
                      workplanPolicy.map((policy) => (
                        <SinglePolicy
                          policy={policy}
                          Vehicles={Vehicles}
                          driverList={driverList}
                          create={create}
                          setCreate={setCreate}
                          setNameMode={setNameMode}
                          setName={setName}
                          setPolicyMode={setPolicyMode}
                          selectedPolicy={selectedPolicy}
                        />
                      ))}
                    <SinglePolicy Vehicles={Vehicles} driverList={driverList} selectedPolicy={selectedPolicy} />
                  </Box>
                </Box>
              ) : (
                <Box padding={"21px"}>
                  {policyMode === "edit" ? (
                    <Stack justifyContent={"center"}>
                      <Box
                        display={"flex"}
                        flexDirection={"column"}
                        gap={"17px"}
                      >
                        <img
                          src={policyImg}
                          alt="policyLogo"
                          style={{ maxWidth: "41px" }}
                        />
                        <Typography style={{ fontWeight: 600 }}>
                          Start creating <br /> a New Policy
                        </Typography>
                        <Typography>Policy Name</Typography>
                      </Box>

                      <Box
                        display={"flex"}
                        m={"5px 0"}
                        gap={"6px"}
                        alignItems={"center"}
                      >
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
                      </Box>
                      <ContainedButton
                        bgColor="#7239EA"
                        disabled={!!name.length ? false : true}
                      >
                        {translate("Set Rules")}
                      </ContainedButton>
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
                                    color: (theme) =>
                                      theme.palette.success.main,
                                    padding: 0,
                                  }}
                                  style={{ fontSize: "16px", fontWeight: 400 }}
                                >
                                  {name?.length > 1 ? name : `Policy 1 `}
                                </Typography>
                              ) : nameMode === "edit" ? (
                                <StyledTextField
                                  placeholder="Set Name"
                                  value={enteredName}
                                  onChange={(e) =>
                                    setEnteredName(e.target.value)
                                  }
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
                                    color: (theme) =>
                                      theme.palette.success.main,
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
                            <Typography
                              style={{ fontSize: "12px" }}
                              color={"grey"}
                            >
                              Created 14/12/2023
                            </Typography>
                          </Box>
                        </Stack>
                      </Stack>
                    </Stack>
                  )}
                </Box>
              )}
            </Box>
            <Box
              borderLeft={"1px solid rgba(235, 235, 235, 1)"}
              width={create ? "67%" : "55%"}
              position={"relative"}
            >
              {!create ? (
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  width={"100%"}
                  height={"100%"}
                  minHeight={"358px"}
                  flexDirection={"column"}
                  gap={"10px"}
                >
                  <Box>{PolicyIcon("#E7E7E7")}</Box>
                  <Button
                    onClick={() => {
                      setCreate((prev) => !prev);
                    }}
                    variant="contained"
                    color="primary"
                  >
                    <Typography textTransform={"none"} color="white">
                      Create New Policy
                    </Typography>
                  </Button>
                </Box>
              ) : (
                <Box position={"relative"}>
                  {!name && (
                    <Box
                      sx={{
                        inset: 0,
                        background: "#fff",
                        opacity: 0.5,
                        zIndex: 9999,
                      }}
                      position={"absolute"}
                    ></Box>
                  )}
                  <Box padding={"0 0 0 30px"}>
                    <Box
                      display={"inline-flex"}
                      alignItems={"center"}
                      gap={"5px"}
                    >
                      {nameMode === "view" ? (
                        <Typography
                          style={{ fontSize: "16px", fontWeight: 400 }}
                        >
                          {enteredName?.length > 1
                            ? enteredName
                            : `Workplan Policy name `}
                        </Typography>
                      ) : nameMode === "edit" ? (
                        <StyledTextField
                          placeholder="Set Waste Category Here"
                          value={enteredName}
                          onChange={(e) => setEnteredName(e.target.value)}
                          sx={{
                            "& fieldset": { border: "none" },
                          }}
                          disableUnderline={false}
                        />
                      ) : (
                        <Typography
                          padding={"5px 10px"}
                          borderRadius={"7px"}
                          style={{ fontSize: "16px", fontWeight: 400 }}
                        >
                          {name ? name : "Workplan Policy name"}
                        </Typography>
                      )}

                      {nameMode === "view" || nameMode === "saved" ? (
                        <Edit
                          fontSize="small"
                          onClick={() => setNameMode("edit")}
                          style={{ cursor: "pointer" }}
                        />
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
                      Created 14/12/2023
                    </Typography>
                  </Box>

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

                  <Box height={"40vh"} paddingBottom={"45px"} overflow={"auto"}>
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
                        bottom={"1px"}
                        width={"96%"}
                        left={0}
                        right={0}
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
                                    saveWorkplanPolicySave(() => {
                                      setCreate((prev) => !prev);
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
              )}
            </Box>
          </Box>
        </Box>
      </Wrapper>
    </div>
  );
}

const StyledButton = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme }) => ({
  background: "rgba(245, 248, 250, 1)",
  border: "1px solid rgba(214, 214, 214, 1)",
  width: "100%",
}));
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
  selectedPolicy
}) => {
  const dispatch = useDispatch();
  const [openDelete, setOpenDelete] = useState(false);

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
          title={"Are you sure you want to delete the policy?"}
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
          {selectedPolicy?.includes(policy?.id) ? (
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
                  selectedPolicy?.includes(policy?.id) ? theme.palette.success.main : "black",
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
                        thresholdList:
                          policy?.reason_choice && !isEmpty(policy?.full_range)
                            ? [
                                {
                                  threshold_value: [0, policy?.full_range],
                                  threshold_type: "FULL",
                                },
                              ]
                            : [
                                {
                                  threshold_value: [0, policy?.full_range],
                                  threshold_type: "MUST_COLLECTED",
                                },
                              ],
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
              Created {moment(policy?.created_at).format("DD/MM/YYYY")}
            </Typography>
          </Box>
          <Button
            style={{ flex: 1, maxWidth: "134px" }}
            variant="outlined"
            color={selectedPolicy?.includes(policy?.id) ? "success" : "primary"}
            onClick={() => {
              dispatch(
                setWorkplanAllFilter({
                  selectedPolicy: selectedPolicy?.includes(policy?.id)
                    ? selectedPolicy.filter((d) => d !== policy?.id)
                    : [...selectedPolicy,policy?.id],
                })
              );
            }}
          >
            {selectedPolicy?.includes(policy?.id) ? "Selected" : "Select"}
          </Button>
        </Stack>
      </Stack>
      <Stack mt={"10px"} flexDirection={"row"} gap={"5px"}>
        <AddMoreTypes
          title={"Add Vehicle Id"}
          selected={policy?.assigned_vehicles}
          options={
            Vehicles
              ? Vehicles.map((d) => ({
                  ...d,
                  name: String(d?.vehicle_name),
                  value: String(d?.vehicle_name),
                }))
              : []
          }
          handleClickRemove={(head) => {}}
          handleClickOption={(data) => {}}
        />
        <AddMoreTypes
          title={"Add Driver"}
          selected={policy?.assigned_drivers}
          options={
            driverList
              ? driverList.map((d) => ({
                  ...d,
                  name: String(d?.first_name) + String(d?.last_name),
                  value: d?.id,
                }))
              : []
          }
          handleClickRemove={(head) => {}}
          handleClickOption={(data) => {}}
          driver={true}
        />
        <AddPolicyTo
          selected={policy?.assigned_drivers}
          policy={policy}
          options={
            driverList
              ? driverList.map((d) => ({
                  ...d,
                  name: String(d?.first_name) + String(d?.last_name),
                  value: d?.id,
                }))
              : []
          }
          handleClickRemove={(head) => {}}
          handleClickOption={(data) => {}}
        />
      </Stack>
    </Stack>
  );
};

const AddMoreTypes = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = true,
  singleSelect = false,
  previewMode = false,
  hideSelectAll,
  title,
  driver = false,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [selectedOptions, setSelectedOptions] = React.useState([]);
  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected);
    }
  }, [selected]);

  const handleSelect = (data) => {
    if (!singleSelect) {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions(selectedOptions.filter((el) => el !== data));
      } else {
        setSelectedOptions([...selectedOptions, data]);
      }
    } else {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions([data]);
      }
    }
  };

  const handleSelectDeselect = () => {
    if (selectedOptions.length === options.length) {
      setSelectedOptions([]);
    } else {
      setSelectedOptions(
        options &&
          options.map((el) => {
            return nestedOptions ? el?.value : el;
          })
      );
    }
  };

  const [search, setSearch] = React.useState("");

  return (
    <>
      <Box
        width={"100%"}
        justifyContent={"end"}
        flex={1}
        display={"flex"}
        alignItems={"center"}
        gap={"0"}
        sx={{ padding: "3px 10px" }}
      >
        {driver ? (
          <StyledButton onClick={handleClick}>
            <Typography
              style={{
                fontSize: "13px",
                textTransform: "none",
                color: "rgba(50, 146, 235, 1)",
              }}
            >
              Driver +
            </Typography>
          </StyledButton>
        ) : (
          <StyledButton onClick={handleClick}>
            <Typography style={{ fontSize: "13px", textTransform: "none" }}>
              Vehicle ID +
            </Typography>
          </StyledButton>
        )}
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "24px 19px 2px 19px",
            width: "259px",
          },
        }}
      >
        <Box>
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            <Box padding={"5px 0 10px 0"}>
              {/* {!hideSelectAll && <Button onClick={handleSelectDeselect}>
                {selectedOptions.length === options.length
                  ? translate("DESELECT ALL")
                  : translate("SELECT ALL")}
              </Button>} */}
              <Typography fontSize={"12px"}>{title ?? ""}</Typography>
            </Box>

            <Box padding={"5px 0 10px 0"}>
              <TextField
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                  style: {
                    borderRadius: "7px",
                  },
                }}
                size="small"
                placeholder={translate("Search")}
              />
            </Box>

            {options &&
              isArray(options) &&
              options
                .filter((el) =>
                  nestedOptions
                    ? el?.name.toLowerCase().includes(search.toLowerCase())
                    : el.toLowerCase().includes(search.toLowerCase())
                )
                .map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        checked={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        onClick={() =>
                          handleSelect(nestedOptions ? head?.value : head)
                        }
                      />
                    }
                    label={
                      <CheckboxLabel>
                        {nestedOptions ? head?.name : head}
                      </CheckboxLabel>
                    }
                  />
                ))}
          </Box>

          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 19px 10px 0"}
          >
            <Button
              fullWidth
              variant={"contained"}
              color="info"
              onClick={() => {
                handleClose();
                handleClickOption(selectedOptions);
              }}
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};
const AddPolicyTo = ({ policy, previewMode = false }) => {
  const { containerGroupOptions } = useSelector(
    (state) => state.workplanReducer
  );

  const { allContainers } = useSelector((state) => state.containerReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);

  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [search, setSearch] = React.useState("");

  const PolicyIcon = (color = "#7239EA") => {
    return (
      <svg
        width="15"
        height="16"
        viewBox="0 0 15 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.55263 7.2H1.97368V12.8H3.55263V7.2ZM8.28947 7.2H6.71053V12.8H8.28947V7.2ZM15 14.4H0V16H15V14.4ZM13.0263 7.2H11.4474V12.8H13.0263V7.2ZM7.5 1.808L11.6132 4H3.38684L7.5 1.808ZM7.5 0L0 4V5.6H15V4L7.5 0Z"
          fill={color}
        />
      </svg>
    );
  };

  const menuItems = [
    {
      name: "Container Group",
      options: containerGroupOptions,
      selected: policy?.container_groups ?? [],
    },
    {
      name: "Container Region",
      options: Region
        ? Region.map((el) => ({
            name: el?.name,
            value: el?.id,
          }))
        : [],
      selected: [],
    },
    {
      name: "Container Site",
      options: Sites
        ? Sites.map((el) => ({
            name: el?.name,
            value: el?.id,
          }))
        : [],
      selected: [],
    },
  ];
  return (
    <>
      <Box
        width={"100%"}
        justifyContent={"end"}
        flex={1}
        display={"flex"}
        alignItems={"center"}
        gap={"0"}
        sx={{ padding: "3px 10px" }}
      >
        <StyledButton
          onClick={handleClick}
          startIcon={PolicyIcon("black")}
          style={{ flex: 1 }}
        >
          <Typography
            style={{
              fontSize: "13px",
              textTransform: "none",
              color: "rgba(113, 113, 113, 1)",
            }}
          >
            Apply Policy to..
          </Typography>
        </StyledButton>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "3px 19px 3px 14px",
            width: "259px",
            position: "relative",
          },
        }}
      >
        {menuItems.map((menuData) => {
          return (
            <AnchorPopOver
              title={"Add " + menuData?.name}
              name={menuData?.name}
              selected={menuData?.selected}
              options={menuData?.options}
              handleClickRemove={(head) => {}}
              handleClickOption={(data) => {}}
            />
          );
        })}
      </Popover>
    </>
  );
};

const AnchorPopOver = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = true,
  singleSelect = false,
  previewMode = false,
  hideSelectAll,
  title,
  driver = false,
  name,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [selectedOptions, setSelectedOptions] = React.useState([]);
  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected);
    }
  }, [selected]);

  const handleSelect = (data) => {
    if (!singleSelect) {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions(selectedOptions.filter((el) => el !== data));
      } else {
        setSelectedOptions([...selectedOptions, data]);
      }
    } else {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions([data]);
      }
    }
  };

  const handleSelectDeselect = () => {
    if (selectedOptions.length === options.length) {
      setSelectedOptions([]);
    } else {
      setSelectedOptions(
        options &&
          options.map((el) => {
            return nestedOptions ? el?.value : el;
          })
      );
    }
  };

  const [search, setSearch] = React.useState("");

  return (
    <>
      <Box width={"100%"} sx={{ padding: "3px 10px" }}>
        <Box
          borderBottom={"1px solid #E2E2E2"}
          padding={"10px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          onClick={handleClick}
        >
          <Typography>{name}</Typography>
          <KeyboardArrowRight />
        </Box>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "24px 19px 2px 19px",
            width: "259px",
          },
        }}
      >
        <Box>
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            <Box padding={"5px 0 10px 0"}>
              {/* {!hideSelectAll && <Button onClick={handleSelectDeselect}>
                {selectedOptions.length === options.length
                  ? translate("DESELECT ALL")
                  : translate("SELECT ALL")}
              </Button>} */}
              <Typography fontSize={"12px"}>{title ?? ""}</Typography>
            </Box>

            <Box padding={"5px 0 10px 0"}>
              <TextField
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                  style: {
                    borderRadius: "7px",
                  },
                }}
                size="small"
                placeholder={translate("Search")}
              />
            </Box>

            {options &&
              isArray(options) &&
              options
                .filter((el) =>
                  nestedOptions
                    ? el?.name.toLowerCase().includes(search.toLowerCase())
                    : el.toLowerCase().includes(search.toLowerCase())
                )
                .map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        checked={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        onClick={() =>
                          handleSelect(nestedOptions ? head?.value : head)
                        }
                      />
                    }
                    label={
                      <CheckboxLabel>
                        {nestedOptions ? head?.name : head}
                      </CheckboxLabel>
                    }
                  />
                ))}
          </Box>

          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 19px 10px 0"}
          >
            <Button
              fullWidth
              variant={"contained"}
              color="info"
              onClick={() => {
                handleClose();
                handleClickOption(selectedOptions);
              }}
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};
const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));

export default Policy;
