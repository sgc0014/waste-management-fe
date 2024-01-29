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
  Check,
  Close,
  FilterAlt,
  FormatListBulleted,
  KeyboardArrowDown,
  KeyboardArrowRight,
  KeyboardArrowUp,
  Search,
} from "@mui/icons-material";
import { IconButton } from "@mui/material";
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
  return (
    <Box style={{}}>
      <Box display={"flex"} gap={"85px"}>
        <MapFilter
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
                  title={"Workplan List"}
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

                    setNewVechiles(
                      newVechiles.map((el) => ({ ...el, show: true }))
                    );
                    setVechilesList(
                      vechilesList.map((el) => ({
                        ...el,
                        show: true,
                      }))
                    );
                  }}
                  hideAll={() => {
                    console.log("hideAll");
                    setNewVechiles(
                      newVechiles.map((el) => ({ ...el, show: false }))
                    );

                    setVechilesList(
                      vechilesList.map((el) => ({
                        ...el,
                        show: false,
                      }))
                    );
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
                    setVechilesList(
                      vechilesList.map((el) => ({ ...el, show: true }))
                    );
                  }}
                  hideAll={() => {
                    setVechilesList(
                      vechilesList.map((el) => ({ ...el, show: false }))
                    );
                  }}
                />
                <WhatPopover
                  title={translate("Container lift")}
                  data={containersLiftsList}
                  showAll={() => {
                    setContainersLiftsList(
                      containersLiftsList.map((el) => ({ ...el, show: true }))
                    );
                  }}
                  hideAll={() => {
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
          anchorOrigin={{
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
  }) => {
    const dispatch = useDispatch();
    const {
      selectedCity,
      cityData,
      vechiles,
      zonesData,
      locationsData,
      activeMapTab,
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

    const handleChange = (value, city = false) => {
      if (!city) {
        setSelectedStateVechile(value);
      } else {
        setStateSelectedCity(value);
      }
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

    const searchSetting = [
      { name: translate("All"), selected: true },
      { name: translate("City"), selected: false },
      { name: translate("Zone"), selected: false },
      { name: translate("Location"), selected: false },
    ];

    const [checked, setChecked] = useState(false);

    const handleChangeCollapse = () => {
      setChecked((prev) => !prev);
    };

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
        console.log("allList", data, mapSearchType, allList);

        var debounce_fun = _.debounce(function () {
          setFilteredList(data);
          setGroubByData(groupBy(data, "type"));
        }, 2000);

        debounce_fun();
      } else {
        setFilteredList([]);
        setGroubByData(groupBy([], "type"));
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
      <ClickAwayListener onClickAway={handleCloseFilter}>
        <Drawer
          disableScrollLock={true}
          anchor={"right"}
          open={activeMapTab === "mapFilter"}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}
          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: {
                //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}
        >
          <Box
            style={{
              direction:
                localStorage.getItem("language") === "he" ? "rtl" : "ltr",
            }}
            width={"585px"}
          >
            {/* Map Search Section Start */}
            {/* <Box>
              <Box display={"flex"} alignItems={"center"}>
                <TextField
                  id="input-with-icon-textfield"
                  label=""
                  value={mapSearch}
                  onChange={(e) => setMapSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search fontSize="small" sx={{ fill: "#000" }} />
                      </InputAdornment>
                    ),
                    disableUnderline: true,
                  }}
                  fullWidth
                  variant="standard"
                />
                <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
                  <IconButton onClick={handleClickSetting}>
                    <Settings fontSize="small" sx={{ fill: "#000" }} />
                    <Popper
                      style={{ zIndex: 9999 }}
                      id={id}
                      open={openSetting}
                      anchorEl={anchorEl}
                    >
                      <Card>
                        <CardContent>
                          <Box
                            display={"flex"}
                            gap={"20px"}
                            flexDirection={"column"}
                          >
                            {searchSetting?.map((option) => (
                              <Box
                                display={"flex"}
                                gap={"30px"}
                                sx={{ cursor: "pointer" }}
                                justifyContent={"space-between"}
                                onClick={() => {
                                  setMapSearchType(option?.name);
                                }}
                              >
                                <Typography
                                  color={
                                    mapSearchType?.toLowerCase() ===
                                      option?.name?.toLowerCase()
                                      ? "success.main"
                                      : "grey4.main"
                                  }
                                >
                                  {option?.name}
                                </Typography>
                                {mapSearchType?.toLowerCase() ===
                                  option?.name?.toLowerCase() && (
                                    <Check color={"success"} />
                                  )}
                              </Box>
                            ))}
                          </Box>
                        </CardContent>
                      </Card>
                    </Popper>
                  </IconButton>
                </ClickAwayListener>

                <IconButton
                  onClick={() => {
                    setMapSearch("");
                    handleResetSearchMode();
                    setOptions([]);
                    setFilteredList([]);
                  }}
                >
                  <Close fontSize="small" sx={{ fill: "#000" }} />
                </IconButton>
              </Box>
              <Divider />
              {!!mapSearch.length && (
                <>
                  <MapSearch
                    filteredList={filteredList}
                    groubByData={groubByData}
                    handleCityData={handleCityData}
                    handleLocationClick={handleLocationClick}
                    mapSearchType={mapSearchType}
                    options={options}
                  />
                </>
              )}
            </Box>  */}
            {/* Map Search Section End */}

            <Divider />
            {mapSearch.length === 0 && (
              <Box>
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
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            opacity="0.3"
                            d="M0 0H9V9H0V0ZM7 2H2V7H7V2ZM20 11V20H11V11H20ZM13 18H18V13H13V18ZM14 6V9H11V6H14ZM9 14H6V11H9V14Z"
                            fill={value === 1 ? "black" : "#181c3270"}
                          />
                        </svg>
                      }
                      iconPosition="start"
                      style={{ justifyContent: "flex-start" }}
                      label={
                        <Typography
                          fontWeight={500}
                          textTransform={"capitalize"}
                          fontSize={"1.2rem"}
                        >
                          {translate("Map Elements")}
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
                            fill={value === 1 ? "black" : "#181c3270"}
                          />
                        </svg>
                      }
                      iconPosition="start"
                      label={
                        <Typography
                          style={{ paddingLeft: "7px" }}
                          fontWeight={500}
                          textTransform={"capitalize"}
                          fontSize={"1.2rem"}
                        >
                          {translate("Vehicle Route")}
                        </Typography>
                      }
                    />
                  </Tabs>
                  <IconButton onClick={handleCloseFilter}>
                    <Close fontSize="small" sx={{ fill: "#000" }} />
                  </IconButton>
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

                  <TabPanel value={value} index={3}>
                    <TruckWeightTab
                      truckWeightList={truckWeightList}
                      setZoom={setZoom}
                    />
                  </TabPanel>
                </Box>
              </Box>
            )}
          </Box>
        </Drawer>
      </ClickAwayListener>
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
  }) => {
    const dispatch = useDispatch();
    const { selectedCity, activeMapTab } = useSelector(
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
      <ClickAwayListener onClickAway={handleCloseFilter}>
        <Drawer
          disableScrollLock={true}
          anchor={"right"}
          open={activeMapTab === "container"}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}
          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: {
                //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}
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
                  icon={<FormatListBulleted />}
                  iconPosition="start"
                  style={{ justifyContent: "flex-start" }}
                  label={
                    <Typography
                      fontWeight={500}
                      textTransform={"capitalize"}
                      fontSize={"1.2rem"}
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
                        fill={value === 1 ? "black" : "#181c3270"}
                      />
                    </svg>
                  }
                  iconPosition="start"
                  label={
                    <Typography
                      style={{ paddingLeft: "7px" }}
                      fontWeight={500}
                      textTransform={"capitalize"}
                      fontSize={"1.2rem"}
                    >
                      {translate("Container Route")}
                    </Typography>
                  }
                />
              </Tabs>
              <IconButton onClick={handleCloseFilter}>
                <Close fontSize="small" sx={{ fill: "#000" }} />
              </IconButton>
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
        </Drawer>
      </ClickAwayListener>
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
    const { selectedCity, activeMapTab } = useSelector(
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
      <ClickAwayListener onClickAway={handleCloseFilter}>
        <Drawer
          disableScrollLock={true}
          anchor={"right"}
          open={activeMapTab === "workplan"}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}
          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: {
                //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}
        >
          <Box
            style={{
              direction:
                localStorage.getItem("language") === "he" ? "rtl" : "ltr",
            }}
            width={"585px"}
            p={2}
          >
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                <img src={workplanFilter} alt={"map"} />

                <Typography fontSize={"19px"} fontWeight={500}>
                  {translate("Workplan List")}
                </Typography>
              </Box>
              <IconButton onClick={handleCloseFilter}>
                <Close fontSize="small" sx={{ fill: "#000" }} />
              </IconButton>
            </Box>

            <Divider />
            <Box>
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
        </Drawer>
      </ClickAwayListener>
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

    const { selectedCity, activeMapTab } = useSelector(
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
      <ClickAwayListener onClickAway={handleCloseFilter}>
        <Drawer
          anchor={"right"}
          disableScrollLock={true}
          open={activeMapTab === "truck"}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}
          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: {
                //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}
        >
          <Box
            style={{
              direction:
                localStorage.getItem("language") === "he" ? "rtl" : "ltr",
            }}
            width={"585px"}
            p={2}
          >
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={"10px"}
                p={"10px 0"}
              >
                <img src={dumpTruck} alt={"map"} />

                <Typography fontSize={"19px"} fontWeight={500}>
                  {" "}
                  {translate("Truck Weight")}
                </Typography>
              </Box>
              <IconButton onClick={handleCloseFilter}>
                <Close fontSize="small" sx={{ fill: "#000" }} />
              </IconButton>
            </Box>

            <Divider />

            <Divider />

            <Box>
              <TruckWeightList
                setTruckWeightList={setTruckWeightList}
                truckWeightList={truckWeightList}
                isLoaded={isLoaded}
                setZoom={setZoom}
              />
            </Box>
          </Box>
        </Drawer>
      </ClickAwayListener>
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
