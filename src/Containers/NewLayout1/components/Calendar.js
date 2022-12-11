import { Chip, IconButton, styled, Tab, Tabs, Typography as MuiTypography } from '@mui/material';
import { Box } from '@mui/system'
import React, { Fragment, useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import Slider from "react-slick";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { CalendarPicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import CloseIcon from '@mui/icons-material/Close';
import DoneIcon from '@mui/icons-material/Done';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../../../Redux/Action/filterAction';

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
function Calendar() {
  const [value, setValue] = useState(0);
  const [date, setDate] = useState();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const { dates, selectedDate } = useSelector((state) => state.filterReducer);

  return (
    <Box >
      {/* <StyledTabs
        value={value}
        onChange={handleChange}
      >
        <StyledTab label="Compare"
        />
        <StyledTab label="Choose Start & End Date" />

      </StyledTabs> */}
      {
        value === 0 ?
          <Box>
            <FlexibleDate selected={date} />
          </Box>
          :
          <Box>
            <LocalizationProvider dateAdapter={AdapterMoment}>
              <Box display={'flex'}>

                <CalendarPicker
                  date={date} onChange={(newDate) => setDate(newDate)}


                />
                <CalendarPicker
                  date={date} onChange={(newDate) => setDate(newDate)}


                />
              </Box>
            </LocalizationProvider>
            {console.log("selectedDate", selectedDate)}
            <Box p={'10px 0'} display={'flex'} gap={'27px'}>
              {dates.map(date => (
                <Chip sx={{ opacity: date?.name === selectedDate?.name ? '1' : '0.2', border: '1px solid #181C32' }} variant="outlined" label={
                  <Typography1>{date?.name}</Typography1>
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
  const selectedType = selectedDate?.name?.includes('Week') ? week : selectedDate?.name?.includes('Month') ? month : selectedDate?.name?.includes('Quater') ? quater : year

  console.log('selectedDate', selectedDate, 'selectedRange', selectedRange, selectedType, 'dates', dates)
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
                name: "selectedDate",
                value: date
              }))
          }} sx={{ opacity: date?.name === selectedDate?.name ? '1' : '0.2', border: '1px solid #181C32' }} variant="outlined" label={
            <Typography1>{date?.name}</Typography1>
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
                    name: "selectedRange",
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
                {selectedRange?.name === data?.name && selectedRange?.year === data?.year &&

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