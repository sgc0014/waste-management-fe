import { Grid, Card, Box, Typography, styled, Button } from "@mui/material";

import React, { useEffect } from "react";
import { FilterAlt, Translate } from "@mui/icons-material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Label,
  ScatterChart,
  Scatter,
} from "recharts";
import Switch from "@mui/material/Switch";
import { Popover, IconButton } from "@mui/material";
import truck1Svg from "../../../../assets/images/truck1Svg.svg";
import groupSvg from "../../../../assets/images/groupsPeople.svg";
import locationOnSvg from "../../../../assets/images/location_on.svg";
import groupDarkSvg from "../../../../assets/images/groupPeopleDark.svg";
import locationOnLightSvg from "../../../../assets/images/location_onLight.svg";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchWorkplanDetails,
  fetchWorkplanDetailsStart,
  fetchWorkplanPerformance,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";

import GroupsIcon from "@mui/icons-material/Groups";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { FillButton } from "@/Components/Buttons";
import { translate } from "@/helpers/common";
import { getAllSitesWithLimitedData } from "@/Redux/Action/siteAction";
import { getAllRegionWithLimitedData } from "@/Redux/Action/regionAction";
import { getAllCitiesWithLimitedData } from "@/Redux/Action/cityAction";
import { getAllZonesWithLimitedData } from "@/Redux/Action/zoneAction";
import { getAllCustomers } from "@/Redux/Action/userAction";
import { getAllVehicleLimited } from "@/Redux/Action/fleetAction";
import { getAllDrivers, getLimitedDriver } from "@/Redux/Action/driverAction";
import { toast } from "react-toastify";

const StyledSwitch = styled(Switch)(({ checked, theme }) => ({
  "&  .MuiSwitch-thumb": {
    color: checked ? "#19AEFF" : "#E01943",
    height: "20px",
    width: "20px",
  },

  "& .MuiSwitch-track": {
    border: "1.5px solid grey",
    padding: "0 20px",
    height: "23px",

    transform: "translateY(-4px)",
    borderRadius: "13px",
  },

  "&  .css-mggcot-MuiButtonBase-root-MuiSwitch-switchBase.Mui-checked": {
    transform: "translateX(25px)",
  },
}));

const StyledBox = styled((props) => {
  const { color, ...other } = props;
  return <Box {...other} />;
})(({ color, ...other }) => ({
  width: "20px",
  height: "20px",
  borderRadius: "50%",
  backgroundColor: color,
  flex: "0 0 auto",
}));
const StyledTypo1 = styled((props) => {
  const { active, ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: "13px",
}));
const StyledTypo = styled((props) => {
  const { active, checked, ...other } = props;
  return <Typography {...other} />;
})(({ active, checked, theme }) => ({
  color: active ? (checked ? "#19AEFF" : "#f86181") : "#CECCDB",
  backgroundColor: active ? (checked ? "#B2F7FF" : "#FFD8E0") : "transparent",
  fontSize: "12px",
  borderRadius: "5px",
  cursor: "pointer",
  padding: "5px 7px",
}));

export const PerformanceGraph = () => {
  const dispatch = useDispatch();
  const [checked, setChecked] = React.useState(false);

  const [lineGrEl, setAnchorlineGrEl] = React.useState(null);
  const [pieGrEl, setAnchorpieGrEl] = React.useState(null);
  const [whereEl, setAnchorWhereEl] = React.useState(null);
  const [performanceBy, setPerformanceBy] = React.useState("cities");
  const lineOpen = Boolean(lineGrEl);
  const pieOpen = Boolean(pieGrEl);
  const whereOpen = Boolean(whereEl);

  const handleLineClick = (event) => {
    setAnchorlineGrEl(event.currentTarget);
  };

  const handleLineClose = () => {
    setAnchorlineGrEl(null);
  };
  const handlePieClose = () => {
    setAnchorpieGrEl(null);
  };
  const handleWhereClose = () => {
    setAnchorWhereEl(null);
  };

  const handleSetGroupBy = (value) => {
    dispatch(
      setWorkplanAllFilter({
        performanceGroupBy: value,
      })
    );
    dispatch(fetchWorkplanPerformance());
  };

  const handleShow = () => {
    if (!performanceLoading) {
      if (!!searchWorkplanList.length || selectedWorkplan) {
        dispatch(fetchWorkplanPerformance());
        handleWhereClose();
      } else {
        toast.error("No workplan to show results for");
      }
    }
  };

  const {
    selectedWorkplan,
    searchWorkplanList,
    performanceGroupBy,
    performanceData,
    performanceContainerCollection,
    driverList,
    selectedDriverGraph,
    selectedVehicleGraph,
    selectedCities,
    vehicleData,
    performanceContainerCount,
    selectedSites,
    selectedRegions,
    selectedZones,
    selectedCustomerGraph,
    performanceLoading,
  } = useSelector((state) => state.workplanReducer);

  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { Drivers } = useSelector((state) => state.driverReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { allCustomer } = useSelector((state) => state.userReducer);

  //To do vehicle addd to workplan reducer
  const { vechiles } = useSelector((state) => state.filterReducer);
  console.log("vechiles", vechiles);
  const handleChange = (event) => {
    dispatch(
      setWorkplanAllFilter({
        performanceContainerCollection: !performanceContainerCollection,
      })
    );
    dispatch(fetchWorkplanPerformance());
  };
  let formattedVehicleData = [];
  const convertedArray =
    vehicleData &&
    Object.keys(vehicleData) &&
    !!Object.keys(vehicleData).length &&
    Object.keys(vehicleData)
      .filter((label) => !label.includes("total"))
      .map((key) => {
        let name = "";
        let color = "#657798";
        let data = null;
        if (key.includes("unplanned_count")) {
          name = "Unplanned Collected";
          color = "#DDB77F";
          data = {
            name: name,
            value:
              vehicleData?.total_count === 0
                ? 0
                : Math.ceil(
                    (vehicleData[key] / vehicleData?.total_count) * 100
                  ),
            fill: color,
          };
          formattedVehicleData.push(data);
        } else if (key.includes("collected_planned_count")) {
          name = "Planned Collected";
          color = "#657798";
          data = {
            name: name,
            value:
              vehicleData?.total_count === 0
                ? 0
                : Math.ceil(
                    (vehicleData[key] / vehicleData?.total_count) * 100
                  ),
            fill: color,
          };
          formattedVehicleData.push(data);
        } else if (key.includes("skipped_planned_count")) {
          name = "Skipped";
          color = "#6395F9";
          data = {
            name: name,
            value:
              vehicleData?.total_count === 0
                ? 0
                : Math.ceil(
                    (vehicleData[key] / vehicleData?.total_count) * 100
                  ),
            fill: color,
          };
          formattedVehicleData.push(data);
        } else if (key.includes("missed_planned_count")) {
          name = "Missed";
          color = "#62DAAB";
          data = {
            name: name,
            value:
              vehicleData?.total_count === 0
                ? 0
                : Math.ceil(
                    (vehicleData[key] / vehicleData?.total_count) * 100
                  ),
            fill: color,
          };
          formattedVehicleData.push(data);
        }
        console.log("keyyyy", key);

        return key;
      });

  console.log(
    "convertedArray",
    convertedArray,
    vehicleData,
    formattedVehicleData
  );

  const [selectedType, setSelectedType] = React.useState(null);

  const handleWhomClick = (event) => {
    setSelectedType("whom");
    setPerformanceBy("vehicle");

    setAnchorpieGrEl(event.currentTarget);
  };

  const handleWhereClick = (event) => {
    setSelectedType("where");
    setPerformanceBy("cities");
    setAnchorWhereEl(event.currentTarget);
  };

  const getSum = (array) => {
    let num = 0;

    array.map((data) => {
      if (data?.VALUE) {
        num = data?.VALUE + num;
      }
      return data;
    });
    return num;
  };

  useEffect(() => {
    if (selectedType && selectedType === "where") {
      dispatch(getAllSitesWithLimitedData());
      dispatch(getAllRegionWithLimitedData());
      dispatch(getAllCitiesWithLimitedData());
      dispatch(getAllZonesWithLimitedData());
      dispatch(getAllCustomers());
    }
    if (selectedType && selectedType === "whom") {
      dispatch(getAllVehicleLimited());
      dispatch(getLimitedDriver());
      dispatch(getAllCustomers());
    }
  }, [selectedType]);

  const getDriverList = () => {
    if (selectedWorkplan) {
      return selectedWorkplan?.assigned_drivers ?? [];
    }
    return Drivers ?? [];
  };
  const getVehicleList = () => {
    if (selectedWorkplan) {
      return selectedWorkplan?.assigned_vehicles ?? [];
    }
    return Vehicles ?? [];
  };
  const getCitiesList = () => {
    if (selectedWorkplan) {
      return selectedWorkplan?.cities ?? [];
    }
    return Cities ?? [];
  };
  const getRegionsList = () => {
    if (selectedWorkplan) {
      return selectedWorkplan?.regions ?? [];
    }
    return Region ?? [];
  };
  const getSitesList = () => {
    if (selectedWorkplan) {
      return selectedWorkplan?.sites ?? [];
    }
    return Sites ?? [];
  };
  const getZonesList = () => {
    if (selectedWorkplan) {
      return selectedWorkplan?.zones ?? [];
    }
    return Zones ?? [];
  };
  const getCustomersList = () => {
    if (selectedWorkplan && selectedWorkplan?.customer) {
      if (
        selectedWorkplan?.customer &&
        selectedWorkplan?.customer?.hasOwnProperty("customer_name") &&
        !!selectedWorkplan?.customer?.customer_name.length
      ) {
        return [selectedWorkplan?.customer] ?? [];
      } else {
        return [];
      }
    }
    return (
      (allCustomer && allCustomer.results ? allCustomer.results : []) ?? []
    );
  };

  const CustomTooltip = ({ active, payload, label }) => {
    console.log("payload", payload, label);
    if (active && payload && payload.length) {
      return (
        <Card>
          <Box p={"10px"} textAlign={"left"}>
            <Typography
              fontSize={"small"}
              className="label"
            >{`${translate('Workplan')}` `: ${payload[0].value}`}</Typography>
            <Typography fontSize={"small"} className="label">{`${
              performanceContainerCollection && !performanceLoading
                ? translate("Collected")
                : translate("Duration (Hours)")
            } : ${payload[1].value}`}</Typography>
            <Typography
              fontSize={"small"}
              className="label"
            >{`${translate('WP Instance')}` `: ${payload[0].payload?.WORK_PLAN_INSTANCE}`}</Typography>
          </Box>
        </Card>
      );
    }

    return null;
  };
  const CustomOtherTooltip = ({ active, payload, label }) => {
    console.log("payload", payload, label);
    if (active && payload && payload.length) {
      return (
        <Card>
          <Box p={"10px"} textAlign={"left"}>
            <Typography
              fontSize={"small"}
              className="label"
            >{`Label : ${payload[0].payload?.LABEL}`}</Typography>
            <Typography fontSize={"small"} className="label">{`${
              performanceContainerCollection && !performanceLoading
                ? "Collected"
                 :translate("Duration (Hours)")
            } : ${payload[0].payload?.VALUE}`}</Typography>
          </Box>
        </Card>
      );
    }

    return null;
  };
  const CustomPieTooltip = ({ active, payload, label }) => {
    console.log("payload", payload, label);
    if (active && payload && payload.length) {
      return (
        <Card textAlign={"left"}>
          <Box p={"10px"}>
            <Typography
              fontSize={"small"}
              className="label"
            >{` ${payload[0].payload?.name} : ${payload[0].payload?.value}%`}</Typography>
          </Box>
        </Card>
      );
    }

    return null;
  };

  return (
    <Grid container spacing={4}>
      {/* Pie chart */}
      <Grid sx={{}} xs={12} item>
        <Card sx={{ height: "340px" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              padding: " 10px 20px 0 20px",
            }}
          >
            <Box
              sx={{
                fontSize: "10px",
                backgroundColor:
                  selectedType === "where" ? "#9FA2B5" : "#F5F8FA",
                borderRadius: "5px",
                color: selectedType === "where" ? "#F5F8FA" : "#9FA2B5",
                height: "34px",
                display: "flex",
                alignItems: "center",
                gap: ".7rem",
                padding: "5px 7px",
                cursor: "pointer",
              }}
              onClick={handleWhereClick}
            >
              <img
                src={
                  selectedType === "where" ? locationOnLightSvg : locationOnSvg
                }
                alt="group"
              />
              {translate("Where")}
            </Box>
            <Popover
              id={"1"}
              open={whereOpen}
              anchorEl={whereEl}
              onClose={handleWhereClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              disableScrollLock={true}
              PaperProps={{
                sx: {
                  boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
                  borderRadius: "6px",
                  marginTop: "6px",
                  marginRight: "3rem",

                  padding: "24px 2px 2px 19px",
                  width: "290px",
                },
              }}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box
                  display={"flex"}
                  gap={"10px"}
                  alignItems={"center"}
                  p={"5px 9px 10px 0"}
                ></Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
                >
                  <Typography
                    onClick={() => setPerformanceBy("cities")}
                    sx={{
                      color: performanceBy === "cities" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Cities")} ({getCitiesList()?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("zones")}
                    sx={{
                      color: performanceBy === "zones" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Zones")} ({getZonesList()?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("region")}
                    sx={{
                      color: performanceBy === "region" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Region")} ({getRegionsList()?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("sites")}
                    sx={{
                      color: performanceBy === "sites" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Sites")} ({getSitesList()?.length ?? 0})
                  </Typography>
                </Box>
                {/* options list  for vehicle and driver */}
                {performanceBy === "cities" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      minHeight: "200px",

                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {getCitiesList() &&
                      getCitiesList().map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedCities.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedCities: [
                                        ...selectedCities,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedCities: selectedCities.filter(
                                        (el) => el !== driver?.id
                                      ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : performanceBy === "zones" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      minHeight: "200px",

                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {getZonesList() &&
                      getZonesList().map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedZones.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedZones: [
                                        ...selectedZones,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedZones: selectedZones.filter(
                                        (el) => el !== driver?.id
                                      ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : performanceBy === "region" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      minHeight: "200px",

                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {getRegionsList() &&
                      getRegionsList().map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedRegions.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedRegions: [
                                        ...selectedRegions,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedRegions: selectedRegions.filter(
                                        (el) => el !== driver?.id
                                      ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : performanceBy === "sites" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      minHeight: "200px",

                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {getSitesList() &&
                      getSitesList().map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedSites.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedSites: [
                                        ...selectedSites,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedSites: selectedSites.filter(
                                        (el) => el !== driver?.id
                                      ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : (
                  <p>-</p>
                )}

                <FillButton
                  onClick={() => {
                    handleShow();
                  }}
                >
                  {performanceLoading
                    ? translate("loading")
                    : translate("Show")}
                </FillButton>
              </Box>
            </Popover>
            <Box
              sx={{
                fontSize: "10px",
                backgroundColor:
                  selectedType === "whom" ? "#9FA2B5" : "#F5F8FA",
                color: selectedType === "whom" ? "#F5F8FA" : "#9FA2B5",
                borderRadius: "5px",
                height: "34px",
                display: "flex",
                marginLeft: "1rem",
                alignItems: "center",
                gap: ".7rem",
                padding: "5px 7px",
                cursor: "pointer",
              }}
              onClick={handleWhomClick}
            >
              <img
                src={selectedType === "whom" ? groupSvg : groupDarkSvg}
                alt="group"
              />
              {translate("Whom")}{" "}
            </Box>
            <Popover
              id={"1"}
              open={pieOpen}
              anchorEl={pieGrEl}
              onClose={handlePieClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              disableScrollLock={true}
              PaperProps={{
                sx: {
                  boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
                  borderRadius: "6px",
                  marginTop: "6px",
                  marginRight: "3rem",

                  padding: "24px 2px 2px 19px",
                  width: "290px",
                },
              }}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box
                  display={"flex"}
                  gap={"10px"}
                  alignItems={"center"}
                  p={"5px 9px 10px 0"}
                ></Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
                >
                  <Typography
                    onClick={() => setPerformanceBy("vehicle")}
                    sx={{
                      color: performanceBy === "vehicle" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Vehicle")} ({getVehicleList()?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("driver")}
                    sx={{
                      color: performanceBy === "driver" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Drivers")} ({getDriverList()?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("customer")}
                    sx={{
                      color: performanceBy === "customer" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Customers")} ({getCustomersList().length ?? 0})
                  </Typography>
                </Box>
                {/* options list  for vehicle and driver */}
                {performanceBy === "vehicle" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      minHeight: "200px",
                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {getVehicleList() &&
                      getVehicleList().map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedVehicleGraph.includes(
                                driver?.id
                              )}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedVehicleGraph: [
                                        ...selectedVehicleGraph,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedVehicleGraph:
                                        selectedVehicleGraph.filter(
                                          (el) => el !== driver?.id
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.vehicle_name ?? ""}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : performanceBy === "driver" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      minHeight: "200px",

                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {getDriverList() &&
                      getDriverList().map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedDriverGraph.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph: [
                                        ...selectedDriverGraph,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph:
                                        selectedDriverGraph.filter(
                                          (el) => el !== driver?.id
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.first_name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : performanceBy === "customer" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      minHeight: "200px",

                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {getCustomersList() &&
                      getCustomersList().map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedCustomerGraph.includes(
                                driver?.id
                              )}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedCustomerGraph: [
                                        ...selectedCustomerGraph,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedCustomerGraph:
                                        selectedCustomerGraph.filter(
                                          (el) => el !== driver?.id
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.customer_name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : (
                  "-"
                )}
                <FillButton
                  onClick={() => {
                    handleShow();
                  }}
                >
                  {performanceLoading
                    ? translate("loading")
                    : translate("Show")}
                </FillButton>
              </Box>
            </Popover>
          </Box>{" "}
          <Box
            sx={{
              width: "100%",
              height: "230px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
              padding: "20px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <img src={truck1Svg} alt="truck" />
              <Typography sx={{ fontSize: "20px" }}>
                {translate("Total Vehicles")}
              </Typography>
              <Typography sx={{ fontSize: "20px" }}>
                {" "}
                {(vehicleData && vehicleData?.total_vehicle) ?? "-"}
              </Typography>
            </Box>
            <ResponsiveContainer height="100%">
              <PieChart>
                <Pie
                  data={formattedVehicleData ? formattedVehicleData : []}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={50}
                ></Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                alignItems: "start",
                width: "380px",
              }}
            >
              {formattedVehicleData.map((data) => (
                <Box display={"flex"} gap={"5px"} alignItems={"center"}>
                  <StyledBox color={data?.fill} />

                  <StyledTypo1 sx={{ textAlign: "center" }}>
                    {data?.value ?? "-"} % {translate(data?.name)}
                  </StyledTypo1>
                </Box>
              ))}
            </Box>
          </Box>
        </Card>
      </Grid>

      {/* Line chart */}
      <Grid sx={{ height: "356px" }} xs={12} item>
        <Card>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              gap: "7px",
              padding: " 10px  25px 0 25px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
              }}
            >
              <Typography sx={{ fontSize: "20px" }}>
                {translate("Performance")}
              </Typography>
              <Typography sx={{ color: "#CECCDB", fontSize: "12px" }}>
                {translate("Driver Name")}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <Typography
                sx={{
                  whiteSpace: "wrap",
                  fontSize: "12px",
                  color: checked ? "grey" : "#E01943",
                }}
              >
                {translate("Workplan Duration")}
              </Typography>
              <StyledSwitch
                checked={performanceContainerCollection}
                onChange={handleChange}
                inputProps={{ "aria-label": "controlled" }}
              />
              <Typography
                sx={{
                  whiteSpace: "wrap",
                  fontSize: "12px",
                  color: checked ? "#19AEFF" : "grey",
                }}
              >
                {translate("Collected Containers")}
              </Typography>
            </Box>
            {/* <IconButton
              sx={{ background: (theme) => theme.palette.grey2.main }}
              onClick={handleLineClick}
            >
              <FilterAlt />
            </IconButton>
            <Popover
              id={"1"}
              open={lineOpen}
              anchorEl={lineGrEl}
              onClose={handleLineClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              disableScrollLock={true}
              PaperProps={{
                sx: {
                  boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
                  borderRadius: "6px",
                  marginTop: "6px",
                  padding: "24px 2px 2px 19px",
                  width: "209px",
                },
              }}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box
                  display={"flex"}
                  gap={"10px"}
                  alignItems={"center"}
                  p={"5px 19px 10px 0"}
                ></Box>
                Popover content here
              </Box>
            </Popover> */}
          </Box>{" "}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              padding: " 10px  25px 0 25px",
            }}
          >
            <Typography sx={{ fontSize: "12px" }}>
              <span style={{ color: "#CECCDB" }}>{translate("Total")} :</span>{" "}
              <span>
                {(performanceData && getSum(performanceData)) ?? "-"}{" "}
                {performanceContainerCollection && !performanceLoading
                  ? translate("Containers")
                  : translate("Hours")}
              </span>
            </Typography>
          </Box>
          <Box
            key={performanceGroupBy}
            style={{
              width: "100%",
              height: "270px",
              padding: " 10px  25px 0 25px",
            }}
          >
            {performanceGroupBy === "daily" ? (
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart
                  width={730}
                  height={250}
                  data={performanceData ? performanceData : []}
                  margin={{ top: 35, right: 30, left: -10, bottom: 0 }}
                  style={{ paddingTop: "5px", borderRadius: "5px" }}
                >
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor={checked ? "#19AEFF" : "#f86181"}
                        stopOpacity={0.8}
                      />
                      <stop
                        offset="95%"
                        stopColor={checked ? "#19AEFF" : "#f86181"}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    allowDuplicatedCategory={false}
                    dataKey="LABEL"
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis
                    name={"Value"}
                    dataKey="VALUE"
                    label={{
                      value:
                        performanceContainerCollection && !performanceLoading
                          ? "Collected"
                           :translate("Duration (Hours)"),
                      position: "top",
                      offset: 13,
                      style: {
                        transform: "translate(45px, -7px)",
                      },
                    }}
                    tick={{ fontSize: 10 }}
                  />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip content={<CustomTooltip />} />
                  <Scatter
                    type="monotone"
                    dataKey="VALUE"
                    stroke={checked ? "#19AEFF" : "#f86181"}
                    fillOpacity={1}
                    fill="url(#colorUv)"
                  />
                </ScatterChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  width={730}
                  height={250}
                  data={performanceData ? performanceData : []}
                  margin={{ top: 35, right: 30, left: -10, bottom: 0 }}
                  style={{ paddingTop: "5px", borderRadius: "5px" }}
                >
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor={checked ? "#19AEFF" : "#f86181"}
                        stopOpacity={0.8}
                      />
                      <stop
                        offset="95%"
                        stopColor={checked ? "#19AEFF" : "#f86181"}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="LABEL" tick={{ fontSize: 10 }} />
                  <YAxis
                    label={{
                      value:
                        performanceContainerCollection && !performanceLoading
                          ? "Collected"
                           :translate("Duration (Hours)"),
                      position: "top",
                      offset: 13,
                      style: {
                        transform: "translate(45px, -7px)",
                      },
                    }}
                    tick={{ fontSize: 10 }}
                  />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip content={<CustomOtherTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="VALUE"
                    stroke={checked ? "#19AEFF" : "#f86181"}
                    fillOpacity={1}
                    fill="url(#colorUv)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              justifyContent: "center",
              marginY: 2,
            }}
          >
            <StyledTypo
              onClick={() => {
                handleSetGroupBy("daily");
              }}
              active={performanceGroupBy === "daily"}
              checked={checked}
            >
              {translate("Daily")}{" "}
            </StyledTypo>
            <StyledTypo
              onClick={() => {
                handleSetGroupBy("week");
              }}
              active={performanceGroupBy === "week"}
              checked={checked}
            >
              {translate("Week")}{" "}
            </StyledTypo>
            <StyledTypo
              onClick={() => {
                handleSetGroupBy("month");
              }}
              active={performanceGroupBy === "month"}
              checked={false}
            >
              {translate("Month")}
            </StyledTypo>
            <StyledTypo
              onClick={() => {
                handleSetGroupBy("year");
              }}
              active={performanceGroupBy === "year"}
              checked={false}
            >
              {translate("Year")}
            </StyledTypo>
          </Box>
        </Card>
      </Grid>
    </Grid>
  );
};

export const RowSection = (
  name,
  label,
  selected,
  onSelect,
  onRemove,
  options
) => {
  return (
    <Box
      sx={{
        marginTop: "1rem",
        display: "flex",
        flexDirection: "column",
        maxHeight: "200px",
        minHeight: "200px",

        paddingBottom: "10px",
        overflow: "auto",
      }}
    >
      {console.log("options", options, label)}

      {options &&
        options.map((driver) => (
          <FormControlLabel
            control={
              <Checkbox
                checked={selected}
                onChange={(e, checked) => {
                  if (checked) {
                    onSelect(driver);
                  } else {
                    onRemove(driver);
                  }
                }}
                color="success"
                size="small"
              />
            }
            label={
              <Typography sx={{ fontSize: "12px" }}>
                {driver[label] ? driver[label] : driver}
              </Typography>
            }
          />
        ))}
    </Box>
  );
};
