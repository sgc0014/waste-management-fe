import { FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { Button, Tab, Tabs, Typography, styled } from '@mui/material';
import { Box } from '@mui/system';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import {
  onSelectFavorite,
  resetFilterAndFilter,
  setFilterTabValue
} from '../../../../Redux/Action/filterAction';
import FavoriteModal from '../FavoriteModal';
import Filter from './components/Filter';
import { useTranslation } from 'react-i18next';

const Typography1 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'isFavorite'
})(({ theme, isFavorite }) => ({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '24px',
  textTransform: 'capitalize',
  color: isFavorite ? 'white' : 'black',
  '&:hover': {
    color: isFavorite ? 'white' : 'black'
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

    background: favoriteSelected ? theme.palette.success.main : '#FBFAFA'
  }
}));
function MainTab({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  stateSelectedCity,
  setSelectedCity,
  stateSelectedZone,
  setSelectedZone,
  stateSelectedVechile,
  setSelectedVechile,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange,
  setStateSelectedRange,
  stateIsFlexible,
  setStateIsFlexible,
  stateIsDynamicDate,
  setStateIsDynamicDate,
  stateGroupBy,
  setStateGroupBy,
  stateSelectedLocation,
  setSelectedLocation,
  handleFilter,
  stateDashboardType,
  setStateDashboardType,
  stateSelectedContainer,
  setSelectedContainer,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
  stateSelectedPickup,
  setSelectedPickup,
  stateVehicleGroup,
  setStateVehicleGroup,
  stateContainerGroup,
  setStateContainerGroup,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion
}) {
  const [openFavModal, setOpenFavModal] = React.useState(false);
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const router = useLocation();
  const { favorite, favoriteList, filterTabValue, vechiles } = useSelector(
    (state) => state.filterReducer
  );

  const handleChange = (event, newValue) => {
    setActiveTab('where');
    dispatch(setFilterTabValue(newValue));
    if (newValue !== 0) {
      const selectedFavorite = favoriteList[newValue - 1] ?? null;
      if (selectedFavorite) {
        if (!favorite || favorite?._id !== selectedFavorite?.id) {
          dispatch(onSelectFavorite(selectedFavorite?.id, router));
        }
      }
    } else {
      dispatch(resetFilterAndFilter());
    }
  };
  const handleFavorite = () => {
    setOpenFavModal(true);
    toggleExpand();
  };

  const favoriteSelected = favorite && favorite.type === 'filter';
  return (
    <Box display={'flex'} flexDirection={'column'} gridgap={'26px'}>
      <Box
        display={'flex'}
        justifyContent={'center'}
        gridgap={'32px'}
        maxWidth={'72%'}
      >
        <Tabs value={filterTabValue} onChange={handleChange}>
          <Tab label={translate('Dashboard')} color="black" />
          {favoriteList &&
            favoriteList?.map((favoriteItem) => (
              <Tab label={favoriteItem?.name ?? 'Dashboard'} color="black" />
            ))}
        </Tabs>
      </Box>
      <ToastContainer />
      <FavoriteModal
        handleFilter={handleFilter}
        open={openFavModal}
        setOpen={setOpenFavModal}
      />

      <div role="tabpanel">
        <Box
          display={'flex'}
          justifyContent={'center'}
          alignItems={'center'}
          mt={'33px'}
          gap={'25px'}
        >
          <Filter
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            handleFilter={handleFilter}
            expand={expand}
            toggleExpand={toggleExpand}
            stateSelectedCity={stateSelectedCity}
            setSelectedCity={setSelectedCity}
            stateSelectedZone={stateSelectedZone}
            setSelectedZone={setSelectedZone}
            stateSelectedVechile={stateSelectedVechile}
            setSelectedVechile={setSelectedVechile}
            stateSelectedMeasure={stateSelectedMeasure}
            setSelectedMeasure={setSelectedMeasure}
            stateSelectedDate={stateSelectedDate}
            setStateSelectedDate={setStateSelectedDate}
            stateSelectedRange={stateSelectedRange}
            setStateSelectedRange={setStateSelectedRange}
            stateIsFlexible={stateIsFlexible}
            setStateIsFlexible={setStateIsFlexible}
            setStateIsDynamicDate={setStateIsDynamicDate}
            stateIsDynamicDate={stateIsDynamicDate}
            stateGroupBy={stateGroupBy}
            setStateGroupBy={setStateGroupBy}
            stateSelectedLocation={stateSelectedLocation}
            setSelectedLocation={setSelectedLocation}
            stateDashboardType={stateDashboardType}
            setStateDashboardType={setStateDashboardType}
            stateSelectedContainer={stateSelectedContainer}
            setSelectedContainer={setSelectedContainer}
            stateSelectedContainerMeasures={stateSelectedContainerMeasures}
            setStateSelectedContainerMeasures={
              setStateSelectedContainerMeasures
            }
            stateSelectedPickup={stateSelectedPickup}
            setSelectedPickup={setSelectedPickup}
            stateVehicleGroup={stateVehicleGroup}
            setStateVehicleGroup={setStateVehicleGroup}
            stateContainerGroup={stateContainerGroup}
            setStateContainerGroup={setStateContainerGroup}
            stateSelectedRegion={stateSelectedRegion}
            setSelectedRegion={setSelectedRegion}
            stateSelectedSite={stateSelectedSite}
            setSelectedSite={setSelectedSite}
          />
          {!router.pathname.includes('notifications') && (
            <FavoriteButton
              sx={{
                flexDirection:
                  localStorage.getItem('language') === 'he'
                    ? 'row-reverse'
                    : 'row'
              }}
              favoriteSelected={favoriteSelected}
              onClick={handleFavorite}
              variant={'outlined'}
              color={'inherit'}
              startIcon={
                <Box
                  ml={
                    localStorage.getItem('language') === 'he'
                      ? '5px'
                      : undefined
                  }
                >
                  {favoriteSelected ? (
                    <FavoriteOutlined fontSize="small" />
                  ) : (
                    <FavoriteBorder fontSize="small" sx={{ fill: '#000' }} />
                  )}
                </Box>
              }
            >
              <Typography1 isFavorite={favoriteSelected}>
                {favoriteSelected
                  ? translate('Edit Favorite')
                  : translate('Add to Favorites')}
              </Typography1>
            </FavoriteButton>
          )}
          {/* <Form.Select
            onChange={(e) => {
              localStorage.setItem("language", e?.target?.value);
              window.location.reload();
            }}
            style={{ width: "100px" }}
          >
            <option
              value="en"
              selected={
                localStorage.getItem("language") === "en" ||
                !localStorage.getItem("language")
              }
            >
              English
            </option>
            <option
              value="he"
              selected={localStorage.getItem("language") === "he"}
            >
              עברית
            </option>
          </Form.Select> */}
        </Box>
      </div>
    </Box>
  );
}

export default MainTab;
