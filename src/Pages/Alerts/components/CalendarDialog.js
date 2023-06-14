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

function CalendarDialog() {
  const anchorRef = React.useRef(null);
  const [open, setOpen] = useState(false);
  const dateFrom = null;
  const dateTo = null;

  const handleClickAway = () => {
    setOpen(false);
  };

  return (
    <div ref={anchorRef} className="create-alert-calender">
      <Box display={"flex"} flexDirection={"column"} gap={"5px"}>
        <input
          onClick={() => {
            setOpen(true);
          }}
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
        <span
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
          }}
        >
          <img src={calenderSvg} alt="calendar" />
        </span>
      </Box>

      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        placement={"bottom-start"}
        disablePortal={false}
        style={{ zIndex: 99999, paddingTop: "17px" }}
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
              width={"501px"}
              boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
            >
             
                <Calendar
                  handleReset={() => {}}
                  stateSelectedDate={() => {}}
                  setStateSelectedDate={() => {}}
                  stateSelectedRange={null}
                  setStateSelectedRange={() => {}}
                  stateIsFlexible={null}
                  setStateIsFlexible={() => {}}
                  setStateIsDynamicDate={() => {}}
                  stateIsDynamicDate={null}
                  onHide ={()=>setOpen(false)}
                />
            
            </Box>
          </Grow>
        )}
      </Popper>
    </div>
  );
}

export default CalendarDialog;
