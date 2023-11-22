import { Typography as MuiTypography, styled } from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import { translate } from '../../../../../helpers/common';
import styles from '../../../layout.module.css';

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '13px',

  fontWeight: 400,
  lineHeight: '22.5px'
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '13px',

  fontWeight: 400,

  lineHeight: '18px'
}));

function FilterMap({ toggleExpand, expand, activeTab, setActiveTab }) {
  const anchorRef = React.useRef(null);
  const Icon = () => {
    return (
      <svg
        width="21"
        height="21"
        viewBox="0 0 21 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.3779 4.94141H5.62234C5.09958 4.94141 4.77238 5.52806 5.03278 5.99842L8.23453 11.7816C8.64898 12.5302 8.86708 13.3785 8.86708 14.2419V16.5881C8.86708 17.0902 9.35819 17.4316 9.80571 17.2406L11.8455 16.3697C12.1003 16.2609 12.2667 16.0032 12.2667 15.7173V12.5876C12.2667 11.8621 12.4823 11.1542 12.8841 10.5604L15.9344 6.0524C16.2508 5.58487 15.9285 4.94141 15.3779 4.94141Z"
          fill="#7239EA"
        />
        <path
          d="M15.3779 4.94141H5.62234C5.09958 4.94141 4.77238 5.52806 5.03278 5.99842L8.23453 11.7816C8.64898 12.5302 8.86708 13.3785 8.86708 14.2419V16.5881C8.86708 17.0902 9.35819 17.4316 9.80571 17.2406L11.8455 16.3697C12.1003 16.2609 12.2667 16.0032 12.2667 15.7173V12.5876C12.2667 11.8621 12.4823 11.1542 12.8841 10.5604L15.9344 6.0524C16.2508 5.58487 15.9285 4.94141 15.3779 4.94141Z"
          fill="black"
          fill-opacity="0.2"
        />
      </svg>
    );
  };
  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();

              setTimeout(() => {
                setActiveTab('mapFilter');
              }, 200);
            }}
            position={'relative'}
            sx={{}}
            className={styles.box}
            id={'mapTab'}
          >
            {Icon()}
            <Typography color="black">{translate('Filter Map')}</Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab('mapFilter');
            }}
            position={'relative'}
            className={clsx(styles.normalBox1, {
              [styles.active]: activeTab === 'mapFilter'
            })}
            id={'mapTab'}
          >
            {Icon()}

            <Typography1 color="black">{translate('Filter Map')}</Typography1>
          </Box>
        )}
      </Box>
    </div>
  );
}

export default FilterMap;
