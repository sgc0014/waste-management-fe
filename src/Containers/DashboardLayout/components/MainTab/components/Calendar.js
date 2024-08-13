import {
  Chip,
  IconButton,
  styled,
  Tab,
  Tabs,
  TextField,
  Typography as MuiTypography,
} from "@mui/material";
import { Box } from "@mui/system";
import React, { Fragment, useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import Slider from "react-slick";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  CalendarPicker,
  LocalizationProvider,
  StaticDateRangePicker,
  DateRangePickerDay as PickersDay,
} from "@/Components/DatePickers";
import { AdapterMoment } from "@/Components/DatePickers/AdapterMoment";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import { useDispatch, useSelector } from "react-redux";
import {
  filterStart,
  setAllFilter,
  setFilter,
} from "@/Redux/Action/filterAction";
import moment from "moment";
import { StyledTab, StyledTabs } from "@/Components/CustomTabs";
import { useTranslation } from "react-i18next";

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 500,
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
  stateDashboardType,
}) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const {
    selectedDate: { dateFrom, dateTo, name },
    isFlexible,
    defaultDateFrom,
    defaultDateTo,
    dashboardType,
  } = useSelector((state) => state.filterReducer);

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
    {
      name: "Last Month",
      value: [
        moment().subtract(1, "months").startOf("month"),
        moment().subtract(1, "months").endOf("month"),
      ],
    },
  ];

  useEffect(() => {
    if (!isFlexible && dateTo && dateFrom) {
      setDate([dateFrom, dateTo]);
      setSelectedCalendarChip({ name });
      // setSelectedCalendarChip
    }
  }, [dateFrom, isFlexible]);

  useEffect(() => {
    if (stateIsFlexible) {
      setValue(1);
      setStateIsDynamicDate(false); //on flexible remove flexible condition
    } else {
      setValue(0);
    }
  }, [stateIsFlexible]);

  console.log("stateIsFlexible", stateIsFlexible);
  const handleChange = (event, newValue) => {
    if (newValue !== 0) {
      setStateIsFlexible(true);
    } else {
      setStateIsFlexible(false);
    }
  };

  const handleCalendarChipClick = (calendarData) => {
    if (calendarData && calendarData?.value) {
      setSelectedCalendarChip(calendarData);
      setDate(calendarData?.value);
      setStateIsDynamicDate(true);

      if (
        calendarData?.value &&
        calendarData?.value[0] &&
        calendarData?.value[1]
      ) {
        handleSetSelectedDate({
          name: calendarData?.name,
          dateFrom: calendarData?.value[0].format("YYYY-MM-DD") ?? "",
          dateTo: calendarData?.value[1].format("YYYY-MM-DD") ?? "",
        });
      } else {
        handleSetSelectedDate({
          name: calendarData?.name,
        });
      }
    } else {
      setSelectedCalendarChip({
        name: calendarData?.name,
      });
      setDate([null, null]);
      setStateIsDynamicDate(false);
      if (
        calendarData?.value &&
        calendarData?.value[0] &&
        calendarData?.value[1]
      ) {
        handleSetSelectedDate({
          name: calendarData?.name,
          dateFrom: calendarData?.value[0].format("YYYY-MM-DD"),
          dateTo: calendarData?.value[1].format("YYYY-MM-DD"),
        });
      } else {
        handleSetSelectedDate({
          name: calendarData?.name,
        });
      }
    }
  };

  const handleSetSelectedDate = (data, flexible) => {
    setStateSelectedDate(data);
    console.log("flexible", flexible);
    if (flexible && data?.defaultDateFrom) {
      console.log("data?.defaultDateFrom", data?.defaultDateFrom);
      dispatch(
        setAllFilter({
          defaultDateFrom: data?.defaultDateFrom,
          defaultDateTo: data?.defaultDateTo,
        })
      );
    }
    // setStateSelectedRange(data);
  };
  const handleSetSelectedRange = (data) => {
    setStateSelectedRange(data);
  };

  const renderWeekPickerDay = (day, DateRangeDayProps) => {
    return (
      <CustomPickersDay
        isExact={selectedCalendarChip?.name?.includes("Exact")}
        {...DateRangeDayProps}
      />
    );
  };
  return (
    <Box>
      <Box dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}>
        {stateDashboardType !== "container" && (
          <StyledTabs value={value} onChange={handleChange}>
            <StyledTab label={translate("Choose Start End Date")} />
            <StyledTab label={translate("Compare")} />
          </StyledTabs>
        )}
      </Box>

      {stateDashboardType === "container" || value === 0 ? (
        <Box>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <Box display={"flex"} justifyContent={"center"} pt={"22px"}>
              <StaticDateRangePicker
                disableFuture
                displayStaticWrapperAs="desktop"
                value={date}
                renderDay={renderWeekPickerDay}
                onChange={(newValue) => {
                  if (newValue[0] && !newValue[1]) {
                    setDate([newValue[0], newValue[0]]);
                    setSelectedCalendarChip({ name: "Exact Dates" });

                    handleSetSelectedDate({
                      name: "Exact Dates",
                      dateFrom: newValue[0].format("YYYY-MM-DD"),
                      dateTo: newValue[0].format("YYYY-MM-DD"),
                    });
                  } else {
                    setDate(newValue);
                    setSelectedCalendarChip({ name: "Exact Dates" });
                    handleSetSelectedDate({
                      name: "Exact Dates",
                      dateFrom: newValue[0].format("YYYY-MM-DD"),
                      dateTo: newValue[1].format("YYYY-MM-DD"),
                    });
                  }
                }}
                renderInput={(startProps, endProps) => (
                  <React.Fragment>
                    <TextField {...startProps} />
                    <Box sx={{ mx: 2 }}> to </Box>
                    <TextField {...endProps} />
                  </React.Fragment>
                )}
              />
            </Box>
          </LocalizationProvider>
          <Box
            p={"16px 0"}
            display={"flex"}
            gap={"27px"}
            justifyContent={"center"}
            margin={"0 auto"}
          >
            {calendarChip.map((calendarData) => (
              <Chip
                onClick={() => handleCalendarChipClick(calendarData)}
                sx={{
                  opacity:
                    calendarData?.name === selectedCalendarChip?.name
                      ? "1"
                      : "0.2",
                  border: "1px solid #181C32",
                }}
                variant="outlined"
                label={
                  <Typography1>{translate(calendarData?.name)}</Typography1>
                }
              />
            ))}
          </Box>
        </Box>
      ) : (
        <Box>
          <FlexibleDate
            selected={date}
            handleSetSelectedDate={handleSetSelectedDate}
            stateSelectedDate={stateSelectedDate}
            stateSelectedRange={stateSelectedRange}
            handleSetSelectedRange={handleSetSelectedRange}
            defaultDateFrom={defaultDateFrom}
            defaultDateTo={defaultDateTo}
            stateIsFlexible={stateIsFlexible}
          />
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

const MonthTypo = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "23.4px",
  color: "text.primary",
}));
const Week2Typo = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "23.4px",
  color: "text.primary",
}));
const FlexibleDate = ({
  handleSetSelectedDate,
  stateSelectedDate,
  stateSelectedRange,
  handleSetSelectedRange,
  defaultDateFrom,
  defaultDateTo,
  stateIsFlexible,
}) => {
  const {t:translate} = useTranslation()

  const dates = [
    {
      name: "Last Week",
      defaultDateFrom: moment()
        .subtract(1, "weeks")
        .startOf("week")
        .format("YYYY-MM-DD"),
      defaultDateTo: moment()
        .subtract(1, "weeks")
        .endOf("week")
        .format("YYYY-MM-DD"),
      dateFrom: moment().startOf("weeks").format("YYYY-MM-DD"),
      dateTo: moment().endOf("weeks").format("YYYY-MM-DD"),
    },
    {
      name: "Last Month",
      defaultDateFrom: moment()
        .subtract(1, "month")
        .startOf("month")
        .format("YYYY-MM-DD"),
      defaultDateTo: moment()
        .subtract(1, "month")
        .endOf("month")
        .format("YYYY-MM-DD"),
      dateFrom: moment().startOf("month").format("YYYY-MM-DD"),
      dateTo: moment().endOf("month").format("YYYY-MM-DD"),
    },
    {
      name: "Last_Quarter",
      defaultDateFrom: moment()
        .subtract(1, "quarter")
        .startOf("quarter")
        .format("YYYY-MM-DD"),
      defaultDateTo: moment()
        .subtract(1, "quarter")
        .endOf("quarter")
        .format("YYYY-MM-DD"),
      dateFrom: moment().startOf("quarter").format("YYYY-MM-DD"),
      dateTo: moment().endOf("quarter").format("YYYY-MM-DD"),
    },
    {
      name: "Last Year",
      defaultDateFrom: moment()
        .subtract(1, "year")
        .startOf("year")
        .format("YYYY-MM-DD"),
      defaultDateTo: moment()
        .subtract(1, "year")
        .endOf("year")
        .format("YYYY-MM-DD"),
      dateFrom: moment().startOf("year").format("YYYY-MM-DD"),
      dateTo: moment().endOf("year").format("YYYY-MM-DD"),
    },
  ];

  const checkIfFuture = (dateToCheck) => {
    return (
      !moment().isSame(
        moment(dateToCheck),
        orderedType[0]?.type.toLowerCase() ?? "year"
      ) && moment().isAfter(moment(dateToCheck))
    );
  };

  const newYear = [moment().year(), moment().subtract("1", "year").year()];

  const month = () => {
    let allMonths = [];
    newYear.forEach((year) => {
      moment.months().forEach((newMonth, index) => {
        const data = {
          name: newMonth,
          year: year,
          defaultDateFrom: moment(`${year}-${index + 1}-01`)
            .startOf("month")
            .format("YYYY-MM-DD"),
          defaultDateTo: moment(`${year}-${index + 1}-01`)
            .endOf("month")
            .format("YYYY-MM-DD"),
          type: "Month",
          dateFrom: moment().startOf("month").format("YYYY-MM-DD"),
          dateTo: moment().endOf("month").format("YYYY-MM-DD"),
        };

        allMonths.push(data);
        return data;
      });
      return year;
    });
    return allMonths;
  };
  const weeks = () => {
    let allWeeks = [];
    newYear.forEach((year) => {
      Array.apply(null, Array(moment().weeksInYear())).forEach((el, index) => {
        const data = {
          name: translate(`Week ${index + 1}`),
          year: year,
          defaultDateFrom: moment()
            .year(year)
            .week(index + 1)
            .startOf("week")
            .format("YYYY-MM-DD"),
          defaultDateTo: moment()
            .year(year)
            .week(index + 1)
            .endOf("week")
            .format("YYYY-MM-DD"),
          type: "Week",
          dateFrom: moment().startOf("week").format("YYYY-MM-DD"),
          dateTo: moment().endOf("week").format("YYYY-MM-DD"),
        };
        allWeeks.push(data);

        return data;
      });

      return year;
    });
    return allWeeks;
  };
  console.log("weeks", weeks());
  const Quarters = () => {
    const newYear = ["2023", "2022", "2021"];

    let allQuarters = [];
    newYear.forEach((year) => {
      Array.apply(null, Array(4)).forEach((el, index) => {
        const data = {
          name: translate(`Quarter ${index + 1}`),
          year: year,
          dateFrom: moment().startOf("quarters").format("YYYY-MM-DD"),
          dateTo: moment().endOf("quarters").format("YYYY-MM-DD"),
          type: "Quarter",
          defaultDateFrom: moment()
            .year(year)
            .quarters(index + 1)
            .startOf("quarters")
            .format("YYYY-MM-DD"),
          defaultDateTo: moment()
            .year(year)
            .quarters(index + 1)
            .endOf("quarters")
            .format("YYYY-MM-DD"),
        };

        allQuarters.push(data);
        return data;
      });

      return year;
    });
    return allQuarters;
  };

  const Years = () => {
    const newYear = ["2017", "2018", "2019", "2020", "2021", "2022", "2023"];
    let allYears = [];
    newYear.forEach((year) => {
      const data = {
        name: year,
        defaultDateFrom: moment(`${year}-01-01`)
          .startOf("year")
          .format("YYYY-MM-DD"),
        defaultDateTo: moment(`${year}-01-01`)
          .endOf("year")
          .format("YYYY-MM-DD"),
        type: "Year",
        dateFrom: moment().startOf("year").format("YYYY-MM-DD"),
        dateTo: moment().endOf("year").format("YYYY-MM-DD"),
      };
      allYears.push(data);

      return year;
    });
    return allYears;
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

  const [orderedType, setOrderedType] = useState(Years());
  const [sliderRef, setsliderRef] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (
      sliderRef !== null &&
      orderedType &&
      orderedType[0] &&
      !orderedType[0]?.type.includes(stateSelectedRange?.name)
    ) {
      const selected = stateSelectedRange?.name?.includes("Week")
        ? weeks()
        : stateSelectedRange?.name?.includes("Month")
        ? month()
        : stateSelectedRange?.name?.includes("Quarter")
        ? Quarters()
        : Years();
      setOrderedType(selected);
      const index = selected.findIndex(
        (el) => defaultDateFrom === el?.defaultDateFrom
      );
      if (sliderRef !== null) {
        if (index !== -1) {
          sliderRef?.slickGoTo(index);
        } else {
          sliderRef?.slickGoTo(0);
        }
      }
    }
  }, [stateSelectedRange, sliderRef]);

  return (
    <Box
      display={"flex"}
      justifyContent={"center"}
      flexDirection={"column"}
      alignItems={"center"}
    >
      {}
      <Box p={"21px 0"}>
        <Typography>{translate("Choose dates to compare with")}</Typography>
      </Box>
      <Box p={"10px 0"} display={"flex"} gap={"27px"}>
        {dates.map((date) => (
          <Chip
            onClick={() => {
              handleSetSelectedRange(date);
              handleSetSelectedDate(date, true);
            }}
            sx={{
              opacity: date?.name === stateSelectedRange?.name ? "1" : "0.2",
              border: "1px solid #181C32",
            }}
            variant="outlined"
            label={<Typography1>{translate(date?.name)}</Typography1>}
          />
        ))}
      </Box>
      <Box width={"100%"} p={"55px 42px 10px"}>
        <Slider {...settings} ref={(slider) => setsliderRef(slider)}>
          {orderedType &&
            orderedType.map((data) => (
              <div>
                <Box
                  sx={{
                    cursor: "pointer",
                    opacity: checkIfFuture(data?.defaultDateFrom) ? "1" : "0.4",
                  }}
                  height={"124px"}
                  borderRadius={"12px"}
                  border={"1px solid #EBEBEB"}
                  width={"124px"}
                  display={"flex"}
                  justifyContent={"center"}
                  flexDirection={"column"}
                  alignItems={"center"}
                  bgcolor={
                    checkIfFuture(data?.defaultDateFrom)
                      ? "transparent"
                      : "#f3f3f3"
                  }
                  onClick={() => {
                    if (checkIfFuture(data?.defaultDateFrom)) {
                      handleSetSelectedDate(data, true);
                    }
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
                    {stateIsFlexible &&
                      defaultDateFrom === data?.defaultDateFrom &&
                      defaultDateTo === data?.defaultDateTo && (
                        <Fragment>
                          <IconButton
                            sx={{
                              width: "20px",
                              height: "20px",
                              background: "#E6E6E6",
                            }}
                          >
                            <CloseIcon
                              sx={{ width: "16px ", height: "16px" }}
                            />
                          </IconButton>
                          <IconButton
                            sx={{
                              width: "20px",
                              height: "20px",
                              bgcolor: "success.main",
                            }}
                          >
                            <DoneIcon
                              sx={{
                                width: "16px ",
                                height: "16px",
                                color: "#fff",
                              }}
                            />
                          </IconButton>
                        </Fragment>
                      )}
                  </Box>
                  <CalendarTodayIcon />
                  <MonthTypo
                    paddingTop={
                      !stateSelectedRange?.name?.includes("Week")
                        ? stateSelectedRange?.name?.includes("Year")
                          ? "19px"
                          : "7px"
                        : 0
                    }
                  >
                    {translate(data?.name)}
                  </MonthTypo>
                  {stateSelectedRange?.name?.includes("Week") && (
                    <Week2Typo>
                      {moment(data?.defaultDateFrom).format("D/M")}-
                      {moment(data?.defaultDateTo).format("D/M")}
                    </Week2Typo>
                  )}
                  <Week2Typo
                    paddingTop={
                      !stateSelectedRange?.name?.includes("Week") ? "4px" : 0
                    }
                  >
                    {data?.year}
                  </Week2Typo>
                </Box>
              </div>
            ))}
        </Slider>
      </Box>
    </Box>
  );
};

export default Calendar;
