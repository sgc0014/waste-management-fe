import RoomIcon from "@mui/icons-material/Room";
import {
  Box,
  Divider,
  Drawer,
  Grid,
  Tab,
  Tabs,
  Tooltip,
  ListItemText,
  Typography,
  Chip,
  Popover,
  List,
  TextField,
  InputAdornment,
  ListItemButton,
  ListItemIcon,
  Collapse,
  ClickAwayListener,
  Button,
  FormGroup,
  Stack,
  Slide,
} from "@mui/material";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";

import _, { debounce, groupBy } from "lodash";
import containerFilter from "../../../../assets/images/containerFilter.svg";
import dumpTruck from "../../../../assets/images/dump-truck.svg";
import workplanFilter from "../../../../assets/images/workplanFilter.svg";

import "../custom.css";

// import Test from '../../../../assets/images/Marker.png';
import {
  ArrowBack,
  ArrowForward,
  Check,
  FilterAlt,
  FormatListBulleted,
  KeyboardArrowDown,
  KeyboardArrowRight,
  KeyboardArrowUp,
  Search,
} from "@mui/icons-material";
import { styled } from "@mui/system";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import ContainerList from "./ContainerList";
import VehicleList from "./VehicleList";

import { translate } from "@/helpers/common";
import ContainerRoute from "./ContainerRoute";
import TruckWeightTab from "./TruckWeight";
import TruckWeightList from "./TruckWeightList";
import VehicleRoute from "./VehicleRoute";
import WorkplanList from "./WorkplanList";
import {
  onFetchTruckWeighDetailtList,
  onFetchWorkplanStart,
  setAllFilter,
} from "@/Redux/Action/mapAction";
import {
  onSelectCurrentWorkplan,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import FilterCalendar from "./FilterCalendar";
import FilterHeader from "./FilterHeader";
import CustomSwitch from "@/Pages/Reports/components/CustomSwitch";
import CustomCheckbox from "@/Components/CustomCheckbox";
import SliderDrawer from "./components/SliderDrawer";

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme }) => ({
  background: "#F8F8F8",
  color: "#fff",
  border: `1px solid #E9E9ED`,
  height: "36px",
}));
const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#7E8299",
  fontSize: "12px",
  lineHeight: "19.5px",
}));
function Header({
  newVechiles,
  setNewVechiles,
  setPickDate,
  setVechilesList,
  vechilesList,
  pickDate,
  singleVehicleMode,
  handleVehicleClick,
  isLoaded,
  handleCitySearchClick,
  handleLocationClick,
  containersList,
  setContainersList,
  setContainersMarkerList,
  handleResetSearchMode,
  setTruckWeightList,
  truckWeightList,
  pins,
  setShowPins,
  route,
  setShowRoute,
  containerPins,
  setShowContainerPins,
  setActiveMapTab,
  setZoom,
  setContainersLiftsList,
  containersLiftsList,
  containersMarkerList,
  containerSelectedFill,
  setContainerSelectedFill,
  expanded,
  setExpanded,
}) {
  const dispatch = useDispatch();
  const {
    activeMapTab,
    lastOpenActiveMapTab,
    workplan: { workplanlist: workplanList, total },
    workplanSearchType,
    workplanSearchValue,
    selectedTruckWeight,
    searchType,
  } = useSelector((state) => state.mapReducer);

  const { selectedWorkplan, ruleList } = useSelector(
    (state) => state.workplanReducer
  );
  const workplanType = [
    { value: "ACTIVE", label: translate("Active"), color: "#41C76D" }, //workplan executed
    { value: "IN_PROGRESS", label: translate("In Progress"), color: "#3292EB" }, //workplan currently in_progress
    { value: "DEACTIVATED", label: translate("Deactivated"), color: "#EF0C1A" }, //workplan ended
    { value: "ENDED", label: translate("Ended"), color: "#7239EA" }, //workplan not scheduled for today or not executed
  ];
  function formatCheckInOutDate() {
    return moment().format("YYYY-MM-DD");
  }
  const handleResetFilter = () => {
    handleResetSearchMode();
  };

  const wasteTruckShowAll = () => {
    setNewVechiles(newVechiles.map((el) => ({ ...el, show: true })));
    setVechilesList(
      vechilesList.map((el) => ({
        ...el,
        show: true,
      }))
    );
  };
  const wasteTruckHideAll = () => {
    setNewVechiles(newVechiles.map((el) => ({ ...el, show: false })));

    setVechilesList(
      vechilesList.map((el) => ({
        ...el,
        show: false,
      }))
    );
  };
  const wasteCollectShowAll = () => {
    setVechilesList(vechilesList.map((el) => ({ ...el, show: true })));
  };
  const wasteCollectHideAll = () => {
    setVechilesList(vechilesList.map((el) => ({ ...el, show: false })));
  };
  const containerLiftShowAll = () => {
    setContainersLiftsList(
      containersLiftsList.map((el) => ({ ...el, show: true }))
    );
  };
  const containerLiftHideAll = () => {
    setContainersLiftsList(
      containersLiftsList.map((el) => ({ ...el, show: false }))
    );
  };
  return (
    <Box style={{}}>
      <Box display={"flex"} gap={"85px"}>
        <MapFilter
          expanded={expanded}
          setExpanded={setExpanded}
          setPickDate={setPickDate}
          pickDate={pickDate}
          setNewVechiles={setNewVechiles}
          setVechilesList={setVechilesList}
          vechilesList={vechilesList}
          singleVehicleMode={singleVehicleMode}
          handleVehicleClick={handleVehicleClick}
          isLoaded={isLoaded}
          handleCitySearchClick={handleCitySearchClick}
          containersList={containersList}
          setContainersList={setContainersList}
          setContainersMarkerList={setContainersMarkerList}
          handleResetSearchMode={handleResetSearchMode}
          newVechiles={newVechiles}
          handleLocationClick={handleLocationClick}
          setTruckWeightList={setTruckWeightList}
          truckWeightList={truckWeightList}
          pins={pins}
          setShowPins={setShowPins}
          route={route}
          setShowRoute={setShowRoute}
          containerPins={containerPins}
          setShowContainerPins={setShowContainerPins}
          activeMapTab={activeMapTab}
          setActiveMapTab={setActiveMapTab}
          setZoom={setZoom}
          setContainersLiftsList={setContainersLiftsList}
          containersLiftsList={containersLiftsList}
          containersMarkerList={containersMarkerList}
          wasteTruckShowAll={wasteTruckShowAll}
          wasteTruckHideAll={wasteTruckHideAll}
          wasteCollectShowAll={wasteCollectShowAll}
          wasteCollectHideAll={wasteCollectHideAll}
          containerLiftShowAll={containerLiftShowAll}
          containerLiftHideAll={containerLiftHideAll}
        />
        <ContainerFilter
          newVechiles={newVechiles}
          setNewVechiles={setNewVechiles}
          setVechilesList={setVechilesList}
          vechilesList={vechilesList}
          isLoaded={isLoaded}
          handleCitySearchClick={handleCitySearchClick}
          containersList={containersList}
          setContainersList={setContainersList}
          setContainersMarkerList={setContainersMarkerList}
          activeMapTab={activeMapTab}
          setActiveMapTab={setActiveMapTab}
          containerPins={containerPins}
          setShowContainerPins={setShowContainerPins}
          setZoom={setZoom}
          setContainersLiftsList={setContainersLiftsList}
          containersLiftsList={containersLiftsList}
          containerSelectedFill={containerSelectedFill}
          setContainerSelectedFill={setContainerSelectedFill}
        />
        <WorkplanFilter
          newVechiles={newVechiles}
          setNewVechiles={setNewVechiles}
          setVechilesList={setVechilesList}
          vechilesList={vechilesList}
          isLoaded={isLoaded}
          containersList={containersList}
          setContainersList={setContainersList}
          setContainersMarkerList={setContainersMarkerList}
          activeMapTab={activeMapTab}
          setActiveMapTab={setActiveMapTab}
          setZoom={setZoom}
        />
        <TruckWeight
          setTruckWeightList={setTruckWeightList}
          truckWeightList={truckWeightList}
          isLoaded={isLoaded}
          activeMapTab={activeMapTab}
          setActiveMapTab={setActiveMapTab}
          setZoom={setZoom}
        />
        {
          <Slide timeout={500} direction="right" in={true}>
            <Box>
              <Button
                sx={{
                  position: "fixed",
                  right: activeMapTab !== null ? "558px" : "20px",
                  top: "20px",
                  zIndex: 8888,
                }}
                onClick={() => {
                  dispatch(
                    setAllFilter({
                      activeMapTab:
                        activeMapTab === lastOpenActiveMapTab
                          ? null
                          : lastOpenActiveMapTab,
                      lastOpenActiveMapTab: lastOpenActiveMapTab,
                    })
                  );
                }}
                disableRipple
              >
                <Box
                  borderRadius={"50%"}
                  width={"60px"}
                  border={"1px solid #CCD8DD"}
                  height={"60px"}
                  display={"flex"}
                  justifyContent={"center"}
                  alignItems={"center"}
                  sx={{
                    background: "#fff",
                  }}
                >
                  {activeMapTab !== null ? (
                    <ArrowForward sx={{ fill: "#666666" }} />
                  ) : (
                    <ArrowBack sx={{ fill: "#666666" }} />
                  )}
                </Box>
              </Button>
              {activeMapTab === null && (
                <Box
                  position="fixed"
                  sx={{
                    right: 0,
                    top: 0,
                    bottom: 0,
                    zIndex: 99999,
                    boxShadow: "0px 0px 20px 0px #96929a26",
                  }}
                  width={"45px"}
                  bgcolor={"white"}
                ></Box>
              )}
            </Box>
          </Slide>
        }
      </Box>
      <Grid
        container
        spacing={2}
        sx={{
          padding: "1rem 0",
        }}
      >
        {console.log("containersList", containersList)}
        <Grid item xs={12}>
          {lastOpenActiveMapTab === "container" ? (
            <Box>
              <Box
                ml={"20px"}
                display={"flex"}
                alignItems={"center"}
                gap={"5px"}
              >
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  justifyContent={"start"}
                  alignItems={"start"}
                >
                  <Typography
                    level="h2"
                    fontSize="lg"
                    sx={{ mb: 0.5, margin: "0 5px" }}
                  >
                    {lastOpenActiveMapTab === "mapFilter"
                      ? translate("Map Filter")
                      : lastOpenActiveMapTab === "container"
                      ? translate("Containers")
                      : lastOpenActiveMapTab === "workplan"
                      ? translate("Workplan")
                      : lastOpenActiveMapTab === "truck"
                      ? translate("Truck Weight")
                      : translate("Map Filter")}
                  </Typography>
                </Box>
                <FilterCalendar headerDesign={true} />

                <WhatPopover
                  title={translate("Containers")}
                  data={containersMarkerList}
                  showAll={() => {
                    setContainersMarkerList((prev) =>
                      prev.map((el) => ({ ...el, show: true }))
                    );
                  }}
                  hideAll={() => {
                    setContainersMarkerList((prev) =>
                      prev.map((el) => ({ ...el, show: false }))
                    );
                  }}
                  subtitle={
                    !!containersMarkerList.length
                      ? containersMarkerList.map((el) => el?.CONTAINER_ID)
                          .length
                      : []
                  }
                  value={
                    !!containersMarkerList.length
                      ? containersMarkerList.map((el) => el?.CONTAINER_ID)
                      : []
                  }
                  onClick={(v) => {
                    let updatedList = containersMarkerList.map((vechile) => {
                      let display = true;
                      if (
                        containersMarkerList.filter((a) => a?.show).length ===
                        containersMarkerList.length
                      ) {
                        //if selected is showed then hide others
                        if (vechile?.CONTAINER_ID === v) {
                          display = !vechile?.show;
                          return { ...vechile, show: true };
                        }
                        return { ...vechile, show: !display };
                      } else {
                        if (vechile?.CONTAINER_ID === v) {
                          display = !vechile?.show;
                          return { ...vechile, show: display };
                        }
                        return vechile;
                      }
                    });
                    //if deselect all select all

                    if (
                      updatedList.filter((a) => !a?.show).length ===
                      updatedList.length
                    ) {
                      updatedList = updatedList.map((b) => ({
                        ...b,
                        show: true,
                      }));
                    }
                    setContainersMarkerList(updatedList);
                  }}
                  selected={
                    containersMarkerList.filter((a) => a?.show).length ===
                    containersMarkerList.length
                      ? []
                      : containersMarkerList
                          .filter((v) => v?.show)
                          .map((d) => d?.CONTAINER_ID)
                  }
                />
                <WhatPopover
                  title={translate("Collected Containers")}
                  data={containersMarkerList}
                  showAll={() => {
                    setContainersMarkerList(
                      containersMarkerList.map((el) => ({
                        ...el,
                        show: containersLiftsList
                          .map((a) => a?.CONTAINER_ID)
                          .includes(el?.CONTAINER_ID)
                          ? true
                          : el?.show,
                      }))
                    );
                    setContainersLiftsList(
                      containersLiftsList.map((el) => ({ ...el, show: true }))
                    );
                  }}
                  hideAll={() => {
                    setContainersMarkerList(
                      containersMarkerList.map((el) => ({
                        ...el,
                        show: containersLiftsList
                          .map((a) => a?.CONTAINER_ID)
                          .includes(el?.CONTAINER_ID)
                          ? false
                          : el?.show,
                      }))
                    );
                    setContainersLiftsList(
                      containersLiftsList.map((el) => ({ ...el, show: false }))
                    );
                  }}
                  subtitle={
                    !!containersLiftsList.length
                      ? containersLiftsList.map((el) => el?.CONTAINER_ID).length
                      : []
                  }
                  value={
                    !!containersLiftsList.length
                      ? containersLiftsList.map((el) => el?.CONTAINER_ID)
                      : []
                  }
                  onClick={(v) => {
                    let updatedList = containersLiftsList.map((vechile) => {
                      let display = true;
                      if (
                        containersLiftsList.filter((a) => a?.show).length ===
                        containersLiftsList.length
                      ) {
                        //if selected is showed then hide others
                        if (vechile?.CONTAINER_ID === v) {
                          display = !vechile?.show;
                          return { ...vechile, show: true };
                        }
                        return { ...vechile, show: !display };
                      } else {
                        if (vechile?.CONTAINER_ID === v) {
                          display = !vechile?.show;
                          return { ...vechile, show: display };
                        }
                        return vechile;
                      }
                    });
                    //if deselect all select all

                    if (
                      updatedList.filter((a) => !a?.show).length ===
                      updatedList.length
                    ) {
                      updatedList = updatedList.map((b) => ({
                        ...b,
                        show: true,
                      }));
                      setContainersMarkerList(containersMarkerList);
                      setContainersLiftsList(updatedList);
                    } else {
                      setContainersLiftsList(updatedList);
                      setContainersMarkerList(updatedList);
                    }
                  }}
                  selected={
                    containersLiftsList.filter((a) => a?.show).length ===
                    containersLiftsList.length
                      ? []
                      : containersLiftsList
                          .filter((v) => v?.show)
                          .map((d) => d?.CONTAINER_ID)
                  }
                />

                <WhatPopover
                  title={translate("Containers Route")}
                  data={containersList}
                  subtitle={
                    !!containersList.length
                      ? containersList.map((el) => el?.CONTAINER_ID).length
                      : []
                  }
                  value={
                    !!containersList.length
                      ? containersList.map((el) => el?.CONTAINER_ID)
                      : []
                  }
                  onClick={(v) => {}}
                  selected={null}
                />
                <WhatPopover
                  title={translate("Container Fill")}
                  subtitle={""}
                  value={["Empty", "Partial", "Full"]}
                  onClick={(v) => {
                    if (containerSelectedFill.includes(v)) {
                      setContainerSelectedFill("");
                    } else {
                      setContainerSelectedFill(v);
                    }
                  }}
                  selected={[containerSelectedFill]}
                />
                <WhatPopover
                  title={translate("Container Status")}
                  subtitle={""}
                  value={["Online", "Offline", "collected", "notCollected"]}
                  onClick={(v) => {
                    if (containerSelectedFill.includes(v)) {
                      dispatch(
                        setAllFilter({
                          searchType: "All",

                          containerPageData: true,
                        })
                      );
                    } else {
                      dispatch(
                        setAllFilter({
                          searchType: v,

                          containerPageData: true,
                        })
                      );
                    }
                  }}
                  selected={[searchType]}
                />
                <Box
                  display={"inline-flex"}
                  gap={"3px"}
                  alignItems={"center"}
                  onClick={handleResetFilter}
                  sx={{
                    cursor: "pointer",
                    color: (theme) => theme.palette.grey3.main,
                  }}
                >
                  <Typography fontSize={"12px"}>
                    {translate("Clear Filters")}
                  </Typography>
                  <Button
                    disableRipple
                    sx={{ background: "#F5F8FA", minWidth: "35px" }}
                  >
                    <FilterAlt fontSize="small" style={{ fill: "#7E8299" }} />
                  </Button>
                </Box>
              </Box>
            </Box>
          ) : lastOpenActiveMapTab === "workplan" ? (
            <Box>
              <Box
                ml={"20px"}
                display={"flex"}
                alignItems={"center"}
                gap={"5px"}
              >
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  justifyContent={"start"}
                  alignItems={"start"}
                >
                  <Typography
                    level="h2"
                    fontSize="lg"
                    sx={{ mb: 0.5, margin: "0 5px" }}
                  >
                    {lastOpenActiveMapTab === "mapFilter"
                      ? translate("Map Filter")
                      : lastOpenActiveMapTab === "container"
                      ? translate("Containers")
                      : lastOpenActiveMapTab === "workplan"
                      ? translate("Workplan")
                      : lastOpenActiveMapTab === "truck"
                      ? translate("Truck Weight")
                      : translate("Map Filter")}
                  </Typography>
                </Box>
                <FilterCalendar headerDesign={true} />

                <WhatPopover
                  title={translate("Workplan List")}
                  subtitle={
                    !!workplanList.length
                      ? workplanList.map((el) => el?.name).length
                      : []
                  }
                  value={
                    !!workplanList.length
                      ? workplanList.map((el) => el?.name)
                      : []
                  }
                  data={workplanList}
                  handleSearch={(search) => {
                    dispatch(setAllFilter({ workplanSearchValue: search }));

                    dispatch(onFetchWorkplanStart(undefined, 1, 10));
                  }}
                  onClick={(v) => {
                    const selected =
                      workplanList && workplanList.find((d) => d?.name === v);
                    if (selected && selectedWorkplan?.id === selected?.id) {
                      dispatch(
                        setWorkplanAllFilter({
                          selectedWorkplan: null,
                          selectedWorkplanCountainers: [],
                        })
                      );
                    } else {
                      if (selected) {
                        dispatch(onSelectCurrentWorkplan(selected, false));
                      }
                    }
                  }}
                  selected={selectedWorkplan?.name ?? null}
                />
                <WhatPopover
                  title={translate("Workplan Status")}
                  data={workplanType}
                  subtitle={
                    !!workplanType.length
                      ? workplanType.map((el) => el?.value).length
                      : []
                  }
                  value={
                    !!workplanType.length
                      ? workplanType.map((el) => el?.value)
                      : []
                  }
                  onClick={(v) => {
                    dispatch(onFetchWorkplanStart(undefined, 1, 10, v));
                    dispatch(
                      setAllFilter({
                        workplanSearchType:
                          v && v !== workplanSearchType ? v : "All",
                      })
                    );
                  }}
                  selected={workplanSearchType}
                />
                <Box
                  display={"inline-flex"}
                  gap={"3px"}
                  alignItems={"center"}
                  onClick={handleResetFilter}
                  sx={{
                    cursor: "pointer",
                    color: (theme) => theme.palette.grey3.main,
                  }}
                >
                  <Typography fontSize={"12px"}>
                    {translate("Clear Filters")}
                  </Typography>
                  <Button
                    disableRipple
                    sx={{ background: "#F5F8FA", minWidth: "35px" }}
                  >
                    <FilterAlt fontSize="small" style={{ fill: "#7E8299" }} />
                  </Button>
                </Box>
              </Box>
            </Box>
          ) : lastOpenActiveMapTab === "truck" ? (
            <Box>
              <Box
                ml={"20px"}
                display={"flex"}
                alignItems={"center"}
                gap={"5px"}
              >
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  justifyContent={"start"}
                  alignItems={"start"}
                >
                  <Typography
                    level="h2"
                    fontSize="lg"
                    sx={{ mb: 0.5, margin: "0 5px" }}
                  >
                    {lastOpenActiveMapTab === "mapFilter"
                      ? translate("Map Filter")
                      : lastOpenActiveMapTab === "container"
                      ? translate("Containers")
                      : lastOpenActiveMapTab === "workplan"
                      ? translate("Workplan")
                      : lastOpenActiveMapTab === "truck"
                      ? translate("Truck Weight")
                      : translate("Map Filter")}
                  </Typography>
                </Box>
                <FilterCalendar headerDesign={true} />

                <WhatPopover
                  title={translate("Truck Weight List")}
                  data={truckWeightList}
                  subtitle={
                    !!truckWeightList.length
                      ? truckWeightList.map((el) => el?.SENSOR_WEIGHT_ID).length
                      : []
                  }
                  value={
                    !!truckWeightList.length
                      ? truckWeightList.map((el) => el?.SENSOR_WEIGHT_ID)
                      : []
                  }
                  onClick={(v) => {
                    const selected =
                      truckWeightList &&
                      truckWeightList?.find((el) => el?.SENSOR_WEIGHT_ID);
                    if (
                      selected &&
                      selectedTruckWeight?.SENSOR_WEIGHT_ID !== v
                    ) {
                      dispatch(
                        setAllFilter({
                          selectedTruckWeight: selected,
                        })
                      );
                      dispatch(onFetchTruckWeighDetailtList());
                    } else {
                      dispatch(
                        setAllFilter({
                          selectedTruckWeight: null,
                        })
                      );
                    }
                  }}
                  selected={selectedTruckWeight?.SENSOR_WEIGHT_ID}
                />
                <Box
                  display={"inline-flex"}
                  gap={"3px"}
                  alignItems={"center"}
                  onClick={handleResetFilter}
                  sx={{
                    cursor: "pointer",
                    color: (theme) => theme.palette.grey3.main,
                  }}
                >
                  <Typography fontSize={"12px"}>
                    {translate("Clear Filters")}
                  </Typography>
                  <Button
                    disableRipple
                    sx={{ background: "#F5F8FA", minWidth: "35px" }}
                  >
                    <FilterAlt fontSize="small" style={{ fill: "#7E8299" }} />
                  </Button>
                </Box>
              </Box>
            </Box>
          ) : (
            <Box>
              <Box
                ml={"20px"}
                display={"flex"}
                alignItems={"center"}
                gap={"5px"}
              >
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  justifyContent={"start"}
                  alignItems={"start"}
                >
                  <Typography
                    level="h2"
                    fontSize="lg"
                    sx={{ mb: 0.5, margin: "0 5px" }}
                  >
                    {lastOpenActiveMapTab === "mapFilter"
                      ? translate("Map Filter")
                      : lastOpenActiveMapTab === "container"
                      ? translate("Containers")
                      : lastOpenActiveMapTab === "workplan"
                      ? translate("Workplan")
                      : lastOpenActiveMapTab === "truck"
                      ? translate("Truck Weight")
                      : translate("Map Filter")}
                  </Typography>
                </Box>
                <FilterCalendar headerDesign={true} />

                <WhatPopover
                  title={translate("Waste Truck")}
                  data={newVechiles}
                  subtitle={
                    !!newVechiles.length
                      ? newVechiles.map((el) => el?.name).length
                      : []
                  }
                  value={
                    !!newVechiles.length
                      ? newVechiles.map((el) => el?.name)
                      : []
                  }
                  showAll={() => {
                    console.log("showAll");
                    wasteTruckShowAll();
                  }}
                  hideAll={() => {
                    console.log("hideAll");
                    wasteTruckHideAll();
                  }}
                  onClick={(v) => {
                    let updatedList = newVechiles.map((vechile) => {
                      let display = true;
                      if (
                        newVechiles.filter((a) => a?.show).length ===
                        newVechiles.length
                      ) {
                        //if selected is showed then hide others
                        if (vechile?.name === v) {
                          display = !vechile?.show;
                          return { ...vechile, show: true };
                        }
                        return { ...vechile, show: !display };
                      } else {
                        if (vechile?.name === v) {
                          display = !vechile?.show;
                          return { ...vechile, show: display };
                        }
                        return vechile;
                      }
                    });
                    //if deselect all select all

                    if (
                      updatedList.filter((a) => !a?.show).length ===
                      updatedList.length
                    ) {
                      updatedList = updatedList.map((b) => ({
                        ...b,
                        show: true,
                      }));
                    }

                    console.log("updatedList==>", updatedList, newVechiles);
                    setNewVechiles(updatedList);
                    const showFilted = updatedList
                      .filter((a) => a?.show)
                      ?.map((d) => d?.licence_plate);
                    setVechilesList(
                      vechilesList.map((el) => ({
                        ...el,
                        show: showFilted.includes(el?.PLATE_ID) ? true : false,
                      }))
                    );
                  }}
                  selected={
                    newVechiles.filter((a) => a?.show).length ===
                    newVechiles.length
                      ? []
                      : newVechiles.filter((v) => v?.show).map((d) => d?.name)
                  }
                />
                <WhatPopover
                  title={translate("Waste Collection")}
                  data={vechilesList}
                  subtitle={
                    !!vechilesList.length
                      ? vechilesList.map((el) => el?.PLATE_ID).length
                      : []
                  }
                  value={
                    !!vechilesList.length
                      ? vechilesList.map((el) => el?.PLATE_ID)
                      : []
                  }
                  onClick={(v) => {
                    handleVehicleClick(singleVehicleMode === v ? null : v);
                  }}
                  selected={singleVehicleMode}
                  showAll={() => {
                    wasteCollectShowAll();
                  }}
                  hideAll={() => {
                    wasteCollectHideAll();
                  }}
                />
                <WhatPopover
                  title={translate("Container lift")}
                  data={containersLiftsList}
                  showAll={() => {
                    containerLiftShowAll();
                  }}
                  hideAll={() => {
                    containerLiftHideAll();
                  }}
                  subtitle={
                    !!containersLiftsList.length
                      ? containersLiftsList.map((el) => el?.CONTAINER_ID).length
                      : []
                  }
                  value={
                    !!containersLiftsList.length
                      ? containersLiftsList.map((el) => el?.CONTAINER_ID)
                      : []
                  }
                  onClick={(v) => {
                    let updatedList = containersLiftsList.map((vechile) => {
                      let display = true;
                      if (
                        containersLiftsList.filter((a) => a?.show).length ===
                        containersLiftsList.length
                      ) {
                        //if selected is showed then hide others
                        if (vechile?.CONTAINER_ID === v) {
                          display = !vechile?.show;
                          return { ...vechile, show: true };
                        }
                        return { ...vechile, show: !display };
                      } else {
                        if (vechile?.CONTAINER_ID === v) {
                          display = !vechile?.show;
                          return { ...vechile, show: display };
                        }
                        return vechile;
                      }
                    });
                    //if deselect all select all

                    if (
                      updatedList.filter((a) => !a?.show).length ===
                      updatedList.length
                    ) {
                      updatedList = updatedList.map((b) => ({
                        ...b,
                        show: true,
                      }));
                    }
                    console.log("updatedList==>", updatedList, newVechiles);

                    setContainersLiftsList(updatedList);
                  }}
                  selected={
                    containersLiftsList.filter((a) => a?.show).length ===
                    containersLiftsList.length
                      ? []
                      : containersLiftsList
                          .filter((v) => v?.show)
                          .map((d) => d?.CONTAINER_ID)
                  }
                />

                <FilterHeader headerDesign={true} />
                <Box
                  display={"inline-flex"}
                  gap={"3px"}
                  alignItems={"center"}
                  onClick={handleResetFilter}
                  sx={{
                    cursor: "pointer",
                    color: (theme) => theme.palette.grey3.main,
                  }}
                >
                  <Typography fontSize={"12px"}>
                    {translate("Clear Filters")}
                  </Typography>
                  <Button
                    disableRipple
                    sx={{ background: "#F5F8FA", minWidth: "35px" }}
                  >
                    <FilterAlt fontSize="small" style={{ fill: "#7E8299" }} />
                  </Button>
                </Box>
              </Box>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
export const WhatPopover = memo(
  ({
    title,
    value,
    subtitle,
    showSubtitle = false,
    onClick,
    selected,
    handleSearch,
    showAll = null,
    hideAll = null,
    data,
  }) => {
    const { lastOpenActiveMapTab } = useSelector((state) => state.mapReducer);

    const [anchorEl, setAnchorEl] = useState(null);
    const [isShowAll, setIsShowAll] = useState(true);
    const [isHideAll, setIsHideAll] = useState(false);
    const [searchValue, setSearchValue] = useState("");

    useEffect(() => {
      if (data && !!data.length) {
        const isAllShow = data.find((el) => !el.show) ? false : true;
        const isAllHide = data.find((el) => el.show) ? false : true;

        if (!isAllShow && showAll) {
          setIsShowAll(false);
        }

        if (!isAllHide && hideAll) {
          setIsHideAll(false);
        }
        if (isAllHide && !hideAll && !isAllShow) {
          setIsHideAll(true);
        }
      }
    }, [data]);

    console.log("show state", isShowAll, title);

    useEffect(() => {
      setSearchValue("");
    }, [lastOpenActiveMapTab]);

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? "simple-popover" : undefined;
    const selectVehicle = (value) => {
      onClick(value);
    };
    return (
      <Box
        display="flex"
        alignItems={"center"}
        gap={"2px"}
        flexDirection={"row"}
        style={{
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        }}
      >
        <StyledChip
          onClick={handleClick}
          label={
            <Box display={"inline-flex"} gap={"5px"} pt={"4px"}>
              <StyledTypo variant="body2" color="text.secondary">
                {translate(`${title}`)}
              </StyledTypo>
              {
                <StyledTypo
                  style={{ fontWeight: 700 }}
                  variant="body2"
                  color="text.secondary"
                >
                  {subtitle}
                </StyledTypo>
              }
              {open ? (
                <KeyboardArrowUp
                  sx={{
                    paddingBottom: "3px",
                    marginLeft: "3px",
                    fill: (theme) => theme.palette.grey.dark,
                    color: (theme) => theme.palette.grey.dark,
                  }}
                />
              ) : (
                <KeyboardArrowDown
                  sx={{
                    paddingBottom: "3px",
                    marginLeft: "3px",
                    fill: (theme) => theme.palette.grey.dark,
                    color: (theme) => theme.palette.grey.dark,
                  }}
                />
              )}
            </Box>
          }
        />
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigvisible={{
            vertical: 40,
            horizontal: "left",
          }}
          disableScrollLock={true}
        >
          <Box
            style={{
              direction:
                localStorage.getItem("language") === "he" ? "rtl" : "ltr",
            }}
            p={"10px"}
            minWidth={"340px"}
          >
            <Box
              p={"5px 0"}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
              style={{ gap: "30px" }}
            >
              <Typography level="h2" fontSize="md">
                {showSubtitle ? subtitle : title}
              </Typography>
              <Stack flexDirection={"row"}>
                <Box>
                  {showAll && (
                    <Stack
                      direction={
                        localStorage.getItem("language") === "he"
                          ? "row-reverse"
                          : "row"
                      }
                      spacing={1}
                      alignItems="center"
                      sx={{ cursor: "pointer" }}
                      onClick={() => {
                        if (!isHideAll) {
                          setIsShowAll(false);
                          setIsHideAll(true);
                          hideAll();
                        } else {
                          showAll();
                        }
                      }}
                    >
                      <Typography
                        sx={{
                          marginRight:
                            localStorage.getItem("language") === "he"
                              ? "8px"
                              : "0",
                        }}
                        fontSize={"small"}
                      >
                        {translate("Hide All")}
                      </Typography>

                      <CustomCheckbox
                        checked={isHideAll}
                        onChange={() => {}}
                        inputProps={{ "aria-label": "ant design" }}
                      />
                    </Stack>
                  )}
                </Box>
                <Box>
                  {showAll && (
                    <Stack
                      direction={
                        localStorage.getItem("language") === "he"
                          ? "row-reverse"
                          : "row"
                      }
                      spacing={1}
                      alignItems="center"
                      sx={{ cursor: "pointer" }}
                      onClick={() => {
                        console.log("isShowAll", isShowAll);
                        if (isShowAll) {
                          hideAll();
                        } else {
                          showAll();
                          setIsShowAll(true);
                          setIsHideAll(false);
                        }
                      }}
                    >
                      <Typography fontSize={"small"}>
                        {" "}
                        {translate("Show All")}
                      </Typography>

                      <CustomCheckbox
                        checked={isShowAll}
                        onChange={() => {}}
                        inputProps={{ "aria-label": "ant design" }}
                      />
                    </Stack>
                  )}
                </Box>
              </Stack>
            </Box>
            <Divider />
            <TextField
              fullWidth
              value={searchValue}
              autoComplete="off"
              onChange={(e) => {
                setSearchValue(e.target.value);
                if (handleSearch) {
                  handleSearch(e.target.value);
                }
              }}
              variant="outlined"
              placeholder={translate("Search")}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
                style: {
                  height: "35px",
                  borderRadius: "7px",
                  marginTop: "10px",
                },
                autoComplete: "off",
              }}
              inputProps={{
                autoComplete: "off",
                id: "newText",
              }}
            />
            <List
              style={{ padding: "5px", maxHeight: "200px", overflow: "auto" }}
            >
              {value &&
                value
                  .filter((e) =>
                    !!searchValue.length
                      ? String(e).includes(searchValue)
                      : true
                  )
                  .map((d) => (
                    <ListItemButton
                      style={{
                        textAlign:
                          localStorage.getItem("language") === "he"
                            ? "right"
                            : "left",
                      }}
                      onClick={() => selectVehicle(d)}
                    >
                      <ListItemText
                        sx={{
                          padding: "2px 0",
                          cursor: "pointer",
                          color: (theme) =>
                            selected && (selected === d || selected.includes(d))
                              ? theme.palette.success.main
                              : theme.palette.text.primary,
                        }}
                      >
                        {translate(d)}
                      </ListItemText>
                      {selected && (selected === d || selected.includes(d)) && (
                        <ListItemIcon>
                          <Check color={"success"} />
                        </ListItemIcon>
                      )}
                    </ListItemButton>
                  ))}
            </List>
          </Box>
        </Popover>
      </Box>
    );
  }
);
export default memo(Header);
const StyledTab = styled(Tab, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme }) => ({
  color: "#181c3270",
  padding: "12px 8px",
  width: "50%",
  "&.Mui-selected": {
    color: theme.palette.text.primary,
  },
}));

const autocompleteService = { current: null };

export const MapFilter = memo(
  ({
    newVechiles,
    setNewVechiles,
    setPickDate,
    pickDate,
    setVechilesList,
    vechilesList,
    singleVehicleMode,
    handleVehicleClick,
    isLoaded,
    handleCitySearchClick,
    handleLocationClick,
    containersList,
    setContainersList,
    setContainersMarkerList,
    handleResetSearchMode,
    setTruckWeightList,
    truckWeightList,
    pins,
    setShowPins,
    route,
    setShowRoute,
    containerPins,
    setShowContainerPins,
    setActiveMapTab,
    setZoom,
    setContainersLiftsList,
    containersLiftsList,
    containersMarkerList,
    expanded,
    setExpanded,
    wasteTruckShowAll,
    wasteTruckHideAll,
    wasteCollectShowAll,
    wasteCollectHideAll,
    containerLiftShowAll,
    containerLiftHideAll,
  }) => {
    const dispatch = useDispatch();
    const {
      selectedCity,
      cityData,
      vechiles,
      zonesData,
      locationsData,
      activeMapTab,
      lastOpenActiveMapTab,
    } = useSelector((state) => state.mapReducer);

    const [open, setOpen] = useState(null);
    const [selectedStateCity, setStateSelectedCity] = useState([]);
    const [selectedStateVechile, setSelectedStateVechile] = useState([]);
    const [personName, setPersonName] = useState([]);
    const [mapSearch, setMapSearch] = useState("");

    useEffect(() => {
      if (activeMapTab === "mapFilter") {
        setOpen(true);
      } else {
        setOpen(false);
      }
    }, [activeMapTab]);

    useEffect(() => {
      if (selectedCity) {
        setStateSelectedCity(selectedCity);
      } else {
        setStateSelectedCity(selectedStateCity);
      }
    }, [selectedCity]);

    const handleClick = (event) => {
      setOpen((prev) => !prev);
      setActiveMapTab(!open ? "mapFilter" : null);
    };

    const handleCloseFilter = (event) => {
      if (
        event &&
        (event?.target?.localName === "body" ||
          event.target.id === "mapTab" ||
          event?.target?.parentNode?.id === "mapTab" ||
          event?.target?.parentNode?.parentNode?.id === "mapTab")
      ) {
        return;
      }
      setOpen(null);
      setValue(0);
      dispatch(
        setAllFilter({
          activeMapTab: null,
        })
      );
    };

    const [value, setValue] = useState(0);

    const handleChangeTab = (event, newValue) => {
      setValue(newValue);
    };

    const [anchorEl, setAnchorEl] = useState(null);
    const [mapSearchType, setMapSearchType] = useState("All");

    const handleClickSetting = (event) => {
      setAnchorEl(anchorEl ? null : event.currentTarget);
    };

    const openSetting = Boolean(anchorEl);
    const id = openSetting ? "simple-popper" : undefined;

    const [allList, setAllList] = useState([]);

    useEffect(() => {
      setAllList([
        ...cityData?.map((el) => {
          return {
            ...el,
            name: el?.name,
            type: "city",
            lat: el?.city_coordinates?.lat,
            lng: el?.city_coordinates?.lon,
          };
        }),
        // ...vechiles?.map(el => { return { ...el, type: 'vehicle' } })
        // ,
        ...zonesData?.map((el) => {
          return {
            ...el,
            name: el?.name,
            type: "zones",
            lat: el?.city_coordinates?.lat,
            lng: el?.city_coordinates?.lon,
          };
        }),
        ...locationsData?.map((el) => {
          return {
            ...el,
            name: el?.address,
            type: "location",
            lat: el?.latitude,
            lng: el?.longitude,
          };
        }),
      ]);
    }, [cityData, vechiles, zonesData, locationsData]);

    const [placeValue, setPlaceValue] = useState(null);
    const [inputValue, setInputValue] = useState("");
    const [options, setOptions] = useState([]);
    const loaded = useRef(false);

    loaded.current = isLoaded;

    const { loading } = useSelector((state) => state.mapReducer);

    useEffect(() => {
      //reset input value after filter
      if (!loading) {
        setPlaceValue(null);
      }
    }, [loading]);

    const fetch = useMemo(
      () =>
        debounce((request, callback) => {
          autocompleteService.current.getPlacePredictions(request, callback);
        }, 400),
      []
    );

    useEffect(() => {
      let active = true;
      if (!autocompleteService.current && window.google) {
        autocompleteService.current =
          new window.google.maps.places.AutocompleteService();
      }
      if (!autocompleteService.current) {
        return undefined;
      }

      if (mapSearch === "") {
        setOptions([]);
        return undefined;
      }

      fetch(
        { input: mapSearch, componentRestrictions: { country: "IL" } },
        (results) => {
          if (active) {
            let newOptions = [];

            if (results) {
              newOptions = [...newOptions, ...results];
            }

            setOptions(newOptions);
          }
        }
      );

      return () => {
        active = false;
      };
    }, [value, mapSearch, fetch]);

    const handleCityData = (data) => {
      var geocoder = new window.google.maps.Geocoder();
      geocoder.geocode(
        { address: data.description },
        function (results, status) {
          if (status === window.google.maps.GeocoderStatus.OK) {
            handleCitySearchClick(results);
          } else {
            alert("Can't find address: " + status);
          }
        }
      );
    };

    return (
      <SliderDrawer
        activeMapTab={activeMapTab}
        onExpand={() => setActiveMapTab(lastOpenActiveMapTab ?? "mapFilter")}
        onCollapse={() => setActiveMapTab(null)}
        visible={activeMapTab === "mapFilter"}
      >
        <Box
          style={{
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
          width={"585px"}
        >
          <Divider />
          {mapSearch.length === 0 && (
            <Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                sx={{
                  borderBottom: (theme) =>
                    `2px solid ${theme.palette.primary.main}`,
                }}
                height={"51px"}
                width={"157px"}
                margin={"0 auto"}
              >
                <Typography
                  fontWeight={500}
                  textTransform={"capitalize"}
                  fontSize={"14px"}
                  color={"primary"}
                >
                  {translate("Track & Manage")}
                </Typography>
              </Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-between"}
              >
                <Tabs
                  indicatorColor="primary"
                  value={value}
                  onChange={handleChangeTab}
                  aria-label="basic tabs example"
                  style={{ flex: "87%", marginLeft: "10px" }}
                >
                  {" "}
                  <StyledTab
                    icon={
                      value !== 0 ? (
                        <svg
                          width="19"
                          height="19"
                          viewBox="0 0 19 19"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M0 -4.57764e-05H8.55V8.54995H0V-4.57764e-05ZM6.65 1.89995H1.9V6.64995H6.65V1.89995ZM19 10.45V19H10.45V10.45H19ZM12.35 17.1H17.1V12.35H12.35V17.1ZM13.3 5.69995V8.54995H10.45V5.69995H13.3ZM8.55 13.3H5.7V10.45H8.55V13.3Z"
                            fill="#181C32"
                            fill-opacity="0.44"
                          />
                        </svg>
                      ) : (
                        <svg
                          width="29"
                          height="29"
                          viewBox="0 0 29 29"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M22.9583 3.625H6.04167C4.7125 3.625 3.625 4.7125 3.625 6.04167V22.9583C3.625 24.2875 4.7125 25.375 6.04167 25.375H22.9583C24.2875 25.375 25.375 24.2875 25.375 22.9583V6.04167C25.375 4.7125 24.2875 3.625 22.9583 3.625Z"
                            fill={"#7239EA"}
                          />
                          <path
                            d="M7 7H13.3V13.3H7V7ZM11.9 8.4H8.4V11.9H11.9V8.4ZM21 14.7V21H14.7V14.7H21ZM16.1 19.6H19.6V16.1H16.1V19.6ZM16.8 11.2V13.3H14.7V11.2H16.8ZM13.3 16.8H11.2V14.7H13.3V16.8Z"
                            fill="white"
                          />
                        </svg>
                      )
                    }
                    iconPosition="start"
                    label={
                      <Typography
                        fontWeight={500}
                        textTransform={"capitalize"}
                        fontSize={"14px"}
                        sx={{
                          color: (theme) =>
                            value === 0
                              ? theme.palette.primary.main
                              : "#181C3270",
                        }}
                      >
                        {translate("Map Elements")}
                      </Typography>
                    }
                  />
                  <StyledTab
                    icon={
                      value === 1 ? (
                        <svg
                          width="29"
                          height="29"
                          viewBox="0 0 29 29"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M22.9583 3.62495H6.04167C4.7125 3.62495 3.625 4.71245 3.625 6.04162V22.9583C3.625 24.2875 4.7125 25.375 6.04167 25.375H22.9583C24.2875 25.375 25.375 24.2875 25.375 22.9583V6.04162C25.375 4.71245 24.2875 3.62495 22.9583 3.62495Z"
                            fill="#7239EA"
                          />
                          <path
                            d="M12.0088 10.1802L13.3604 11.5259L12.526 12.3604L11.1802 11.0088L9.83448 12.3604L9 11.5259L10.3516 10.1802L9 8.83443L9.83448 7.99995L11.1802 9.35157L12.526 7.99995L13.3604 8.83443M21 16.474L20.1655 15.6395L18.8198 16.9911L17.474 15.6395L16.6396 16.474L17.9912 17.8197L16.6396 19.1655L17.474 20L18.8198 18.6483L20.1655 20L21 19.1655L19.6484 17.8197M19.9363 10.9618L18.0441 13.4123L17.1156 12.666L17.8031 11.7845C16.9262 11.9626 16.1081 12.3585 15.4242 12.9356C14.7402 13.5127 14.2124 14.2526 13.8893 15.0871C14.4008 15.456 14.7637 15.9955 14.9124 16.6083C15.0612 17.2212 14.986 17.8669 14.7005 18.4292C14.415 18.9915 13.938 19.4333 13.3555 19.6749C12.773 19.9164 12.1233 19.9418 11.5237 19.7466C10.924 19.5513 10.4139 19.1481 10.0854 18.6098C9.75682 18.0716 9.63142 17.4336 9.73181 16.8111C9.8322 16.1885 10.1518 15.6223 10.6329 15.2146C11.114 14.8069 11.7249 14.5845 12.3555 14.5876C12.5095 14.5883 12.663 14.604 12.8139 14.6346C13.2211 13.6242 13.8711 12.7298 14.7066 12.0307C15.542 11.3317 16.537 10.8494 17.6033 10.6268L16.763 9.99212L17.5093 9.06362M13.8247 17.2321C13.8247 16.9415 13.7385 16.6575 13.5771 16.4159C13.4157 16.1743 13.1862 15.9859 12.9178 15.8748C12.6493 15.7636 12.3539 15.7345 12.0689 15.7911C11.7839 15.8478 11.5222 15.9878 11.3167 16.1932C11.1112 16.3987 10.9713 16.6605 10.9146 16.9455C10.8579 17.2304 10.887 17.5259 10.9982 17.7943C11.1094 18.0627 11.2977 18.2922 11.5393 18.4536C11.7809 18.6151 12.065 18.7012 12.3555 18.7012C12.7452 18.7012 13.1189 18.5464 13.3944 18.2709C13.6699 17.9954 13.8247 17.6217 13.8247 17.2321Z"
                            fill="white"
                          />
                        </svg>
                      ) : (
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 22 22"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M5.91004 4.5L8.21004 6.79L6.79004 8.21L4.50004 5.91L2.21004 8.21L0.790039 6.79L3.09004 4.5L0.790039 2.21L2.21004 0.790001L4.50004 3.09L6.79004 0.790001L8.21004 2.21M21.21 15.21L19.79 13.79L17.5 16.09L15.21 13.79L13.79 15.21L16.09 17.5L13.79 19.79L15.21 21.21L17.5 18.91L19.79 21.21L21.21 19.79L18.91 17.5M19.4 5.83L16.18 10L14.6 8.73L15.77 7.23C14.2777 7.53314 12.8856 8.20675 11.7218 9.18882C10.558 10.1709 9.65984 11.4299 9.11004 12.85C9.98043 13.4777 10.5979 14.3957 10.851 15.4385C11.1041 16.4814 10.9762 17.5803 10.4904 18.5371C10.0046 19.494 9.19286 20.2457 8.2016 20.6568C7.21034 21.0678 6.10482 21.1111 5.08447 20.7788C4.06411 20.4465 3.1961 19.7605 2.63699 18.8445C2.07789 17.9286 1.86451 16.843 2.03534 15.7836C2.20617 14.7242 2.74996 13.7607 3.56863 13.0669C4.3873 12.3731 5.42695 11.9947 6.50004 12C6.76203 12.0011 7.02329 12.0279 7.28004 12.08C7.97286 10.3606 9.07909 8.8387 10.5007 7.64907C11.9223 6.45944 13.6155 5.63885 15.43 5.26L14 4.18L15.27 2.6M9.00004 16.5C9.00004 16.0055 8.85342 15.5222 8.57871 15.1111C8.30401 14.7 7.91356 14.3795 7.45675 14.1903C6.99993 14.0011 6.49727 13.9516 6.01231 14.048C5.52736 14.1445 5.0819 14.3826 4.73227 14.7322C4.38264 15.0819 4.14454 15.5273 4.04808 16.0123C3.95161 16.4972 4.00112 16.9999 4.19034 17.4567C4.37956 17.9135 4.69999 18.304 5.11111 18.5787C5.52224 18.8534 6.00559 19 6.50004 19C7.16308 19 7.79896 18.7366 8.26781 18.2678C8.73665 17.7989 9.00004 17.163 9.00004 16.5Z"
                            fill={"#181c3270"}
                          />
                        </svg>
                      )
                    }
                    iconPosition="start"
                    label={
                      <Typography
                        style={{ paddingLeft: "7px" }}
                        fontWeight={500}
                        textTransform={"capitalize"}
                        fontSize={"14px"}
                        sx={{
                          color: (theme) =>
                            value === 1
                              ? theme.palette.primary.main
                              : "#181C3270",
                        }}
                      >
                        {translate("Vehicle Route")}
                      </Typography>
                    }
                  />
                </Tabs>
              </Box>
              <Divider />
              <Box p={2}>
                <TabPanel value={value} index={0}>
                  <VehicleList
                    newVechiles={newVechiles}
                    setNewVechiles={setNewVechiles}
                    setVechilesList={setVechilesList}
                    vechilesList={vechilesList}
                    containersList={containersList}
                    setContainersList={setContainersList}
                    setContainersMarkerList={setContainersMarkerList}
                    setContainersLiftsList={setContainersLiftsList}
                    containersLiftsList={containersLiftsList}
                    setZoom={setZoom}
                    containersMarkerList={containersMarkerList}
                    expanded={expanded}
                    setExpanded={setExpanded}
                    wasteTruckShowAll={wasteTruckShowAll}
                    wasteTruckHideAll={wasteTruckHideAll}
                    wasteCollectShowAll={wasteCollectShowAll}
                    wasteCollectHideAll={wasteCollectHideAll}
                    containerLiftShowAll={containerLiftShowAll}
                    containerLiftHideAll={containerLiftHideAll}
                  />
                </TabPanel>
                <TabPanel value={value} index={1}>
                  <VehicleRoute
                    vechilesList={vechilesList}
                    singleVehicleMode={singleVehicleMode}
                    handleVehicleClick={handleVehicleClick}
                    pins={pins}
                    setShowPins={setShowPins}
                    route={route}
                    setShowRoute={setShowRoute}
                    setZoom={setZoom}
                  />
                </TabPanel>
              </Box>
            </Box>
          )}
        </Box>
      </SliderDrawer>
    );
  }
);

export const MapSearch = memo(
  ({
    filteredList,
    groubByData,
    mapSearchType,
    handleLocationClick,
    options,
    handleCityData,
  }) => {
    return (
      <>
        <Box
          display={"flex"}
          gap={"5px"}
          justifyContent={"space-between"}
          alignItems={"center"}
          style={{
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
        >
          <Box>
            <Typography sx={{ fontSize: "13px" }} color={"grey5.main"}>
              {filteredList?.length} {translate("Results")}
            </Typography>
            <Box
              width={"4px"}
              borderRadius={"50%"}
              height={"4px"}
              bgcolor={"grey5.main"}
            ></Box>
          </Box>

          {groubByData &&
            Object.keys(groubByData)
              ?.filter((el) => {
                if (mapSearchType?.toLowerCase() === "all") {
                  return el;
                }
                return mapSearchType?.toLowerCase() === el.toLowerCase();
              })
              ?.map((key) => (
                <Typography
                  sx={{ fontSize: "13px" }}
                  textTransform="capitalize"
                  color={"grey5.main"}
                >
                  {key} &gt; {groubByData[key]?.length} item .
                </Typography>
              ))}
        </Box>

        <Box maxHeight={"82vh"} sx={{ overflowX: "auto" }}>
          {filteredList &&
            filteredList.map((data) => (
              <Box
                sx={{ cursor: "pointer" }}
                onClick={() => handleLocationClick(data)}
                p={"10px"}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-between"}
              >
                <Box display={"flex"} alignItems={"center"} gap={"20px"}>
                  <Box display={"flex"} gap={"14px"} alignItems={"center"}>
                    <RoomIcon sx={{ color: "grey1.main" }} />
                    <Typography>{data?.name}</Typography>
                  </Box>
                  <KeyboardArrowRight />
                </Box>

                <Typography sx={{ fontSize: "13px" }} color={"grey5.main"}>
                  {data?.type ?? "google"}
                </Typography>
              </Box>
            ))}
        </Box>
        <Box maxHeight={"82vh"} sx={{ overflowX: "auto" }}>
          {options &&
            options.map((data) => (
              <Box
                sx={{ cursor: "pointer" }}
                onClick={() => handleCityData(data)}
                p={"10px"}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-between"}
              >
                <Box display={"flex"} alignItems={"center"} gap={"20px"}>
                  <Box display={"flex"} gap={"14px"} alignItems={"center"}>
                    <RoomIcon sx={{ color: "grey1.main" }} />
                    <Typography>{data?.description}</Typography>
                  </Box>
                  <KeyboardArrowRight />
                </Box>
                <Typography sx={{ fontSize: "13px" }} color={"grey5.main"}>
                  {"google"}
                </Typography>
              </Box>
            ))}
        </Box>
      </>
    );
  }
);
export const ContainerFilter = memo(
  ({
    newVechiles,
    setNewVechiles,
    setVechilesList,
    vechilesList,
    isLoaded,
    handleCitySearchClick,
    containersList,
    setContainersList,
    setContainersMarkerList,

    setActiveMapTab,
    setShowContainerPins,
    setZoom,
    containerPins,
    setContainersLiftsList,
    containersLiftsList,
    containerSelectedFill,
    setContainerSelectedFill,
  }) => {
    const dispatch = useDispatch();
    const { selectedCity, activeMapTab, lastOpenActiveMapTab } = useSelector(
      (state) => state.mapReducer
    );

    const [open, setOpen] = useState(null);
    const [selectedStateCity, setStateSelectedCity] = useState([]);
    const [selectedStateVechile, setSelectedStateVechile] = useState([]);
    const [personName, setPersonName] = useState([]);
    const [mapSearch, setMapSearch] = useState("");

    useEffect(() => {
      if (activeMapTab === "container") {
        setOpen(true);
      } else {
        setOpen(false);
      }
    }, [activeMapTab]);

    useEffect(() => {
      if (selectedCity) {
        setStateSelectedCity(selectedCity);
      } else {
        setStateSelectedCity(selectedStateCity);
      }
    }, [selectedCity]);

    const handleClick = (event) => {
      setOpen((prev) => !prev);
      setShowContainerPins(true);
      setActiveMapTab(!open ? "container" : null);
    };

    const handleChange = (value, city = false) => {
      if (!city) {
        setSelectedStateVechile(value);
      } else {
        setStateSelectedCity(value);
      }
    };

    const handleCloseFilter = (event) => {
      console.log("event", event);

      if (
        event &&
        (event?.target?.localName === "body" ||
          event.target.id === "mapTab" ||
          event?.target?.parentNode?.id === "mapTab" ||
          event?.target?.parentNode?.parentNode?.id === "mapTab")
      ) {
        return;
      }

      setOpen(null);
      dispatch(
        setAllFilter({
          activeMapTab: null,
        })
      );
    };

    const [value, setValue] = useState(0);

    const [anchorEl, setAnchorEl] = useState(null);
    const [mapSearchType, setMapSearchType] = useState("All");

    const openSetting = Boolean(anchorEl);
    const id = openSetting ? "simple-popper" : undefined;

    const [checked, setChecked] = useState(false);

    const handleChangeCollapse = () => {
      setChecked((prev) => !prev);
    };

    const [allList, setAllList] = useState([]);

    const [filteredList, setFilteredList] = useState([]);
    const [groubByData, setGroubByData] = useState([]);

    useEffect(() => {
      if (mapSearch && allList) {
        const data = allList?.filter((el) =>
          mapSearchType === "All"
            ? el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
            : mapSearchType.toLowerCase() === el?.type?.toLowerCase() &&
              el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
        );

        var debounce_fun = _.debounce(function () {
          setFilteredList(data);
          setGroubByData(groupBy(filteredList, "type"));
        }, 2000);

        debounce_fun();
      }
    }, [mapSearch, allList]);

    // useEffect(() => {
    //   if (!!filteredList.length) {
    //     const latLngValue = filteredList.filter(el => el?.lat && el?.lng) ?? []

    //     handleGetCity(latLngValue)
    //   } else {
    //     handleGetCity()
    //   }
    // }, [filteredList])

    const handleChangeTab = (event, newValue) => {
      setValue(newValue);
    };

    const [placeValue, setPlaceValue] = useState(null);
    const [inputValue, setInputValue] = useState("");
    const [options, setOptions] = useState([]);
    const loaded = useRef(false);

    loaded.current = isLoaded;

    const { loading } = useSelector((state) => state.mapReducer);

    useEffect(() => {
      //reset input value after filter
      if (!loading) {
        setPlaceValue(null);
      }
    }, [loading]);

    const fetch = useMemo(
      () =>
        debounce((request, callback) => {
          autocompleteService.current.getPlacePredictions(request, callback);
        }, 400),
      []
    );

    useEffect(() => {
      let active = true;
      if (!autocompleteService.current && window.google) {
        autocompleteService.current =
          new window.google.maps.places.AutocompleteService();
      }
      if (!autocompleteService.current) {
        return undefined;
      }

      if (mapSearch === "") {
        setOptions([]);
        return undefined;
      }

      fetch(
        { input: mapSearch, componentRestrictions: { country: "IL" } },
        (results) => {
          if (active) {
            let newOptions = [];

            if (results) {
              newOptions = [...newOptions, ...results];
            }

            setOptions(newOptions);
          }
        }
      );

      return () => {
        active = false;
      };
    }, [value, mapSearch, fetch]);

    const handleCityData = (data) => {
      var geocoder = new window.google.maps.Geocoder();
      geocoder.geocode(
        { address: data.description },
        function (results, status) {
          if (status === window.google.maps.GeocoderStatus.OK) {
            handleCitySearchClick(results);
          } else {
            alert("Can't find address: " + status);
          }
        }
      );
    };

    return (
      <SliderDrawer
        activeMapTab={activeMapTab}
        onExpand={() => setActiveMapTab(lastOpenActiveMapTab ?? "mapFilter")}
        onCollapse={() => setActiveMapTab(null)}
        visible={activeMapTab === "container"}
      >
        <Box
          style={{
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
          width={"585px"}
        >
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
            sx={{
              borderBottom: (theme) =>
                `2px solid ${theme.palette.primary.main}`,
            }}
            height={"51px"}
            width={"157px"}
            gap="5px"
            margin={"0 auto"}
          >
            <svg
              width="12"
              height="13"
              viewBox="0 0 12 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.83101 12.2222C2.46451 12.2222 2.15093 12.0913 1.89017 11.8294C1.62896 11.567 1.49836 11.2517 1.49836 10.8836V2.18249H0.832031V0.84382H4.16371V0.1745H8.16171V0.84382H11.4934V2.18249H10.8271V10.8836C10.8271 11.2517 10.6967 11.567 10.4359 11.8294C10.1747 12.0913 9.86091 12.2222 9.49441 12.2222H2.83101ZM9.49441 2.18249H2.83101V10.8836H9.49441V2.18249ZM4.16371 9.54499H5.49641V3.52109H4.16371V9.54499ZM6.82901 9.54499H8.16171V3.52109H6.82901V9.54499Z"
                fill="#7239EA"
              />
            </svg>

            <Typography
              fontWeight={500}
              textTransform={"capitalize"}
              fontSize={"14px"}
              color={"primary"}
            >
              {translate("Container")}
            </Typography>
          </Box>
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <Tabs
              indicatorColor="primary"
              value={value}
              onChange={handleChangeTab}
              aria-label="basic tabs example"
              style={{ flex: "87%", marginLeft: "10px" }}
            >
              {" "}
              <StyledTab
                icon={
                  value === 0 ? (
                    <svg
                      width="29"
                      height="29"
                      viewBox="0 0 29 29"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_206_5099)">
                        <path
                          d="M22.9583 3.625H6.04167C4.7125 3.625 3.625 4.7125 3.625 6.04167V22.9583C3.625 24.2875 4.7125 25.375 6.04167 25.375H22.9583C24.2875 25.375 25.375 24.2875 25.375 22.9583V6.04167C25.375 4.7125 24.2875 3.625 22.9583 3.625Z"
                          fill="#7239EA"
                        />
                        <path
                          d="M9.81081 14.2001C9.36216 14.2001 9 14.5574 9 15.0001C9 15.4427 9.36216 15.8001 9.81081 15.8001C10.2595 15.8001 10.6216 15.4427 10.6216 15.0001C10.6216 14.5574 10.2595 14.2001 9.81081 14.2001ZM9.81081 11.0001C9.36216 11.0001 9 11.3574 9 11.8001C9 12.2427 9.36216 12.6001 9.81081 12.6001C10.2595 12.6001 10.6216 12.2427 10.6216 11.8001C10.6216 11.3574 10.2595 11.0001 9.81081 11.0001ZM9.81081 17.4001C9.36216 17.4001 9 17.7627 9 18.2001C9 18.6374 9.36757 19.0001 9.81081 19.0001C10.2541 19.0001 10.6216 18.6374 10.6216 18.2001C10.6216 17.7627 10.2595 17.4001 9.81081 17.4001ZM11.4324 18.7334H19V17.6667H15.2162H11.4324V18.7334ZM11.4324 15.5334H19V14.4667H11.4324V15.5334ZM11.4324 11.2667V12.3334H19V11.2667H11.4324Z"
                          fill="white"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_206_5099">
                          <rect width="29" height="29" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  ) : (
                    <FormatListBulleted />
                  )
                }
                iconPosition="start"
                label={
                  <Typography
                    fontWeight={500}
                    textTransform={"capitalize"}
                    fontSize={"14px"}
                    sx={{
                      color: (theme) =>
                        value === 0 ? theme.palette.primary.main : "#181C3270",
                    }}
                  >
                    {translate("Container List")}
                  </Typography>
                }
              />
              <StyledTab
                icon={
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.91004 4.5L8.21004 6.79L6.79004 8.21L4.50004 5.91L2.21004 8.21L0.790039 6.79L3.09004 4.5L0.790039 2.21L2.21004 0.790001L4.50004 3.09L6.79004 0.790001L8.21004 2.21M21.21 15.21L19.79 13.79L17.5 16.09L15.21 13.79L13.79 15.21L16.09 17.5L13.79 19.79L15.21 21.21L17.5 18.91L19.79 21.21L21.21 19.79L18.91 17.5M19.4 5.83L16.18 10L14.6 8.73L15.77 7.23C14.2777 7.53314 12.8856 8.20675 11.7218 9.18882C10.558 10.1709 9.65984 11.4299 9.11004 12.85C9.98043 13.4777 10.5979 14.3957 10.851 15.4385C11.1041 16.4814 10.9762 17.5803 10.4904 18.5371C10.0046 19.494 9.19286 20.2457 8.2016 20.6568C7.21034 21.0678 6.10482 21.1111 5.08447 20.7788C4.06411 20.4465 3.1961 19.7605 2.63699 18.8445C2.07789 17.9286 1.86451 16.843 2.03534 15.7836C2.20617 14.7242 2.74996 13.7607 3.56863 13.0669C4.3873 12.3731 5.42695 11.9947 6.50004 12C6.76203 12.0011 7.02329 12.0279 7.28004 12.08C7.97286 10.3606 9.07909 8.8387 10.5007 7.64907C11.9223 6.45944 13.6155 5.63885 15.43 5.26L14 4.18L15.27 2.6M9.00004 16.5C9.00004 16.0055 8.85342 15.5222 8.57871 15.1111C8.30401 14.7 7.91356 14.3795 7.45675 14.1903C6.99993 14.0011 6.49727 13.9516 6.01231 14.048C5.52736 14.1445 5.0819 14.3826 4.73227 14.7322C4.38264 15.0819 4.14454 15.5273 4.04808 16.0123C3.95161 16.4972 4.00112 16.9999 4.19034 17.4567C4.37956 17.9135 4.69999 18.304 5.11111 18.5787C5.52224 18.8534 6.00559 19 6.50004 19C7.16308 19 7.79896 18.7366 8.26781 18.2678C8.73665 17.7989 9.00004 17.163 9.00004 16.5Z"
                      fill={value === 1 ? "#7239EA" : "#181c3270"}
                    />
                  </svg>
                }
                iconPosition="start"
                label={
                  <Typography
                    style={{ paddingLeft: "7px" }}
                    fontWeight={500}
                    textTransform={"capitalize"}
                    fontSize={"14px"}
                    sx={{
                      color: (theme) =>
                        value === 1 ? theme.palette.primary.main : "#181C3270",
                    }}
                  >
                    {translate("Container Route")}
                  </Typography>
                }
              />
            </Tabs>
          </Box>
          <Divider />

          <Box p={2}>
            <TabPanel value={value} index={0}>
              <ContainerList
                newVechiles={newVechiles}
                setNewVechiles={setNewVechiles}
                setVechilesList={setVechilesList}
                vechilesList={vechilesList}
                containersList={containersList}
                setContainersList={setContainersList}
                setContainersMarkerList={setContainersMarkerList}
                setZoom={setZoom}
                containerSelectedFill={containerSelectedFill}
                setContainerSelectedFill={setContainerSelectedFill}
              />
            </TabPanel>
            <TabPanel value={value} index={1}>
              <ContainerRoute
                containersList={containersList}
                setContainersList={setContainersList}
                setContainersMarkerList={setContainersMarkerList}
                setShowContainerPins={setShowContainerPins}
                setZoom={setZoom}
                containerPins={containerPins}
                setContainersLiftsList={setContainersLiftsList}
                containersLiftsList={containersLiftsList}
              />
            </TabPanel>
          </Box>
        </Box>
      </SliderDrawer>
    );
  }
);
export const WorkplanFilter = memo(
  ({
    newVechiles,
    setNewVechiles,
    setVechilesList,
    vechilesList,
    isLoaded,
    containersList,
    setContainersList,
    setContainersMarkerList,
    setActiveMapTab,
    setZoom,
  }) => {
    const dispatch = useDispatch();
    const { selectedCity, activeMapTab, lastOpenActiveMapTab } = useSelector(
      (state) => state.mapReducer
    );
    const [open, setOpen] = useState(null);

    useEffect(() => {
      if (activeMapTab === "workplan") {
        setOpen(true);
      } else {
        setOpen(false);
      }
    }, [activeMapTab]);

    const [selectedStateCity, setStateSelectedCity] = useState([]);
    const [selectedStateVechile, setSelectedStateVechile] = useState([]);
    const [personName, setPersonName] = useState([]);
    const [mapSearch, setMapSearch] = useState("");

    useEffect(() => {
      if (selectedCity) {
        setStateSelectedCity(selectedCity);
      } else {
        setStateSelectedCity(selectedStateCity);
      }
    }, [selectedCity]);

    const handleClick = (event) => {
      setOpen((prev) => !prev);
      setActiveMapTab(!open ? "workplan" : null);
    };

    const handleCloseFilter = (event) => {
      if (
        event &&
        (event?.target?.localName === "body" ||
          event.target.id === "mapTab" ||
          event?.target?.parentNode?.id === "mapTab" ||
          event?.target?.parentNode?.parentNode?.id === "mapTab")
      ) {
        return;
      }
      setOpen(null);
      dispatch(
        setAllFilter({
          activeMapTab: null,
        })
      );
    };

    const [value, setValue] = useState(0);

    const handleChangeTab = (event, newValue) => {
      setValue(newValue);
    };

    const [anchorEl, setAnchorEl] = useState(null);
    const [mapSearchType, setMapSearchType] = useState("All");

    const openSetting = Boolean(anchorEl);
    const id = openSetting ? "simple-popper" : undefined;

    const searchSetting = [
      { name: "All", selected: true },
      { name: "City", selected: false },
      { name: "Address", selected: false },
      { name: "Zone", selected: false },
      { name: "Location", selected: false },
      { name: "Vehicle", selected: false },
      { name: "Container", selected: false },
    ];

    const [checked, setChecked] = useState(false);

    const handleChangeCollapse = () => {
      setChecked((prev) => !prev);
    };

    const [allList, setAllList] = useState([]);

    const [filteredList, setFilteredList] = useState([]);
    const [groubByData, setGroubByData] = useState([]);

    useEffect(() => {
      if (mapSearch && allList) {
        const data = allList?.filter((el) =>
          mapSearchType === "All"
            ? el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
            : mapSearchType.toLowerCase() === el?.type?.toLowerCase() &&
              el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
        );

        var debounce_fun = _.debounce(function () {
          setFilteredList(data);
          setGroubByData(groupBy(filteredList, "type"));
        }, 2000);

        debounce_fun();
      }
    }, [mapSearch, allList]);

    // useEffect(() => {
    //   if (!!filteredList.length) {
    //     const latLngValue = filteredList.filter(el => el?.lat && el?.lng) ?? []

    //     handleGetCity(latLngValue)
    //   } else {
    //     handleGetCity()
    //   }
    // }, [filteredList])

    const [placeValue, setPlaceValue] = useState(null);
    const [inputValue, setInputValue] = useState("");
    const [options, setOptions] = useState([]);
    const loaded = useRef(false);

    loaded.current = isLoaded;

    const { loading } = useSelector((state) => state.mapReducer);

    useEffect(() => {
      //reset input value after filter
      if (!loading) {
        setPlaceValue(null);
      }
    }, [loading]);

    const fetch = useMemo(
      () =>
        debounce((request, callback) => {
          autocompleteService.current.getPlacePredictions(request, callback);
        }, 400),
      []
    );

    useEffect(() => {
      let active = true;
      if (!autocompleteService.current && window.google) {
        autocompleteService.current =
          new window.google.maps.places.AutocompleteService();
      }
      if (!autocompleteService.current) {
        return undefined;
      }

      if (mapSearch === "") {
        setOptions([]);
        return undefined;
      }

      fetch(
        { input: mapSearch, componentRestrictions: { country: "IL" } },
        (results) => {
          if (active) {
            let newOptions = [];

            if (results) {
              newOptions = [...newOptions, ...results];
            }

            setOptions(newOptions);
          }
        }
      );

      return () => {
        active = false;
      };
    }, [value, mapSearch, fetch]);

    return (
      <SliderDrawer
        activeMapTab={activeMapTab}
        onExpand={() => setActiveMapTab(lastOpenActiveMapTab ?? "mapFilter")}
        onCollapse={() => setActiveMapTab(null)}
        visible={activeMapTab === "workplan"}
      >
        <Box
          style={{
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
          width={"585px"}
        >
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
            sx={{
              borderBottom: (theme) =>
                `2px solid ${theme.palette.primary.main}`,
            }}
            height={"51px"}
            width={"157px"}
            gap="5px"
            margin={"0 auto"}
          >
            <svg
              width="17"
              height="13"
              viewBox="0 0 17 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.5833 10.625V0H1.41667V10.625H0V12.0417H17V10.625H15.5833ZM9.9167 10.625H7.0833V9.9167H9.9167V10.625ZM14.1667 8.5H2.83333V1.4167H14.1667V8.5Z"
                fill="#7239EA"
              />
            </svg>

            <Typography
              fontWeight={500}
              textTransform={"capitalize"}
              fontSize={"14px"}
              color={"primary"}
            >
              {translate("Workplan List")}
            </Typography>
          </Box>

          <Box p={2}>
            <WorkplanList
              newVechiles={newVechiles}
              setNewVechiles={setNewVechiles}
              setVechilesList={setVechilesList}
              vechilesList={vechilesList}
              containersList={containersList}
              setContainersList={setContainersList}
              setContainersMarkerList={setContainersMarkerList}
              setZoom={setZoom}
            />
          </Box>
        </Box>
      </SliderDrawer>
    );
  }
);
export const TruckWeight = memo(
  ({
    setTruckWeightList,
    truckWeightList,
    isLoaded,
    setActiveMapTab,
    setZoom,
  }) => {
    const dispatch = useDispatch();

    const { selectedCity, activeMapTab, lastOpenActiveMapTab } = useSelector(
      (state) => state.mapReducer
    );
    useEffect(() => {
      if (activeMapTab === "truck") {
        setOpen(true);
      } else {
        setOpen(false);
      }
    }, [activeMapTab]);
    const [open, setOpen] = useState(null);
    const [selectedStateCity, setStateSelectedCity] = useState([]);
    const [selectedStateVechile, setSelectedStateVechile] = useState([]);
    const [personName, setPersonName] = useState([]);
    const [mapSearch, setMapSearch] = useState("");

    useEffect(() => {
      if (selectedCity) {
        setStateSelectedCity(selectedCity);
      } else {
        setStateSelectedCity(selectedStateCity);
      }
    }, [selectedCity]);

    const handleClick = (event) => {
      setOpen((prev) => !prev);
      setActiveMapTab(!open ? "truck" : null);
    };

    const handleCloseFilter = (event) => {
      if (
        event &&
        (event?.target?.localName === "body" ||
          event.target.id === "mapTab" ||
          event?.target?.parentNode?.id === "mapTab" ||
          event?.target?.parentNode?.parentNode?.id === "mapTab")
      ) {
        return;
      }
      setOpen(null);
      dispatch(
        setAllFilter({
          activeMapTab: null,
        })
      );
    };

    const [value, setValue] = useState(0);

    const handleChangeTab = (event, newValue) => {
      setValue(newValue);
    };

    const [anchorEl, setAnchorEl] = useState(null);
    const [mapSearchType, setMapSearchType] = useState("All");

    const openSetting = Boolean(anchorEl);
    const id = openSetting ? "simple-popper" : undefined;

    const searchSetting = [
      { name: "All", selected: true },
      { name: "City", selected: false },
      { name: "Address", selected: false },
      { name: "Zone", selected: false },
      { name: "Location", selected: false },
      { name: "Vehicle", selected: false },
      { name: "Container", selected: false },
    ];

    const [checked, setChecked] = useState(false);

    const handleChangeCollapse = () => {
      setChecked((prev) => !prev);
    };

    const [allList, setAllList] = useState([]);

    const [filteredList, setFilteredList] = useState([]);
    const [groubByData, setGroubByData] = useState([]);

    useEffect(() => {
      if (mapSearch && allList) {
        const data = allList?.filter((el) =>
          mapSearchType === "All"
            ? el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
            : mapSearchType.toLowerCase() === el?.type?.toLowerCase() &&
              el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
        );

        var debounce_fun = _.debounce(function () {
          setFilteredList(data);
          setGroubByData(groupBy(filteredList, "type"));
        }, 2000);

        debounce_fun();
      }
    }, [mapSearch, allList]);

    // useEffect(() => {
    //   if (!!filteredList.length) {
    //     const latLngValue = filteredList.filter(el => el?.lat && el?.lng) ?? []

    //     handleGetCity(latLngValue)
    //   } else {
    //     handleGetCity()
    //   }
    // }, [filteredList])

    const [placeValue, setPlaceValue] = useState(null);
    const [inputValue, setInputValue] = useState("");
    const [options, setOptions] = useState([]);
    const loaded = useRef(false);

    loaded.current = isLoaded;

    const { loading } = useSelector((state) => state.mapReducer);

    useEffect(() => {
      //reset input value after filter
      if (!loading) {
        setPlaceValue(null);
      }
    }, [loading]);

    const fetch = useMemo(
      () =>
        debounce((request, callback) => {
          autocompleteService.current.getPlacePredictions(request, callback);
        }, 400),
      []
    );

    useEffect(() => {
      let active = true;
      if (!autocompleteService.current && window.google) {
        autocompleteService.current =
          new window.google.maps.places.AutocompleteService();
      }
      if (!autocompleteService.current) {
        return undefined;
      }

      if (mapSearch === "") {
        setOptions(value ? [value] : []);
        return undefined;
      }

      fetch(
        { input: mapSearch, componentRestrictions: { country: "IL" } },
        (results) => {
          if (active) {
            let newOptions = [];

            if (value) {
              newOptions = [value];
            }

            if (results) {
              newOptions = [...newOptions, ...results];
            }

            setOptions(newOptions);
          }
        }
      );

      return () => {
        active = false;
      };
    }, [value, mapSearch, fetch]);

    return (
      <SliderDrawer
        activeMapTab={activeMapTab}
        onExpand={() => setActiveMapTab(lastOpenActiveMapTab ?? "mapFilter")}
        onCollapse={() => setActiveMapTab(null)}
        visible={activeMapTab === "truck"}
      >
        <Box
          style={{
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
          width={"585px"}
        >
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
            sx={{
              borderBottom: (theme) =>
                `2px solid ${theme.palette.primary.main}`,
            }}
            height={"51px"}
            width={"157px"}
            gap="5px"
            margin={"0 auto"}
          >
            <svg
              width="14"
              height="11"
              viewBox="0 0 14 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.0909 2.2H8.9091V6.6H0.63653V8.8H1.2726C1.2726 9.3835 1.47374 9.9431 1.83177 10.3556C2.1898 10.7682 2.6754 11 3.18173 11C3.68807 11 4.1737 10.7682 4.5317 10.3556C4.8897 9.9431 5.0909 9.3835 5.0909 8.8H8.9091C8.9091 9.3835 9.1103 9.9431 9.4683 10.3556C9.8263 10.7682 10.3119 11 10.8183 11C11.3246 11 11.8102 10.7682 12.1682 10.3556C12.5263 9.9431 12.7274 9.3835 12.7274 8.8H14V5.133L12.0909 2.2ZM3.18173 9.8997C2.99298 9.8997 2.80847 9.8352 2.65153 9.7144C2.4946 9.5936 2.37228 9.4218 2.30004 9.2208C2.22781 9.0199 2.20891 8.7988 2.24574 8.5855C2.28256 8.3721 2.37345 8.1762 2.50692 8.0224C2.64038 7.8686 2.81043 7.7638 2.99555 7.7214C3.18067 7.679 3.37256 7.7007 3.54694 7.784C3.72132 7.8672 3.87037 8.0082 3.97523 8.189C4.0801 8.3699 4.1361 8.5825 4.1361 8.8C4.1361 9.0917 4.0355 9.3714 3.85655 9.5776C3.67758 9.7839 3.43484 9.8997 3.18173 9.8997ZM10.8183 9.8997C10.6295 9.8997 10.445 9.8352 10.2881 9.7144C10.1311 9.5936 10.0088 9.4218 9.9366 9.2208C9.8643 9.0199 9.8454 8.7988 9.8823 8.5855C9.9191 8.3721 10.01 8.1762 10.1435 8.0224C10.2769 7.8686 10.447 7.7638 10.6321 7.7214C10.8172 7.679 11.0091 7.7007 11.1835 7.784C11.3579 7.8672 11.5069 8.0082 11.6118 8.189C11.7166 8.3699 11.7726 8.5825 11.7726 8.8C11.7726 8.9444 11.7479 9.0874 11.7 9.2208C11.652 9.3543 11.5817 9.4755 11.4931 9.5776C11.4045 9.6797 11.2993 9.7608 11.1835 9.816C11.0677 9.8713 10.9436 9.8997 10.8183 9.8997ZM10.1817 5.133V3.2997H11.7726L13.02 5.133H10.1817ZM10.8183 1.46649H8.2726V5.8665H1.2726L0.3626 2.2H0V0.73351H7.6365L8.2726 0H10.8183V1.46649Z"
                fill="#7239EA"
              />
            </svg>

            <Typography
              fontWeight={500}
              textTransform={"capitalize"}
              fontSize={"14px"}
              color={"primary"}
            >
              {translate("Truck Weight")}
            </Typography>
          </Box>

          <Box p={2}> 
            <TruckWeightList
              setTruckWeightList={setTruckWeightList}
              truckWeightList={truckWeightList}
              isLoaded={isLoaded}
              setZoom={setZoom}
            />
          </Box>
        </Box>
      </SliderDrawer>
    );
  }
);

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: "4px" }}>{children}</Box>}
    </div>
  );
}
