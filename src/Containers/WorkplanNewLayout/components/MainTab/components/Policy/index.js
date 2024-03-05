import {
  Button,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  styled,
  Typography as MuiTypography,
} from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import {
  fetchWorkplanPolicySave,
  resetWorkplanPolicy,
  saveWorkplanPolicySave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";
import { useDispatch, useSelector } from "react-redux";
import styles from "../../../../layout.module.css";
import Wrapper from "../Wrapper";
import { Check, DeleteOutline, Edit, Search } from "@mui/icons-material";
import Logic from "./components/Logic";
import Target from "./components/Target";
import { BackButton, ContainedButton } from "@/Components/Buttons";
import errorSvg from "@/assets/images/error.svg";
import greenSuccessSvg from "@/assets/images/greenSuccess.svg";
import pcSuccessSvg from "@/assets/images/pcSuccess.svg";
import policyImg from "@/assets/images/policy.png";
import successSvg from "@/assets/images/success.svg";
import { SinglePolicy } from "./SinglePolicy";
import SelectedSource from "./components/SelectedSource";
import ThresholdAdd from "./components/Threshold/AddThreshold";
import moment from "moment";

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
export const Typography = styled(MuiTypography, {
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
  selectedCity,
  stateSelectedRegion,
  stateSelectedSite,
  selectedZone,
}) {
  const dispatch = useDispatch();
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const {
    driverList,
    wasteOrigin,
    workplanPolicyLoading,
    workplanPolicy,
    selectedPolicy,
    editWorkplanPolicy,
    createPolicy: create,
    policyName: name,
  } = useSelector((state) => state.workplanReducer);

  const { thresholdTab: value, allSelectedRuleList } = useSelector(
    (state) => state.workplanReducer
  );
  const anchorRef = React.useRef(null);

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
  const [search, setSearch] = useState("");

  useEffect(() => {
    setEnteredName(name);
  }, [name]);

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
        expand={activeTab}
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
            <Box width={create ? "33%" : "80%"} minHeight={"405px"}>
              {!create ? (
                <Box mb={"15px"}>
                  <Box
                    display={"flex"}
                    justifyContent={"start"}
                    alignItems={"center"}
                    pb={"8px"}
                  >
                    <Typography5>
                      {translate("My Workplan Policies")}(
                      {workplanPolicy.length})
                    </Typography5>
                    <TextField
                      sx={{ maxWidth: "160px", paddingLeft: "10px" }}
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
                    pr={"30px"}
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
                          selectedCity={selectedCity}
                          stateSelectedRegion={stateSelectedRegion}
                          stateSelectedSite={stateSelectedSite}
                          selectedZone={selectedZone}
                        />
                      ))}
                  </Box>
                </Box>
              ) : (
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
                    <Stack mt={"15px"} justifyContent={"center"}>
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
                                  {name?.length > 1 ? name : ` `}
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
                      setCreate(true);
                      setName("");
                      setNameMode("view");
                      setPolicyMode("edit");
                      setEnteredName("");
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
              )}
            </Box>
          </Box>
        </Box>
      </Wrapper>
    </div>
  );
}
export default Policy;
