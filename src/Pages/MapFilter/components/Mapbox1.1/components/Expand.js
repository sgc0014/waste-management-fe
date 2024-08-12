import React, { useState } from "react";
import { Box, Divider, Button, styled, Collapse, Fade } from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const CustomButton = styled(Button)({
  background: "#DEDEDE",
  color: "black",
  borderRadius: "20px",
  fontSize: "10px",
  "&:hover": {
    background: "#DEDEDE",
    color: "black",
    boxShadow: "none",
  },
  "&:active": {
    boxShadow: "none",
    background: "#DEDEDE",
    color: "black",
  },
  "&:focus": {
    background: "#DEDEDE",
    color: "black",
  },
});

function Expand({ ExpandView, CollapseView,defaultValue=false }) {
  const [isCollapse, setCollapse] = useState(defaultValue);
  const {t:translate} = useTranslation()

  return (
    <div>
      <Collapse in={!isCollapse} collapsedSize={25}>
        <Box>
          {isCollapse ? <Fade in={true}>{CollapseView}</Fade> : ExpandView}
        </Box>
      </Collapse>
      <Box display={"flex"} mt={'-11px'} alignItems={"center"} pb={"14px"} width={"100%"}>
        <Divider style={{ width: "83%" }} />
        <CustomButton
          onClick={() => setCollapse((prev) => !prev)}
          variant="contained"
          endIcon={isCollapse ? <KeyboardArrowDown /> : <KeyboardArrowUp />}
          size="small"
        >
          {isCollapse ? translate("Expand") : translate("Collapse")}
        </CustomButton>
      </Box>
    </div>
  );
}

export default Expand;
