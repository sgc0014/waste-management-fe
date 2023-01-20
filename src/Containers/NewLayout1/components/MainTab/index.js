import { Button, Tab, Tabs, Typography, styled } from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import Filter from './components/Filter';
import { Favorite, FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { useLocation, useSearchParams } from 'react-router-dom';
import { favoriteDashboard } from '../../../../Redux/Action/filterAction';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';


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
  const router = useLocation()
  let [searchParams, setSearchParams] = useSearchParams();

  const dispatch = useDispatch()
  const { favorite } = useSelector(state => state.filterReducer)
  const [navValue, setNavValue] = useState(0);
  const handleChange = (event, newValue) => {
    if (newValue === 1) {
      setActiveTab('')

    } else {
      setActiveTab('where')

    }
    setNavValue(newValue);


  };
  const handleFavorite = () => {
    if (!favoriteSelected) {

      dispatch(favoriteDashboard(successMessage))
    }
  }
  const successMessage = () => {
    toast.success('Filter added to favorite list.');

  }

  const favoriteSelected = favorite
  console.log("favoriteSelected", favoriteSelected)
  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      gridGap={'26px'}

    >
      <Box

        display={'flex'} justifyContent={'center'} gridGap={'32px'}>
        <Tabs value={navValue} onChange={handleChange}>
          <Tab label="Specifications" color='black' />
          {/* <Tab label="Name" /> */}
        </Tabs>
      </Box>
      <ToastContainer />

      <div role="tabpanel" hidden={navValue !== 0}>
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
              {favoriteSelected ? 'Added to Favorites' : 'Add to Favorites'}
            </Typography1>
          </FavoriteButton>

        </Box>
      </div>
      <div role="tabpanel" hidden={navValue !== 1}>
        item 2
      </div>
    </Box>
  )
}

export default MainTab