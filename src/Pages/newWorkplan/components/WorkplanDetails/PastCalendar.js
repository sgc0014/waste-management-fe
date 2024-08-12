import React, { useEffect } from "react";

import dayGridPlugin from "@fullcalendar/daygrid";
import FullCalendar from "@fullcalendar/react";

import calendar1Svg from "../../../../assets/images/calendar1.svg";
import calendar2Svg from "../../../../assets/images/calendar2.svg";

import { StyledCheckbox } from "@/Components/StyledCheckbox";
import {
  Box,
  Button,
  FormControlLabel,
  IconButton,
  Popover,
  Typography,
  styled,
} from "@mui/material";

import {
  onSelectCurrentWorkplan,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import axios1 from "@/axiosConfig3";
import axios from "@/axiosConfig1";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { uniqBy } from "lodash";
import { useTranslation } from "react-i18next";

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
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const  authState= useSelector((state) => state.authReducer); 
  const [dateAnchorEl, setStartDateEl] = React.useState(null);
  const openDate = Boolean(dateAnchorEl);

  const { selectedWorkplan, activeWorkplanResult } = useSelector(
    (state) => state.workplanReducer
  );

  const [activeWorkplan, setActiveWorkplan] = React.useState(null);
  const [popoverContent, setPopoverContent] = React.useState(null);
  const [popoverAnchor, setPopoverAnchor] = React.useState(null);
  const [selectedWorkplanInCalendar, setSelectedWorkplanInCalendar] =
    React.useState(null);
  const [workplanEvents, setWorkplanEvents] = React.useState([]);
  //although there maybe multiple event in day but in calendar only display one event and rest display on click in event
  const [workplanEventsToShowOnCalendar, setWorkplanEventsToShowOnCalendar] =
    React.useState([]);
  const [activeDay, setActiveDay] = React.useState(
    moment().format("YYYY-MM-DD")
  );
  const [dates, setDates] = React.useState([
    moment().startOf("months").format("YYYY-MM-DD"),
    moment().endOf("months").format("YYYY-MM-DD"),
  ]);

  useEffect(() => {
    if (openDate) {
      getWpEvents();
    }
  }, [openDate, dates]);

  const getWpEvents = async () => {
    try {
      const query = {
        from_date: dates[0],
        to_date: dates[1],
        workplan_id: selectedWorkplan?.id,
        status: "ENDED",
      };
      const { data } = await axios1.get(`/workplan/workplan_details/`, {
        params: {
          ...query,
        },
      });
      if (data?.result && !!data?.result.length) {
        if (!selectedWorkplan) {
          let wpEvnts = [];

          const formattedEvnts = data?.result
            .filter((d) => d?.work_plan_result && !!d?.work_plan_result.length)
            .map((el) => {
              el?.work_plan_result.map((result, i) => {
                wpEvnts = [
                  ...wpEvnts,
                  {
                    workplanId: el?.workplan_id,
                    id: result?.workplan_instance_id,
                    title: `${el?.workplan_name} ${i + 1}`,
                    start: moment(result?.date).format("YYYY-MM-DD"),
                    extendedProps: {
                      date: moment(result?.date).format("YYYY-MM-DD"),
                      workplanId: el?.workplan_id,
                      workplanName: el?.workplan_name,
                    },
                  },
                ];
                return result;
              });
              return wpEvnts;
            });
          console.log("wpEvnts", wpEvnts);

          const condition = (item) => {
            if (!uniqueIds.has(item.start)) {
              uniqueIds.add(item.start);
              return true;
            }
            return false;
          };
          const uniqueIds = new Set();

          setWorkplanEvents(wpEvnts && !!wpEvnts.length ? wpEvnts : []);
          setWorkplanEventsToShowOnCalendar(
            wpEvnts && !!wpEvnts.length ? wpEvnts.filter(condition) : []
          );
        } else {
          let wpEvnts = [];
          wpEvnts = data?.result.map((el, i) => ({
            workplanId: selectedWorkplan?.id,
            id: i + 1,
            title: `${selectedWorkplan?.name} ${i + 1}`,
            extendedProps: {
              date: moment(el?.date).format("YYYY-MM-DD"),
              workplanId: selectedWorkplan?.id,
              workplanName: selectedWorkplan?.name,
            },
            start: moment(el?.date).format("YYYY-MM-DD"),
          }));
          const condition = (item) => {
            if (!uniqueIds.has(item.start)) {
              uniqueIds.add(item.start);
              return true;
            }
            return false;
          };
          const uniqueIds = new Set();

          setWorkplanEventsToShowOnCalendar(
            wpEvnts && !!wpEvnts.length ? wpEvnts.filter(condition) : []
          );

          setWorkplanEvents(wpEvnts && !!wpEvnts.length ? wpEvnts : []);
        }
      } else {
        setWorkplanEvents([]);
        setWorkplanEventsToShowOnCalendar([]);
      }
    } catch (error) {
      setWorkplanEvents([]);
      setWorkplanEventsToShowOnCalendar([]);
    }
  };

  const handleShow = async () => {
    try {
      const query = {
        date: moment(selectedWorkplanInCalendar?.start).format("YYYY-MM-DD"),
        workplan_id: selectedWorkplanInCalendar?.workplanId,
        status: "ENDED",
      };
      //get workplan result
      const { data } = await axios1.get(`/workplan/workplan_details/`, {
        params: {
          ...query,
        },
      });

      let allContainers = [];
      let count = 0;

      //get total container count
      try {
        const { data: WpStatus } = await axios1.get(
          `workplan/workplan_status/${selectedWorkplanInCalendar?.workplanId}`
        );
        if (
          WpStatus.data &&
          WpStatus.data?.containers &&
          !!WpStatus.data?.containers.length
        ) {
          count = WpStatus.data?.containers.length;
          const finalContainer = !!data?.data?.containers.length
            ? WpStatus.data?.containers
                .map((el) => el?.imei)
                .reduce((f, s) => `${f}','${s}`)
            : [];
          const finalContainerIds = !!data?.data?.containers.length
            ? WpStatus.data?.containers
                .map((el) => el?.id)
                .reduce((f, s) => `${f}','${s}`)
            : [];
          const [containerSensorResponse] = await Promise.all([
            axios.post(`/api/container/latest_container_details`, {
              imei: finalContainer ? "'" + finalContainer + "'" : undefined,
              container_ids: finalContainerIds ? "'" + finalContainerIds + "'" : undefined,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

            }),
          ]);
          allContainers = containerSensorResponse?.data
            ? uniqBy(containerSensorResponse?.data, "CONTAINER_ID")
            : [];
        }
      } catch (error) {
        allContainers = [];
      }

      dispatch(
        setWorkplanAllFilter({
          completedDetails:
            data && data?.result?.hasOwnProperty("collected_planned_count")
              ? data.result
              : null,
          currentWpReportDate: moment(selectedWorkplanInCalendar?.start).format(
            "YYYY-MM-DD"
          ),
          activeWorkplanResult: {
            id: selectedWorkplanInCalendar?.workplanId,
            name: selectedWorkplanInCalendar?.extendedProps?.workplanName,
            ...data?.result,
          },
          selectedWorkplanCountainers: allContainers,
          plannedContainerCount: count ?? 0,
        })
      );
    } catch (error) {
      dispatch(
        setWorkplanAllFilter({
          completedDetails: null,
        })
      );
    }
  };

  const selectDeselectWorkplan = (event) => {
    setSelectedWorkplanInCalendar((prevId) =>
      prevId === event?.id ? null : event
    );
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

  const handleDateOpen = (event) => {
    console.log("event", event);
    setStartDateEl(event.target);
  };
  const handleDateClose = () => {
    setStartDateEl(null);
  };

  const StyledImg = (url) => {
    return (
      <img
        src={url}
        alt="alt text"
        style={
          localStorage.getItem("language") === "he"
            ? { marginLeft: "7px" }
            : { marginRight: "7px" }
        }
      />
    );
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
            color: "#0d6efd",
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
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <div className="App" style={{ padding: "16px", width: "524px" }}>
          <Box textAlign={"left"} pb={"25px"}>
            <Typography>Select Workplan</Typography>
          </Box>
          <FullCalendar
            defaultView="dayGridMonth"
            header={{
              left: "prev,next",
              right: "dayGridMonth",
            }}
            plugins={[dayGridPlugin]}
            events={workplanEventsToShowOnCalendar}
            eventDidMount={eventRender}
            eventClick={(arg) => {
              console.log("event arg", arg);
              setActiveDay(arg?.event?.extendedProps?.date);

              setActiveWorkplan({
                id: arg?.event?.extendedProps?.workplanId,
                name: arg?.event?.extendedProps?.workplanName,
              });
              setPopoverAnchor(arg.el);
              setPopoverContent(true);
            }}
            id="my-calendar"
            datesSet={(arg) => {
              const endDate1 = moment().isBefore(
                moment(arg.view.currentEnd).format("YYYY-MM-DD")
              )
                ? moment().format("YYYY-MM-DD")
                : moment(arg.view.currentEnd).format("YYYY-MM-DD");
              setDates([
                moment(arg.view.currentStart).format("YYYY-MM-DD"),
                endDate1,
              ]);
            }}
          />
          <Popover
            open={Boolean(popoverContent)}
            anchorEl={popoverAnchor}
            onClose={() => setPopoverContent(null)}
          >
            <Box width={"215px"} p={"10px 15px"}>
              <Box maxHeight={"200px"} overflow={"auto"}>
                {workplanEvents &&
                  workplanEvents
                    .filter((el) => el?.start === activeDay)
                    .map((wp) => (
                      <Box pb={"10px"}>
                        <FormControlLabel
                          sx={{
                            flexDirection: "row-reverse",
                            marginRight: 0,
                            marginLeft: "0",
                            justifyContent: "space-between",
                          }}
                          control={
                            <StyledCheckbox
                              isActive={
                                selectedWorkplanInCalendar?.id === wp?.id
                              }
                              checked={
                                selectedWorkplanInCalendar?.id === wp?.id
                              }
                              onClick={() => selectDeselectWorkplan(wp)}
                            />
                          }
                          label={<CheckboxLabel>{wp?.title}</CheckboxLabel>}
                        />
                      </Box>
                    ))}
              </Box>

              <Box pt={"20px"}>
                <Button
                  disabled={!selectedWorkplanInCalendar}
                  variant="contained"
                  color="primary"
                  onClick={handleShow}
                  fullWidth
                >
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
