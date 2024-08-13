
import { onFetchWorkplanStart } from "@/Redux/Action/mapAction";
import { fetchWorkplan } from "@/Redux/Action/workplanAction";
import { Box, styled, Typography } from "@mui/material";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";

const CustomBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ active }) => ({
  background: active ? "#fff" : "none",
  display: "inline-flex",
  alignItems: "center",
  borderRadius: active ? "8px" : "0",
  padding: "4px 12px 4px 12px",
  boxShadow: active ? "0px 2px 8px 0px #00000014" : 'none',

  borderRight: "1px solid #DEDEDE",
  cursor: "pointer",
  transition: "all .2s",
}));
function WorkplanTab({ setActive, active, map = false }) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  useEffect(() => {
    if (map) {
        dispatch(onFetchWorkplanStart(undefined, 1, 10, "All", null, active))
    } else {
      dispatch(fetchWorkplan(false, active));
    }
  }, [active,map]);

  return (
    <Box display={"flex"} m={"10px 0"}>
      <CustomBox onClick={() => setActive("all")} active={active === "all"}>
        <Typography fontSize={"14px"} fontWeight={"500"}>
          {translate("All Workplan")}
        </Typography>
      </CustomBox>
      <CustomBox onClick={() => setActive("user")} active={active === "user"}>
        <Typography fontSize={"14px"} fontWeight={"500"}>
          {translate("My Workplan")}

        </Typography>
      </CustomBox>
      <CustomBox
        onClick={() => setActive("shared")}
        active={active === "shared"}
      >
        <Typography fontSize={"14px"} fontWeight={"500"}>
          {translate("Shared Workplan")}

        </Typography>
      </CustomBox>
    </Box>
  );
}

export default WorkplanTab;
