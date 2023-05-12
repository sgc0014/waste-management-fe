import {
  Typography as MuiTypography,
  Paper,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React, { useState } from 'react';
import { inWords } from '../../../../../../Helper';
import styles from '../../../../layout.module.css';
import Wrapper from '../workplan/Wrapper';
import DestinationFilter from './components/DestinationFilter';
import { useSelector } from 'react-redux';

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
function Where({ toggleExpand, expand, activeTab, setActiveTab, handleReset,
  selectedCity,
  selectedZone,
  selectedVechile,
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile,
  selectedLocation, setSelectedLocation,
  newWorkplanMode, setNewWorkplanMode

}) {
  const { editWorkplan, selectedWorkplan } = useSelector((state) => state.workplanReducer);
  const anchorRef = React.useRef(null);

  const [favoriteMode, setFavoriteMode] = useState(false);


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
            <Typography color="black">Where</Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab('where');
            }}
            position={'relative'}
            className={clsx(styles.normalBox, {
              [styles.active]: activeTab === ('where')
            })}
          >
            <Typography1 color="black">Destination</Typography1>
            {activeTab === 'where' ? (
              <Typography2 color="black">
                {inWords(selectedCity.length)} ({selectedCity.length}) City,{' '}
                {inWords(selectedZone.length)} ({selectedZone.length}) Zone,{' '}
                {inWords(selectedLocation.length)} ({selectedLocation.length})
                Location
              </Typography2>
            ) : (
              <Typography1 color="black">{'Search Destination'}</Typography1>
            )}
          </Box>
        )}

        <Wrapper
          placement="bottom-start"
          transformOrigin='left bottom'
          expand={expand} activeTab={activeTab} anchorRef={anchorRef} activeValue={('where')}
        >
          <Box
            component={Paper}
            p={'22px 24px'}
            sx={{ borderRadius: '30px' }}
            boxShadow={'0px 4px 6px rgba(0, 0, 0, 0.08)'}
            width={((editWorkplan || selectedWorkplan) || (favoriteMode && newWorkplanMode)) ? '1107px' : '577px'}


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
              toggleExpand={toggleExpand}
              setActiveTab={setActiveTab}
              favoriteMode={favoriteMode} setFavoriteMode={setFavoriteMode}
              newWorkplanMode={newWorkplanMode} setNewWorkplanMode={setNewWorkplanMode}

            />
            {/* <Box textAlign={'end'}>
                  <Button endIcon={<ArrowForwardIosIcon sx={{ fill: '#000' }} />}>
                    <Typography5 sx={{ color: '#717171', fontSize: '14px' }} textTransform={'none'}  >Select City, Zone, Vehicle</Typography5>
                  </Button>
                </Box> */}
            {/* <ResetButton handleReset={handleReset} /> */}
          </Box>
        </Wrapper>

      </Box >
    </div >
  );
}


export default React.memo(Where);
