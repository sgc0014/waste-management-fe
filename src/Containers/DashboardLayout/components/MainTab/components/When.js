import {
  Grow,
  Typography as MuiTypography,
  Paper,
  Popper,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React from "react";
import { translate } from "../../../../../helpers/common";
import styles from "../../../layout.module.css";
import Calendar from "./Calendar";
import ResetButton from "./ResetButton";
import Wrapper from "./Wrapper";
import moment from "moment";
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
  stateDashboardType,
}) {
  const anchorRef = React.useRef(null);
  const { selectedDate } = useSelector((state) => state.filterReducer);

  const getText = () => {
    console.log("stateSelectedDate", selectedDate);
    if (selectedDate?.dateFrom && selectedDate?.dateTo) {
      return `${moment(selectedDate.dateFrom).format("DD/MM/YY")}-${moment(
        selectedDate?.dateTo
      ).format("DD/MM/YY")}`;
    }
    return "";
  };
  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();

              setTimeout(() => {
                setActiveTab("when");
              }, 200);
            }}
            position={"relative"}
            sx={{}}
            className={styles.whenBox}
          >
            <Typography color="black">
              {getText() && !!getText().length ? getText() : translate("When")}
            </Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab("when");
            }}
            position={"relative"}
            className={clsx(styles.normalBox1, {
              [styles.active]: activeTab === "when",
            })}
          >
            <Typography1 color="black">{translate("Compare")}</Typography1>

            {activeTab === "when" ? (
              <Typography1 color="black">
                {translate("Week")}
                {", "}
                {translate("Month")}
              </Typography1>
            ) : (
              <Typography2 color="black">
                {translate("Week")}
                {", "}
                {translate("Month")}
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
            direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
          width={"860px"}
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
            stateDashboardType={stateDashboardType}
          />
        </Box>
      </Wrapper>
    </div>
  );
}

export default When;
