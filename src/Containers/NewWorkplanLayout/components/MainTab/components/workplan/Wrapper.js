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
  if (expand) {
    document.body.classList.add("disable-scroll");
  } else {
    document.body.classList.remove("disable-scroll");
  }
  return (
    <Popper
      open={expand && activeTab === activeValue}
      anchorEl={anchorRef.current}
      role={undefined}
      transition
      placement={placement ?? "bottom"}
      disablePortal={false}
      style={{
        zIndex: 1200,
        paddingTop: "20px",
        maxWidth: "45%",
        width: "100%",
        margin: "0 auto",
      }}
      modifiers={{
        flip: {
          enabled: true,
        },
        preventOverflow: {
          enabled: true,
          boundariesElement: "scrollParent",
        },
      }}
      disableEnforceFocus
    >
      {({ TransitionProps, placement }) => (
        <Grow {...TransitionProps}>{children}</Grow>
      )}
    </Popper>
  );
}

export default Wrapper;
