import {
  Box,
  ClickAwayListener,
  Grow,
  Paper,
  Popper,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import React, { useState } from "react";
import Calendar from "./Calendar";

import { InsertInvitation } from "@mui/icons-material";
import moment from "moment";
import calenderSvg from "./../../../assets/images/calendar.svg";

const CustomTextField = styled((props) => (
  <TextField
    disableGutters
    elevation={0}
    square
    {...props}
    InputProps={{
      endAdornment: <InsertInvitation />,
    }}
  />
))(({ theme }) => ({
  fontSize: "13px",
  borderRadius: "7px",
  height: "35px",
}));

function CalendarDialog({
  open,
  setOpen,
  handleClose,
  periodDate,
  setPeriodDate,
  repeat,
  startTime,
  dateRange,
  setDateRange,
  setRepeat,
  setStartTime,
}) {
  const anchorRef = React.useRef(null);
  const dateFrom = null;
  const dateTo = null;

  return (
    <div ref={anchorRef} className="create-alert-calender">
      <Box display={"flex"} flexDirection={"column"} gap={"5px"}>
        <TextField
          onClick={() => {
            setOpen(!open);
          }}
          size="small"
          value={
            Boolean(dateFrom) && !Boolean(dateTo)
              ? String(moment(String(dateFrom)).format("DD/MM/YY"))
              : Boolean(dateTo)
              ? `${moment(String(dateFrom)).format("DD/MM/YY")} - ${moment(
                  String(dateTo)
                ).format("DD/MM/YY")}`
              : ""
          }
          placeholder="Time, Date"
          style={{ borderRadius: "5px", outline: "none" }}
          
        />
       {anchorRef && <span
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
          }}
        >
          <img src={calenderSvg} alt="calendar" />
        </span>}
      </Box>

      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        placement={"bottom-start"}
        disablePortal={false}
        style={{ paddingTop: "17px", zIndex: 99999 }}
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
          <ClickAwayListener onClickAway={handleClose}>
            <Grow
              {...TransitionProps}
              style={{
                transformOrigin:
                  placement === "bottom" ? "center top" : "center bottom",
              }}
            >
              <Box
                component={Paper}
                p={"20px"}
                sx={{ borderRadius: "30px" }}
                width={"750px"}
                minHeight={"501px"}
                boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
              >
                <Calendar
                  periodDate={periodDate}
                  setPeriodDate={setPeriodDate}
                  repeat={repeat}
                  setRepeat={setRepeat}
                  startTime={startTime}
                  setStartTime={setStartTime}
                  dateRange={dateRange}
                  setDateRange={setDateRange}
                />
              </Box>
            </Grow>
          </ClickAwayListener>
        )}
      </Popper>
    </div>
  );
}

export default CalendarDialog;
