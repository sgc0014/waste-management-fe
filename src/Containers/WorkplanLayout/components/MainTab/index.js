import { Button, Tab, Tabs, Typography, styled } from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import Filter from './components/Filter';
import { Favorite, FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { useLocation, useSearchParams } from 'react-router-dom';
import { favoriteDashboard, filterReport, filterStart, onSelectFavorite, resetFilterAndFilter, setAllFilter, setFilterTabValue } from '../../../../Redux/Action/filterAction';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import FavoriteModal from '../FavoriteModal';
import moment from 'moment';
import { ReactComponent as WorkplanBtn } from '../../../../assets/images/workplanBtn.svg'
import FavoriteButton from './components/FavoriteButton'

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
  const { favorite, favoriteList, filterTabValue, vechiles } = useSelector(state => state.filterReducer)

  const handleChange = (event, newValue) => {
    setActiveTab('where')
    dispatch(setFilterTabValue(newValue))
    if (newValue !== 0) {
      const selectedFavorite = favoriteList[newValue - 1] ?? null
      if (selectedFavorite) {
        if (!favorite || favorite?._id !== selectedFavorite?._id) {

          dispatch(onSelectFavorite(selectedFavorite?._id, router))
        }
      }

    } else {
      dispatch(resetFilterAndFilter())

    }

  };
  const handleFavorite = () => {
    setOpenFavModal(true)
    toggleExpand()
  }
  const handleSaveWorkplan = () => {
   dispatch()
  }



  const favoriteSelected = favorite && favorite.type === 'filter'
  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      gridGap={'26px'}

    >
      <Box

        display={'flex'} justifyContent={'center'} gridGap={'32px'}>
        <Tabs value={filterTabValue} onChange={handleChange}>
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
            favoriteSelected={true}
            onClick={handleFavorite}
            variant={'outlined'} color={'inherit'} startIcon={
              <FavoriteBorder fontSize="small" sx={{ fill: '#fff' }} />


            }>
            <Typography1 isFavorite={true}>
              {favoriteSelected ? 'Save to My List' : 'Save to My List'}
            </Typography1>
          </FavoriteButton>

        </Box>
      </div>


    </Box>
  )
}

export default MainTab