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
import CreatePolicy from "./CreatePolicy";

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
          {create ? (
            <CreatePolicy
              setActiveTab={setActiveTab}
              handleReset={handleReset}
              stateSelectedMeasure={stateSelectedMeasure}
              setSelectedMeasure={setSelectedMeasure}
              stateGroupBy={stateGroupBy}
              setStateGroupBy={setStateGroupBy}
              stateDashboardType={stateDashboardType}
              setStateDashboardType={setStateDashboardType}
              selectedCity={selectedCity}
              stateSelectedRegion={stateSelectedRegion}
              stateSelectedSite={stateSelectedSite}
              selectedZone={selectedZone}
              selectedRegion={stateSelectedRegion}
              selectedSite={stateSelectedSite}
            />
          ) : (
            <Box display={"flex"} alignItems={"start"} pr={"10px"}>
              <Box width={"80%"} minHeight={"405px"}>
                {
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
                }
              </Box>
              <Box
                borderLeft={"1px solid rgba(235, 235, 235, 1)"}
                width={"55%"}
                position={"relative"}
              >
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
              </Box>
            </Box>
          )}
        </Box>
      </Wrapper>
    </div>
  );
}
export default Policy;
