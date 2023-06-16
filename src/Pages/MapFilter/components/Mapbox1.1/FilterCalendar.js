import { LocalizationProvider, PickersDay, StaticDateRangePicker } from '@/Components/DatePickers';
import { AdapterMoment } from '@/Components/DatePickers/AdapterMoment';
import SingleCalendarRangePicker from '@/Components/SingleCalendarRangePicker';
import { filterDestinationStart, setAllFilter } from '@/Redux/Action/mapAction';
import { CalendarMonth, Close, InsertInvitation } from '@mui/icons-material';
import { Box, Card, ClickAwayListener, Grow, IconButton, Popper, TextField, Typography, styled } from '@mui/material'
import moment from 'moment';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';



const CustomTextField = styled((props) => (
  <TextField disableGutters elevation={0} square {...props} InputProps={{
    endAdornment: <InsertInvitation />
  }} />
))(({ theme }) => ({
  fontSize: '13px',
  borderRadius: '7px'
}));

const CustomPickersDay = styled(PickersDay, {
  shouldForwardProp: (prop) =>
    prop !== 'isExact' && prop !== 'isFirstDay' && prop !== 'isLastDay'
})(({ theme, dayIsBetween, isFirstDay, isLastDay, isExact }) => ({
  '.Mui-selected': {
    background: '#8260CA',
    color: '#fff'
  },
  '&.Mui-selected:hover': {
    background: '#8260CA',
    color: '#fff'
  },
  '&.Mui-selected:focus': {
    background: '#8260CA',
    color: '#fff'
  },
  '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight':
  {
    background:
      'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA',
    color: '#fff',
    '&>div>button': {
      color: '#fff'
    }
  },
  '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight:hover':
  {
    background:
      'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA',
    color: '#fff',
    '&>div>button': {
      color: '#fff'
    }
  },
  '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight:focus':
  {
    background:
      'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA',
    color: '#fff',
    '&>div>button': {
      color: '#fff'
    }
  }
}));
const renderWeekPickerDay = (day, DateRangeDayProps) => {
  return (
    <CustomPickersDay
      {...DateRangeDayProps}
      isExact={false}
    />
  );
};

function FilterCalendar({
  setZoom
}) {
  const dispatch = useDispatch()
  const anchorRef = React.useRef(null)
  const { selectedDate: {
    dateFrom,
    dateTo
  } } = useSelector((state) => state.mapReducer);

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
    return moment(date).format('YYYY-MM-DD');
  }
  return (
    <Box position={'relative'}>
      <SingleCalendarRangePicker
        dateFrom={dateFrom}
        dateTo={dateTo}
        onChange={(newValue) => {
          if (newValue[0] && !newValue[1]) {
            dispatch(
              setAllFilter({
                selectedDate: {
                  name: '2023',
                  dateFrom: formatCheckInOutDate(newValue[0]),
                  dateTo: formatCheckInOutDate(newValue[0])
                }
              })
            )
          } else {
            dispatch(
              setAllFilter({
                selectedDate: {
                  name: '2023',
                  dateFrom: formatCheckInOutDate(newValue[0]),
                  dateTo: formatCheckInOutDate(newValue[1])
                }
              })
            )


          }
          dispatch(
            filterDestinationStart()
          )
          if (setZoom) {
            setZoom(6)
          }
        }}
      />

    </Box>
  )
}

export default FilterCalendar