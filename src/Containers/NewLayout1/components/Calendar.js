import { Chip, IconButton, styled, Tab, Tabs, TextField, Typography as MuiTypography } from '@mui/material';
import { Box } from '@mui/system'
import React, { Fragment, useEffect, useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import Slider from "react-slick";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { CalendarPicker, LocalizationProvider, StaticDateRangePicker, DateRangePickerDay as PickersDay } from '../../../Components/DatePickers';
import { AdapterMoment } from '../../../Components/DatePickers/AdapterMoment';
import CloseIcon from '@mui/icons-material/Close';
import DoneIcon from '@mui/icons-material/Done';
import { useDispatch, useSelector } from 'react-redux';
import { filterStart, setFilter } from '../../../Redux/Action/filterAction';
import moment from 'moment';

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 500,
  lineHeight: '23.5px'

}));
const StyledTabs = styled((props) => (
  <Tabs
    {...props}
    TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }}
  />
))({
  background: '#EBEBEB',
  borderRadius: '29px',
  padding: '4px 6px',
  width: '708px',
  margin: '0 auto',
  '& .MuiTabs-indicator': {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    display: 'none'
  },
  '& .MuiTabs-indicatorSpan': {
    maxWidth: 0,
    width: '100%',
  },
});

const StyledTab = styled((props) => <Tab disableRipple {...props} />)(
  ({ theme }) => ({
    textTransform: 'none',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.pxToRem(15),
    marginRight: theme.spacing(1),
    color: theme.palette.text.primary,
    paddingTop: '17px',
    paddingBottom: '17px',
    borderRadius: '29px',
    width: '50%',
    '&.Mui-selected': {
      color: theme.palette.text.primary,
      background: '#fff'
    },
    '&.Mui-focusVisible': {
      backgroundColor: 'rgba(100, 95, 228, 0.32)',
    },
  }),
);

const CustomPickersDay = styled(PickersDay, {
  shouldForwardProp: (prop) =>
    prop !== 'isExact' && prop !== 'isFirstDay' && prop !== 'isLastDay',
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
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight': {
      background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA',
      color: '#fff',
      '&>div>button': {
        color: '#fff',

      }
    },
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight:hover': {
      background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA',
      color: '#fff',
      '&>div>button': {
        color: '#fff',

      }
    },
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
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight': {
      background: '#F1F1F1',
      color: '#000'
    },
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight> div > .MuiDateRangePickerDay-dayInsideRangeInterval': {
      color: '#000'

    },
    '&.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight> div > .MuiDateRangePickerDay-dayInsideRangeInterval:hover': {
      color: '#000'

    }
  })


}));
function Calendar() {
  const [value, setValue] = useState(0);
  const [date, setDate] = useState([null, null]);
  const [selectedCalendarChip, setSelectedCalendarChip] = useState({
    name: 'Exact Dates',
  });

  const dispatch = useDispatch()
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const { dates, selectedDate } = useSelector((state) => state.filterReducer);
  useEffect(() => {
    if (value === 1 && date.length === 2 && date[0] && date[1]) {

      dispatch(setFilter(
        {
          name: "selectedDate",
          value: {
            name: '2022',
            dateFrom: date[0].format('YYYY-MM-DD'),
            dateTo: date[1].format('YYYY-MM-DD')
          }
        }))
    }
  }, [date])

  const calendarChip = [
    {
      name: 'Exact Dates',
    },
    {
      name: 'Last Day',
      value: [
        moment().subtract(1, 'days'),
        moment(),

      ]
    },
    {
      name: 'Last 7 Days',
      value: [
        moment().subtract(7, 'days'),
        moment(),

      ]
    },
    {
      name: 'Last 14 Days',
      value: [
        moment().subtract(14, 'days'),
        moment(),

      ]
    },
    {
      name: 'Last 30 Days',
      value: [
        moment().subtract(30, 'days'),
        moment(),

      ]
    }
  ]
  const handleCalendarChipClick = (calendarData) => {
    if (calendarData && calendarData?.value) {
      setSelectedCalendarChip(calendarData)
      setDate(calendarData?.value)

    } else {
      setSelectedCalendarChip({
        name: 'Exact Dates',
      })
      setDate([null, null])
    }

  }

  const renderWeekPickerDay = (day, DateRangeDayProps) => {
    return <CustomPickersDay
      isExact={selectedCalendarChip?.name?.includes('Exact')}
      {...DateRangeDayProps} />;
  };
  return (
    <Box >
      <StyledTabs
        value={value}
        onChange={handleChange}
      >
        <StyledTab label="Compare"
        />
        <StyledTab label="Choose Start & End Date" />

      </StyledTabs>
      {
        value === 0 ?
          <Box>
            <FlexibleDate selected={date} />
          </Box>
          :
          <Box>
            <LocalizationProvider dateAdapter={AdapterMoment}>
              <Box display={'flex'} justifyContent={'center'} pt={'46px'}>
                {console.log('date', date)}
                <StaticDateRangePicker
                  disableFuture
                  displayStaticWrapperAs="desktop"
                  value={date}
                  renderDay={renderWeekPickerDay}
                  onChange={(newValue) => {
                    console.log('newValue', newValue, newValue[0] && !newValue[1])
                    if (newValue[0] && !newValue[1]) {
                      setDate([newValue[0], newValue[0]])

                    } else {
                      setDate(newValue)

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
            <Box p={'20px 0'} display={'flex'} gap={'27px'} justifyContent={'center'} margin={'0 auto'}>
              {calendarChip.map(calendarData => (
                <Chip
                  onClick={() => handleCalendarChipClick(calendarData)}
                  sx={{ opacity: calendarData?.name === selectedCalendarChip?.name ? '1' : '0.2', border: '1px solid #181C32' }} variant="outlined" label={
                    <Typography1>{calendarData?.name}</Typography1>
                  } />
              ))}



            </Box>
          </Box>
      }



    </Box>
  )
}


const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open, expand }) => ({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '24px',
  color: '#717171'

}));

const MonthTypo = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '23.4px',
  color: 'text.primary',
  paddingTop: '14px'

}));
const FlexibleDate = () => {

  const dispatch = useDispatch()
  const { selectedDate, selectedRange, dates, month, week, quater, year } = useSelector((state) => state.filterReducer);


  function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <ArrowForwardIcon
        className={className}
        style={{ ...style, display: "block", fill: '#000' }}
        onClick={onClick}
      />
    );
  }

  function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <ArrowBackIcon
        className={className}
        style={{ ...style, display: "block", fill: '#000' }}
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
    prevArrow: <SamplePrevArrow />

  };
  const selectedType = selectedRange?.name?.includes('Week') ? week : selectedRange?.name?.includes('Month') ? month : selectedRange?.name?.includes('Quater') ? quater : year

  return (
    <Box display={'flex'} justifyContent={'center'} flexDirection={'column'} alignItems={'center'}>
      <Box p={'21px 0'}>
        <Typography>
          Choose dates to compare with
        </Typography>
      </Box>
      <Box p={'10px 0'} display={'flex'} gap={'27px'}>
        {dates.map(date => (
          <Chip onClick={() => {
            dispatch(setFilter(
              {
                name: "selectedRange",
                value: date
              }))
          }} sx={{ opacity: date?.name === selectedRange?.name ? '1' : '0.2', border: '1px solid #181C32' }} variant="outlined" label={
            <Typography1>{date?.name}
            </Typography1>
          } />
        ))}



      </Box>
      <Box width={'100%'} p={'55px 42px 10px'}>


        <Slider {...settings}>
          {selectedType?.map((data) =>
          (<div>
            <Box
              sx={{ cursor: 'pointer' }}
              height={'124px'} borderRadius={'12px'} border={'1px solid #EBEBEB'} width={'124px'} display={'flex'} justifyContent={'center'} flexDirection={'column'} alignItems={'center'}
              onClick={() => {
                dispatch(setFilter(
                  {
                    name: "selectedDate",
                    value: data
                  }))
              }}
            >
              <Box
                display={'flex'}
                justifyContent={'space-between'}
                alignItems={'center'}
                flexDirection={'row'}
                width={'100%'}
                padding={'1px 6px'}
                height={'22px'}
              >
                {selectedDate?.name === data?.name && selectedDate?.year === data?.year &&

                  <Fragment>

                    <IconButton sx={{ width: '20px', height: '20px', background: '#E6E6E6' }}>
                      <CloseIcon
                        sx={{ width: '16px ', height: '16px' }}
                      />
                    </IconButton>
                    <IconButton sx={{ width: '20px', height: '20px', bgcolor: 'success.main' }}>
                      <DoneIcon sx={{ width: '16px ', height: '16px', color: '#fff' }} />
                    </IconButton>
                  </Fragment>

                }
              </Box>
              <CalendarTodayIcon />
              <MonthTypo>{data?.name}</MonthTypo>
              <MonthTypo>{data?.year}</MonthTypo>

            </Box>

          </div>))}

        </Slider>
      </Box>
    </Box>
  )
}

export default Calendar