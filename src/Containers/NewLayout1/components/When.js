import { Grow, Paper, Popper, Typography } from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import styles from "../layout.module.css";



function When({ toggleExpand, expand,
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
            className={styles.box}

          >
            <Typography color="black">Compare</Typography>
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
            <Typography color="black">Compare</Typography>
            <Typography color="black">Wekkmonth</Typography>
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
                placement === 'bottom' ? 'center top' : 'center bottom'
            }}
          >
            <Box
              component={Paper}
              p={'20px'}
              style={{ borderRadius: '30px' }}
            >
              when
            </Box>
          </Grow>
        )}
      </Popper>
    </div>
  );
}

export default When;
