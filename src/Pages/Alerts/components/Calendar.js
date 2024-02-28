import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { MenuProps } from "react-select";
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
import { hours } from "react-big-calendar/lib/utils/dates";
// import CalendarTodayIcon from "@/assets/images/calendar.svg";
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
  periodDate,
  setPeriodDate,
  repeat,
  setRepeat,
  startTime,
  dateRange,
  setDateRange,
  setStartTime,
}) {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeHour = (event) => {
    setStartTime((prev) => ({
      ...prev,
      hours: event?.target.value,
    }));
  };
  const handleChangeMin = (event) => {
    setStartTime((prev) => ({
      ...prev,
      minute: event?.target.value,
    }));
  };
  const handleChangeType = (event) => {
    setStartTime((prev) => ({
      ...prev,
      type: event?.target.value,
    }));
  };

  const [isOpen, setIsOpen] = useState(false);

  const anchorRef =null;

  return (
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
            className="calendar-dailog"
            mt={"63px"}
          >
            <Box display={"flex"} alignItems={"center"} gap={"20px"}>
              <Box>
                <LocalizationProvider dateAdapter={AdapterMoment}>
                  <Typography fontWeight={400}>Date</Typography>
                  <DatePicker
                    ref={anchorRef}
                    value={periodDate}
                    onChange={(newValue) => {
                      setIsOpen(false);
                      setPeriodDate(moment(newValue).format("YYYY-MM-DD"));
                    }}
                    
                    InputProps={{
                      style: {
                        flexDirection: "row-reverse",
                      },
                    }}
                    // components={{
                    //   OpenPickerIcon: CalendarTodayIcon,
                    // }}
                    PopoverProps={{
                      onClose: () => {
                        setIsOpen(false);
                      },
                      
                    }}
                    PopperProps={{
                      style: { zIndex: 1000000}}}
                  
                    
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
                </LocalizationProvider>
              </Box>
              <Box>
                <Typography>Start Time</Typography>
                <Box display={"flex"} alignItems={"center"} gap={"6px"}>
                  <Select
                    value={startTime?.hours}
                    onChange={handleChangeHour}
                    disablePortal
                    style={{ height: "35px",zIndex:999999 }}
                     MenuProps={{
                      style:{zIndex:999999}
                     }}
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
                    value={startTime?.minutes}
                    onChange={handleChangeMin}
                    disablePortal
                    IconComponent={KeyboardArrowDownIcon}
                    style={{ height: "35px",zIndex:999999 }}
                    MenuProps={{
                      style:{zIndex:999999}
                     }}
                            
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
                    value={startTime?.type}
                    onChange={handleChangeType}
                    disablePortal
                    IconComponent={KeyboardArrowDownIcon}
                    style={{ height: "35px",zIndex:999999 }}
                    MenuProps={{
                      style:{zIndex:999999}
                     }}
                        
                  >
                    <MenuItem value={"am"}>AM</MenuItem>
                    <MenuItem value={"pm"}>PM</MenuItem>
                  </Select>
                </Box>
              </Box>
            </Box>
            <Typography
              style={{
                marginTop: "63px",
              }}
            >
              Repeat Period Every
            </Typography>
            <Box
              display={"flex"}
              flexDirection={"column"}
              alignItems={"center"}
              gap={"15px"}
            >
              <Box display={"flex"} gap={"5px"}>
                <Chip
                  onClick={() => {
                    setRepeat(24);
                  }}
                  sx={{
                    opacity: repeat === 24 ? "1" : "0.2",
                    border: "1px solid #181C32",
                  }}
                  variant="outlined"
                  label={<Typography1>24h</Typography1>}
                />
                <Chip
                  onClick={() => {
                    setRepeat(48);
                  }}
                  sx={{
                    opacity: repeat === 48 ? "1" : "0.2",
                    border: "1px solid #181C32",
                  }}
                  variant="outlined"
                  label={<Typography1>48h</Typography1>}
                />
                <Chip
                  onClick={() => {
                    setRepeat(72);
                  }}
                  sx={{
                    opacity: repeat === 72 ? "1" : "0.2",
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
                value={dateRange}
                onChange={(newValue) => {
                  setDateRange([
                    moment(newValue[0]).format("YYYY-MM-DD"),
                    moment(newValue[1]).format("YYYY-MM-DD"),
                  ]);
                }}
              />
            </Box>
          </LocalizationProvider>
        </Box>
      )}
    </Box>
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
