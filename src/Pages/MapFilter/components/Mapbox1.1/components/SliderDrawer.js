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
    <Box sx={{direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'}}>
      <Slide direction={localStorage.getItem('language') === 'he' ?"right":"left"} in={expand}>
        <Box
          position="fixed"
          sx={{
            right: localStorage.getItem('language') === 'he' ? 'unset':0,
            left: localStorage.getItem('language') === 'he' ? 0:'unset',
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
