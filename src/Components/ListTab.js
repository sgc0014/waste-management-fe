
import { onFetchWorkplanStart } from "@/Redux/Action/mapAction";
import { fetchWorkplan } from "@/Redux/Action/workplanAction";
import { Box, styled, Typography } from "@mui/material";
import { useEffect, useState } from "react";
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
  boxShadow: active ? "0px 2px 8px 0px #00000014" : "none",

  borderRight: "1px solid #DEDEDE",
  cursor: "pointer",
  transition: "all .2s",
}));
function ListTab({ active,setActive,tabs }) {
 
  const {t:translate} = useTranslation()

  return (
    <Box display={"flex"} m={"14px 0"}>
      {tabs.map((tab) => (
        <CustomBox
          onClick={() => {
            setActive(tab?.value);
          }}
          active={active === tab?.value}
        >
          <Typography fontSize={"14px"} fontWeight={"500"}>
            {translate(tab?.title)}
          </Typography>
        </CustomBox>
      ))}
    </Box>
  );
}

export default ListTab;
