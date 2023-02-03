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
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from '../../../../layout.module.css';
import { inWords } from '../../../../../../Helper';
import DestinationFilter from './components/DestinationFilter';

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

}) {
  const anchorRef = React.useRef(null);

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
              [styles.active]: activeTab === 'where'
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
        <Popper
          open={expand && activeTab === 'where' && anchorRef.current}
          anchorEl={anchorRef.current}
          role={undefined}
          transition
          placement="bottom-start"
          disablePortal={false}
          style={{ zIndex: 1200, paddingTop: '17px' }}
          modifiers={{
            flip: {
              enabled: true
            },
            preventOverflow: {
              enabled: true,
              boundariesElement: 'scrollParent'
            }
          }}
        >
          {({ TransitionProps, placement }) => (
            <Grow
              {...TransitionProps}
              style={{
                transformOrigin: 'left bottom'
              }}
            >
              <Box
                component={Paper}
                p={'22px 24px'}
                sx={{ borderRadius: '30px' }}
                boxShadow={'0px 4px 6px rgba(0, 0, 0, 0.08)'}
                width={'1107px'}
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
                />
                {/* <Box textAlign={'end'}>
                  <Button endIcon={<ArrowForwardIosIcon sx={{ fill: '#000' }} />}>
                    <Typography5 sx={{ color: '#717171', fontSize: '14px' }} textTransform={'none'}  >Select City, Zone, Vehicle</Typography5>
                  </Button>
                </Box> */}
                {/* <ResetButton handleReset={handleReset} /> */}
              </Box>
            </Grow>
          )}
        </Popper>
      </Box>
    </div>
  );
}
const DestinationHeader = ({
  buttonText,
  header,
  flexDirection,
  value,
  setValue,
  handleSelectAll,
  selected,
  options
}) => {
  return (
    <Box
      display={'flex'}
      alignItems="center"
      width={'100%'}
      justifyContent={'space-between'}
      pb={'20px'}
    >
      <Box
        display={'flex'}
        alignItems={'center'}
        flexWrap={'wrap'}
        flexDirection={flexDirection ?? 'row'}
        gap={'2px'}
      >
        <Typography3>{header}</Typography3>
        <Button
          sx={{ padding: 0, marginTop: flexDirection ? '-10px' : '0' }}
          variant="text"
          onClick={() => handleSelectAll(header, selected.length === options.length ? [] : options)}
        >
          <Typography5 sx={{ padding: 0 }}>
            {selected.length === options.length ? 'Deselect All' : 'Select All'}
          </Typography5>
        </Button>
      </Box>

      <TextField
        sx={{ maxWidth: '160px' }}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          style: {
            height: '33px'
          }
        }}
        placeholder={header ?? 'Search'}
      />
    </Box>
  );
};

export default Where;
