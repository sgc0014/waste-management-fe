import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { translate } from "@/helpers/common";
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
} from "@/Components/DatePickers";
import { AdapterMoment } from "@/Components/DatePickers/AdapterMoment";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import CalendarTodayIcon from "@/assets/images/calendar.svg";
import { BackButton, ContainedButton } from "@/Components/Buttons";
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
  setActiveTab,
  enableEdit,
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
    previewMode,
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
    if (newValue === 0) {
      setStateIsFlexible(true);
      setStateIsDynamicDate(false);
      setValue(newValue);
    }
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
  const handleSetSelectedDate = (name) => {
    let final = [];
    if (day_week_month.find((el) => el === name)) {
      final = day_week_month.filter((el) => el !== name);
      if (repeat === "weekly") {
        final = final.sort((a, b) => weekOrder[a] - weekOrder[b]);
      } else if (repeat === "monthly") {
        final = final.sort((a, b) => monthOrder[a] - monthOrder[b]);
      }

      dispatch(
        setWorkplanAllFilter({
          day_week_month: final,
        })
      );
    } else {
      final = [...day_week_month, name];
      if (repeat === "weekly") {
        final = final.sort((a, b) => weekOrder[a] - weekOrder[b]);
      } else if (repeat === "monthly") {
        final = final.sort((a, b) => monthOrder[a] - monthOrder[b]);
      }

      dispatch(
        setWorkplanAllFilter({
          day_week_month: final,
        })
      );
    }
  };

  const handleChangeHour = (event) => {
    dispatch(
      setWorkplanAllFilter({
        start_time: {
          ...start_time,
          hours: event.target.value,
        },
      })
    );
  };
  const handleChangeMin = (event) => {
    dispatch(
      setWorkplanAllFilter({
        start_time: {
          ...start_time,
          minutes: event.target.value,
        },
      })
    );
  };
  const handleChangeType = (event) => {
    dispatch(
      setWorkplanAllFilter({
        start_time: {
          ...start_time,
          type: event.target.value,
        },
      })
    );
  };
  const handleChangeDay = (event) => {
    dispatch(
      setWorkplanAllFilter({
        period: event.target.value,
      })
    );
  };

  const month = () => {
    const newYear = [moment().year(), moment().subtract("1", "year").year()];

    let allMonths = [];
    newYear.forEach((year) => {
      moment.months().forEach((newMonth, index) => {
        const data = {
          name: newMonth,
          year: year,
          dateFrom: moment(`${year}-${index + 1}-01`)
            .startOf("month")
            .format("YYYY-MM-DD"),
          dateTo: moment(`${year}-${index + 1}-01`)
            .endOf("month")
            .format("YYYY-MM-DD"),
        };

        allMonths.push(data);
        return data;
      });
      return year;
    });
    return allMonths;
  };
  const weekName = () => {
    var date = moment();
    let dayNumber = 7;
    let weekName = [];
    for (let index = 1; index <= 7; index++) {
      let dayString = date.day(index).format("dddd");
      const data = {
        name: dayString,
        year: moment().year(),
        dateFrom: moment(`${moment().year()}-${index + 1}-01`)
          .startOf("month")
          .format("YYYY-MM-DD"),
        dateTo: moment(`${moment().year()}-${index + 1}-01`)
          .endOf("month")
          .format("YYYY-MM-DD"),
      };
      weekName.push(data);
    }

    return weekName;
  };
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
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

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

  return (
    <Box>
      <StyledTabs value={value} onChange={handleChange}>
        <StyledTab
          whereSection={true}
          label={translate("Set Workplan Period")}
        />
        <StyledTab
          whereSection={true}
          label={`${translate(repeat)}: ${start_time?.hours}:${
            start_time?.minutes
          }`}
        />
        <div
          style={{
            height: "15px",
            width: "10px",
            border: "1.5px solid #000",
            borderRadius: "10px",
            marginTop: "1.2rem",
          }}
        ></div>
        <StyledTab
          whereSection={true}
          label={`${translate("Every")} ${period} ${
            repeat === "daily"
              ? translate("Day")
              : repeat === "weekly"
              ? translate("Week")
              : translate("Month")
          }`}
        />
      </StyledTabs>
      {value === 0 ? (
        <Box pt={"32px "}>
          <Box
            display={"flex"}
            justifyContent={"center"}
            flexDirection={"column"}
            alignItems={"center"}
            gap={"10px"}
          >
            <Typography>
              {translate("What is the Start Day of the Workplan?")}
            </Typography>
            <Box display={"flex"} alignItems={"center"} gap={"20px"}>
              <Box>
                <LocalizationProvider dateAdapter={AdapterMoment}>
                  <Typography fontWeight={400}>{translate("Date")}</Typography>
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
                        placeholder: "Today",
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
                          maxRows={"40px"}
                          InputProps={{
                            placeholder: "Today", // Placeholder text
                            style: { maxWidth: "150px" },
                          }}
                        />
                      )}
                    />
                  </ClickAwayListener>
                </LocalizationProvider>
              </Box>
              <Box>
                <Typography>{translate("Start Time")}</Typography>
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
            <Typography>{translate("Repeat Period Every")}</Typography>
            <Box
              display={"flex"}
              flexDirection={"column"}
              alignItems={"center"}
              gap={"15px"}
              width={"100%"}
            >
              <Box display={"flex"} gap={"5px"}>
                <Chip
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter({
                        repeat: "daily",
                        day_week_month: [],
                      })
                    );
                  }}
                  sx={{
                    opacity: repeat === "daily" ? "1" : "0.2",
                    border: "1px solid #181C32",
                  }}
                  variant="outlined"
                  label={<Typography1> {translate("Day")}</Typography1>}
                />
                <Chip
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter({
                        repeat: "weekly",
                        day_week_month: ["Sunday"],
                      })
                    );
                  }}
                  sx={{
                    opacity: repeat === "weekly" ? "1" : "0.2",
                    border: "1px solid #181C32",
                  }}
                  variant="outlined"
                  label={<Typography1> {translate("Week")}</Typography1>}
                />
                <Chip
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter({
                        repeat: "monthly",
                        day_week_month: ["January"],
                      })
                    );
                  }}
                  sx={{
                    opacity: repeat === "monthly" ? "1" : "0.2",
                    border: "1px solid #181C32",
                  }}
                  variant="outlined"
                  label={<Typography1> {translate("Month")}</Typography1>}
                />
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                  <Typography4> {translate("Repeat every")}</Typography4>
                  <Select
                    value={period}
                    label="Age"
                    onChange={handleChangeDay}
                    disablePortal
                    IconComponent={KeyboardArrowDownIcon}
                    style={{ height: "35px", zIndex: 1301 }}
                  >
                    <MenuItem value={1}>1</MenuItem>
                    <MenuItem value={2}>2</MenuItem>
                    <MenuItem value={3}>3</MenuItem>
                    <MenuItem value={4}>4</MenuItem>
                    <MenuItem value={5}>5</MenuItem>
                  </Select>
                  <Typography4 variant={"caption"}>
                    {repeat === "daily"
                      ? translate("Days")
                      : repeat === "weekly"
                      ? translate("Weeks")
                      : translate("Months")}
                  </Typography4>
                </Box>
              </Box>
            </Box>
            {repeat === "monthly" ? (
              <Box position={"relative"} width={"100%"} p={"10px 42px 10px"}>
                <Slider {...settings}>
                  {month().map((data) => (
                    <div>
                      <Box
                        sx={{ cursor: "pointer" }}
                        height={"124px"}
                        borderRadius={"12px"}
                        border={"1px solid #EBEBEB"}
                        width={"124px"}
                        display={"flex"}
                        justifyContent={"center"}
                        flexDirection={"column"}
                        alignItems={"center"}
                        bgcolor={"transparent"}
                        onClick={() => {
                          handleSetSelectedDate(data?.name);
                        }}
                      >
                        <Box
                          display={"flex"}
                          justifyContent={"space-between"}
                          alignItems={"center"}
                          flexDirection={"row"}
                          width={"100%"}
                          padding={"1px 6px"}
                          height={"22px"}
                        >
                          {day_week_month.includes(data?.name) && (
                            <Fragment>
                              <IconButton
                                sx={{
                                  width: "15px",
                                  height: "15px",
                                  background: "#E6E6E6",
                                }}
                              >
                                <CloseIcon
                                  sx={{ width: "7px ", height: "7px" }}
                                />
                              </IconButton>
                              <IconButton
                                sx={{
                                  width: "15px",
                                  height: "15px",
                                  bgcolor: "success.main",
                                }}
                              >
                                <DoneIcon
                                  sx={{
                                    width: "7px ",
                                    height: "7px",
                                    color: "#fff",
                                  }}
                                />
                              </IconButton>
                            </Fragment>
                          )}
                        </Box>
                        <CalendarTodayIcon />
                        <MonthTypo>{translate(data?.name)}</MonthTypo>
                        {/* <MonthTypo>{data?.year}</MonthTypo> */}
                      </Box>
                    </div>
                  ))}
                </Slider>
              </Box>
            ) : repeat === "weekly" ? (
              <Box>
                <Box
                  display={"flex"}
                  justifyContent={"center"}
                  gap={"8px"}
                  position={"relative"}
                  width={"100%"}
                  p={"1px 47px 9px"}
                >
                  {weekName()
                    .slice(0, 4)
                    .map((data) => (
                      <div>
                        <Box
                          sx={{ cursor: "pointer" }}
                          height={"55px"}
                          borderRadius={"12px"}
                          border={"1px solid #EBEBEB"}
                          width={"100px"}
                          display={"flex"}
                          justifyContent={"center"}
                          flexDirection={"column"}
                          alignItems={"center"}
                          bgcolor={"transparent"}
                          position={"relative"}
                          onClick={() => {
                            handleSetSelectedDate(data?.name);
                          }}
                        >
                          <Box
                            display={"flex"}
                            justifyContent={"space-between"}
                            alignItems={"center"}
                            flexDirection={"row"}
                            width={"100%"}
                            padding={"1px 6px"}
                            height={"22px"}
                            position={"absolute"}
                            top={"0px"}
                          >
                            {day_week_month.includes(data?.name) && (
                              <Fragment>
                                <IconButton
                                  sx={{
                                    width: "14px",
                                    height: "14px",
                                    background: "#E6E6E6",
                                  }}
                                >
                                  <CloseIcon
                                    sx={{ width: "7px ", height: "7px" }}
                                  />
                                </IconButton>
                                <IconButton
                                  sx={{
                                    width: "14px",
                                    height: "14px",
                                    bgcolor: "success.main",
                                  }}
                                >
                                  <DoneIcon
                                    sx={{
                                      width: "7px ",
                                      height: "7px",
                                      color: "#fff",
                                    }}
                                  />
                                </IconButton>
                              </Fragment>
                            )}
                          </Box>
                          <MonthTypo>{translate(data?.name)}</MonthTypo>
                          {/* <MonthTypo>{data?.year}</MonthTypo> */}
                        </Box>
                      </div>
                    ))}
                </Box>
                <Box
                  display={"flex"}
                  justifyContent={"center"}
                  gap={"8px"}
                  position={"relative"}
                  width={"100%"}
                  p={"10px 42px 10px"}
                >
                  {weekName()
                    .slice(4)
                    .map((data) => (
                      <div>
                        <Box
                          sx={{ cursor: "pointer" }}
                          height={"55px"}
                          borderRadius={"12px"}
                          border={"1px solid #EBEBEB"}
                          width={"100px"}
                          display={"flex"}
                          justifyContent={"center"}
                          flexDirection={"column"}
                          alignItems={"center"}
                          bgcolor={"transparent"}
                          position={"relative"}
                          onClick={() => {
                            handleSetSelectedDate(data?.name);
                          }}
                        >
                          <Box
                            display={"flex"}
                            justifyContent={"space-between"}
                            alignItems={"center"}
                            flexDirection={"row"}
                            width={"100%"}
                            padding={"1px 6px"}
                            height={"22px"}
                            position={"absolute"}
                            top={"0px"}
                          >
                            {day_week_month.includes(data?.name) && (
                              <Fragment>
                                <IconButton
                                  sx={{
                                    width: "15px",
                                    height: "15px",
                                    background: "#E6E6E6",
                                  }}
                                >
                                  <CloseIcon
                                    sx={{ width: "7px ", height: "7px" }}
                                  />
                                </IconButton>
                                <IconButton
                                  sx={{
                                    width: "15px",
                                    height: "15px",
                                    bgcolor: "success.main",
                                  }}
                                >
                                  <DoneIcon
                                    sx={{
                                      width: "7px ",
                                      height: "7px",
                                      color: "#fff",
                                    }}
                                  />
                                </IconButton>
                              </Fragment>
                            )}
                          </Box>
                          <MonthTypo>{translate(data?.name)}</MonthTypo>
                          {/* <MonthTypo>{data?.year}</MonthTypo> */}
                        </Box>
                      </div>
                    ))}
                </Box>
              </Box>
            ) : (
              ""
            )}
          </Box>
        </Box>
      ) : value === 1 ? (
        <Box></Box>
      ) : (
        <Box></Box>
      )}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {!previewMode && <BackButton onClick={() => setActiveTab("where")} />}{" "}
        {!previewMode && (
          <ContainedButton setActiveTab={() => setActiveTab("what")}>
            Next Step
          </ContainedButton>
        )}
      </Box>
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

const MonthTypo = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "23.4px",
  color: "text.primary",
  paddingTop: "0",
}));

export default Calendar;
