import { LocalizationProvider, PickersDay, StaticDateRangePicker } from '@/Components/DatePickers';
import { AdapterMoment } from '@/Components/DatePickers/AdapterMoment';
import { setAllFilter } from '@/Redux/Action/mapAction';
import { Box, ClickAwayListener, Grow, Popper, TextField, Typography, styled } from '@mui/material'
import moment from 'moment';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';



const CustomTextField = styled((props) => (
  <TextField disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  fontSize: '13px'

}));

const CustomPickersDay = styled(PickersDay, {
  shouldForwardProp: (prop) =>
    prop !== 'isExact' && prop !== 'isFirstDay' && prop !== 'isLastDay'
})(({ theme, dayIsBetween, isFirstDay, isLastDay, isExact }) => ({
  ...(!isExact && {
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
  }),

  ...(isExact && {
    '.Mui-selected': {
      background: '#000000',
      color: '#fff'
    },
    '.Mui-selected:hover': {
      background: '#000000',
      color: '#fff'
    },
    '.Mui-selected:focus': {
      background: '#000000',
      color: '#fff'
    },
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight':
    {
      background: '#F1F1F1',
      color: '#000'
    },
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight> div > .MuiDateRangePickerDay-dayInsideRangeInterval':
    {
      color: '#000'
    },
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight> div > .MuiDateRangePickerDay-dayInsideRangeInterval:hover':
    {
      color: '#000'
    },
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight> div > .MuiDateRangePickerDay-dayInsideRangeInterval:focus':
    {
      color: '#000'
    }
  })
}));
const renderWeekPickerDay = (day, DateRangeDayProps) => {
  return (
    <CustomPickersDay
      {...DateRangeDayProps}
    />
  );
};

function FilterCalendar() {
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
    console.log(event, anchorRef.current &&
      event &&
      anchorRef.current.contains(event.target))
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
    return moment(date).format('DD/MM/YY');
  }
  return (
    <Box position={'relative'}>
      <Box
        ref={anchorRef}
        display={'inline-flex'}
      >
        <Box display={'flex'} flexDirection={'column'} gap={'5px'}>

          <Typography fontSize={'small'} color={'grey'} >
            Select Date(s):
          </Typography>

          <CustomTextField
            onClick={() => {

              handleOpen();
            }}
            size={'small'}

            value={
              Boolean(dateFrom) && !Boolean(dateTo)
                ? String((dateFrom))
                :
                Boolean(dateTo)
                  ? `${String((dateFrom))}-${String((dateTo))}`
                  : ''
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
                  <div>

                    <StaticDateRangePicker
                      disableFuture
                      displayStaticWrapperAs="desktop"
                      value={[dateFrom, dateTo]}
                      calendars={1}
                      onChange={(newValue) => {
                        if (newValue[0] && !newValue[1]) {
                          setValue([formatCheckInOutDate(newValue[0]), formatCheckInOutDate(newValue[0])]);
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
                          setOpen(false)


                        }
                      }}

                    />
                  </div>

                </Grow>

              )}
            </Popper>


          </ClickAwayListener>
        </LocalizationProvider>

      </Box >
    </Box>
  )
}

export default FilterCalendar