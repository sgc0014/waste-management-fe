import {
  Grid,
  Grow,
  InputAdornment,
  Paper,
  Popper,
  TextField,
  Typography
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import styles from '../layout.module.css';
import SearchIcon from '@mui/icons-material/Search';

function Where({ toggleExpand, expand, activeTab, setActiveTab }) {
  const anchorRef = React.useRef(null);

  console.log(toggleExpand);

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
            <Typography color="black">Destination</Typography>
            <Typography color="black">{'Search Destination'}</Typography>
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
                  <Grid item xs={4}>
                    <Box
                      display={'flex'}
                      alignItems="center"
                      width={'100%'}
                      justifyContent={'space-between'}
                    >
                      <Typography>Select city</Typography>
                      <TextField
                        sx={{ maxWidth: '160px' }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon />
                            </InputAdornment>
                          )
                        }}
                        placeholder="Search city"
                      />
                    </Box>
                    <Grid sx={{ paddingTop: '12px' }} container spacing={1}>
                      <Grid item xs={4}>
                        <Box
                          display="flex"
                          justifyContent={'center'}
                          alignItems="center"
                          width="100%"
                          borderRadius={'12px'}
                          height="124px"
                          bgcolor="#F8F8F8"
                        >
                          TA
                        </Box>
                        <Typography sx={{ fontSize: '12px' }}>
                          Tel aviv
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Box
                          display="flex"
                          justifyContent={'center'}
                          alignItems="center"
                          width="100%"
                          borderRadius={'12px'}
                          height="124px"
                          bgcolor="#F8F8F8"
                        >
                          TA
                        </Box>
                        <Typography sx={{ fontSize: '12px' }}>
                          Tel aviv
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Box
                          display="flex"
                          justifyContent={'center'}
                          alignItems="center"
                          width="100%"
                          borderRadius={'12px'}
                          height="124px"
                          bgcolor="#F8F8F8"
                        >
                          TA
                        </Box>
                        <Typography sx={{ fontSize: '12px' }}>
                          Tel aviv
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item xs={4}>
                    <Box
                      display={'flex'}
                      alignItems="center"
                      width={'100%'}
                      justifyContent={'space-between'}
                    >
                      <Typography>Select Zone</Typography>
                      <TextField
                        sx={{ maxWidth: '160px' }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon />
                            </InputAdornment>
                          )
                        }}
                        placeholder="Search Cities"
                      />
                    </Box>
                    <Grid sx={{ paddingTop: '12px', paddingLeft: '32px' }} container spacing={1}>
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
                            TA
                          </Box>
                          <Typography sx={{ fontSize: '16px' }}>
                            Tel aviv
                          </Typography>
                        </Box>
                      </Grid>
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
                            TA
                          </Box>
                          <Typography sx={{ fontSize: '16px' }}>
                            Tel aviv
                          </Typography>
                        </Box>
                      </Grid>{' '}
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
                            TA
                          </Box>
                          <Typography sx={{ fontSize: '16px' }}>
                            Tel aviv
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item xs={4}>
                    <Box
                      display={'flex'}
                      alignItems="center"
                      width={'100%'}
                      justifyContent={'space-between'}
                    >
                      <Typography>Select Vechile</Typography>
                      <TextField
                        sx={{ maxWidth: '160px' }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon />
                            </InputAdornment>
                          )
                        }}
                        placeholder="Search Cities"
                      />
                    </Box>
                    <Grid sx={{ paddingTop: '12px', paddingLeft: '32px' }} container spacing={1}>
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
                            TA
                          </Box>
                          <Typography sx={{ fontSize: '16px' }}>
                            Tel aviv
                          </Typography>
                        </Box>
                      </Grid>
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
                            TA
                          </Box>
                          <Typography sx={{ fontSize: '16px' }}>
                            Tel aviv
                          </Typography>
                        </Box>
                      </Grid>{' '}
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
                            TA
                          </Box>
                          <Typography sx={{ fontSize: '16px' }}>
                            Tel aviv
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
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
