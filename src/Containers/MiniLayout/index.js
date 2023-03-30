import { Box, Toolbar } from '@mui/material';
import React from 'react';
import { SideBar } from "../../Components";


import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import Loader from '../LayoutContainer/loader';
import styles from './layout.module.css';


const LayoutContainer = ({ children }) => {
  const { loading } = useSelector((state) => state.workplanDriverReducer);

  return (
    <Box>
      {(loading) && <Loader />
      }

      <ToastContainer />
      {/* <FavoriteModal  open={openFavModal} setOpen={setOpenFavModal} handleFilter={handleFilter} /> */}

      <Box className={styles.root} sx={{ display: 'flex', flexDirection: 'row' }}>
        <SideBar />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          {children}
        </Box>
      </Box>
    </Box >

  );
};

export default LayoutContainer;
