import {
  AppBar as MuiAppBar,
  Box,
  ClickAwayListener,
  IconButton,
  Toolbar,
  Typography as MuiTypography
} from '@mui/material';
import React from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import { styled } from '@mui/system';
import MainTab from './components/mainTab';
import { SideBar } from "../../Components";


import styles from './layout.module.css';
import Loader from '../LayoutContainer/loader';
import { useSelector } from 'react-redux';

const drawerWidth = 100;

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '24px',
  fontWeight: 400,
  lineHeight: '23px',
  position: 'absolute',
  bottom: '23px',
  left: 0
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
  const [open, setOpen] = React.useState(false);
  const [expand, setExpand] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState(null);

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const toggleExpand = () => {
    setExpand((prev) => !prev);
    setActiveTab(null);

  };

  const handleClickAway = () => {
    setActiveTab(null);
    setTimeout(() => {
      setExpand(false);
    }, 200);
  };
  const { loading } = useSelector((state) => state.filterReducer);

  const { loading: authLoading } = useSelector((state) => state.authReducer);

  return (
    <Box>
      {(loading || authLoading) && <Loader />
      }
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
                {!expand && (
                  <Typography color={'text.primary'}>
                    Dashboard Analytics
                  </Typography>
                )}
                <MainTab
                  expand={expand}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  toggleExpand={toggleExpand}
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
