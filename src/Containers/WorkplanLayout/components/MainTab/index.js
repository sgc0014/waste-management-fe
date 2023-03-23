import { FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { styled, Tab, Tabs, Typography } from '@mui/material';
import { Box } from '@mui/system';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { ReactComponent as WorkplanBtn } from '../../../../assets/images/workplanBtn.svg';
import { saveWorkplanSave } from '../../../../Redux/Action/workplanAction';
import FavoriteModal from '../FavoriteModal';
import FavoriteButton from './components/FavoriteButton';
import Filter from './components/Filter';

const Typography1 = styled(Typography, {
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

function MainTab({ toggleExpand, expand,
  activeTab, setActiveTab,
  stateSelectedCity, setSelectedCity,
  stateSelectedZone, setSelectedZone,
  stateSelectedVechile, setSelectedVechile,
  stateSelectedMeasure, setSelectedMeasure,
  stateSelectedDate, setStateSelectedDate,
  stateSelectedRange, setStateSelectedRange,
  stateIsFlexible, setStateIsFlexible,
  stateIsDynamicDate, setStateIsDynamicDate,
  stateGroupBy, setStateGroupBy,
  stateSelectedLocation, setSelectedLocation,
  handleFilter
}) {

  const [openFavModal, setOpenFavModal] = React.useState(false);

  const dispatch = useDispatch()
  const router = useLocation()
  const { selectedWorkplan } = useSelector(state => state.workplanReducer)


  const handleFavorite = () => {
    setOpenFavModal(true)
    toggleExpand()
  }
  const handleSaveWorkplan = () => {
    dispatch(saveWorkplanSave())
  }



  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      gridGap={'26px'}

    >
      <Box

        display={'flex'} justifyContent={'center'} gridGap={'32px'}>
        <Tabs value={0} >
          <Tab label={'Workplan'} color='black' />

        </Tabs>
      </Box>
      <ToastContainer />
      <FavoriteModal handleFilter={handleFilter} open={openFavModal} setOpen={setOpenFavModal} />

      <div role="tabpanel" >
        <Box display={'flex'} justifyContent={'center'} alignItems={'center'} mt={'33px'} gap={'25px'}>

          <Filter
            activeTab={activeTab} setActiveTab={setActiveTab}
            handleFilter={handleFilter}
            expand={expand} toggleExpand={toggleExpand}
            stateSelectedCity={stateSelectedCity} setSelectedCity={setSelectedCity}
            stateSelectedZone={stateSelectedZone} setSelectedZone={setSelectedZone}
            stateSelectedVechile={stateSelectedVechile} setSelectedVechile={setSelectedVechile}
            stateSelectedMeasure={stateSelectedMeasure} setSelectedMeasure={setSelectedMeasure}
            stateSelectedDate={stateSelectedDate} setStateSelectedDate={setStateSelectedDate}
            stateSelectedRange={stateSelectedRange} setStateSelectedRange={setStateSelectedRange}
            stateIsFlexible={stateIsFlexible} setStateIsFlexible={setStateIsFlexible}
            setStateIsDynamicDate={setStateIsDynamicDate} stateIsDynamicDate={stateIsDynamicDate}
            stateGroupBy={stateGroupBy} setStateGroupBy={setStateGroupBy}
            stateSelectedLocation={stateSelectedLocation} setSelectedLocation={setSelectedLocation}


          />
          <FavoriteButton
            sx={{}}
            onClick={handleFavorite}
            variant={'outlined'} color={'inherit'} startIcon={<WorkplanBtn fontSize="small" />
            }>
            <Typography1>
              {'Assign to Vehicle / Driver'}
            </Typography1>
          </FavoriteButton>
          <FavoriteButton
            sx={{}}
            favoriteSelected={selectedWorkplan}
            onClick={handleSaveWorkplan}
            variant={'outlined'} color={'inherit'} startIcon={
              selectedWorkplan ? (
                <FavoriteOutlined fontSize="small" />
              ) : (
                <FavoriteBorder fontSize="small" sx={{ fill: "#000" }} />
              )

            }>
            <Typography1 isFavorite={selectedWorkplan}>
              Save to My List
            </Typography1>
          </FavoriteButton>

        </Box>
      </div>


    </Box>
  )
}

export default MainTab