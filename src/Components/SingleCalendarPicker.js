import {
  DatePicker,
  LocalizationProvider,
  DateRangePickerDay as PickersDay,
  StaticDateRangePicker,
} from "@/Components/DatePickers";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";
import { AdapterMoment } from "@/Components/DatePickers/AdapterMoment";
import { setAllFilter } from "@/Redux/Action/mapAction";
import {
  CalendarMonth,
  CalendarToday,
  Close,
  InsertInvitation,
} from "@mui/icons-material";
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
  Chip,
} from "@mui/material";
import moment from "moment";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Typography1 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "24px",
  color: "#717171",
}));
const CustomTextField = styled((props) => (
  <TextField
    disableGutters
    elevation={0}
    square
    {...props}
    autoComplete="off"
    sx={
      props.headerDesign
        ? {
            "& .MuiOutlinedInput-root": {
              // - The Input-root, inside the TextField-root
              "& fieldset": {
                // - The <fieldset> inside the Input-root
                border: "1px solid #E9E9ED", // - Set the Input border
              },
              "&:hover fieldset": {
                border: "1px solid #E9E9ED", // - Set the Input border when parent has :hover
              },
              "&.Mui-focused fieldset": {
                // - Set the Input border when parent is focused
                border: "1px solid #E9E9ED",
              },
            },
          }
        : {
            width: "300px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "23px",

              // - The Input-root, inside the TextField-root
              "& fieldset": {
                // - The <fieldset> inside the Input-root
                border: "1px solid rgba(24, 28, 50, 1)", // - Set the Input border
              },
              "&:hover fieldset": {
                border: "1px solid rgba(24, 28, 50, 1)", // - Set the Input border when parent has :hover
              },
              "&.Mui-focused fieldset": {
                // - Set the Input border when parent is focused
                border: "1px solid rgba(24, 28, 50, 1)",
              },
            },
          }
    }
    InputProps={{
      endAdornment: (
        <InsertInvitation
          style={{
            fill: props.headerDesign ? "#82859B" : "rgba(24, 28, 50, 1)",
          }}
        />
      ),
      style: props.headerDesign
        ? {
            borderRadius: "50px",
            background: "#F8F8F8",
            maxWidth: "170px",
          }
        : {
            color: "#717171",
          },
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

function SingleCalendarPicker({
  date,
  onChange,
  label,
  placeholder = null,
  headerDesign = false,
  showChip = true,
  clearAction=false
}) {
  const dispatch = useDispatch();
  const anchorRef = React.useRef(null);

  const location = useLocation();
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState( {
    name: "Exact Dates",
  },);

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

  const handleCalendarChipClick = (data) => {
    setActive(data);
  };
  const {t:translate} = useTranslation()

  return (
    <Box
      position={"relative"}
      sx={{ maxWidth: headerDesign ? "220px" : "auto" }}
    >
      <Box ref={anchorRef} display={"inline-flex"}>
        <Box display={"flex"} flexDirection={"column"} gap={"5px"}>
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
            headerDesign={headerDesign}
            inputProps={{
              placeholder: placeholder,
              borderRadius: "50%",
              style: headerDesign
                ? {
                    padding: "6.5px 14px",
                  }
                : {},
            }}
            value={
              date
                ? String(moment(String(date)).format("DD/MM/YYYY"))
                : "DD/MM/YYYY"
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
              sx={{ zIndex: 99999 }}
            >
              {({ TransitionProps }) => (
                <Grow {...TransitionProps} timeout={350}>
                  <Box
                    component={Card}
                    borderRadius={"20px"}
                    boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
                  >
                    <StaticDatePicker
                      displayStaticWrapperAs="desktop"
                      ref={anchorRef}
                      value={date}
                      componentsProps={{

                        actionBar:{
                          actions:clearAction ?['clear']:[]
                        }
                      }}
                      onChange={(newValue) => {
                        setOpen(false);
                        onChange(newValue);
                      }}
                      InputProps={{
                        placeholder: "Today",
                        style: {
                          flexDirection: "row-reverse",
                        },
                      }}
                      components={{
                        OpenPickerIcon: CalendarToday,
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          size="small"
                          maxRows={"40px"}
                          InputProps={{
                            placeholder: "DD/MM/YYYY", // Placeholder text
                            style: { maxWidth: "150px" },
                          }}
                        />
                      )}
                    />
                   {showChip && <Box
                      p={"16px 10px"}
                      display={"flex"}
                      gap={"4px"}
                      margin={"0 auto"}
                      flexWrap={'wrap'}
                      maxWidth={'376px'}
                      mt={'-27px'}
                      sx={{
                        direction:  localStorage.getItem("language") === "he"
                        ? "rtl"
                        : "ltr",
                      }}
                    >
                      {calendarChip.map((calendarData) => (
                        <Chip
                          onClick={() => handleCalendarChipClick(calendarData)}
                          sx={{
                            opacity:
                              calendarData?.name === active?.name ? "1" : "0.2",
                            border: "1px solid #181C32",
                            marginTop:'5px'
                          }}
                          variant="outlined"
                          label={
                            <Typography1>
                              {translate(calendarData?.name)}
                            </Typography1>
                          }
                        />
                      ))}
                    </Box>}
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

export default SingleCalendarPicker;
