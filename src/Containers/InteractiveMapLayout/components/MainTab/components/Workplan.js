import { Typography as MuiTypography, styled } from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React from 'react';
import styles from '../../../layout.module.css';
import { useTranslation } from 'react-i18next';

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

function Workplan({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  lastOpenActiveMapTab
}) {
  const {t:translate} = useTranslation()

  const anchorRef = React.useRef(null);

  const Icon = (color = '#7239EA') => {
    return (
      <svg
        width="27"
        height="29"
        viewBox="0 0 27 29"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0.5 6.175C0.5 3.04078 3.04078 0.5 6.175 0.5H20.825C23.9592 0.5 26.5 3.04078 26.5 6.175V22.3705C26.5 25.5047 23.9592 28.0455 20.825 28.0455H6.175C3.04078 28.0455 0.5 25.5047 0.5 22.3705V6.175Z" />
        <mask
          id="mask0_2946_19006"
          style={{ maskType: 'alpha' }}
          maskUnits="userSpaceOnUse"
          x="5"
          y="5"
          width="17"
          height="17"
        >
          <rect x="5" y="5" width="17" height="17" fill="#D9D9D9" />
        </mask>
        <g mask="url(#mask0_2946_19006)"></g>
        <g clip-path="url(#clip0_2946_19006)">
          <path
            d="M20.5833 19.2959V8.6709H6.41667V19.2959H5V20.7126H22V19.2959H20.5833ZM14.9167 19.2959H12.0833V18.5876H14.9167V19.2959ZM19.1667 17.1709H7.83333V10.0876H19.1667V17.1709Z"
            fill={color}
          />
          <path
            d="M20.5833 19.2959V8.6709H6.41667V19.2959H5V20.7126H22V19.2959H20.5833ZM14.9167 19.2959H12.0833V18.5876H14.9167V19.2959ZM19.1667 17.1709H7.83333V10.0876H19.1667V17.1709Z"
            fill="black"
            fill-opacity="0.2"
          />
        </g>
        <path
          d="M0.5 6.175C0.5 3.04078 3.04078 0.5 6.175 0.5H20.825C23.9592 0.5 26.5 3.04078 26.5 6.175V22.3705C26.5 25.5047 23.9592 28.0455 20.825 28.0455H6.175C3.04078 28.0455 0.5 25.5047 0.5 22.3705V6.175Z"
          stroke={color}
        />
        <path
          d="M0.5 6.175C0.5 3.04078 3.04078 0.5 6.175 0.5H20.825C23.9592 0.5 26.5 3.04078 26.5 6.175V22.3705C26.5 25.5047 23.9592 28.0455 20.825 28.0455H6.175C3.04078 28.0455 0.5 25.5047 0.5 22.3705V6.175Z"
          stroke="black"
          stroke-opacity="0.2"
        />
        <defs>
          <clipPath id="clip0_2946_19006">
            <rect
              width="17"
              height="17"
              fill="white"
              transform="translate(5 6.5459)"
            />
          </clipPath>
        </defs>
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
                setActiveTab('workplan');
              }, 200);
            }}
            position={'relative'}
            sx={{}}
            className={styles.box}
            id={'mapTab'}
          >
            {Icon()}
            <Typography color="black">{translate('Workplan')}</Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab('workplan');
            }}
            position={'relative'}
            className={clsx(styles.normalBox1, {
              [styles.active]:
                activeTab === 'workplan' || lastOpenActiveMapTab === 'workplan'
            })}
            id={'mapTab'}
          >
            {Icon(activeTab !== 'workplan' ? 'black' : undefined)}

            <Typography1 color="black">{translate('Workplan')}</Typography1>
          </Box>
        )}
      </Box>
    </div>
  );
}

export default Workplan;
