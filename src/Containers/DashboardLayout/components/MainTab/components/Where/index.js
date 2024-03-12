import SearchIcon from '@mui/icons-material/Search';
import {
  Button,
  Grow,
  InputAdornment,
  Typography as MuiTypography,
  Paper,
  Popper,
  TextField,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from '../../../../layout.module.css';
import { inWords } from '../../../../../../Helper';
import DestinationFilter from './components/DestinationFilter';
import Wrapper from '../Wrapper';
import { translate } from '../../../../../../helpers/common';

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '22.5px'
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '18px'
}));

const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '18px'
}));
const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '36px'
}));
const Typography5 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '11px',
  fontWeight: 400,
  lineHeight: '21.45px',
  color: '#B5B5C3'
}));
const Typography6 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '11px',
  fontWeight: 400,
  lineHeight: '21.45px',
  color: '#717171'
}));
const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '18.75px'
}));
function Where({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  selectedCity,
  selectedZone,
  selectedVechile,
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile,
  selectedLocation,
  setSelectedLocation,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion,
  stateDashboardType
}) {
  const anchorRef = React.useRef(null);
  const {
    selectedCity: storeSelectedCity,
    selectedSite: storeSelectedSite,
    selectedRegion: storeSelectedRegion,
    selectedZone: storeSelectedZone
  } = useSelector((state) => state.filterReducer);

  const getText = () => {
    const arr = [
      ...storeSelectedCity,
      ...storeSelectedZone,
      ...storeSelectedSite,
      ...storeSelectedRegion
    ];
    const text = !!arr.length ? arr.join(', ') : '';
    return text.length >= 8 ? `${text.slice(0, 8)} ...` : text;
  };
  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();
              setTimeout(() => {
                setActiveTab('where');
              }, 200);
            }}
            position={'relative'}
            sx={{}}
            className={styles.box}
          >
            <Typography color="black">
              {!!getText().length ? getText() : translate('Where')}
            </Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab('where');
            }}
            position={'relative'}
            className={clsx(styles.normalBox, {
              [styles.active]: activeTab === 'where'
            })}
          >
            <Typography1 color="black">{translate('Destination')}</Typography1>
            {activeTab === 'where' ? (
              <Typography2 color="black">
                {inWords(selectedCity.length)} ({selectedCity.length}){' '}
                {translate('City')}, {inWords(selectedZone.length)} (
                {selectedZone.length}) {translate('Zone')},{' '}
                {inWords(selectedLocation.length)} ({selectedLocation.length})
                {translate('Location')}
              </Typography2>
            ) : (
              <Typography1 color="black">
                {translate('Search Destination')}
              </Typography1>
            )}
          </Box>
        )}

        <Wrapper
          placement="bottom-end"
          transformOrigin="left bottom"
          expand={expand}
          activeTab={activeTab}
          anchorRef={anchorRef}
          activeValue={'where'}
        >
          <Box
            component={Paper}
            p={'22px 24px'}
            sx={{ borderRadius: '30px' ,
            direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          
          }}
            boxShadow={'0px 4px 6px rgba(0, 0, 0, 0.08)'}
            // width={"1107px"}
          >
            <DestinationFilter
              selectedCity={selectedCity}
              selectedZone={selectedZone}
              selectedVechile={selectedVechile}
              setSelectedCity={setSelectedCity}
              setSelectedZone={setSelectedZone}
              setSelectedVechile={setSelectedVechile}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              stateSelectedRegion={stateSelectedRegion}
              setSelectedRegion={setSelectedRegion}
              stateSelectedSite={stateSelectedSite}
              setSelectedSite={setSelectedSite}
              stateDashboardType={stateDashboardType}
            />
            {/* <Box textAlign={'end'}>
                  <Button endIcon={<ArrowForwardIosIcon sx={{ fill: '#000' }} />}>
                    <Typography5 sx={{ color: '#717171', fontSize: '14px' }} textTransform={'none'}  >Select City, Zone, Vehicle</Typography5>
                  </Button>
                </Box> */}
            {/* <ResetButton handleReset={handleReset} /> */}
          </Box>
        </Wrapper>
      </Box>
    </div>
  );
}

export default Where;
