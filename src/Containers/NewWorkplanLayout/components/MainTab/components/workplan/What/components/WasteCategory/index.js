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
const WasteCategory = ({ handleReset, setActiveTab }) => {
  const [mode, setMode] = useState("list");
  const [nameMode, setNameMode] = useState("view");
  const { previewMode, allSelectedRuleList } = useSelector(
    (state) => state.workplanReducer
  );
  const dispatch = useDispatch();
  return (
    <Box sx={{ overflowX: "hidden" }}>
      {mode === "list" ? (
        <WasteCategoryList
          setMode={setMode}
          setActiveTab={setActiveTab}
          nameMode={nameMode}
          setNameMode={setNameMode}
        />
      ) : (
        <WasteCategoryCreate
          setMode={setMode}
          nameMode={nameMode}
          setActiveTab={setActiveTab}
          setNameMode={setNameMode}
        />
      )}

      {mode === "list" && !previewMode && (
        <Box bgcolor={'#fff'}>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bottom: "5px",
              left: "1rem",
              width: "100%%",
              flexDirection: localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row'
            }}

          >
            <BackButton onClick={() => setActiveTab("when")} />
            <ContainedButton
              showIcon={false}
              sx={{ marginLeft: "auto" }}
              onClick={() => {
                if (allSelectedRuleList && allSelectedRuleList.length > 0) {
                  dispatch(
                    setWorkplanAllFilter({
                      thresholdTab: 1,
                    })
                  );
                } else {
                  toast.error('Please select atleast one waste category.')
                }

              }}
            >
              {translate("Select Collection Reason")}
            </ContainedButton>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default WasteCategory;
