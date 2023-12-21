import { Typography as MuiTypography, Paper, styled } from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React from "react";

import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";
import { useDispatch, useSelector } from "react-redux";
import styles from "../../../../layout.module.css";

import Wrapper from "../Wrapper";

import { toast } from "react-toastify";
import Logic from "./components/Logic";
import Target from "./components/Target";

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
          width={"1000px"}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
          dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
        >
          <Box display={"flex"} alignItems={"start"}>
            <Box width={"70%"}>
              <Box p={"20px"}>
                {enableEdit ? (
                  <StyledTabs
                    value={value}
                    onChange={handleChange}
                    whatSection={true}
                  >
                    {value === 0 ? (
                      <StyledTab
                        whereSection={true}
                        label={translate("Waste Category")}
                      />
                    ) : value === 1 ? (
                      <StyledTab
                        whereSection={true}
                        label={translate("Collection Reason")}
                        sx={{
                          color: "text.primary",
                          background: "#fff",
                        }}
                        style={{ pointerEvents: "none" }}
                      />
                    ) : value === 2 ? (
                      <StyledTab
                        whereSection={true}
                        label={translate("Collection Logic")}
                        style={{ pointerEvents: "none" }}
                        sx={{
                          color: "text.primary",
                          background: "#fff",
                        }}
                      />
                    ) : value === 3 ? (
                      <StyledTab
                        whatSection={true}
                        label={translate("Collection Target")}
                        style={{ pointerEvents: "none" }}
                        sx={{
                          color: "text.primary",
                          background: "#fff",
                        }}
                      />
                    ) : (
                      " "
                    )}
                  </StyledTabs>
                ) : (
                  <StyledTabs
                    value={value}
                    onChange={handleChange}
                    whatSection={true}
                  >
                    <StyledTab
                      whatSection={true}
                      label={
                        <Typography sx={{ textAlign: "center" }}>
                          {translate("Collection")} <br /> {translate("Target")}
                        </Typography>
                      }
                    />

                    <StyledTab
                      whatSection={true}
                      label={
                        <Typography sx={{ textAlign: "center" }}>
                          {translate("Collection")} <br /> {translate("Reason")}
                        </Typography>
                      }
                    />

                    <StyledTab
                      whatSection={true}
                      label={
                        <Typography sx={{ textAlign: "center" }}>
                          {translate("Collection")} <br /> {translate("Logic")}
                        </Typography>
                      }
                    />
                  </StyledTabs>
                )}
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
                    <></>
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
            <Box width={'30%'}>

            </Box>
          </Box>
        </Box>
      </Wrapper>
    </div>
  );
}

export default Policy;
