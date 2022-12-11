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
  const dates = [{
    name: 'Last Week',

  },
  {
    name: 'Last Month',
    selected: true
  },
  {
    name: 'Last Quater'
  },
  {
    name: 'Last Year'
  }
  ]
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
            <Box p={'10px 0'} display={'flex'} gap={'27px'}>
              {dates.map(date => (
                <Chip sx={{ opacity: date?.selected ? '1' : '0.2', border: '1px solid #181C32' }} variant="outlined" label={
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
  const [selectedDate, setSelectedDate] = useState({
    name: 'Last Week',

  })
  const [selectedRange, setSelectedRange] = useState({
    name: 'Week 1',
    year: '2022'
  })

  const dates = [{
    name: 'Last Week',

  },
  {
    name: 'Last Month',
  },
  {
    name: 'Last Quater'
  },
  {
    name: 'Last Year'
  }
  ]

  const month = [
    {
      name: 'January',
      year: '2022',

    },
    {
      name: 'February',
      year: '2022'

    },
    {
      name: 'March',
      year: '2022'
      ,

    },
    {
      name: 'April',
      year: '2022'

    },
    {
      name: 'May',
      year: '2022'

    },
    {
      name: 'June',
      year: '2022'

    },
    {
      name: 'July',
      year: '2022'

    },
    {
      name: 'August',
      year: '2022'

    },
    {
      name: 'September',
      year: '2022'

    },
    {
      name: 'October',
      year: '2022'

    },
    {
      name: 'November',
      year: '2022'

    },

  ]
  const week = [{
    name: 'Week 1',
    year: '2022'
  },
  {
    name: 'Week 2',
    year: '2022'

  },
  {
    name: 'Week 3'

    , year: '2022'
  },
  {
    name: 'Week 4'

    , year: '2022'
  },
  {
    name: 'Week 5'

    , year: '2022'
  },
  {
    name: 'Week 6'
    , year: '2022'

  },
  {
    name: 'Week 6'
    , year: '2022'
  },
  {
    name: 'Week 7'
    , year: '2022'
  },
  {
    name: 'Week 8'
    , year: '2022'
  },
  {
    name: 'Week 9'
    , year: '2022'
  },
  {
    name: 'Week 10'
    , year: '2022'
  },
  {
    name: 'Week 11'
    , year: '2022'
  }
  ]
  const quater = [
    {
      name: 'Quater 1',
      year: '2022'

    },
    {
      name: 'Quater 2'

      , year: '2022'
    },
    {
      name: 'Quater 3'

      , year: '2022'
    },
    {
      name: 'Quater 4'

      , year: '2022'
    },
    {
      name: 'Quater 1',
      year: '2021'

    },
    {
      name: 'Quater 2'

      , year: '2021'
    },
    {
      name: 'Quater 3'

      , year: '2021'
    },
    {
      name: 'Quater 4'

      , year: '2021'
    },

  ]
  const year = [
    {

      name: '2017'
    },
    {

      name: '2018'
    },
    {


      name: '2019'
    },
    {


      name: '2020'
    },
    {


      name: '2021'
    },
    {

      name: '2022'
    },

  ]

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
            setSelectedDate(date)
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
                setSelectedRange(data)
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