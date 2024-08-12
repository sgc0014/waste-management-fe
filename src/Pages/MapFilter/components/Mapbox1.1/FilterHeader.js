import { FilterAlt } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  filterDestinationStart,
  setAllFilter
} from '../../../../Redux/Action/mapAction';
import { getSiteList } from '@/Redux/Action/siteAction';
import { getRegionList } from '@/Redux/Action/regionAction';
import { useTranslation } from 'react-i18next';

function FilterHeader({  setZoom, headerDesign = false }) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { destinations, zones, locations, searchMode, searchValue, cityData, zonesData } =
    useSelector((state) => state.mapReducer);
  const [currentSearch, setCurrentSearch] = React.useState(null);

  useEffect(() => {
    if (searchMode === 'country') {
      dispatch(setAllFilter({ searchValue: 'Israel', searchId: null }));
    }
  }, [searchMode]);

  const handleSearchInput = (e, value) => {
    setCurrentSearch(value);

    if (searchMode !== 'country') {
      //get searchValue id for django api
      console.log('searchValue==>', value)
      const cityPolygon = cityData?.find(el => el?.name === value)
      const zonePolygons = zonesData?.find(el => el?.name === value)?.polygons?.polygon_latlng[0] ?? null
      dispatch(setAllFilter({ searchValue: value, searchPolygon: cityPolygon ?? null, zonePolygons }))

    } else {
      dispatch(setAllFilter({ searchValue: value, searchPolygon: null }));
    }
    dispatch(filterDestinationStart());
    if (setZoom) {
      setZoom(6);
    }
  };
  const { allSite } = useSelector((state) => state.siteReducer);
  const { allRegion } = useSelector((state) => state.regionReducer);

  const options =
    searchMode === 'country'
      ? ['Isreal']
      : searchMode === 'city'
      ? destinations
      : searchMode === 'zone'
      ? zones
      : searchMode === 'site'
      ? allSite?.results
        ? allSite?.results?.map((el) => el?.name)
        : []
      : searchMode === 'region'
      ? allRegion?.results
        ? allRegion?.results?.map((el) => el?.name)
        : []
      : locations;

  useEffect(() => {
    if (!allSite?.results || allSite?.results.length === 0) {
      dispatch(getSiteList());
    }
    if (!allRegion?.results || allRegion?.results.length === 0) {
      dispatch(getRegionList());
    }
    // dispatch(getAllCities());
    // dispatch(getAllZones());
  }, []);

  return (
    <div>
      <Box
        sx={{ border: (theme) => `1px solid #E9E9ED`, background: '#F8F8F8' }}
        padding={headerDesign ? '0 5px' : '5px'}
        borderRadius={headerDesign ? '50px' : '7px'}
        display={'flex'}
        alignItems={'center'}
      >
        <FilterAlt fontSize="small" sx={{ opacity: '0.4' }} />
        <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>
          {translate('Filter by')}
        </Typography>
        <Select
          value={searchMode}
          onChange={(e) => {
            dispatch(setAllFilter({ searchMode: e.target.value }));
          }}
          disableUnderline
          variant="standard"
          sx={{
            border: 'none',
            boxShadow: 'none',
            '.MuiOutlinedInput-notchedOutline': { border: 0 },
            paddingLeft: '10px',
            paddingTop: '4px'
          }}
        >
          <MenuItem value={'country'}>
            {' '}
            <Typography fontSize={'small'}>{translate('Country')}</Typography>
          </MenuItem>
          <MenuItem value={'city'}>
            {' '}
            <Typography fontSize={'small'}>{translate('City')}</Typography>
          </MenuItem>
          <MenuItem value={'site'}>
            {' '}
            <Typography fontSize={'small'}>{translate('Site')}</Typography>
          </MenuItem>
          <MenuItem value={'region'}>
            {' '}
            <Typography fontSize={'small'}>{translate('Region')}</Typography>
          </MenuItem>
          <MenuItem value={'zone'}> <Typography fontSize={'small'}>{translate('Zone')}</Typography></MenuItem>
          {/* <MenuItem value={'location'}> <Typography fontSize={'small'}>{translate('Location')}</Typography></MenuItem>  */}
        </Select>

        <Autocomplete
          disablePortal
          id="combo-box-demo"
          options={options}
          value={searchValue}
          onChange={handleSearchInput}
          sx={{
            background: 'transparent',
            mt: '8px',
            flexGrow: 1,
            minWidth: headerDesign ? '100px' : '0px'
          }}
          renderInput={(params) => {
            return (
              <TextField
                {...params}
                fullWidth
                size="small"
                variant="standard"
                InputProps={{
                  ...params.InputProps,
                  disableUnderline: true
                }}
                inputProps={{
                  ...params.inputProps,

                  style: {
                    ...params.inputProps.style,
                    height: '10px',
                    fontSize: '12px'
                  }
                }}
              />
            );
          }}
        />
        <Button
          onClick={() => {
            dispatch(filterDestinationStart());
            if (setZoom) {
              setZoom(6);
            }
          }}
        >
          <Typography
            textTransform={'capitalize'}
            fontSize={'small'}
            sx={{ color: (theme) => theme.palette.grey.main }}
          >
            {translate('Show')}
          </Typography>
        </Button>
      </Box>
    </div>
  );
}

export default FilterHeader;
