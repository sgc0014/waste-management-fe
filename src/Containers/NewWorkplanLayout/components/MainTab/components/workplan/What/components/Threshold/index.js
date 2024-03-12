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
import { BackButton, ContainedButton } from "@/Components/Buttons";
import { toast } from "react-toastify";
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
  const [thAction, setThAction] = useState("");
  const { previewMode, thresholdList } = useSelector(
    (state) => state.workplanReducer
  );
  const dispatch = useDispatch();
  return (
    <Box sx={{ overflowX: "hidden" }}>
      {mode === "list" ? (
        <ThresholdList setMode={setMode} setActiveTab={setActiveTab} setThAction={setThAction} thAction={thAction} />
      ) : mode === "view" ? (
        <ThresholdView setMode={setMode} />
      ) : (
        <ThresholdAdd setMode={setMode} setThAction={setThAction} thAction={thAction} />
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
            flexDirection: localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row'

          }}
        >
          <BackButton onClick={() => setActiveTab("when")} />

          <ContainedButton
            showIcon={false}
            sx={{ marginLeft: "auto" }}
            onClick={() => {
              if (thresholdList && !!thresholdList.length) {

                dispatch(
                  setWorkplanAllFilter({
                    thresholdTab: 2,
                  })
                );
                return
              }
              toast.error('Please create atleast one collection reason')

            }}
          >
            {translate('Select Collection Logic')}
          </ContainedButton>
        </Box>
      )}
    </Box>
  );
};

export default ThresholdComponent;
