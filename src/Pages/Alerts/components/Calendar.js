import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  Chip,
  ClickAwayListener,
  IconButton,
  MenuItem,
  Typography as MuiTypography,
  Select,
  TextField,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import moment from "moment";
import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import {
  DatePicker,
  LocalizationProvider,
  DateRangePickerDay as PickersDay,
  StaticDateRangePicker,
} from "@/Components/DatePickers";
import { AdapterMoment } from "@/Components/DatePickers/AdapterMoment";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import CalendarTodayIcon from "@/assets/images/calendar.svg";
const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 500,
  lineHeight: "23.5px",
}));

const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "13px",
  fontWeight: 400,
  lineHeight: "23.5px",
}));

const CustomPickersDay = styled(PickersDay, {
  shouldForwardProp: (prop) =>
    prop !== "isExact" && prop !== "isFirstDay" && prop !== "isLastDay",
})(({ theme, dayIsBetween, isFirstDay, isLastDay, isExact }) => ({
  ...(!isExact && {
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
  }),

  ...(isExact && {
    ".Mui-selected": {
      background: "#000000",
      color: "#fff",
    },
    ".Mui-selected:hover": {
      background: "#000000",
      color: "#fff",
    },
    ".Mui-selected:focus": {
      background: "#000000",
      color: "#fff",
    },
    "&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight":
      {
        background: "#F1F1F1",
        color: "#000",
      },
    "&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight> div > .MuiDateRangePickerDay-dayInsideRangeInterval":
      {
        color: "#000",
      },
    "&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight> div > .MuiDateRangePickerDay-dayInsideRangeInterval:hover":
      {
        color: "#000",
      },
    "&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight> div > .MuiDateRangePickerDay-dayInsideRangeInterval:focus":
      {
        color: "#000",
      },
  }),
}));
function Calendar({
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange,
  setStateSelectedRange,
  stateIsFlexible,
  setStateIsFlexible,
  stateIsDynamicDate,
  setStateIsDynamicDate,
  onHide,
}) {
  const dispatch = useDispatch();
  const {
    selectedDate: { dateFrom, dateTo, name },
    isFlexible,
    start_date,
    start_time,
    repeat,
    period,
    day_week_month,
  } = useSelector((state) => state.workplanReducer);

  const [value, setValue] = useState(0);
  const [date, setDate] = useState([null, null]);
  const [selectedCalendarChip, setSelectedCalendarChip] = useState({
    name: "Exact Dates",
  });
  const calendarChip = [
    {
      name: "Exact Dates",
    },
    {
      name: "Last Day",
      value: [moment().subtract(1, "days"), moment()],
    },
    {
      name: "Last 7 Days",
      value: [moment().subtract(7, "days"), moment()],
    },
    {
      name: "Last 14 Days",
      value: [moment().subtract(14, "days"), moment()],
    },
    {
      name: "Last 30 Days",
      value: [moment().subtract(30, "days"), moment()],
    },
  ];

  useEffect(() => {
    if (!isFlexible && dateTo && dateFrom) {
      setDate([dateFrom, dateTo]);
      setSelectedCalendarChip({ name });
      // setSelectedCalendarChip
    }
  }, [dateFrom, isFlexible]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const weekOrder = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };
  const monthOrder = {
    January: 0,
    February: 1,
    March: 2,
    April: 3,
    May: 4,
    June: 5,
    July: 6,
    August: 7,
    September: 8,
    October: 9,
    November: 10,
    December: 11,
  };

  const handleChangeHour = (event) => {};
  const handleChangeMin = (event) => {};
  const handleChangeType = (event) => {};

  function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <ArrowForwardIcon
        className={className}
        style={{ ...style, display: "block", fill: "#000" }}
        onClick={onClick}
      />
    );
  }

  function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <ArrowBackIcon
        className={className}
        style={{ ...style, display: "block", fill: "#000" }}
        onClick={onClick}
      />
    );
  }

  const checkIfFuture = (dateToCheck) => {
    return moment().isAfter(moment(dateToCheck));
  };
  const [isOpen, setIsOpen] = useState(false);
  const [calendarDate, setCalendarDate] = useState(null);

  const anchorRef = React.useRef < HTMLDivElement > null;

  const handleClose = (event) => {
    console.log("a");
    // if (
    //   anchorRef.current &&
    //   event &&
    //   anchorRef.current.contains(event.target)
    // ) {
    //   return;
    // }

    setIsOpen(false);
  };

  const handleClickAway = ()=>{
    onHide();
  }

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box>
        <StyledTabs
          value={value}
          onChange={handleChange}
          style={{ width: "auto" }}
        >
          <StyledTab label="Set Period" />
          <StyledTab label={`Select Dates`} />
        </StyledTabs>
        {value === 0 ? (
          <Box
          // p={'18px'}
          >
            <Box
              display={"flex"}
              justifyContent={"center"}
              flexDirection={"column"}
              alignItems={"center"}
              gap={"10px"}
            >
              <Box display={"flex"} alignItems={"center"} gap={"20px"}>
                <Box>
                  <LocalizationProvider dateAdapter={AdapterMoment}>
                    <Typography fontWeight={400}>Date</Typography>
                    <ClickAwayListener onClickAway={handleClose}>
                      <DatePicker
                        ref={anchorRef}
                        value={start_date}
                        onChange={(newValue) => {
                          dispatch(
                            setWorkplanAllFilter({
                              start_date: moment(newValue).format("YYYY-MM-DD"),
                            })
                          );
                          setIsOpen(false);
                        }}
                        InputProps={{
                          style: {
                            flexDirection: "row-reverse",
                            
                          },
                        }}
                        components={{
                          OpenPickerIcon: CalendarTodayIcon,
                        }}
                        PopoverProps={{
                          onClose: () => {
                            setIsOpen(false);
                          },
                         
                        }}
                        onClose={() => {
                          setIsOpen(true);
                        }}
                        open={isOpen}
                        renderInput={(params) => (
                          <TextField
                            onClick={() => {
                              setIsOpen(true);
                            }}
                            {...params}
                            size="small"
                          />
                        )}
                      />
                    </ClickAwayListener>
                  </LocalizationProvider>
                </Box>
                <Box>
                  <Typography>Start Time</Typography>
                  <Box display={"flex"} alignItems={"center"} gap={"6px"}>
                    <Select
                      value={start_time?.hours}
                      onChange={handleChangeHour}
                      disablePortal
                      style={{ height: "35px" }}
                      IconComponent={KeyboardArrowDownIcon}
                    >
                      <MenuItem value={"01"}>01</MenuItem>
                      <MenuItem value={"02"}>02</MenuItem>
                      <MenuItem value={"03"}>03</MenuItem>
                      <MenuItem value={"04"}>04</MenuItem>
                      <MenuItem value={"05"}>05</MenuItem>
                      <MenuItem value={"06"}>06</MenuItem>
                      <MenuItem value={"07"}>07</MenuItem>
                      <MenuItem value={"08"}>08</MenuItem>
                      <MenuItem value={"09"}>09</MenuItem>
                      <MenuItem value={"10"}>10</MenuItem>
                      <MenuItem value={"11"}>11</MenuItem>
                      <MenuItem value={"12"}>12</MenuItem>
                    </Select>
                    <Select
                      value={start_time?.minutes}
                      onChange={handleChangeMin}
                      disablePortal
                      IconComponent={KeyboardArrowDownIcon}
                      style={{ height: "35px" }}
                    >
                      <MenuItem value={"00"}>00</MenuItem>
                      <MenuItem value={"10"}>10</MenuItem>
                      <MenuItem value={"20"}>20</MenuItem>
                      <MenuItem value={"30"}>30</MenuItem>
                      <MenuItem value={"40"}>40</MenuItem>
                      <MenuItem value={"50"}>50</MenuItem>
                      <MenuItem value={"60"}>60</MenuItem>
                    </Select>
                    <Select
                      value={start_time?.type}
                      onChange={handleChangeType}
                      disablePortal
                      IconComponent={KeyboardArrowDownIcon}
                      style={{ height: "35px" }}
                    >
                      <MenuItem value={"am"}>AM</MenuItem>
                      <MenuItem value={"pm"}>PM</MenuItem>
                    </Select>
                  </Box>
                </Box>
              </Box>
              <Typography>Repeat Period Every</Typography>
              <Box
                display={"flex"}
                flexDirection={"column"}
                alignItems={"center"}
                gap={"15px"}
              >
                <Box display={"flex"} gap={"5px"}>
                  <Chip
                    onClick={() => {}}
                    sx={{
                      opacity: repeat === "daily" ? "1" : "0.2",
                      border: "1px solid #181C32",
                    }}
                    variant="outlined"
                    label={<Typography1>24h</Typography1>}
                  />
                  <Chip
                    onClick={() => {}}
                    sx={{
                      opacity: repeat === "weekly" ? "1" : "0.2",
                      border: "1px solid #181C32",
                    }}
                    variant="outlined"
                    label={<Typography1>48h</Typography1>}
                  />
                  <Chip
                    onClick={() => {}}
                    sx={{
                      opacity: repeat === "monthly" ? "1" : "0.2",
                      border: "1px solid #181C32",
                    }}
                    variant="outlined"
                    label={<Typography1>72h</Typography1>}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        ) : (
          <Box>
            <LocalizationProvider dateAdapter={AdapterMoment}>
              <Box display={"flex"} justifyContent={"center"} pt={"22px"}>
                <StaticDateRangePicker
                  disableFuture
                  displayStaticWrapperAs="desktop"
                  value={date}
                  onChange={(newValue) => {}}
                />
              </Box>
            </LocalizationProvider>
          </Box>
        )}
      </Box>
    </ClickAwayListener>
  );
}

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "24px",
  color: "#717171",
}));

export default Calendar;
