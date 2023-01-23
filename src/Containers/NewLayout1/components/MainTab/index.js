import { Button, Tab, Tabs, Typography, styled } from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import Filter from './components/Filter';
import { Favorite, FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { useLocation, useSearchParams } from 'react-router-dom';
import { favoriteDashboard, onSelectFavorite, setFilterTabValue } from '../../../../Redux/Action/filterAction';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import FavoriteModal from '../FavoriteModal';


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
function MainTab({ toggleExpand, expand,
  activeTab, setActiveTab,
}) {
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const dispatch = useDispatch()
  const router = useLocation()
  const { favorite, favoriteList, filterTabValue } = useSelector(state => state.filterReducer)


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

    }

  };
  const handleFavorite = () => {
    setOpenFavModal(true)
    toggleExpand()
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
          <Tab label={'Dashboard'} color='black' />
          {favoriteList && favoriteList?.map((favoriteItem) => (
            <Tab label={favoriteItem?.name ?? 'Dashboard'} color='black' />

          ))}
        </Tabs>
      </Box>
      <ToastContainer />
      <FavoriteModal open={openFavModal} setOpen={setOpenFavModal} />

      <div role="tabpanel" >
        <Box display={'flex'} justifyContent={'center'} alignItems={'center'} mt={'33px'} gap={'25px'}>

          <Filter
            activeTab={activeTab} setActiveTab={setActiveTab}

            expand={expand} toggleExpand={toggleExpand} />
          <FavoriteButton
            sx={{}}
            favoriteSelected={favoriteSelected}
            onClick={handleFavorite}
            variant={'outlined'} color={'inherit'} startIcon={
              favoriteSelected
                ?
                <FavoriteOutlined fontSize="small" />
                :
                <FavoriteBorder fontSize="small" sx={{ fill: '#000' }} />

            }>
            <Typography1 isFavorite={favoriteSelected}>
              {favoriteSelected ? 'Edit Favorite' : 'Add to Favorites'}
            </Typography1>
          </FavoriteButton>

        </Box>
      </div>


    </Box>
  )
}

export default MainTab