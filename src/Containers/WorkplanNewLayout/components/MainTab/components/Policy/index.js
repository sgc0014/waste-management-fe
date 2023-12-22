import {
  Typography as MuiTypography,
  Paper,
  styled,
  TextField,
  InputAdornment,
  Stack,
  Button,
} from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useState } from "react";

import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";
import { useDispatch, useSelector } from "react-redux";
import styles from "../../../../layout.module.css";

import Wrapper from "../Wrapper";

import { toast } from "react-toastify";
import Logic from "./components/Logic";
import Target from "./components/Target";
import { Delete, DeleteOutline, Edit, Search } from "@mui/icons-material";

import successSvg from "@/assets/images/success.svg";
import pcSvg from "@/assets/images/pc.svg";
import greenSuccessSvg from "@/assets/images/greenSuccess.svg";
import errorSvg from "@/assets/images/error.svg";
import ThresholdAdd from "./components/Threshold/AddThreshold";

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
  newWorkplanMode,
  selectedVechile,
  setSelectedVechile,
  enableEdit,
  visited,
  handleFilter,
}) {
  const dispatch = useDispatch();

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
  const [enteredName, setEnteredName] = useState("");
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");

  return (
    <div ref={anchorRef}>
      <Box>
        <Box
          onClick={() => {
            setActiveTab((prev) => (prev === "analytic" ? null : "analytic"));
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
          width={"1100px"}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
          dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
        >
          <Box display={"flex"} alignItems={"start"} gap={"10px"}>
          <Box width={"40%"}>
              <Box mb={"15px"}>
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                >
                  <Typography5>
                    {translate("My Workplan Policies")}(5)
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

                <Box pt={"20px"}>
                  <SinglePolicy />
                  <SinglePolicy />
                </Box>
              </Box>
            </Box>
            <Box width={"60%"} borderRight={"1px solid rgba(235, 235, 235, 1)"}>
              <Box padding={"0 0 0 30px"}>
                <Box display={"inline-flex"} alignItems={"center"} gap={"5px"}>
                  {nameMode === "view" ? (
                    <Typography style={{ fontSize: "16px", fontWeight: 400 }}>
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
                        {translate("Workplan")} <br /> {translate("Target")}
                      </Typography>
                    }
                  />

                  <StyledTab
                    whereSection={true}
                    label={
                      <Typography sx={{ textAlign: "center" }}>
                        {translate("Collection")} <br /> {translate("Reason")}
                      </Typography>
                    }
                  />

                  <StyledTab
                    whereSection={true}
                    label={
                      <Typography sx={{ textAlign: "center" }}>
                        {translate("Collection")} <br /> {translate("Logic")}
                      </Typography>
                    }
                  />
                </StyledTabs>
              </Box>

              <Box maxHeight={"555px"} overflow={"auto"}>
                <Box p={"0 20px"} height={"44vh"}>
                  {value === 0 ? (
                    <Target
                      handleReset={handleReset}
                      stateSelectedMeasure={stateSelectedMeasure}
                      setSelectedMeasure={setSelectedMeasure}
                      setActiveTab={setActiveTab}
                    />
                  ) : value === 1 ? (
                    <>
                    <ThresholdAdd />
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
                </Box>
              </Box>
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
}));
export const SinglePolicy = () => {
  const [nameMode, setNameMode] = useState("view");
  const [enteredName, setEnteredName] = useState("");
  const [name, setName] = useState("");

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
  return (
    <Stack mt={'15px'} flexDirection={"column"}>
      <Stack flexDirection={"row"} gap={"5px"}>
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
          <img src={pcSvg} alt="charger" />
        </Box>
        <Stack flexDirection={'row'} justifyContent={'space-between'} width={'100%'}>

        <Box>
          <Box display={"inline-flex"} alignItems={"center"} gap={"5px"}>
            {nameMode === "view" ? (
              <Typography style={{ fontSize: "16px", fontWeight: 400 }}>
                {enteredName?.length > 1
                  ? enteredName
                  : `Policy 1 `}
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
                padding={"5px 10px"}
                borderRadius={"7px"}
                style={{ fontSize: "16px", fontWeight: 400 }}
              >
                {name ? name : "Policy 1"}
              </Typography>
            )}

            {nameMode === "view" || nameMode === "saved" ? (
              <>
                <Edit
                  fontSize="small"
                  onClick={() => setNameMode("edit")}
                  style={{ cursor: "pointer" }}
                />
                <DeleteOutline
                  fontSize="small"
                  onClick={() => setNameMode("edit")}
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
            Created 14/12/2023
          </Typography>
        </Box>
        <Button style={{ flex: 1 ,maxWidth:'134px'}} variant="outlined" color="primary">
          Select
        </Button>
        </Stack>

      </Stack>
      <Stack mt={"10px"} flexDirection={"row"} gap={"5px"}>
        <StyledButton style={{ flex: 0.5 }}>
          <Typography style={{ fontSize: "13px", textTransform: "none" }}>
            Vehicle ID +
          </Typography>
        </StyledButton>
        <StyledButton style={{ flex: 0.5 }}>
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
        <StyledButton startIcon={Icon('black')} style={{ flex: 1 }}>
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
      </Stack>
    </Stack>
  );
};

export default Policy;
