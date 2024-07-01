import { fetchWorkplan } from "@/Redux/Action/workplanAction";
import { Box, styled, Typography } from "@mui/material";
import { useEffect } from "react";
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
  boxShadow: active ? "0px 2px 1px 0px #0000000A" : "none",
  borderRight: "1px solid #DEDEDE",
  cursor: "pointer",
  transition: "all .2s",
}));
function WorkplanTab({ setActive, active }) {
    const dispatch = useDispatch()
    useEffect(() => {
         dispatch(fetchWorkplan(false,active))
    }, [active])
    
    return (
      <Box display={"flex"} m={"10px 0"}>
        <CustomBox onClick={() => setActive("all")} active={active === "all"}>
          <Typography fontSize={"14px"} fontWeight={"500"}>
            All Workplan
          </Typography>
        </CustomBox>
        <CustomBox onClick={() => setActive("my")} active={active === "my"}>
          <Typography fontSize={"14px"} fontWeight={"500"}>
            My Workplan
          </Typography>
        </CustomBox>
        <CustomBox
          onClick={() => setActive("shared")}
          active={active === "shared"}
        >
          <Typography fontSize={"14px"} fontWeight={"500"}>
            Shared Workplan
          </Typography>
        </CustomBox>
      </Box>
    );
  }

  export default WorkplanTab
  