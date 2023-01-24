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
import React, { useState } from 'react';
import { SideBar } from "../../Components";
import MainTab from './components/MainTab';


import { FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import Loader from '../LayoutContainer/loader';
import FavoriteModal from './components/FavoriteModal';
import styles from './layout.module.css';
import moment from 'moment';
import { filterReport, filterStart, setAllFilter } from '../../Redux/Action/filterAction';
import { useLocation } from 'react-router-dom';

const drawerWidth = 100;


const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'isFavorite'
})(({ theme, isFavorite }) => ({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '24px',
  textTransform: 'capitalize',
  color: isFavorite ? 'white' : 'black',
  '&:hover': {
    color: isFavorite ? 'white' : 'black',

  }
}));
const FavoriteButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'favoriteSelected'
})(({ theme, favoriteSelected }) => ({
  border: '1px solid #EBEBEB',
  borderRadius: '40px',
  background: favoriteSelected ? theme.palette.success.main : '#FBFAFA',
  '&:hover': {
    borderRadius: '40px',

    background: favoriteSelected ? theme.palette.success.main : '#FBFAFA',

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
  const [stateSelectedMeasure, setSelectedMeasure] = useState([])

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

    setActiveTab(null);
    setTimeout(() => {
      setExpand(false);
    }, 200);
  };
  const { loading } = useSelector((state) => state.filterReducer);

  const handleFavorite = () => {
    setOpenFavModal(true)
    toggleExpand()

  }
  const handleFilter = () => {
    dispatch(
      setAllFilter({
        selectedDate: stateSelectedDate,
        selectedRange: stateSelectedRange,
        selectedCity: stateSelectedCity,
        selectedZone: stateSelectedZone
        , selectedVechile: stateSelectedVechile,
        selectedMeasures: stateSelectedMeasure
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
  const favoriteSelected = favorite && favorite.type === 'dashboard' ? favorite : false


  return (
    <Box>
      {(loading) && <Loader />
      }

      <ToastContainer />
      <FavoriteModal type={'dashboard'} open={openFavModal} setOpen={setOpenFavModal} handleFilter={handleFilter} />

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
                    gap={'11px'}
                    alignItems={expand ? 'initial' : 'center'}
                  >
                    <Typography color={'text.primary'}>
                      {favorite?.name ?? 'Dashboard'}
                    </Typography>
                    {expand ?
                      <Grow in={true}>
                        <FavoriteButton
                          sx={{ maxWidth: '209px' }}
                          favoriteSelected={favoriteSelected}
                          onClick={() => {
                            handleFavorite()
                          }}
                          variant={'outlined'} color={'inherit'} startIcon={
                            favoriteSelected
                              ?
                              <FavoriteOutlined fontSize="small" />
                              :
                              <FavoriteBorder fontSize="small" sx={{ fill: '#000' }} />


                          }>
                          <Typography1 isFavorite={favoriteSelected}>
                            {favoriteSelected ? 'Edit Favorites' : 'Add to Favorites'}
                          </Typography1>
                        </FavoriteButton>
                      </Grow> :
                      <IconButton
                        sx={{ maxWidth: '190px' }}
                        favoriteSelected={favoriteSelected}
                        onClick={() => {
                          handleFavorite()

                        }}
                        variant={'outlined'} color={'inherit'} >
                        {favoriteSelected
                          ?
                          <FavoriteOutlined fontSize="small" sx={{ fill: '#000' }} />
                          :
                          <FavoriteBorder fontSize="small" sx={{ fill: '#000' }} />}
                      </IconButton>

                    }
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
