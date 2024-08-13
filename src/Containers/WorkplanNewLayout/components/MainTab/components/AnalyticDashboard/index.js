import {
  Typography as MuiTypography,
  Paper,
  styled,
  IconButton,
  Button,
} from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import moment from "moment";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import styles from "../../../../layout.module.css";
import SourceOrigin from "../Source";
import Wrapper from "../Wrapper";
import Detail from "./components/Detail";
import charger from "@/assets/images/charger.svg";
import { useTranslation } from "react-i18next";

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
  fontWeight: 400,
  lineHeight: "18px",
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 500,
  lineHeight: "18px",
}));

function AnalyticDashboard({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,

  stateDashboardType,
  setStateDashboardType,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
  stateGroupBy,
  setStateGroupBy,
  handleFilter,
  handleReset,
  selectedVechile,
  setSelectedVechile,
}) {
  const {t:translate} = useTranslation()

  const anchorRef = React.useRef(null);
  const { selectedDate } = useSelector((state) => state.filterReducer);
  const [search, setSearch] = useState("");

  const getText = () => {
    console.log("stateSelectedDate", selectedDate);
    if (selectedDate?.dateFrom && selectedDate?.dateTo) {
      return `${moment(selectedDate.dateFrom).format("DD/MM/YY")}-${moment(
        selectedDate?.dateTo
      ).format("DD/MM/YY")}`;
    }
    return "";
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

      <Wrapper
        placement="bottom"
        expand={activeTab}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={"analytic"}
      >
        <Box
          component={Paper}
          p={"20px"}
          sx={{ borderRadius: "30px" }}
          width={"860px"}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
          dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
        >
          <SourceOrigin
            stateDashboardType={stateDashboardType}
            setStateDashboardType={setStateDashboardType}
            stateSelectedMeasure={stateSelectedMeasure}
            setSelectedMeasure={setSelectedMeasure}
            stateSelectedContainerMeasures={stateSelectedContainerMeasures}
            setStateSelectedContainerMeasures={
              setStateSelectedContainerMeasures
            }
            search={search}
            setSearch={setSearch}
          />
          <Detail
            stateDashboardType={stateDashboardType}
            search={search}
            setSearch={setSearch}
            stateGroupBy={stateGroupBy}
            setStateGroupBy={setStateGroupBy}
            selectedVechile={selectedVechile}
            setSelectedVechile={setSelectedVechile}
          />
        </Box>
      </Wrapper>
    </div>
  );
}

export default AnalyticDashboard;
