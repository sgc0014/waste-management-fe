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
import { BackButton, ContainedButton } from "@/Components/Buttons";
import WasteCategoryList from "./WasteCategoryList";
import WasteCategoryCreate from "./WasteCategoryCreate";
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
const WasteCategory = ({ handleReset, setActiveTab }) => {
  const [mode, setMode] = useState("list");
  const { previewMode, selectedThresholdList } = useSelector(
    (state) => state.workplanReducer
  );
  return (
    <Box sx={{ overflowX: "hidden", height: "462px" }}>
      {mode === "list" ? (
        <WasteCategoryList setMode={setMode} setActiveTab={setActiveTab} />
      ) : (
        <WasteCategoryCreate setMode={setMode} />
      )}

      {mode === "list" && !previewMode && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "absolute",
            bottom: "2.8rem",
            left: "1rem",
            width: "94%",
          }}
        >
          <BackButton onClick={() => setActiveTab("when")} />
          {selectedThresholdList && selectedThresholdList?.length > 0 && (
            <ContainedButton
              setActiveTab={() => setActiveTab("whom")}
              showIcon={false}
              sx={{ marginLeft: "auto" }}
            >
              Assign Workplan
            </ContainedButton>
          )}
        </Box>
      )}
    </Box>
  );
};

export default WasteCategory;
