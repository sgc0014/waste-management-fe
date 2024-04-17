import React from "react";
import { Slide, Box, Button } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";

function SliderDrawer({
  visible: expand = false,
  children,
  activeMapTab,
  onExpand,
  onCollapse,
}) {
  return (
    <Box>
      <Slide direction="left" in={expand}>
        <Box
          position="fixed"
          sx={{
            right: 0,
            top: 0,
            bottom: 0,
            zIndex: 99998,
            boxShadow: "0px 0px 40px 0px #523F6926",
            overflowY:'auto'
          }}
          bgcolor={"white"}
        >
          {children}
        </Box>
      </Slide>

    
    </Box>
  );
}

export default SliderDrawer;
