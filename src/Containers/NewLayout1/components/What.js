import { Button, Grow, IconButton, Paper, Popper, styled, Typography as MuiTypography } from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import charger from '../../../assets/images/charger.svg'
import styles from "../layout.module.css";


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

function What({ toggleExpand, expand,
  activeTab, setActiveTab,

}) {
  const anchorRef = React.useRef(null);

  console.log(toggleExpand)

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
            className={styles.whatBox}


          >
            <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} flexDirection={'row'} gap={'5px'}>

              <Typography color="black">What</Typography>
              <IconButton sx={{ background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA' }}>
                <img src={charger} alt={'charger'} />
              </IconButton>

            </Box>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab('what');
            }}
            position={'relative'}
            className={clsx(styles.normalBox2, {
              [styles.active]: activeTab === 'what'
            })}
          >
            <Box display={'flex'} gap={'32px'} justifyContent="space-between" alignItems={"center"}>

              <Box>

                <Typography1 color="black">Select</Typography1>
                {activeTab !== 'what' ?
                  <Typography1 color="black">
                    Measure

                  </Typography1>
                  :
                  <Typography2 color="black">Bins</Typography2>
                }
              </Box>
              <Box>
                <Button sx={{
                  borderRadius: '40px',
                  background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA'
                }} variant="contained">

                  <img src={charger} alt="charger" />
                  <Typography
                    variant={"subtitle1"}
                  >Show</Typography>

                </Button>
              </Box>
            </Box>

          </Box>
        )}
      </Box>
      <Popper
        open={expand && activeTab === 'what'}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        placement="bottom"
        disablePortal={false}

        style={{ zIndex: 99999, marginTop: '20px' }}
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
                placement === 'bottom' ? 'center top' : 'center bottom'
            }}
          >
            <Box
              component={Paper}
              p={'20px'}
              style={{ borderRadius: '30px' }}
            >
              where
            </Box>
          </Grow>
        )}
      </Popper>
    </div>
  );
}

export default What;
