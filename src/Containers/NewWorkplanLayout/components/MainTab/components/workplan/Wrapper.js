import { Grow, Paper, Popper } from "@mui/material";
import { Box } from "@mui/system";
import React from "react";

function Wrapper({
  expand,
  activeTab,
  anchorRef,
  activeValue,
  children,
  placement,
  transformOrigin,
}) {
  return (
    <Popper
      open={expand && activeTab === activeValue}
      anchorEl={anchorRef.current}
      role={undefined}
      transition
      placement={placement ?? "bottom"}
      disablePortal={false}
      style={{ zIndex: 1200, paddingTop: "20px",  left: "30%",
      }}
      modifiers={{
        flip: {
          enabled: true,
        },
        preventOverflow: {
          enabled: true,
          boundariesElement: "scrollParent",
        }
      }}

      disableEnforceFocus
    >
      {({ TransitionProps, placement }) => (
        <Grow
          {...TransitionProps}
          style={{
     
            transform: "translate(-190px, 3px)", 
            transformOrigin:
              transformOrigin ?? placement === "bottom"
                ? "center top"
                : "center bottom",
          }}
        >
          {children}
        </Grow>
      )}
    </Popper>
  );
}

export default Wrapper;
