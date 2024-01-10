import {
  Box,
  ClickAwayListener,
  AppBar as MuiAppBar,
  Typography as MuiTypography,
  Toolbar
} from '@mui/material';
import { styled } from '@mui/system';
import React from 'react';
import { SideBar } from '../../Components';
import MainTab from './components/MainTab';

import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import Loader from '../LayoutContainer/loader';
import styles from './layout.module.css';
import { setAllFilter } from '@/Redux/Action/mapAction';
import { translate } from '@/helpers/common';

const drawerWidth = 100;

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '24px',
  fontWeight: 400,
  lineHeight: '23px'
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
  const dispatch = useDispatch();
  const { activeMapTab, lastOpenActiveMapTab } = useSelector(
    (state) => state.mapReducer
  );
  const [open, setOpen] = React.useState(false);

  const [expand, setExpand] = React.useState(true);

  const toggleExpand = () => {
    setExpand((prev) => !prev);
    dispatch(
      setAllFilter({
        activeMapTab: null
      })
    );
  };

  const { loading, favoriteLoading } = useSelector(
    (state) => state.interactiveMapReducer
  );
  const { loading: mapLoading, vssLoading } = useSelector(
    (state) => state.interactiveMapReducer
  );

  const onSetTab = (value) => {
    dispatch(
      setAllFilter({
        activeMapTab: activeMapTab === value ? null : value,
        lastOpenActiveMapTab: value
      })
    );
  };

  return (
    <Box>
      {(mapLoading || loading || favoriteLoading) && <Loader />}

      <ToastContainer />
      {/* <FavoriteModal  open={openFavModal} setOpen={setOpenFavModal} handleFilter={handleFilter} /> */}

      <Box
        className={styles.root}
        sx={{ display: 'flex', flexDirection: 'row' }}
      >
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
              pl={'73px'}
            >
              {
                <Box
                  display={'flex'}
                  flexDirection={!expand ? 'row' : 'column'}
                  position={'absolute'}
                  bottom={'23px'}
                  left={0}
                  gap={'11px'}
                  alignItems={expand ? 'initial' : 'center'}
                >
                  <Typography color={'text.primary'}>
                    <h5>{translate("Interactive Map Filter")}</h5>

                  </Typography>
                </Box>
              }
              <MainTab
                toggleExpand={toggleExpand}
                expand={expand}
                activeTab={activeMapTab}
                lastOpenActiveMapTab={lastOpenActiveMapTab}
                setActiveTab={onSetTab}
              />
            </Box>
          </Toolbar>
        </AppBar>
        <SideBar />
        <Box component="main" sx={{ flexGrow: 1, p: 3, marginTop: '106px' }}>
          <Toolbar />
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default LayoutContainer;
