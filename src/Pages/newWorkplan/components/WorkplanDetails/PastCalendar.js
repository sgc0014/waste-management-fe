import React, { useEffect } from "react";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";

import calendar1Svg from "../../../../assets/images/calendar1.svg";
import calendar2Svg from "../../../../assets/images/calendar2.svg";
//import timeGridPlugin from "@fullcalendar/timegrid";

// import "@fullcalendar/core/main.css";
// import "@fullcalendar/daygrid/main.css";
// import "@fullcalendar/timegrid/main.css";

import { events } from "./event-utils";
import { Box, Button, FormControlLabel, IconButton, Popover, Typography, styled } from "@mui/material";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { translate } from "@/helpers/common";

import { Link } from "react-router-dom";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import axios1 from "@/axiosConfig3";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";

const StyledBox1 = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  display: "flex",
  gap: "14px",
  margin: ".4rem 0",
  cursor: "pointer",
}));

const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: "12px",
}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: "12px",
  color: theme.palette.grey12.main,
}));
const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));
export default function App() {
  const dispatch = useDispatch()
  const [dateAnchorEl, setStartDateEl] = React.useState(null);
  const openDate = Boolean(dateAnchorEl);

  const { selectedWorkplan, } = useSelector((state) => state.workplanReducer);



  const [popoverContent, setPopoverContent] = React.useState(null);
  const [popoverAnchor, setPopoverAnchor] = React.useState(null);
  const [selectedWorkplanInCalendar, setSelectedWorkplanInCalendar] = React.useState(null);
  const [workplanEvents, setWorkplanEvents] = React.useState([]);
  const [allEvents, setAllEvents] = React.useState([]);
  const [activeDay, setActiveDay] = React.useState(moment().format('YYYY-MM-DD'));
  const [dates, setDates] = React.useState([moment().startOf('months').format('YYYY-MM-DD'), moment().endOf('months').format('YYYY-MM-DD')]);

  console.log('workplanEvents', workplanEvents)

  useEffect(() => {
    if (openDate) {
      getWpEvents()
    }

  }, [openDate, dates])
  const getWpEvents = async () => {
    try {
      const query = {
        from_date: dates[0],
        to_date: dates[1],
        workplan_id: selectedWorkplan?.id,
        status: 'ENDED',

      }
      const { data } = await axios1
        .get(
          `/workplan/workplan_details/`, {
          params: {
            ...query
          }

        },
        )
      if (data?.result && !!data?.result.length) {
        setWorkplanEvents(data?.result.map((el, i) => ({
          workplanId: selectedWorkplan?.id,
          id: i + 1,
          title: `${selectedWorkplan?.name} ${i + 1}`,
          extendedProps: {
            date: moment(el?.date).format('YYYY-MM-DD')
          },
          start: moment(el?.date).format('YYYY-MM-DD')
        })))

        setAllEvents(data?.result.map((el, i) => ({
          workplanId: selectedWorkplan?.id,
          id: i + 1,
          title: `${selectedWorkplan?.name} ${i + 1}`,
          start: moment(el?.date).format('YYYY-MM-DD')
        })))

      }
    } catch (error) {

    }

  }

  const handleShow = async () => {
    try {
      const query = {
        date: moment(selectedWorkplanInCalendar?.start).format('YYYY-MM-DD'),
        workplan_id: selectedWorkplan?.id,
        status: 'ENDED',

      }
      const { data } = await axios1
        .get(
          `/workplan/workplan_details/`, {
          params: {
            ...query
          }

        },
        )
      dispatch(
        setWorkplanAllFilter({
          completedDetails: data && data?.result?.hasOwnProperty('collected_planned_count') ? data.result : null,
          currentWpReportDate: moment(selectedWorkplanInCalendar?.start).format('YYYY-MM-DD'),

        })
      );

    } catch (error) {
      dispatch(
        setWorkplanAllFilter({
          completedDetails: null
        })
      );

    }
  }


  const selectDeselectWorkplan = (event) => {
    setSelectedWorkplanInCalendar((prevId) => (prevId === event?.id ? null : event));
  };

  const eventRender = (info) => {
    // const handleEventClick = (event) => {
    //   const eventDate = moment(event?._instance.start).format('YYYY-MM-DD');

    //   const dayEl = document.querySelector('.fc-day[data-date="' + eventDate + '"]');
    //   if (dayEl) {


    //     setPopoverAnchor(dayEl);
    //     setPopoverContent(true);
    //   }

    //   console.log('event.el', info, dayEl)
    // };


    // info.el.addEventListener('click', () => handleEventClick(info.event));
  };

  const test = [
    {
      name: 'Wp 1',
      id: 1
    },
    {
      name: 'Wp 2',
      id: 2
    }
  ]

  const handleDateOpen = (event) => {
    console.log('event', event)
    setStartDateEl(event.target);
  };
  const handleDateClose = () => {
    setStartDateEl(null);
  };


  const StyledImg = (url) => {
    return <img src={url} alt="alt text" style={localStorage.getItem('language') === 'he' ? { marginLeft: "7px" } : { marginRight: "7px" }} />;
  };

  return (
    <div>
      <StyledBox1
        sx={{
          alignItems: "center",
        }}
        onClick={handleDateOpen}

      >
        {console.log("dateAnchorEl", dateAnchorEl)}

        <StyledTypo1>
          {StyledImg(calendar2Svg)}
          {translate("Past Ended Results")}
        </StyledTypo1>{" "}
        <Typography
          sx={{
            fontSize: "12px",
            textDecoration: "underline",
            color: '#0d6efd'
          }}
        >
          {" "}
          {translate("Select Date")}
        </Typography>
        <IconButton>
          <img src={calendar1Svg} alt="calendar" />
        </IconButton>
      </StyledBox1>
      <Popover
        open={openDate}
        anchorEl={dateAnchorEl}
        onClose={handleDateClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      >
        <div className="App"
          style={{ padding: '16px', width: '524px', }}
        >
          <Box textAlign={'left'} pb={'25px'}>
            <Typography >Select Workplan</Typography>
          </Box>
          <FullCalendar
            defaultView="dayGridMonth"
            header={{
              left: "prev,next",
              right: "dayGridMonth"
            }}
            plugins={[dayGridPlugin]}
            events={workplanEvents}
            dayMaxEventRows={1}
            eventDidMount={eventRender}
            eventClick={(arg) => {
              console.log('event arg', arg)
              setActiveDay(arg?.event?.extendedProps?.date)
              setPopoverAnchor(arg.el);
              setPopoverContent(true);
            }}
            id="my-calendar"
            datesSet={(arg) => {

              setDates([moment(arg.view.currentStart).format('YYYY-MM-DD'), moment(arg.view.currentEnd).format('YYYY-MM-DD')])

            }}

          />
          <Popover
            open={Boolean(popoverContent)}
            anchorEl={popoverAnchor}
            onClose={() => setPopoverContent(null)}
          >
            <Box width={'215px'} p={'10px 15px'}>
              {workplanEvents && workplanEvents.filter(el => el?.start === activeDay).map(wp => (
                <Box pb={'10px'}>

                  <FormControlLabel
                    sx={{
                      flexDirection: "row-reverse",
                      marginRight: 0,
                      marginLeft: "0",
                      justifyContent: "space-between",
                    }}
                    control={
                      <StyledCheckbox
                        isActive={selectedWorkplanInCalendar?.id === wp?.id}
                        checked={selectedWorkplanInCalendar?.id === wp?.id}
                        onClick={() => selectDeselectWorkplan(wp)}
                      />
                    }
                    label={<CheckboxLabel>{wp?.title}</CheckboxLabel>}
                  />
                </Box>
              ))}

              <Box>
                <Button disabled={!selectedWorkplanInCalendar} variant="contained" color="primary" onClick={handleShow} fullWidth>
                  Show
                </Button>
              </Box>

              {/* Add any additional event information here */}
            </Box>
          </Popover>

        </div>
      </Popover>

    </div>

  );
}
