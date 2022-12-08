import {
  Divider,
  Grid,
  Grow,
  InputAdornment,
  Paper,
  Popper,
  styled,
  TextField,
  Typography as MuiTypography
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import styles from '../layout.module.css';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FmdGoodIcon from '@mui/icons-material/FmdGood';
import DirectionsCarFilledIcon from '@mui/icons-material/DirectionsCarFilled';
const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '22.5px'

}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active',
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '18px'

}));

const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active',
})(({ theme, active }) => ({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '18px'

}));
const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active',
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '36px'

}));
const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active',
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '18.75px'

}));
function Where({ toggleExpand, expand, activeTab, setActiveTab }) {
  const anchorRef = React.useRef(null);

  console.log(toggleExpand);
  const destinations = [{
    symbol: 'TA',
    name: 'Tel aviv',
    selected: true
  },
  {
    symbol: 'TA',
    name: 'Tel aviv'
  },
  {
    symbol: 'TA',
    name: 'Tel aviv'
  },
  {
    symbol: 'TA',
    name: 'Tel aviv'
  },
  {
    symbol: 'TA',
    name: 'Tel aviv'
  },
  {
    symbol: 'TA',
    name: 'Tel aviv'
  }
  ]
  const zones = [{
    symbol: 'TA',
    name: 'Ha Nam, Viet Nam ',
    selected: true
  },
  {
    symbol: 'TA',
    name: 'Ha Nam, Viet Nam ',
  },
  {
    symbol: 'TA',
    name: 'Ha Nam, Viet Nam ',
  },

  ]
  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();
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
            {activeTab === 'where' ?
              <Typography2 color="black">
                One (1) City, One (1) Zone, One (1) Vehicle
              </Typography2>
              :
              <Typography1 color="black">{'Search Destination'}</Typography1>}
          </Box>
        )}
        <Popper
          open={expand && activeTab === 'where'}
          anchorEl={anchorRef.current}
          role={undefined}
          transition
          placement="bottom"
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
                transformOrigin:
                  placement === 'bottom' ? 'right top' : 'right bottom'
              }}
            >
              <Box
                component={Paper}
                p={'32px 24px'}
                sx={{ borderRadius: '30px' }}
                boxShadow={'0px 4px 6px rgba(0, 0, 0, 0.08)'}
                width={'1107px'}
              >
                <Grid container spacing={1}>

                  <Grid item xs={4} sx={{ borderRight: '1px solid #EBEBEB', paddingRight: '15px' }}>
                    <Box
                      display={'flex'}
                      alignItems="center"
                      width={'100%'}
                      justifyContent={'space-between'}
                    >
                      <Typography3>Select city</Typography3>
                      <TextField
                        sx={{ maxWidth: '160px' }}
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
                    <Grid sx={{ paddingTop: '12px' }} container spacing={1}>
                      {destinations?.map(item => (
                        <Grid item xs={4}>
                          <Box
                            display="flex"
                            justifyContent={'center'}
                            alignItems="center"
                            width="100%"
                            borderRadius={'12px'}
                            height="124px"
                            bgcolor="#F8F8F8"
                            position="relative"
                            border={item?.selected ? '1px solid success.main' : 'none'}
                          >
                            <Typography3
                              color={item?.selected ? "success.main" : 'black'}
                              variant="body1"
                            >
                              {item?.symbol}
                            </Typography3>
                            {item.selected && <CheckCircleIcon sx={{ color: "success.main", position: 'absolute', bottom: '6px', right: '4px' }} />
                            }
                          </Box>
                          <Typography
                            color={item?.selected ? "success.main" : 'black'}

                            sx={{ fontSize: '12px' }}>
                            {item?.name}
                          </Typography>
                        </Grid>
                      ))}

                    </Grid>
                  </Grid>
                  <Grid item xs={4} sx={{ borderRight: '1px solid #EBEBEB', paddingRight: '15px' }}>
                    <Box pl={'32px'}>

                      <Box
                        display={'flex'}
                        alignItems="center"
                        width={'100%'}
                        justifyContent={'space-between'}
                      >
                        <Typography3>Select Zone</Typography3>
                        <TextField
                          sx={{ maxWidth: '160px' }}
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
                          placeholder="Search Cities"
                        />
                      </Box>
                      <Grid sx={{ paddingTop: '12px', }} container spacing={1}>
                        {zones?.map(item => (
                          <Grid item xs={12}>
                            <Box display="flex" alignItems={'center'} gap={'12px'}>
                              <Box
                                display="flex"
                                justifyContent={'center'}
                                alignItems="center"
                                width="48px"
                                borderRadius={'12px'}
                                height="48px"
                                bgcolor="#F8F8F8"
                              >
                                <FmdGoodIcon sx={{ fill: item?.selected ? "success.main" : 'black' }} />
                              </Box>
                              <Typography4>
                                {item?.name}
                              </Typography4>
                            </Box>
                          </Grid>
                        ))}


                      </Grid>
                    </Box>
                  </Grid>
                  <Grid item xs={4} sx={{ borderRight: '1px solid #EBEBEB', paddingRight: '15px' }} >
                    <Box pl={'32px'}>
                      <Box
                        display={'flex'}
                        alignItems="center"
                        width={'100%'}
                        justifyContent={'space-between'}
                      >
                        <Typography3>Select Vechile</Typography3>
                        <TextField
                          sx={{ maxWidth: '160px', }}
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
                          placeholder="Search Cities"
                        />
                      </Box>
                      <Grid sx={{ paddingTop: '12px', }} container spacing={1}>
                        {zones?.map(item => (
                          <Grid item xs={12}>
                            <Box display="flex" alignItems={'center'} gap={'12px'}>
                              <Box
                                display="flex"
                                justifyContent={'center'}
                                alignItems="center"
                                width="48px"
                                borderRadius={'12px'}
                                height="48px"
                                bgcolor="#F8F8F8"
                              >
                                <DirectionsCarFilledIcon sx={{ fill: item?.selected ? "success.main" : 'black' }} />
                              </Box>
                              <Typography4>
                                {item?.name}
                              </Typography4>
                            </Box>
                          </Grid>
                        ))}

                      </Grid>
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

export default Where;
