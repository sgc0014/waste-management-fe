import {
  Box,
  Button,
  ClickAwayListener,
  Grow,
  IconButton,
  AppBar as MuiAppBar,
  Typography as MuiTypography,
  Toolbar,
} from "@mui/material";
import { styled } from "@mui/system";
import React, { useEffect, useState } from "react";
import { SideBar } from "../../Components";
import MainTab from "./components/MainTab";

import { FavoriteBorder, FavoriteOutlined } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import Loader from "../LayoutContainer/loader";
import FavoriteModal from "./components/FavoriteModal";
import styles from "./layout.module.css";
import moment from "moment";
import {
  filterReport,
  filterStart,
  setAllFilter,
} from "../../Redux/Action/filterAction";
import { useLocation } from "react-router-dom";
import {
  getAllSitesWithLimitedData,
  getSiteList,
} from "@/Redux/Action/siteAction";
import _ from "lodash";
import {
  getAllRegionWithLimitedData,
  getRegionList,
} from "@/Redux/Action/regionAction";
import { getAllVehicleTypes } from "@/Redux/Action/fleetTypeAction";
import {
  GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS,
  GET_ALL_CONTAINER_LIMITED_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS,
} from "@/Redux/Action/types";
import {
  getAllContainers,
  getAllContainersLimited,
} from "@/API/Container/Container";
import { getAllLocationWithLimitedData } from "@/Redux/Action/locationAction";
import { getAllCitiesWithLimitedData } from "@/Redux/Action/cityAction";
import { getAllZonesWithLimitedData } from "@/Redux/Action/zoneAction";
import { getAllVehicleLimited } from "@/Redux/Action/fleetAction";
import { getAllCustomers } from "@/Redux/Action/userAction";
import {
  fetchDefaultSuccess,
  fetchDriverList,
  fetchGroupData,
  fetchWorkplan,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { fetchDefaultData } from "@/Redux/Action/mapAction";
import { getAllContainerGroupLimited } from "@/API/Container/ContainerGroup";
import { useTranslation } from "react-i18next";

const drawerWidth = 100;

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme, isFavorite }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "24px",
  textTransform: "capitalize",
  color: isFavorite ? "white" : "black",
  "&:hover": {
    color: isFavorite ? "white" : "black",
  },
}));
const FavoriteButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "favoriteSelected",
})(({ theme, favoriteSelected }) => ({
  border: "1px solid #EBEBEB",
  borderRadius: "40px",
  background: favoriteSelected ? theme.palette.success.main : "#FBFAFA",
  "&:hover": {
    borderRadius: "40px",

    background: favoriteSelected ? theme.palette.success.main : "#FBFAFA",
  },
}));
const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "24px",
  fontWeight: 400,
  lineHeight: "23px",
}));
const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  // transition: theme.transitions.create(['margin', 'width', 'height'], {
  //   easing: theme.transitions.easing.sharp,
  //   duration: theme.transitions.duration.leavingScreen,
  // }),
  background: "#fff",
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
  boxShadow: "none",
  ...(expand
    ? {
        height: "186px",
        transition: "all .4s",
      }
    : {
        height: "80px",
        transition: "all .4s",
      }),
}));

const LayoutContainer = ({ children }) => {
  const dispatch = useDispatch();
  const router = useLocation();
  const { favorite } = useSelector((state) => state.filterReducer);
  const {
    activeTab,
    expand,
    searchWorkplanList,

    driverList,
    selectedSite,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedLocation,
    selectedContainer,
    selectedRegion
  } = useSelector((state) => state.workplanReducer);
  const {t:translate} = useTranslation()

  const [open, setOpen] = React.useState(false);
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const [stateSelectedCity, setSelectedCity] = useState([]);
  const [stateSelectedRegion, setSelectedRegion] = useState([]);
  const [stateSelectedSite, setSelectedSite] = useState([]);
  const [stateSelectedZone, setSelectedZone] = useState([]);
  const [stateSelectedVechile, setSelectedVechile] = useState([]);
  const [stateSelectedLocation, setSelectedLocation] = useState([]);
  const [stateSelectedMeasure, setSelectedMeasure] = useState([]);
  const [stateSelectedContainerMeasures, setStateSelectedContainerMeasures] =
    useState([]);
  const [stateIsFlexible, setStateIsFlexible] = useState(false);
  const [stateIsDynamicDate, setStateIsDynamicDate] = useState(true);
  const [stateGroupBy, setStateGroupBy] = useState({
    name: "City",
    value: "city",
  });
  const [stateDashboardType, setStateDashboardType] = useState("container");
  const [stateSelectedContainer, setSelectedContainer] = useState([]);
  const [stateSelectedPickup, setSelectedPickup] = useState([]);
  const [stateContainerGroup, setStateContainerGroup] = useState([]);
  const [stateVehicleGroup, setStateVehicleGroup] = useState([]);

  console.log("stateSelectedContainerMeasures", stateSelectedContainerMeasures);

  const [stateSelectedDate, setStateSelectedDate] = useState({
    name: "2023",
    dateFrom: moment().subtract(7, "days").format("YYYY-MM-DD"),
    dateTo: moment().format("YYYY-MM-DD"),
  });
  const [stateSelectedRange, setStateSelectedRange] = useState({
    name: "Last 7 Days",
  });

  const setExpand = (value) => {
    dispatch(
      setWorkplanAllFilter({
        expand: value,
      })
    );
  };
  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const toggleExpand = (value) => {
    setExpand(value);
  };

  const handleClickAway = (event) => {
    console.log("event?.target", event?.target);
    if (event && event?.target?.localName === "body") {
      return;
    }
    if (event && event?.target?.id === "edit") {
      return;
    }

    setActiveTab(null);
    setTimeout(() => {
      setExpand(false);
    }, 200);
  };
  const { loading, favoriteLoading, defaultLoading } = useSelector(
    (state) => state.filterReducer
  );
  const { loading: mapLoading, vssLoading } = useSelector(
    (state) => state.mapReducer
  );
  const { allVehicleType } = useSelector((state) => state.fleetTypeReducer);

  const setActiveTab = (value) => {
    dispatch(setWorkplanAllFilter({ activeTab: value ?? null }));
  };
  const handleFilter = (loading = true) => {
    dispatch(
      setWorkplanAllFilter({
        selectedDate: stateSelectedDate,
        selectedRange: stateSelectedRange,
        selectedRegion: stateSelectedRegion,
        selectedSite: stateSelectedSite,
        selectedCity: stateSelectedCity,
        selectedZone: stateSelectedZone,
        selectedVechile: stateSelectedVechile,
        selectedLocation: stateSelectedLocation,
        selectedMeasures: stateSelectedMeasure,
        isFlexible: stateIsFlexible,
        isDynamicDate: stateIsDynamicDate,
        group_by: stateGroupBy,
        dashboardType: stateDashboardType,
        selectedContainers: stateSelectedContainer,
        selectedContainerMeasures: stateSelectedContainerMeasures,
        selectPickup: stateSelectedPickup,
        selectedContainerGroup: stateContainerGroup,
        selectedVehicleGroup: stateVehicleGroup,
      })
    );

    if (router.pathname === "/dashboard") {
      dispatch(filterStart(loading));
    } else if (router.pathname === "/reports") {
      dispatch(filterReport());
    }
    if (loading) {
      handleClickAway();
    }
  };
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { allContainersLimited, allContainersGroupLimited } = useSelector(
    (state) => state.containerReducer
  );
  const { allCustomer } = useSelector((state) => state.userReducer);

  useEffect(() => {
    setSelectedCity(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    setSelectedZone(selectedZone);
  }, [selectedZone]);

  useEffect(() => {
    setSelectedVechile(selectedVechile);
  }, [selectedVechile]);

  useEffect(() => {
    setSelectedContainer(selectedContainer);
  }, [selectedContainer]);

  useEffect(() => {
    setSelectedLocation(selectedLocation);
  }, [selectedLocation]);

  useEffect(() => {
    setSelectedSite(selectedSite);
  }, [selectedSite]);

  useEffect(() => {
    setSelectedRegion(selectedRegion);
  }, [selectedRegion]);




  useEffect(() => {
    if (_.isEmpty(Vehicles)) {
      dispatch(getAllVehicleLimited());
    }
    if (_.isEmpty(Cities)) {
      dispatch(getAllCitiesWithLimitedData());
    }
    if (_.isEmpty(Sites)) {
      dispatch(getAllSitesWithLimitedData());
    }
    if (_.isEmpty(Zones)) {
      dispatch(getAllZonesWithLimitedData());
    }
    if (_.isEmpty(Region)) {
      dispatch(getAllRegionWithLimitedData());
    }
    if (_.isEmpty(allContainersLimited)) {
      getAllContainersLimited(1, 99999999999).then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_LIMITED_SUCCESS,
          payload: response?.data?.results,
        });
      });
    }
    if (!allCustomer?.results || _.isEmpty(allCustomer?.results)) {
      dispatch(getAllCustomers());
    }
    if (_.isEmpty(searchWorkplanList)) {
      dispatch(fetchWorkplan());
    }
    if (_.isEmpty(driverList)) {
      dispatch(fetchDriverList());
    }

    if (_.isEmpty(allContainersGroupLimited)) {
      getAllContainerGroupLimited(1, 99999999999).then((response) => {
        dispatch(
          fetchDefaultSuccess({
            containerGroupOptions:
              response?.data?.results.map((elem) => ({
                name: elem?.name,
                value: elem?.id,
              })) ?? [],
            containergroupResponse: response?.data?.results ?? [],
          })
        );
        dispatch({
          type: GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS,
          payload: response?.data?.results,
        });
      });
    }
  }, []);

  return (
    <Box>
      {(mapLoading || loading || defaultLoading) &&
        !router.pathname.includes("notifications") &&
        !router.pathname.includes("newWorkplan") &&
        !router.pathname.includes("previewWorkplan") && <Loader />}

      <ToastContainer />
      {/* <FavoriteModal  open={openFavModal} setOpen={setOpenFavModal} handleFilter={handleFilter} /> */}

      <Box
        className={styles.root}
        sx={{ display: "flex", flexDirection: "row" }}
      >
        <ClickAwayListener onClickAway={handleClickAway}>
          <AppBar
            position="fixed"
            expand={activeTab}
            open={open}
            sx={{
              width: `calc(100% - ${drawerWidth}px)`,
              ml:
                localStorage.getItem("language") === "en"
                  ? `${drawerWidth}px`
                  : undefined,
              mr:
                localStorage.getItem("language") === "he"
                  ? `${drawerWidth}px`
                  : undefined,
            }}
          >
            <Toolbar>
              <Box
                position="relative"
                bottom={activeTab ? "0px" : "41px"}
                width={"100%"}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
              >
                {
                  <Box
                    display={"flex"}
                    flexDirection={!activeTab ? "row" : "column"}
                    position={"absolute"}
                    bottom={"23px"}
                    left={
                      localStorage.getItem("language") === "he" ? undefined : 0
                    }
                    right={
                      localStorage.getItem("language") === "he"
                        ? "20px"
                        : undefined
                    }
                    gap={"11px"}
                    alignItems={activeTab ? "initial" : "center"}
                  >
                    <Typography color={"text.primary"}>
                      {router.pathname.includes("notifications") ? (
                        <h5>Notifications List (23)</h5>
                      ) : (
                        favorite?.name ?? translate("Dashboard")
                      )}
                    </Typography>
                  </Box>
                }
                <MainTab
                  expand={expand}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  toggleExpand={toggleExpand}
                  stateSelectedCity={stateSelectedCity}
                  setSelectedCity={setSelectedCity}
                  stateSelectedZone={stateSelectedZone}
                  setSelectedZone={setSelectedZone}
                  stateSelectedVechile={stateSelectedVechile}
                  setSelectedVechile={setSelectedVechile}
                  stateSelectedMeasure={stateSelectedMeasure}
                  setSelectedMeasure={setSelectedMeasure}
                  stateSelectedDate={stateSelectedDate}
                  setStateSelectedDate={setStateSelectedDate}
                  stateSelectedRange={stateSelectedRange}
                  setStateSelectedRange={setStateSelectedRange}
                  stateIsFlexible={stateIsFlexible}
                  setStateIsFlexible={setStateIsFlexible}
                  setStateIsDynamicDate={setStateIsDynamicDate}
                  stateIsDynamicDate={stateIsDynamicDate}
                  stateSelectedLocation={stateSelectedLocation}
                  setSelectedLocation={setSelectedLocation}
                  stateGroupBy={stateGroupBy}
                  setStateGroupBy={setStateGroupBy}
                  handleFilter={handleFilter}
                  stateDashboardType={stateDashboardType}
                  setStateDashboardType={setStateDashboardType}
                  handleClickAway={handleClickAway}
                  stateSelectedContainer={stateSelectedContainer}
                  setSelectedContainer={setSelectedContainer}
                  stateSelectedContainerMeasures={
                    stateSelectedContainerMeasures
                  }
                  setStateSelectedContainerMeasures={
                    setStateSelectedContainerMeasures
                  }
                  stateSelectedPickup={stateSelectedPickup}
                  setSelectedPickup={setSelectedPickup}
                  stateVehicleGroup={stateVehicleGroup}
                  setStateVehicleGroup={setStateVehicleGroup}
                  stateContainerGroup={stateContainerGroup}
                  setStateContainerGroup={setStateContainerGroup}
                  stateSelectedRegion={stateSelectedRegion}
                  setSelectedRegion={setSelectedRegion}
                  stateSelectedSite={stateSelectedSite}
                  setSelectedSite={setSelectedSite}
                />
              </Box>
            </Toolbar>
          </AppBar>
        </ClickAwayListener>
        <SideBar />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Toolbar />
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default LayoutContainer;
