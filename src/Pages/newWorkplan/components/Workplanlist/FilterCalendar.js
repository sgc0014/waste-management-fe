import { PickersDay } from '@/Components/DatePickers';
import SingleCalendarRangePicker from '@/Components/SingleCalendarRangePicker';
import { setAllFilter } from '@/Redux/Action/mapAction';
import { setNewWorkplanAllFilter } from '@/Redux/Action/newWorkplanAction';
import { fetchWorkplan, setWorkplanAllFilter } from '@/Redux/Action/workplanAction';
import { InsertInvitation } from '@mui/icons-material';
import { Box, TextField, styled } from '@mui/material';
import moment from 'moment';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';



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

function FilterCalendar({
  setZoom
}) {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch()
  const anchorRef = React.useRef(null)
  const {
    searchWord,
    searchCity,
    searchStatus,
    searchCustomer,
    page,
    searchDateFrom,
    searchDateTo,
    searchWorkplanList,
    searchExecutedDate,
    workplanType
  } = useSelector(state => state.workplanReducer)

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
  return (
    <Box position={"relative"}>
      <SingleCalendarRangePicker
        dateFrom={searchDateFrom}
        dateTo={searchDateTo}
        placeholder={translate("Choose Interval")}
        onChange={(newValue) => {
          if (newValue[0] && !newValue[1]) {
            dispatch(
              setWorkplanAllFilter({
                searchDateFrom: formatCheckInOutDate(newValue[0]),
                searchDateTo: formatCheckInOutDate(newValue[0]),

              })
            );


          } else {
            dispatch(
              setWorkplanAllFilter({
                searchDateFrom: formatCheckInOutDate(newValue[0]),
                searchDateTo: formatCheckInOutDate(newValue[1]),
              })
            );
            dispatch(fetchWorkplan())

          }
          dispatch(setWorkplanAllFilter({
            searchPeriod: null
          }))

          if (setZoom) {
            setZoom(6);
          }


        }}
      />
    </Box>
  );
}

export default FilterCalendar;
