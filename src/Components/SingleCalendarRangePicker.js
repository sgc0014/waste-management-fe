import {
  LocalizationProvider,
  DateRangePickerDay as PickersDay,
  StaticDateRangePicker,
} from "@/Components/DatePickers";
import { AdapterMoment } from "@/Components/DatePickers/AdapterMoment";
import { setAllFilter } from "@/Redux/Action/mapAction";
import { CalendarMonth, Close, InsertInvitation } from "@mui/icons-material";
import {
  Box,
  Card,
  ClickAwayListener,
  Grow,
  IconButton,
  Popper,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import moment from "moment";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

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
}));

const CustomPickersDay = styled(PickersDay, {
  shouldForwardProp: (prop) =>
    prop !== "isExact" && prop !== "isFirstDay" && prop !== "isLastDay",
})(({ theme, dayIsBetween, isFirstDay, isLastDay, isExact }) => ({
  ".Mui-selected": {
    background: "#8260CA",
    color: "#fff",
  },
  "&.Mui-selected:hover": {
    background: "#8260CA",
    color: "#fff",
  },
  "&.Mui-selected:focus": {
    background: "#8260CA",
    color: "#fff",
  },
  "&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight":
  {
    background:
      "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
    color: "#fff",
    "&>div>button": {
      color: "#fff",
    },
  },
  "&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight:hover":
  {
    background:
      "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
    color: "#fff",
    "&>div>button": {
      color: "#fff",
    },
  },
  "&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight:focus":
  {
    background:
      "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
    color: "#fff",
    "&>div>button": {
      color: "#fff",
    },
  },
}));
const renderWeekPickerDay = (day, DateRangeDayProps) => {
  return <CustomPickersDay {...DateRangeDayProps} isExact={false} />;
};

function SingleCalendarRangePicker({ dateFrom, dateTo, onChange, label,placeholder=null }) {
  const dispatch = useDispatch();
  const anchorRef = React.useRef(null);

  const location = useLocation();
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = (event) => {
    if (
      anchorRef.current &&
      event &&
      anchorRef.current.contains(event.target)
    ) {
      return;
    }

    setOpen(false);
  };

  function formatCheckInOutDate(date) {
    return moment(date).format("YYYY-MM-DD");
  }
  const {t:translate} = useTranslation()

  return (
    <Box position={"relative"} sx={{ maxWidth: "220px" }}>
      <Box ref={anchorRef} display={"inline-flex"}>
        <Box display={"flex"} flexDirection={"column"} gap={"5px"}>
          {!location.pathname.includes("newWorkplan") && (
            <Typography fontSize={"small"} color={"grey"}>
              {label ? label : `${translate("Select Date")}:`}
            </Typography>
          )}

          <CustomTextField
            onClick={() => {
              handleOpen();
            }}
            size={"small"}
            sx={{
              "& .css-19qh8xo-MuiInputBase-input-MuiOutlinedInput-input": {
                color: "#B5B5C3",
              },
            }}
            inputProps={{
              placeholder:placeholder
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
          />

        </Box>
        <LocalizationProvider dateAdapter={AdapterMoment}>
          <ClickAwayListener onClickAway={handleClose}>
            <Popper
              open={open}
              anchorEl={anchorRef.current}
              transition
              placement="bottom-start"
              sx={{ zIndex: 1700 }}
            >
              {({ TransitionProps }) => (
                <Grow {...TransitionProps} timeout={350}>
                  <Box
                    component={Card}
                    borderRadius={"20px"}
                    boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
                  >
                    <Box display={"flex"} width={"100%"} justifyContent={"end"}>
                      <IconButton onClick={() => handleClose()}>
                        <Close />
                      </IconButton>
                    </Box>
                    <Box>
                      <Typography textAlign={"center"} fontSize={"15px"}>
                        Select Date(s):
                      </Typography>

                      <StaticDateRangePicker
                        disableFuture
                        displayStaticWrapperAs="desktop"
                        value={[dateFrom, dateTo]}
                        renderDay={renderWeekPickerDay}
                        calendars={1}
                        onChange={(newValue) => {
                          onChange(newValue);
                        }}
                      />
                    </Box>
                  </Box>
                </Grow>
              )}
            </Popper>
          </ClickAwayListener>
        </LocalizationProvider>
      </Box>
    </Box>
  );
}

export default SingleCalendarRangePicker;
