import {
  Button,
  Divider,
  Grid,
  Grow,
  IconButton,
  InputAdornment,
  Paper,
  Popper,
  styled,
  TextField,
  Typography as MuiTypography
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React, { useState } from 'react';
import styles from '../layout.module.css';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FmdGoodIcon from '@mui/icons-material/FmdGood';
import DirectionsCarFilledIcon from '@mui/icons-material/DirectionsCarFilled';
import CloseIcon from '@mui/icons-material/Close';
import DoneIcon from '@mui/icons-material/Done';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../../../Redux/Action/filterAction';
import { inWords } from '../../../Helper';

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
function Where({ toggleExpand, expand, activeTab, setActiveTab }) {
  const anchorRef = React.useRef(null);

  const [searchCity, setSearchCity] = useState('');
  const [searchZone, setSearchZone] = useState('');
  const [searchVechile, setSearchVechile] = useState('');

  const dispatch = useDispatch();
  const {
    selectedCity,
    selectedZone,
    selectedVechile,
    destinations,
    zones,
    vechiles
  } = useSelector((state) => state.filterReducer);

  const { AuthData: authData } = useSelector((state) => state.authReducer);

  // const [selectedCity, setSelectedCity] = useState(['Tel aviv1'])
  // const [selectedZone, setSelectedZone] = useState(['Ha Nam, Viet Nam1'])
  // const [selectedVechile, setSelectedVechile] = useState(['Vechile1'])

  // console.log(toggleExpand);
  // const destinations = ['Tel aviv1',
  //   'Tel aviv2',
  //   'Tel aviv3',
  //   'Tel aviv4',
  //   'Tel aviv5',
  //   'Tel aviv6'
  // ]
  // const zones = ['Ha Nam, Viet Nam1',
  //   'Ha Nam, Viet Nam2',
  //   'Ha Nam, Viet Nam3',

  // ]
  // const vechiles = ['Vechile1',
  //   'Vechile2',
  //   'Vechile3',

  // ]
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
                {inWords(selectedVechile.length)} ({selectedVechile.length})
                Vehicle
              </Typography2>
            ) : (
              <Typography1 color="black">{'Search Destination'}</Typography1>
            )}
          </Box>
        )}
        <Popper
          open={expand && activeTab === 'where'}
          anchorEl={anchorRef.current}
          role={undefined}
          transition
          placement="bottom-start"
          disablePortal={false}
          style={{ zIndex: 99999, paddingTop: '40px' }}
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
                p={'9px 24px'}
                sx={{ borderRadius: '30px' }}
                boxShadow={'0px 4px 6px rgba(0, 0, 0, 0.08)'}
                width={'1107px'}
              >
                <Grid container spacing={1}>
                  <Grid
                    item
                    xs={4}
                    sx={{
                      borderRight: '1px solid #EBEBEB',
                      paddingRight: '15px'
                    }}
                  >
                    <DestinationHeader
                      value={searchCity}
                      setValue={setSearchCity}
                      header={'Select city'}
                      buttonText={'Select All'}
                    />
                    <Grid
                      sx={{
                        paddingTop: '20px',
                        height: '348px',
                        overflow: 'auto'
                      }}
                      container
                      spacing={1}
                    >
                      {destinations
                        ?.filter((el) =>
                          el?.toLowerCase().includes(searchCity.toLowerCase())
                        )
                        .map((item) => (
                          <Grid item xs={4} sx={{ cursor: 'pointer' }}>
                            <Box
                              display="flex"
                              justifyContent={'center'}
                              alignItems="center"
                              width="100%"
                              borderRadius={'12px'}
                              height="124px"
                              bgcolor="#F8F8F8"
                              position="relative"
                              sx={{
                                border: selectedCity.includes(item)
                                  ? '1px solid '
                                  : 'none',
                                borderColor: selectedCity.includes(item)
                                  ? 'success.main'
                                  : 'none'
                              }}
                              onClick={() => {
                                if (selectedCity.includes(item)) {
                                  dispatch(
                                    setFilter({
                                      name: 'selectedCity',
                                      value: selectedCity.filter(
                                        (name) => name !== item
                                      )
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setFilter({
                                      name: 'selectedCity',
                                      value: [...selectedCity, item]
                                    })
                                  );
                                }
                              }}
                            >
                              <Typography3
                                color={
                                  selectedCity?.includes(item)
                                    ? 'success.main'
                                    : 'black'
                                }
                                variant="body1"
                              >
                                {item.slice(0, 2).toUpperCase()}
                              </Typography3>
                              {selectedCity?.includes(item) && (
                                <CheckCircleIcon
                                  sx={{
                                    color: 'success.main',
                                    position: 'absolute',
                                    bottom: '6px',
                                    right: '4px'
                                  }}
                                />
                              )}
                              {selectedCity?.includes(item) && (
                                <IconButton
                                  sx={{
                                    position: 'absolute',
                                    top: '2px',
                                    right: '2px',
                                    bgcolor: '#E6E6E6'
                                  }}
                                >
                                  <CloseIcon
                                    sx={{
                                      color: 'text.primary',
                                      fontSize: '12px'
                                    }}
                                  />
                                </IconButton>
                              )}
                            </Box>
                            <Typography
                              color={
                                selectedCity?.includes(item)
                                  ? 'success.main'
                                  : 'black'
                              }
                              sx={{ fontSize: '12px' }}
                            >
                              {item}
                            </Typography>
                          </Grid>
                        ))}
                    </Grid>
                    <Box pt={'26px'}>
                      <Typography5 sx={{ color: '#717171' }}>
                        {selectedCity.length} City selected :{' '}
                        {selectedCity?.join(',')}
                      </Typography5>
                    </Box>
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sx={{
                      borderRight: '1px solid #EBEBEB',
                      paddingRight: '15px'
                    }}
                  >
                    <DestinationHeader
                      value={searchZone}
                      setValue={setSearchZone}
                      flexDirection={'column'}
                      header={'Select Zone'}
                      buttonText={'Select All'}
                    />
                    <Box
                      sx={{
                        paddingTop: '12px',
                        height: '348px',
                        overflow: 'auto'
                      }}
                      display={'flex'}
                      flexDirection={'column'}
                      gap={'16px'}
                    >
                      {zones
                        ?.filter((el) =>
                          el?.toLowerCase().includes(searchZone.toLowerCase())
                        )
                        .map((item) => (
                          <Box
                            sx={{ cursor: 'pointer' }}
                            onClick={() => {
                              if (selectedZone.includes(item)) {
                                dispatch(
                                  setFilter({
                                    name: 'selectedZone',
                                    value: selectedZone.filter(
                                      (name) => name !== item
                                    )
                                  })
                                );
                              } else {
                                dispatch(
                                  setFilter({
                                    name: 'selectedZone',
                                    value: [...selectedZone, item]
                                  })
                                );
                              }
                            }}
                          >
                            <Box
                              display="flex"
                              alignItems={'center'}
                              gap={'12px'}
                            >
                              <Box
                                display="flex"
                                justifyContent={'center'}
                                alignItems="center"
                                width="48px"
                                borderRadius={'12px'}
                                height="48px"
                                bgcolor="#F8F8F8"
                                sx={{
                                  border: selectedZone?.includes(item)
                                    ? '1px solid'
                                    : 'none',
                                  borderColor: selectedZone?.includes(item)
                                    ? 'success.main'
                                    : 'none'
                                }}
                              >
                                <FmdGoodIcon
                                  sx={{
                                    color: selectedZone?.includes(item)
                                      ? 'success.main'
                                      : 'black',
                                    width: '12px',
                                    height: '15px'
                                  }}
                                />
                              </Box>
                              <Typography4
                                color={
                                  selectedZone?.includes(item)
                                    ? 'success.main'
                                    : 'text.primary.main'
                                }
                              >
                                {item}
                              </Typography4>
                              {selectedZone?.includes(item) && (
                                <IconButton>
                                  <DoneIcon sx={{ color: 'success.main' }} />
                                </IconButton>
                              )}
                              {selectedZone?.includes(item) && (
                                <IconButton sx={{ margin: '0 auto' }}>
                                  <CloseIcon
                                    sx={{ width: '12px', height: '12px' }}
                                  />
                                </IconButton>
                              )}
                            </Box>
                          </Box>
                        ))}
                    </Box>
                    <Box pt={'26px'}>
                      <Typography5 sx={{ color: '#717171' }}>
                        {selectedZone.length} Zone selected :{' '}
                        {selectedZone?.join(',')}
                      </Typography5>
                    </Box>
                  </Grid>
                  <Grid item xs={4} sx={{ paddingRight: '15px' }}>
                    <DestinationHeader
                      value={searchVechile}
                      setValue={setSearchVechile}
                      flexDirection={'column'}
                      header={'Select Vechile'}
                      buttonText={'Select All'}
                    />

                    <Box
                      sx={{
                        paddingTop: '12px',
                        height: '348px',
                        overflow: 'auto'
                      }}
                      display={'flex'}
                      flexDirection={'column'}
                      gap={'16px'}
                    >
                      {authData?.is_customer
                        ? authData?.liscense_plate?.map((item) => (
                            <Box
                              sx={{ cursor: 'pointer' }}
                              onClick={() => {
                                if (selectedVechile.includes(item)) {
                                  dispatch(
                                    setFilter({
                                      name: 'selectedVechile',
                                      value: selectedVechile.filter(
                                        (name) => name !== item
                                      )
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setFilter({
                                      name: 'selectedVechile',
                                      value: [...selectedVechile, item]
                                    })
                                  );
                                }
                              }}
                            >
                              <Box
                                display="flex"
                                alignItems={'center'}
                                gap={'12px'}
                              >
                                <Box
                                  display="flex"
                                  justifyContent={'center'}
                                  alignItems="center"
                                  width="48px"
                                  borderRadius={'12px'}
                                  height="48px"
                                  bgcolor="#F8F8F8"
                                  sx={{
                                    border: selectedVechile.includes(item)
                                      ? '1px solid'
                                      : 'none',
                                    borderColor: selectedVechile.includes(item)
                                      ? 'success.main'
                                      : 'none'
                                  }}
                                >
                                  <DirectionsCarFilledIcon
                                    sx={{
                                      color: selectedVechile.includes(item)
                                        ? 'success.main'
                                        : 'black',
                                      width: '12px',
                                      height: '15px'
                                    }}
                                  />
                                </Box>
                                <Typography4
                                  color={
                                    selectedVechile.includes(item)
                                      ? 'success.main'
                                      : 'text.primary.main'
                                  }
                                >
                                  {item}
                                </Typography4>
                                {selectedVechile.includes(item) && (
                                  <IconButton>
                                    <DoneIcon sx={{ color: 'success.main' }} />
                                  </IconButton>
                                )}
                                {selectedVechile.includes(item) && (
                                  <IconButton sx={{ margin: '0 auto' }}>
                                    <CloseIcon
                                      sx={{ width: '12px', height: '12px' }}
                                    />
                                  </IconButton>
                                )}
                              </Box>
                            </Box>
                          ))
                        : vechiles
                            ?.filter((el) =>
                              el
                                ?.toLowerCase()
                                .includes(searchVechile.toLowerCase())
                            )
                            .map((item) => (
                              <Box
                                sx={{ cursor: 'pointer' }}
                                onClick={() => {
                                  if (selectedVechile.includes(item)) {
                                    dispatch(
                                      setFilter({
                                        name: 'selectedVechile',
                                        value: selectedVechile.filter(
                                          (name) => name !== item
                                        )
                                      })
                                    );
                                  } else {
                                    dispatch(
                                      setFilter({
                                        name: 'selectedVechile',
                                        value: [...selectedVechile, item]
                                      })
                                    );
                                  }
                                }}
                              >
                                <Box
                                  display="flex"
                                  alignItems={'center'}
                                  gap={'12px'}
                                >
                                  <Box
                                    display="flex"
                                    justifyContent={'center'}
                                    alignItems="center"
                                    width="48px"
                                    borderRadius={'12px'}
                                    height="48px"
                                    bgcolor="#F8F8F8"
                                    sx={{
                                      border: selectedVechile.includes(item)
                                        ? '1px solid'
                                        : 'none',
                                      borderColor: selectedVechile.includes(
                                        item
                                      )
                                        ? 'success.main'
                                        : 'none'
                                    }}
                                  >
                                    <DirectionsCarFilledIcon
                                      sx={{
                                        color: selectedVechile.includes(item)
                                          ? 'success.main'
                                          : 'black',
                                        width: '12px',
                                        height: '15px'
                                      }}
                                    />
                                  </Box>
                                  <Typography4
                                    color={
                                      selectedVechile.includes(item)
                                        ? 'success.main'
                                        : 'text.primary.main'
                                    }
                                  >
                                    {item}
                                  </Typography4>
                                  {selectedVechile.includes(item) && (
                                    <IconButton>
                                      <DoneIcon
                                        sx={{ color: 'success.main' }}
                                      />
                                    </IconButton>
                                  )}
                                  {selectedVechile.includes(item) && (
                                    <IconButton sx={{ margin: '0 auto' }}>
                                      <CloseIcon
                                        sx={{ width: '12px', height: '12px' }}
                                      />
                                    </IconButton>
                                  )}
                                </Box>
                              </Box>
                            ))}
                    </Box>
                    <Box pt={'26px'}>
                      <Typography5 sx={{ color: '#717171' }}>
                        {selectedVechile.length} Vehicle selected :{' '}
                        {selectedVechile?.join(',')}
                      </Typography5>
                    </Box>
                  </Grid>
                </Grid>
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
  setValue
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
        >
          <Typography5 sx={{ padding: 0 }}>
            {buttonText ?? 'Select All'}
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
        placeholder="Search city"
      />
    </Box>
  );
};

export default Where;
