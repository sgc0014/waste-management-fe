import { Typography as MuiTypography, Paper, styled } from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React from "react";
import styles from "../../../../../layout.module.css";
import Wrapper from "../Wrapper";
import Calendar from "./Calendar";
import { translate } from "@/helpers/common";
import { useSelector } from "react-redux";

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
  fontWeight: 500,
  lineHeight: "18px",
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 500,
  lineHeight: "18px",
}));

function When({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange,
  setStateSelectedRange,
  stateIsFlexible,
  setStateIsFlexible,
  stateIsDynamicDate,
  setStateIsDynamicDate,
  enableEdit,
  visited,
}) {
  const anchorRef = React.useRef(null);
  const { selectedCity, selectedZone, selectedLocation } = useSelector(
    (state) => state.workplanReducer
  );

  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();

              setTimeout(() => {
                (selectedCity && selectedCity.length > 0) ||
                (selectedLocation && selectedLocation.length > 0) ||
                (selectedZone && selectedZone.length > 0)
                  ? visited
                    ? setActiveTab("when")
                    : setActiveTab("where")
                  : setActiveTab("where");
              }, 200);
            }}
            position={"relative"}
            sx={{}}
            className={styles.box}
          >
            <Typography color="black">{translate("When")}</Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              (selectedCity && selectedCity.length > 0) ||
              (selectedLocation && selectedLocation.length > 0) ||
              (selectedZone && selectedZone.length > 0)
                ? visited
                  ? setActiveTab("when")
                  : setActiveTab("where")
                : setActiveTab("where");
            }}
            position={"relative"}
            className={clsx(styles.normalBox1, {
              [styles.active]: activeTab === "when",
            })}
          >
            {console.log("eeee", "when clicked", selectedCity)}
            <Typography1 color="black">{translate("When")}</Typography1>
            {activeTab === "when" ? (
              <Typography1 color="black">
                {translate("Daily")}, {translate("Week")}, {translate("Month")}
              </Typography1>
            ) : (
              <Typography2 color="black">
                {translate("Daily")}, {translate("Week")}, {translate("Month")}
              </Typography2>
            )}
          </Box>
        )}
      </Box>

      <Wrapper
        placement="bottom"
        expand={expand}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={"when"}
      >
        <Box
          component={Paper}
          p={"20px"}
          sx={{
            borderRadius: "30px",
            width: "753px",
            margin: "2rem auto 0 auto",
          }}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
        >
          <Calendar
            handleReset={handleReset}
            stateSelectedDate={stateSelectedDate}
            setStateSelectedDate={setStateSelectedDate}
            stateSelectedRange={stateSelectedRange}
            setStateSelectedRange={setStateSelectedRange}
            stateIsFlexible={stateIsFlexible}
            setStateIsFlexible={setStateIsFlexible}
            setStateIsDynamicDate={setStateIsDynamicDate}
            stateIsDynamicDate={stateIsDynamicDate}
            setActiveTab={setActiveTab}
            enableEdit={enableEdit}
          />
        </Box>
      </Wrapper>
    </div>
  );
}

export default When;
