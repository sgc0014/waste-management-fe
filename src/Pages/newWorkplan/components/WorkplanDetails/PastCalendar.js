import React from "react";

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
  const [dateAnchorEl, setStartDateEl] = React.useState(null);
  const openDate = Boolean(dateAnchorEl);



  const [popoverContent, setPopoverContent] = React.useState(null);
  const [popoverAnchor, setPopoverAnchor] = React.useState(null);
  const [selectedWorkplanId, setSelectedWorkplanId] = React.useState(null);



  const selectDeselectWorkplan = (event) => {
    setSelectedWorkplanId((prevId) => (prevId === event?.id ? null : event?.id));
  };
  const handleShow = () => {

  }
  const eventRender = (info) => {
    const handleEventClick = (event) => {
      const eventDate = moment(event?._instance.start).format('YYYY-MM-DD');

      const dayEl = document.querySelector('.fc-day[data-date="' + eventDate + '"]');
      if (dayEl) {


        setPopoverAnchor(dayEl);
        setPopoverContent(true);
      }

      console.log('event.el', info, dayEl)
    };


    info.el.addEventListener('click', () => handleEventClick(info.event));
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
            events={events}
            eventDidMount={eventRender}
            id="my-calendar"

          />
          <Popover
            open={Boolean(popoverContent)}
            anchorEl={popoverAnchor}
            onClose={() => setPopoverContent(null)}
          >
            <Box width={'215px'} p={'10px 15px'}>
              {test.map(wp => (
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
                        isActive={selectedWorkplanId === wp?.id}
                        checked={selectedWorkplanId === wp?.id}
                        onClick={() => selectDeselectWorkplan(wp)}
                      />
                    }
                    label={<CheckboxLabel>{wp?.name}</CheckboxLabel>}
                  />
                </Box>
              ))}

              <Box>
                <Button variant="contained" color="primary" onClick={handleShow} fullWidth>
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
