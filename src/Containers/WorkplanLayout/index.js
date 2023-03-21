import {
  AppBar as MuiAppBar, Box,
  Button,
  ClickAwayListener, Divider, Toolbar, Typography as MuiTypography
} from '@mui/material';
import { styled } from '@mui/system';
import React, { useEffect, useState } from 'react';
import { SideBar } from "../../Components";
import MainTab from './components/MainTab';


import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { fetchWorkplan, setWorkplanAllFilter } from '../../Redux/Action/workplanAction';
import { filterReport, filterStart } from '../../Redux/Action/filterAction';

import Loader from '../LayoutContainer/loader';
import styles from './layout.module.css';
import EditIcon from '@mui/icons-material/Edit';

const drawerWidth = 100;


const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'isFavorite'
})(({ theme, isFavorite }) => ({
  fontSize: '13px',
  lineHeight: '24px',
  textTransform: 'capitalize',
  color: isFavorite ? 'white' : 'black',
  '&:hover': {
    color: isFavorite ? 'white' : 'black',

  }
}));

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '24px',
  fontWeight: 400,
  lineHeight: '23px',

}));
const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  // transition: theme.transitions.create(['margin', 'width', 'height'], {
  //   easing: theme.transitions.easing.sharp,
  //   duration: theme.transitions.duration.leavingScreen,
  // }),
  background: '#fff',
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen
    })
  }),
  boxShadow: 'none',
  ...(expand
    ? {
      height: '186px',
      transition: 'all .4s'
    }
    : {
      height: '80px',
      transition: 'all .4s'
    })
}));

const LayoutContainer = ({ children }) => {
  const dispatch = useDispatch()
  const router = useLocation()
  const { favorite, vechiles } = useSelector(state => state.filterReducer)


  const [open, setOpen] = React.useState(false);
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const [expand, setExpand] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState(null);


  const [stateSelectedCity, setSelectedCity] = useState([])
  const [stateSelectedZone, setSelectedZone] = useState([])
  const [stateSelectedVechile, setSelectedVechile] = useState([])
  const [stateSelectedLocation, setSelectedLocation] = useState([])
  const [stateSelectedMeasure, setSelectedMeasure] = useState([])
  const [stateIsFlexible, setStateIsFlexible] = useState(true)
  const [stateIsDynamicDate, setStateIsDynamicDate] = useState(true)
  const [stateGroupBy, setStateGroupBy] = useState({ name: 'Vehicle', value: 'plate' })




  const [stateSelectedDate, setStateSelectedDate] = useState(
    {
      name: '2023',
      dateFrom: moment('2023-01-01').startOf('year').format('YYYY-MM-DD'),
      dateTo: moment('2023-01-01').endOf('year').format('YYYY-MM-DD')
    }
  );
  const [stateSelectedRange, setStateSelectedRange] = useState(
    {
      name: 'Last Year'
    }
  );



  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const toggleExpand = () => {
    setExpand((prev) => !prev);
    setActiveTab(null);

  };

  const handleClickAway = (event) => {
    if (event.target.localName === 'body') {
      return;
    }


    setActiveTab(null);
    setTimeout(() => {
      setExpand(false);
    }, 200);
  };
  const { loading: mapLoading, } = useSelector((state) => state.mapReducer);
  const { loading } = useSelector((state) => state.workplanReducer);


  const handleFilter = () => {
    dispatch(
      setWorkplanAllFilter({
        selectedDate: stateSelectedDate,
        selectedRange: stateSelectedRange,
        selectedCity: stateSelectedCity,
        selectedZone: stateSelectedZone
        , selectedVechile: stateSelectedVechile,
        selectedLocation: stateSelectedLocation,
        selectedMeasures: stateSelectedMeasure,
        isFlexible: stateIsFlexible,
        isDynamicDate: stateIsDynamicDate,
        group_by: stateGroupBy,
        selectedLocation: stateSelectedLocation
      })
    )


    if (router.pathname === '/dashboard') {
      if (vechiles.length) {
        dispatch(filterStart())
      }
    } else if (router.pathname === '/reports') {
      if (vechiles.length) {
        dispatch(filterReport())
      }
    }
    handleClickAway()
  }

  useEffect(() => {
    dispatch(fetchWorkplan())
  }, [])


  return (
    <Box>
      {(loading || mapLoading) && <Loader />
      }

      <ToastContainer />
      {/* <FavoriteModal  open={openFavModal} setOpen={setOpenFavModal} handleFilter={handleFilter} /> */}

      <Box className={styles.root} sx={{ display: 'flex', flexDirection: 'row' }}>
        <ClickAwayListener onClickAway={handleClickAway}>

          <AppBar
            position="fixed"
            expand={expand}
            open={open}
            sx={{
              width: `calc(100% - ${drawerWidth}px)`,
              ml: `${drawerWidth}px`
            }}
          >
            <Toolbar>
              <Box
                position="relative"
                bottom={expand ? '0px' : '41px'}
                width={'100%'}
                display={'flex'}
                justifyContent={'center'}
                alignItems={'center'}
              >
                {(
                  <Box display={'flex'} flexDirection={!expand ? 'row' : 'column'}
                    position={'absolute'}
                    bottom={'23px'}
                    left={0}
                    top={10}
                    gap={'11px'}
                    alignItems={expand ? 'initial' : 'flex-start'}
                  >
                    <Box display={'flex'} flexDirection={'column'} justifyContent={'flex-start'} alignItems={'flex-start'} gap={'10px'}>

                      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                        <Typography color={'text.primary'}>
                          {favorite?.name ?? 'Workplan'}
                        </Typography>
                        {expand && <EditIcon fontSize="small" sx={{ fill: '#000' }} />}
                      </Box>
                      {expand &&
                        <Box display={'flex'} flexDirection={'column'}>
                          <Box display={'flex'} alignItem={'center'} gap={'5px'}>
                            <Typography1 variant={'span'} fontWeight={'500'}>City{' '}</Typography1>
                            <Typography1 variant={'span'} fontWeight={'400'}>Tel Aviv</Typography1>
                            <Box sx={{ width: '2px', height: '18px', background: 'black' }} />
                            <Typography1 variant={'span'} fontWeight={'500'}>Zone{' '}</Typography1>
                            <Typography1 variant={'span'} fontWeight={'400'}>Tel Aviv</Typography1>

                          </Box>
                          <Box >
                            <Typography1 variant={'span'} fontWeight={'500'}>Start{' '}</Typography1>
                            <Typography1 variant={'span'} fontWeight={'400'}>Monday 23 January 2023</Typography1>

                          </Box>
                          <Box textAlign={'start'}>
                            <Typography1 variant={'span'} fontWeight={'500'}>Source{' '}</Typography1>

                          </Box>
                          <Box textAlign={'start'}>
                            <Typography1 variant={'span'} fontWeight={'500'}>Logic{' '}</Typography1>

                          </Box>
                        </Box>
                      }
                    </Box>
                  </Box>
                )}
                <MainTab
                  expand={expand}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  toggleExpand={toggleExpand}
                  stateSelectedCity={stateSelectedCity} setSelectedCity={setSelectedCity}
                  stateSelectedZone={stateSelectedZone} setSelectedZone={setSelectedZone}
                  stateSelectedVechile={stateSelectedVechile} setSelectedVechile={setSelectedVechile}
                  stateSelectedMeasure={stateSelectedMeasure} setSelectedMeasure={setSelectedMeasure}
                  stateSelectedDate={stateSelectedDate} setStateSelectedDate={setStateSelectedDate}
                  stateSelectedRange={stateSelectedRange} setStateSelectedRange={setStateSelectedRange}
                  stateIsFlexible={stateIsFlexible} setStateIsFlexible={setStateIsFlexible}
                  setStateIsDynamicDate={setStateIsDynamicDate} stateIsDynamicDate={stateIsDynamicDate}
                  stateSelectedLocation={stateSelectedLocation} setSelectedLocation={setSelectedLocation}
                  stateGroupBy={stateGroupBy} setStateGroupBy={setStateGroupBy}
                  handleFilter={handleFilter}

                  handleClickAway={handleClickAway}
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
    </Box >

  );
};

export default LayoutContainer;
