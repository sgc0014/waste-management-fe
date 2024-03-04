import {
  Box,
  ClickAwayListener,
  AppBar as MuiAppBar,
  Typography as MuiTypography,
  Toolbar,
} from "@mui/material";
import { styled } from "@mui/system";
import React, { useEffect, useState, createContext } from "react";
import { SideBar } from "../../Components";
import MainTab from "./components/MainTab";

import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import {
  fetchDefaultSuccess,
  fetchDriverList,
  fetchWorkplan,
  setWorkplanAllFilter,
} from "../../Redux/Action/workplanAction";

import Loader from "../LayoutContainer/loader";
import styles from "./layout.module.css";
import { setExpandStatus } from "@/Redux/Action/newWorkplanAction";
import {
  getAllSitesWithLimitedData,
  getSiteList,
} from "@/Redux/Action/siteAction";
import {
  getAllRegionWithLimitedData,
  getRegionList,
} from "@/Redux/Action/regionAction";
import {
  getAllCities,
  getAllCitiesWithLimitedData,
} from "@/Redux/Action/cityAction";
import {
  getAllZonesWithLimitedData,
  getZoneList,
} from "@/Redux/Action/zoneAction";
import { getAllCustomers } from "@/Redux/Action/userAction";
import {
  getAllContainers,
  getAllContainersLimited,
} from "@/API/Container/Container";
import {
  GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS,
  GET_ALL_CONTAINER_LIMITED_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS,
} from "@/Redux/Action/types";
import { getAllVehicleLimited } from "@/Redux/Action/fleetAction";
import _ from "lodash";
import { getAllContainerGroupLimited } from "@/API/Container/ContainerGroup";

const drawerWidth = 100;

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme, isFavorite }) => ({
  fontSize: "13px",
  lineHeight: "24px",
  textTransform: "capitalize",
  color: isFavorite ? "white" : "black",
  "&:hover": {
    color: isFavorite ? "white" : "black",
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
  const {
    name,
    selectedCity,
    selectedZone,
    selectedSite,
    selectedRegion,
    selectedLocation,
    start_date,
    repeat,
    period,
    previewMode,
    searchWorkplanList,
    driverList,
    containerGroupOptions
  } = useSelector((state) => state.workplanReducer);

  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { allCustomer } = useSelector((state) => state.userReducer);
  const { allContainersLimited } = useSelector(
    (state) => state.containerReducer
  );

  const {
    previewEditStatus: { enableEdit, activeTabEdit },
  } = useSelector((state) => state.newWorkplanReducer);
  console.log("expandStatus", enableEdit, activeTabEdit);
  const [open, setOpen] = React.useState(false);
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const [expand, setExpand] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState(null);

  const [stateSelectedCity, setSelectedCity] = useState([]);
  const [stateSelectedZone, setSelectedZone] = useState([]);
  const [stateSelectedSite, setSelectedSite] = useState([]);
  const [stateSelectedRegion, setSelectedRegion] = useState([]);
  const [stateSelectedVechile, setSelectedVechile] = useState([]);
  const [stateSelectedLocation, setSelectedLocation] = useState([]);
  const [stateSelectedMeasure, setSelectedMeasure] = useState([]);
  const [stateIsFlexible, setStateIsFlexible] = useState(true);
  const [stateIsDynamicDate, setStateIsDynamicDate] = useState(true);
  const [visited, setVisited] = useState([]);
  const [stateGroupBy, setStateGroupBy] = useState({
    name: "Vehicle",
    value: "plate",
  });

  useEffect(() => {
    setSelectedCity(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    setSelectedZone(selectedZone);
  }, [selectedZone]);

  useEffect(() => {
    setSelectedSite(selectedSite);
  }, [selectedSite]);

  useEffect(() => {
    setSelectedRegion(selectedRegion);
  }, [selectedRegion]);

  const [stateSelectedDate, setStateSelectedDate] = useState({
    name: "2023",
    dateFrom: moment("2023-01-01").startOf("year").format("YYYY-MM-DD"),
    dateTo: moment("2023-01-01").endOf("year").format("YYYY-MM-DD"),
  });
  const [stateSelectedRange, setStateSelectedRange] = useState({
    name: "Last Year",
  });

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const toggleExpand = () => {
    setExpand((prev) => !prev);
    setActiveTab(null);
  };

  const handleClickAway = (event) => {
    if (event && event.target.localName === "body") {
      return;
    }

    if (expand === true && activeTab !== null) {
      setActiveTab(null);
      setTimeout(() => {
        setExpand(false);
      }, 200);
    }
  };
  const { loading: mapLoading, vssLoading } = useSelector(
    (state) => state.mapReducer
  );
  const { loading, selectWorkplanLoading, performanceLoading } = useSelector(
    (state) => state.workplanReducer
  );

  const handleFilter = () => {
    dispatch(
      setWorkplanAllFilter({
        selectedDate: stateSelectedDate,
        selectedRange: stateSelectedRange,
        selectedCity: stateSelectedCity,
        selectedZone: stateSelectedZone,
        selectedSite: stateSelectedSite,
        selectedRegion: stateSelectedRegion,
        selectedVechile: stateSelectedVechile,
        selectedLocation: stateSelectedLocation,
        selectedMeasures: stateSelectedMeasure,
        isFlexible: stateIsFlexible,
        isDynamicDate: stateIsDynamicDate,
        group_by: stateGroupBy,
        selectedLocation: stateSelectedLocation,
      })
    );

    handleClickAway();
  };



  console.log("finalTest", enableEdit, activeTabEdit);
  useEffect(() => {
    setExpand(enableEdit);
    setActiveTab(activeTabEdit);
  }, [enableEdit, activeTabEdit]);

  const [editName, setEditName] = useState(false);
  useEffect(() => {
    dispatch(setExpandStatus(expand));
    if (expand) {
      document.body.classList.add("disable-scroll");
    } else {
      document.body.classList.remove("disable-scroll");
    }
  }, [expand]);

  useEffect(() => {
    if (activeTab === "where") {
      setVisited([...new Set([...visited, "where"])]);
    } else if (activeTab === "when" && visited.includes("where")) {
      setVisited([...new Set([...visited, "when"])]);
    } else if (
      activeTab === "what" &&
      visited.includes("where") &&
      visited.includes("when")
    ) {
      setVisited([...new Set([...visited, "what"])]);
    } else if (
      activeTab === "whom" &&
      visited.includes("where") &&
      visited.includes("when") &&
      visited.includes("what")
    ) {
      setVisited([...new Set([...visited, "whom"])]);
    } else {
      setVisited([]);
    }
  }, [activeTab]);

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
   
    if (!allCustomer?.results || _.isEmpty(allCustomer?.results)) {
      dispatch(getAllCustomers());
    }
    if (
      _.isEmpty(searchWorkplanList) 
    ) {
      dispatch(fetchWorkplan());
    }
    if (_.isEmpty(driverList)) {
      dispatch(fetchDriverList());
    }
  }, []);

  useEffect(() => {
    if(activeTab === 'what'){

    if (_.isEmpty(allContainersLimited)) {
      getAllContainersLimited(1, 99999999999).then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_LIMITED_SUCCESS,
          payload: response?.data?.results,
        });
      });
    }
    if (_.isEmpty(containerGroupOptions)) {
      getAllContainerGroupLimited(1, 99999999999).then((response) => {
        dispatch(
          fetchDefaultSuccess({
            containerGroupOptions: response?.data?.results.map(
              (elem) => ({ name: elem?.name, value: elem?.id })
            ) ?? [],
            containergroupResponse: response?.data?.results ?? []
          })
        );
        dispatch({
          type: GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS,
          payload: response?.data?.results,
        });
      });
    }
  }

  }, [activeTab])
  

  console.log("eee", visited);
  return (
    <Box id="maintab">
      {(loading || mapLoading || vssLoading || selectWorkplanLoading) && (
        <Loader />
      )}

      <ToastContainer />
      {/* <FavoriteModal  open={openFavModal} setOpen={setOpenFavModal} handleFilter={handleFilter} /> */}

      <Box
        className={styles.root}
        sx={{ display: "flex", flexDirection: "row" }}
      >
        <ClickAwayListener onClickAway={handleClickAway}>
          <AppBar
            position="fixed"
            expand={expand}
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
                bottom={expand ? "0px" : "41px"}
                width={"100%"}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
              >
                {
                  <Box
                    display={"flex"}
                    flexDirection={!expand ? "row" : "column"}
                    position={"absolute"}
                    bottom={"23px"}
                    left={0}
                    gap={"11px"}
                    alignItems={expand ? "initial" : "center"}
                  >
                    {/* <Typography fontSize={'24px'} color={"text.primary"}>
                      Workplan Power Filter
                    </Typography> */}
                  </Box>
                }

                <MainTab
                  expand={expand}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  toggleExpand={toggleExpand}
                  setExpand={setExpand}
                  stateSelectedCity={stateSelectedCity}
                  setSelectedCity={setSelectedCity}
                  stateSelectedZone={stateSelectedZone}
                  stateSelectedRegion={stateSelectedRegion}
                  setSelectedRegion={setSelectedRegion}
                  setSelectedSite={setSelectedSite}
                  stateSelectedSite={stateSelectedSite}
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
                  handleClickAway={handleClickAway}
                  enableEdit={enableEdit}
                  previewMode={previewMode}
                  visited={visited}
                />
              </Box>
            </Toolbar>
          </AppBar>
        </ClickAwayListener>
        <SideBar />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: "40px 0 0 0",

            "&:after": {
              content: expand && '""',
              position: expand && "fixed",
              left: expand && "0",
              top: expand && "0",
              width: expand && "100%",
              height: expand && "100vh",
              backgroundColor: expand && "rgba(0,0,0, .4) ",
              zIndex: expand && 3,
            },
          }}
        >
          <Toolbar />

          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default LayoutContainer;
