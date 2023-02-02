import {
  Grow,
  Typography as MuiTypography,
  Paper,
  Popper,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import styles from '../../../layout.module.css';
import Calendar from './Calendar';
import ResetButton from './ResetButton';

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

function When({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange, setStateSelectedRange,
  stateIsFlexible, setStateIsFlexible,
  stateIsDynamicDate, setStateIsDynamicDate,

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
                setActiveTab('when');
              }, 200);
            }}
            position={'relative'}
            sx={{}}
            className={styles.box}
          >
            <Typography color="black">When</Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab('when');
            }}
            position={'relative'}
            className={clsx(styles.normalBox1, {
              [styles.active]: activeTab === 'when'
            })}
          >
            <Typography1 color="black">Compare</Typography1>

            {activeTab === 'when' ? (
              <Typography1 color="black">Week, Month</Typography1>
            ) : (
              <Typography2 color="black">Week, Month</Typography2>
            )}
          </Box>
        )}
      </Box>
      <Popper
        open={expand && activeTab === 'when'}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        placement="bottom"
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
              transformOrigin:
                placement === 'bottom' ? 'center top' : 'center bottom'
            }}
          >
            <Box
              component={Paper}
              p={'20px'}
              sx={{ borderRadius: '30px' }}
              width={'860px'}
              boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
            >
              <Calendar
                handleReset={handleReset}
                stateSelectedDate={stateSelectedDate}
                setStateSelectedDate={setStateSelectedDate}
                stateSelectedRange={stateSelectedRange} setStateSelectedRange={setStateSelectedRange}
                stateIsFlexible={stateIsFlexible} setStateIsFlexible={setStateIsFlexible}
                setStateIsDynamicDate={setStateIsDynamicDate} stateIsDynamicDate={stateIsDynamicDate}

              />

            </Box>
          </Grow>
        )}
      </Popper>
    </div>
  );
}

export default When;
