import {
  styled,
  Typography as MuiTypography,
  Divider,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { setWorkplanAllFilter } from "../../../../../../../../../Redux/Action/workplanAction";
import CollapseList from "../../../../../../../../DashboardLayout/components/MainTab/components/What/components/CollapseList";
import ResetButton from "../../../../ResetButton";
import { translate } from "@/helpers/common";
import ThresholdList from "./ThresholdList";
import ThresholdAdd from "./AddThreshold";
import ThresholdView from "./ViewThreshold";
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "18px",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));
const ThresholdComponent = ({ handleReset, setActiveTab }) => {
  const [mode, setMode] = useState("list");

  return (
    <Box sx={{ overflowX: "hidden", height: "100%" }}>
      {mode === "list" ? (
        <ThresholdList setMode={setMode} setActiveTab={setActiveTab} />
      ) : mode === "view" ? (
        <ThresholdView setMode={setMode} />
      ) : (
        <ThresholdAdd setMode={setMode} />
      )}
    </Box>
  );
};

export default ThresholdComponent;
