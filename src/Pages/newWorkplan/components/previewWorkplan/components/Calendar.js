import { Button, ClickAwayListener, Grow, Paper, Popper } from "@mui/material";
import { Box } from "@mui/system";
import React from "react";
import Calendar from "../../../../../Containers/WorkplanLayout/components/MainTab/components/workplan/When/Calendar";
import { useTranslation } from "react-i18next";


function CalendarComponent({}) {
  const {t:translate} = useTranslation()

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedOptions, setSelectedOptions] = React.useState([]);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  console.log("sdsd", open);
  const handleClose = (e) => {
    console.log("sdsd", e.target.tagName);

    if (
      e &&
      e.target &&
      (e.target.id === "calendar" || e.target.tagName === "BODY")
    ) {
      return;
    }
    setAnchorEl(null);
  };

  return (
    <div>
      <Button
        id="calendar"
        onClick={handleClick}
        variant="contained"
        color={"secondary"}
      >
        {translate("Set Again")}
      </Button>

      <ClickAwayListener onClickAway={handleClose}>
        <Popper
          placement="bottom-end"
          onClose={handleClose}
          open={open}
          anchorEl={anchorEl}
          role={undefined}
          transition
          disablePortal={false}
          style={{ zIndex: 1200, paddingTop: "17px" }}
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
            <Grow {...TransitionProps}>
              <Box
                component={Paper}
                p={"20px"}
                sx={{ borderRadius: "30px" }}
                width={"860px"}
                boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
              >
                <Calendar />
              </Box>
            </Grow>
          )}
        </Popper>
      </ClickAwayListener>
    </div>
  );
}

export default CalendarComponent;
