import {
  Box,
  Button,
  ClickAwayListener,
  Grow,
  IconButton,
  AppBar as MuiAppBar,
  Typography as MuiTypography,
  Toolbar
} from '@mui/material';
import { styled } from '@mui/system';
import React, { useEffect, useState } from 'react';
import { SideBar } from '../../Components';
import MainTab from './components/MainTab';
  Toolbar
} from '@mui/material';
import { styled } from '@mui/system';
import React, { useEffect, useState } from 'react';
import { SideBar } from '../../Components';
import MainTab from './components/MainTab';

import { FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import Loader from '../LayoutContainer/loader';
import FavoriteModal from './components/FavoriteModal';
import styles from './layout.module.css';
import moment from 'moment';
import { FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import Loader from '../LayoutContainer/loader';
import FavoriteModal from './components/FavoriteModal';
import styles from './layout.module.css';
import moment from 'moment';
import {
  filterReport,
  filterStart,
  setAllFilter
} from '../../Redux/Action/filterAction';
import { useLocation } from 'react-router-dom';
import { translate } from '../../helpers/common';
import {
  getAllSitesWithLimitedData,
  getSiteList
} from '@/Redux/Action/siteAction';
import {
  getAllRegionWithLimitedData,
  getRegionList
} from '@/Redux/Action/regionAction';
import { getAllVehicleTypes } from '@/Redux/Action/fleetTypeAction';
import {
  GET_ALL_CONTAINER_LIMITED_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS
} from '@/Redux/Action/types';
import {
  getAllContainers,
  getAllContainersLimited
} from '@/API/Container/Container';
import { getAllLocationWithLimitedData } from '@/Redux/Action/locationAction';
import { getAllCitiesWithLimitedData } from '@/Redux/Action/cityAction';
import { getAllZonesWithLimitedData } from '@/Redux/Action/zoneAction';
import { getAllVehicleLimited } from '@/Redux/Action/fleetAction';
  setAllFilter
} from '../../Redux/Action/filterAction';
import { useLocation } from 'react-router-dom';
import { translate } from '../../helpers/common';
import {
  getAllSitesWithLimitedData,
  getSiteList
} from '@/Redux/Action/siteAction';
import {
  getAllRegionWithLimitedData,
  getRegionList
} from '@/Redux/Action/regionAction';
import { getAllVehicleTypes } from '@/Redux/Action/fleetTypeAction';
import {
  GET_ALL_CONTAINER_LIMITED_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS
} from '@/Redux/Action/types';
import {
  getAllContainers,
  getAllContainersLimited
} from '@/API/Container/Container';
import { getAllLocationWithLimitedData } from '@/Redux/Action/locationAction';
import { getAllCitiesWithLimitedData } from '@/Redux/Action/cityAction';
import { getAllZonesWithLimitedData } from '@/Redux/Action/zoneAction';
import { getAllVehicleLimited } from '@/Redux/Action/fleetAction';

const drawerWidth = 100;

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'isFavorite'
  shouldForwardProp: (prop) => prop !== 'isFavorite'
})(({ theme, isFavorite }) => ({
  fontSize: '16px',
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '24px',
  textTransform: 'capitalize',
  color: isFavorite ? 'white' : 'black',
  '&:hover': {
    color: isFavorite ? 'white' : 'black'
  }
  lineHeight: '24px',
  textTransform: 'capitalize',
  color: isFavorite ? 'white' : 'black',
  '&:hover': {
    color: isFavorite ? 'white' : 'black'
  }
}));
const FavoriteButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'favoriteSelected'
  shouldForwardProp: (prop) => prop !== 'favoriteSelected'
})(({ theme, favoriteSelected }) => ({
  border: '1px solid #EBEBEB',
  borderRadius: '40px',
  background: favoriteSelected ? theme.palette.success.main : '#FBFAFA',
  '&:hover': {
    borderRadius: '40px',
  border: '1px solid #EBEBEB',
  borderRadius: '40px',
  background: favoriteSelected ? theme.palette.success.main : '#FBFAFA',
  '&:hover': {
    borderRadius: '40px',

    background: favoriteSelected ? theme.palette.success.main : '#FBFAFA'
  }
    background: favoriteSelected ? theme.palette.success.main : '#FBFAFA'
  }
}));
const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '24px',
  fontSize: '24px',
  fontWeight: 400,
  lineHeight: '23px'
  lineHeight: '23px'
}));
const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open'
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  // transition: theme.transitions.create(['margin', 'width', 'height'], {
  //   easing: theme.transitions.easing.sharp,
  //   duration: theme.transitions.duration.leavingScreen,
  // }),
  background: '#fff',
  background: '#fff',
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(['margin', 'width'], {
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen
    })
      duration: theme.transitions.duration.enteringScreen
    })
  }),
  boxShadow: 'none',
  boxShadow: 'none',
  ...(expand
    ? {
        height: '186px',
        transition: 'all .4s'
        height: '186px',
        transition: 'all .4s'
      }
    : {
        height: '80px',
        transition: 'all .4s'
      })
        height: '80px',
        transition: 'all .4s'
      })
}));

const LayoutContainer = ({ children }) => {
  const dispatch = useDispatch();
  const router = useLocation();
  const { favorite, vechiles } = useSelector((state) => state.filterReducer);

  const [open, setOpen] = React.useState(false);
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const [expand, setExpand] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState(null);

  const [stateSelectedCity, setSelectedCity] = useState([]);
  const [stateSelectedRegion, setSelectedRegion] = useState([]);
  const [stateSelectedSite, setSelectedSite] = useState([]);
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
    name: 'City',
    value: 'city'
    name: 'City',
    value: 'city'
  });
  const [stateDashboardType, setStateDashboardType] = useState('truck');
  const [stateDashboardType, setStateDashboardType] = useState('truck');
  const [stateSelectedContainer, setSelectedContainer] = useState([]);
  const [stateSelectedPickup, setSelectedPickup] = useState([]);
  const [stateContainerGroup, setStateContainerGroup] = useState([]);
  const [stateVehicleGroup, setStateVehicleGroup] = useState([]);

  console.log('stateSelectedContainerMeasures', stateSelectedContainerMeasures);
  console.log('stateSelectedContainerMeasures', stateSelectedContainerMeasures);

  const [stateSelectedDate, setStateSelectedDate] = useState({
    name: '2023',
    dateFrom: moment().subtract(7, 'days').format('YYYY-MM-DD'),
    dateTo: moment().format('YYYY-MM-DD')
    name: '2023',
    dateFrom: moment().subtract(7, 'days').format('YYYY-MM-DD'),
    dateTo: moment().format('YYYY-MM-DD')
  });
  const [stateSelectedRange, setStateSelectedRange] = useState({
    name: 'Last 7 Days'
    name: 'Last 7 Days'
  });

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const toggleExpand = (value) => {
    setExpand(value);
  const toggleExpand = (value) => {
    setExpand(value);
  };

  const handleClickAway = (event) => {
    if (event && event?.target?.localName === 'body') {
    if (event && event?.target?.localName === 'body') {
      return;
    }

    setActiveTab(null);
    setTimeout(() => {
      setExpand(false);
    }, 200);
  };
  const { loading, favoriteLoading, defaultLoading } = useSelector(
  const { loading, favoriteLoading, defaultLoading } = useSelector(
    (state) => state.filterReducer
  );
  const { loading: mapLoading, vssLoading } = useSelector(
    (state) => state.mapReducer
  );
  const { allVehicleType } = useSelector((state) => state.fleetTypeReducer);

  useEffect(() => {
    handleFilter(false)

  }, [stateSelectedCity,stateSelectedRegion,stateSelectedSite,stateSelectedVechile,stateSelectedLocation,stateSelectedMeasure,stateSelectedContainerMeasures,stateGroupBy]);
  const { allVehicleType } = useSelector((state) => state.fleetTypeReducer);

  useEffect(() => {
    handleFilter(false)

  }, [stateSelectedCity,stateSelectedRegion,stateSelectedSite,stateSelectedVechile,stateSelectedLocation,stateSelectedMeasure,stateSelectedContainerMeasures,stateGroupBy]);

  const handleFilter = (loading=true) => {
  const handleFilter = (loading=true) => {
    dispatch(
      setAllFilter({
        selectedDate: stateSelectedDate,
        selectedRange: stateSelectedRange,
        selectedRegion: stateSelectedRegion,
        selectedSite: stateSelectedSite,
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
        selectedContainers: stateSelectedContainer,
        selectedContainerMeasures: stateSelectedContainerMeasures,
        selectPickup: stateSelectedPickup,
        selectedContainerGroup: stateContainerGroup,
        selectedVehicleGroup: stateVehicleGroup
        selectedVehicleGroup: stateVehicleGroup
      })
    );

    if (router.pathname === '/dashboard') {
      dispatch(filterStart(loading));
    } else if (router.pathname === '/reports') {
      dispatch(filterReport());
    }
    if(loading){

      handleClickAway();
    }
    if (router.pathname === '/dashboard') {
      dispatch(filterStart(loading));
    } else if (router.pathname === '/reports') {
      dispatch(filterReport());
    }
    if(loading){

      handleClickAway();
    }
  };

  useEffect(() => {
    //format vehicle type reponse to corrrect option
    if (allVehicleType) {
      dispatch(
        setAllFilter({
          vehicleTypeOptions:
            allVehicleType?.results && allVehicleType?.results.length
              ? allVehicleType?.results.map((el) => ({
                  name: el?.name,
                  value: el?.name
                }))
              : []
        })
      );
    }
  }, [allVehicleType]);

  useEffect(() => {
    dispatch(getAllSitesWithLimitedData());
    dispatch(getAllRegionWithLimitedData());
    dispatch(getAllVehicleTypes());
    dispatch(getAllCitiesWithLimitedData());
    dispatch(getAllZonesWithLimitedData());
    dispatch(getAllVehicleLimited());
  }, []);

  useEffect(() => {
    if (activeTab) {
      dispatch(getAllLocationWithLimitedData());
      getAllContainersLimited(1, 99999999999).then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_LIMITED_SUCCESS,
          payload: response?.data?.results
        });
      });
    }
  }, [activeTab]);

  useEffect(() => {
    //format vehicle type reponse to corrrect option
    if (allVehicleType) {
      dispatch(
        setAllFilter({
          vehicleTypeOptions:
            allVehicleType?.results && allVehicleType?.results.length
              ? allVehicleType?.results.map((el) => ({
                  name: el?.name,
                  value: el?.name
                }))
              : []
        })
      );
    }
  }, [allVehicleType]);

  useEffect(() => {
    dispatch(getAllSitesWithLimitedData());
    dispatch(getAllRegionWithLimitedData());
    dispatch(getAllVehicleTypes());
    dispatch(getAllCitiesWithLimitedData());
    dispatch(getAllZonesWithLimitedData());
    dispatch(getAllVehicleLimited());
  }, []);

  useEffect(() => {
    if (activeTab) {
      dispatch(getAllLocationWithLimitedData());
      getAllContainersLimited(1, 99999999999).then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_LIMITED_SUCCESS,
          payload: response?.data?.results
        });
      });
    }
  }, [activeTab]);

  return (
    <Box>
      {(mapLoading || loading || defaultLoading ) &&  !router.pathname.includes("notifications")  && <Loader />}
      {(mapLoading || loading || defaultLoading ) &&  !router.pathname.includes("notifications")  && <Loader />}

      <ToastContainer />
      {/* <FavoriteModal  open={openFavModal} setOpen={setOpenFavModal} handleFilter={handleFilter} /> */}

      <Box
        className={styles.root}
        sx={{ display: 'flex', flexDirection: 'row' }}
        sx={{ display: 'flex', flexDirection: 'row' }}
      >
        <ClickAwayListener onClickAway={handleClickAway}>
          <AppBar
            position="fixed"
            expand={activeTab}
            expand={activeTab}
            open={open}
            sx={{
              width: `calc(100% - ${drawerWidth}px)`,
              ml:
                localStorage.getItem('language') === 'en'
                  ? `${drawerWidth}px`
                  : undefined,
              mr:
                localStorage.getItem('language') === 'he'
                  ? `${drawerWidth}px`
                  : undefined
              ml:
                localStorage.getItem('language') === 'en'
                  ? `${drawerWidth}px`
                  : undefined,
              mr:
                localStorage.getItem('language') === 'he'
                  ? `${drawerWidth}px`
                  : undefined
            }}
          >
            <Toolbar>
              <Box
                position="relative"
                bottom={activeTab ? '0px' : '41px'}
                width={'100%'}
                display={'flex'}
                justifyContent={'center'}
                alignItems={'center'}
                bottom={activeTab ? '0px' : '41px'}
                width={'100%'}
                display={'flex'}
                justifyContent={'center'}
                alignItems={'center'}
              >
                {
                  <Box
                    display={'flex'}
                    flexDirection={!activeTab ? 'row' : 'column'}
                    position={'absolute'}
                    bottom={'23px'}
                    left={
                      localStorage.getItem('language') === 'he' ? undefined : 0
                    }
                    right={
                      localStorage.getItem('language') === 'he'
                        ? '20px'
                        : undefined
                    }
                    gap={'11px'}
                    alignItems={activeTab ? 'initial' : 'center'}
                    display={'flex'}
                    flexDirection={!activeTab ? 'row' : 'column'}
                    position={'absolute'}
                    bottom={'23px'}
                    left={
                      localStorage.getItem('language') === 'he' ? undefined : 0
                    }
                    right={
                      localStorage.getItem('language') === 'he'
                        ? '20px'
                        : undefined
                    }
                    gap={'11px'}
                    alignItems={activeTab ? 'initial' : 'center'}
                  >
                    <Typography color={"text.primary"}>
                      {router.pathname.includes("alerts") && (
                        <h5>Alert List (23)</h5>
                      )}

                      {router.pathname.includes("notifications") && (
                        <h5>Notifications List (23)</h5>
                      )}

                      {router.pathname.includes("alerts") ||
                      router.pathname.includes("notifications")
                        ? ""
                        : favorite?.name ?? translate("Dashboard")}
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
