import { useState, useEffect, useCallback } from "react";
import { DeleteOutline } from "@mui/icons-material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Box, Divider, SvgIcon, styled } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import moment from "moment-timezone";
import PropTypes from "prop-types";
import * as React from "react";
import { Card } from "react-bootstrap";
import FusionCharts from "fusioncharts";
import TimeSeries from "fusioncharts/fusioncharts.timeseries";
import ReactFC from "react-fusioncharts";
import printer from "../../assets/images/printer.svg";
import fileExcel from "../../assets/images/file-excel.svg";
import email from "../../assets/images/email.svg";

import charts from "fusioncharts/fusioncharts.charts";
import ReactFusioncharts from "react-fusioncharts";

const dataSource = {
  chart: {
    // caption: "Average Fastball Velocity",
    // yaxisname: "Velocity (in mph)",
    // subcaption: "[2005-2016]",
    // numbersuffix: " mph",
    // rotatelabels: "1",
    setadaptiveymin: "1",
    // datalabels:'0',
    // caption: "Chart Title",
    // subcaption: "Chart Subtitle",
    // xAxisName: "X Axis Label",
    // yAxisName: "Y Axis Label",
    // xAxisNameFontSize: "12",
    // yAxisNameFontSize: "12",
    theme: "fusion",
    // paletteColors: "#0075c2",
    bgColor: "#ffffff",
    showBorder: "0",
    showCanvasBorder: "0",
    plotBorderAlpha: "10",
    usePlotGradientColor: "1",
    placeValuesInside: "1",
    valueFontColor: "#ffffff",
    showXAxisLine: "1",
    xAxisLineColor: "#999999",
    divLineAlpha: "10",
    divLineColor: "#999999",
    showAlternateHGridColor: "0",
    subcaptionFontBold: "0",
    subcaptionFontSize: "14",
    numDivLines: "4",
    rotateLabels: "1",
    labelDisplay: "auto",
    slantLabels: "1",
    showValues: "0",
    decimals: "0",
    forceDecimals: "1",
    showLabels: "1",
    showYAxisValues: "1",
    showLimits: "1",
    showToolTip: "1",
    // plotToolText: "<b>$dataValue</b>",
  },
  data: [],
};

// Resolves charts dependancy
charts(FusionCharts);
ReactFC.fcRoot(FusionCharts, TimeSeries);

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#1C1536",
  textTransform: "uppercase",
  fontSize: "12px",
  fontWeight: 400,
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#CECCDB",
  fontSize: "14px",
}));
const StyledTypo3 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#707070",
  fontSize: "11px",
}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#363636",
  fontSize: "12px",
  fontWeight: 500,
}));
const StyledTypo4 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  cursor: "pointer",
}));
function SimpleDialog(props) {
  const { onClose, open, openDialog: containerData } = props;

  console.log(
    "CONATINER ID=>>>>>>>>>>>>>>>>>>>>>>>>",
    containerData?.container_id
  );

  const [period, setPeriod] = useState("day");

  const [ds, setds] = useState(dataSource);
  const loadData = useCallback(async () => {
    try {
      const response = await fetch(
        `http://132.145.201.64:8080/api/container/get_graph_details_v2?container_id=${containerData?.container_id}&group_by=${period}`
      );
      const data = await response.json();

      setds({ ...ds, data: data });
    } catch (err) {
      console.log(err);
    }
  }, [containerData?.container_id, period]);

  useEffect(() => {
    console.log("render");
    const id = containerData?.container_id;
    if (id && period) {
      loadData();
    }
  }, [loadData]);

  const handleClose = () => {
    onClose();
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };

  return (
    <Dialog components={"card"} onClose={handleClose} open={open}>
      <Card>
        <Box p={"20px 30px"} display={"flex"} gap={"15px"} alignItems={"start"}>
          <Box width={"315px"}>
            <Box pb={"30px"}>
              <Typography>Container details</Typography>
            </Box>

            <Box>
              <Box display={"flex"} mb={"10px"} alignItems={"center"}>
                <DeleteOutline />{" "}
                <StyledTypo>{containerData?.container_id ?? "-"}</StyledTypo>
              </Box>
              <Box display={"flex"} alignItems={"center"}>
                <LocationOnIcon />{" "}
                <StyledTypo>
                  {containerData?.CONTAINER_ADDRESS ?? "-"}
                </StyledTypo>
              </Box>
            </Box>

            <Box mt={"20px"}>
              <Box display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Fullness</StyledTypo1>
                <StyledTypo2
                  sx={{
                    color: (theme) =>
                      containerData?.ACTUAL_VOLUME >= 90
                        ? theme.palette.error.main
                        : containerData?.ACTUAL_VOLUME === 0
                        ? "#1CB000"
                        : "#FFBC51",
                  }}
                >
                  {Math.round(containerData?.ACTUAL_VOLUME)}%
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Last serviced time</StyledTypo1>
                <StyledTypo2>
                  {moment(containerData?.CREATED_AT_DATE)
                    .tz("Israel")
                    .format("LT ddd, MMM DD") ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Last updated</StyledTypo1>
                <StyledTypo2>
                  {moment(containerData?.UPDATED_AT)
                    .tz("Israel")
                    .format("LT ddd, MMM DD") ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Container type</StyledTypo1>
                <StyledTypo2>
                  {containerData?.CONTAINER_TYPE ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Full Alarm</StyledTypo1>
                <StyledTypo2>
                  {containerData?.FULL_ALARM_THRESHOLD ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Empty Alarm</StyledTypo1>
                <StyledTypo2>
                  {containerData?.EMPTY_ALARM_THRESHOLD ?? "-"}%
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Last Pickup</StyledTypo1>
                <StyledTypo2>
                  {containerData?.LAST_PICKUP_DATE ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Driver Name</StyledTypo1>
                <StyledTypo2>{containerData?.DRIVER_NAME ?? "-"}</StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Collection Cause</StyledTypo1>
                <StyledTypo2>{containerData?.PICKUP_REASON ?? "-"}</StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Actual Weight</StyledTypo1>
                <StyledTypo2>
                  {containerData?.ACTUAL_WEIGHT ?? "-"}kg
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Max Height</StyledTypo1>
                <StyledTypo2>{containerData?.TOTAL_HEIGHT ?? "-"}m</StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Max Weight</StyledTypo1>
                <StyledTypo2>
                  {containerData?.TOTAL_WEIGHT ?? "-"}kg
                </StyledTypo2>
              </Box>

              {/* <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Sampling interval
                </StyledTypo1>
                <StyledTypo2 >
                  15 min.
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Reporting interval
                </StyledTypo1>
                <StyledTypo2 >
                  18 hours
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Route profile
                </StyledTypo1>
                <StyledTypo2 >
                  Driving
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Mandatory pickup on
                </StyledTypo1>
                <StyledTypo2 >
                  N/A
                </StyledTypo2>
              </Box> */}
            </Box>
          </Box>
          <Box
            width={"350px"}
            sx={{ display: "flex", flexDirection: "column" }}
          >
            <Box
              pb={"30px"}
              display={"flex"}
              gap={"15px"}
              alignItems={"start"}
              justifyContent={"space-between"}
            >
              <Box>
                <StyledTypo4 onClick={() => setPeriod("day")}>Day</StyledTypo4>
                <StyledTypo4 onClick={() => setPeriod("week")}>
                  Week
                </StyledTypo4>
                <StyledTypo4 onClick={() => setPeriod("month")}>
                  Month
                </StyledTypo4>
                <StyledTypo4 onClick={() => setPeriod("quarter")}>
                  Quarter
                </StyledTypo4>
                <StyledTypo4 onClick={() => setPeriod("year")}>
                  Year
                </StyledTypo4>
              </Box>
              <Box display={"flex"} gap={"15px"} alignItems={"start"}>
                <Typography>Export as</Typography>

                <img src={fileExcel} />
                <img src={printer} />
                <img src={email} />
              </Box>
            </Box>
            <Box
              pb={"30px"}
              sx={{
                height: "300px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {/* <TimeSeriesGraph /> */}
              {/* <ReactFC {...ds.timeseriesDs} /> */}

              {containerData?.container_id && (
                <ReactFusioncharts
                  type="line"
                  width="100%"
                  height="100%"
                  dataFormat="JSON"
                  dataSource={ds && ds}
                />
              )}
            </Box>
            <Box>
              {/* <TimeSeriesGraph /> */}

              <div>
                <Box display={"flex"} alignItems={"center"} gap="10px">
                  <Box width={"33%"}>
                    <StyledTypo3>Time of reading</StyledTypo3>
                  </Box>
                  <Box width={"33%"}>
                    <StyledTypo3>Fill level</StyledTypo3>
                  </Box>
                  <Box width={"33%"}>
                    <StyledTypo3>Temperature</StyledTypo3>
                  </Box>
                </Box>

                {ds?.data?.map((row) => {
                  return (
                    <>
                      <Box
                        pt={"10px"}
                        display={"flex"}
                        alignItems={"center"}
                        gap="10px"
                      >
                        <Box width={"33%"}>
                          <StyledTypo2>{row?.LABEL}</StyledTypo2>
                        </Box>
                        <Box width={"33%"}>
                          <StyledTypo2>{row?.ACTUAL_VOLUME}</StyledTypo2>
                        </Box>
                        <Box width={"33%"}>
                          <StyledTypo2> {row?.TEMPERATURE}C</StyledTypo2>
                        </Box>
                      </Box>
                      <Divider />
                    </>
                  );
                })}
              </div>
            </Box>
          </Box>
        </Box>
      </Card>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

export default function Detail({ openDialog, setOpenDialog, noBtn = false }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (setOpenDialog) {
      setOpen(openDialog);
    }
  }, [openDialog]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    setOpenDialog && setOpenDialog(false);
  };

  return (
    <div>
      {!noBtn && (
        <Button onClick={handleClickOpen} color="secondary" variant="contained">
          See more
        </Button>
      )}
      <SimpleDialog openDialog={openDialog} open={open} onClose={handleClose} />
    </div>
  );
}
