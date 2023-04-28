import {
  AppBar as MuiAppBar, Box,
  Button,
  ClickAwayListener, Divider, IconButton, TextField, Toolbar, Typography as MuiTypography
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
import { isEmpty } from 'lodash';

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
  const { name, selectedCity, selectedZone, selectedLocation, start_date, repeat, period } = useSelector(state => state.workplanReducer)


  const [open, setOpen] = React.useState(false);
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const [expand, setExpand] = React.useState(true);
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
    // setExpand((prev) => !prev);
    setActiveTab(null);


  };

  const handleClickAway = (event) => {
    if (event && event.target.localName === 'body') {
      return;
    }


    setActiveTab(null);
    // setTimeout(() => {
    //   setExpand(false);
    // }, 200);
  };
  const { loading: mapLoading, vssLoading } = useSelector((state) => state.mapReducer);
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



    handleClickAway()
  }

  useEffect(() => {
    dispatch(fetchWorkplan())
  }, [])

  const [editName, setEditName] = useState(false);

  return (
    <Box>
      {(loading || mapLoading || vssLoading) && <Loader />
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
                        {editName ?
                          <TextField value={name} autoFocus onChange={(e) => {
                            dispatch(setWorkplanAllFilter({
                              name: e.target.value
                            }))
                          }}
                            onBlur={() => {
                              setEditName(false)
                            }}
                          />
                          :
                          <Typography color={'text.primary'}>
                            {name ?? 'Workplan'}
                          </Typography>}
                        {expand &&
                          <IconButton onClick={() => setEditName(prev => !prev)}>

                            <EditIcon fontSize="small" sx={{ fill: '#000' }} />
                          </IconButton>

                        }
                      </Box>
                      {expand &&
                        <Box display={'flex'} alignItems={'flex-start'} flexDirection={'column'}>
                          {(!isEmpty(selectedCity) || !isEmpty(selectedZone) || !isEmpty(selectedLocation)) && <Box display={'flex'} alignItem={'center'} gap={'5px'}>
                            {!isEmpty(selectedCity) &&
                              <>
                                <Typography1 variant={'span'} fontWeight={'500'}>City{' '}</Typography1>
                                <Typography1 variant={'span'} fontWeight={'400'}>{selectedCity?.join(', ')}</Typography1>
                              </>}

                            <Box sx={{ width: '2px', height: '18px', background: 'black' }} />
                            {!isEmpty(selectedZone) &&
                              <>
                                <Typography1 variant={'span'} fontWeight={'500'}>Zone{' '}</Typography1>
                                <Typography1 variant={'span'} fontWeight={'400'}>{selectedZone?.join(', ')}</Typography1>
                              </>}
                            {!isEmpty(selectedLocation) &&
                              <>
                                <Typography1 variant={'span'} fontWeight={'500'}>Location{' '}</Typography1>
                                <Typography1 variant={'span'} fontWeight={'400'}>{selectedLocation?.join(', ')}</Typography1>
                              </>}
                          </Box>}
                          {start_date && <Box >
                            <Typography1 variant={'span'} fontWeight={'500'}>Start{' '}</Typography1>
                            <Typography1 variant={'span'} fontWeight={'400'}>{moment(start_date).format('ddd D MMM YYYY')} </Typography1>

                          </Box>}
                          {repeat && period && <Box >
                            <Typography1 variant={'span'} fontWeight={'500'}>Repeat{' '}</Typography1>
                            <Typography1 variant={'span'} textTransform={'capitalize'} fontWeight={'400'}>{repeat} every {period} {repeat === 'daily' ? 'Days' :
                              repeat === 'weekly' ?
                                'Weeks' : 'Months'
                            }</Typography1>


                          </Box>}
                          {/* <Box textAlign={'start'}>
                            <Typography1 variant={'span'} fontWeight={'500'}>Source{' '}</Typography1>

                          </Box>
                          <Box textAlign={'start'}>
                            <Typography1 variant={'span'} fontWeight={'500'}>Logic{' '}</Typography1>

                          </Box> */}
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
                  setExpand={setExpand}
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
        <Box component="main" sx={{ flexGrow: 1, p: '134px 0 24px 0' }}>
          <Toolbar />
          {children}
        </Box>
      </Box>
    </Box >

  );
};

export default LayoutContainer;
