import { AppBar as MuiAppBar, Box, ClickAwayListener, IconButton, Toolbar, Typography } from "@mui/material";
import React from "react";
import MenuIcon from '@mui/icons-material/Menu';
import { styled } from "@mui/system";
import MainTab from "./components/mainTab";
import styles from "./layout.module.css";



const drawerWidth = 240;

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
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
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
  boxShadow: 'none',
  ...(expand ? {
    height: '186px',
    transition: 'all .4s',

  }
    : {
      height: '80px',
      transition: 'all .4s',
    }
  ),
}));

const LayoutContainer = ({ children }) => {
  const [open, setOpen] = React.useState(false);
  const [expand, setExpand] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState(true);



  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const toggleExpand = () => {
    setExpand(prev => !prev);
    setActiveTab('where')
  };

  const handleClickAway = () => {
    setActiveTab('')
    setExpand(false)
  }
  return (
    <Box className={styles.root}>
      <ClickAwayListener onClickAway={handleClickAway}>

        <AppBar position="fixed" expand={expand} open={open}>
          <Toolbar >
            <Box
              position='relative'
              bottom={expand ? '0px' : '41px'}

              width={'100%'} display={'flex'} justifyContent={'center'} alignItems={'center'}>
              <MainTab expand={expand} activeTab={activeTab} setActiveTab={setActiveTab} toggleExpand={toggleExpand} />
            </Box>
          </Toolbar>
        </AppBar>
      </ClickAwayListener>
      {children}
    </Box >
  );
};

export default LayoutContainer;
