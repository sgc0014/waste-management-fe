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

function Container({ toggleExpand, expand, activeTab, setActiveTab }) {
  const anchorRef = React.useRef(null);

  const Icon = () => {
    return (
      <svg
        width="27"
        height="27"
        viewBox="0 0 27 27"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0.5 6.175C0.5 3.04078 3.04078 0.5 6.175 0.5H20.825C23.9592 0.5 26.5 3.04078 26.5 6.175V20.825C26.5 23.9592 23.9592 26.5 20.825 26.5H6.175C3.04078 26.5 0.5 23.9592 0.5 20.825V6.175Z" />
        <path
          d="M0.5 6.175C0.5 3.04078 3.04078 0.5 6.175 0.5H20.825C23.9592 0.5 26.5 3.04078 26.5 6.175V20.825C26.5 23.9592 23.9592 26.5 20.825 26.5H6.175C3.04078 26.5 0.5 23.9592 0.5 20.825V6.175Z"
          stroke="#7239EA"
        />
        <path
          d="M0.5 6.175C0.5 3.04078 3.04078 0.5 6.175 0.5H20.825C23.9592 0.5 26.5 3.04078 26.5 6.175V20.825C26.5 23.9592 23.9592 26.5 20.825 26.5H6.175C3.04078 26.5 0.5 23.9592 0.5 20.825V6.175Z"
          stroke="black"
          stroke-opacity="0.2"
        />
        <mask
          id="mask0_3601_11205"
          style={{ maskType: 'alpha' }}
          maskUnits="userSpaceOnUse"
          x="6"
          y="6"
          width="16"
          height="17"
        >
          <rect x="6" y="6" width="15.9921" height="16.0636" fill="#7E8299" />
        </mask>
        <g mask="url(#mask0_3601_11205)">
          <path
            d="M10.665 20.0555C10.2985 20.0555 9.98492 19.9246 9.72416 19.6627C9.46295 19.4003 9.33235 19.085 9.33235 18.7169V10.0158H8.66602V8.67713H11.9977V8.00781H15.9957V8.67713H19.3274V10.0158H18.6611V18.7169C18.6611 19.085 18.5307 19.4003 18.2699 19.6627C18.0087 19.9246 17.6949 20.0555 17.3284 20.0555H10.665ZM17.3284 10.0158H10.665V18.7169H17.3284V10.0158ZM11.9977 17.3783H13.3304V11.3544H11.9977V17.3783ZM14.663 17.3783H15.9957V11.3544H14.663V17.3783Z"
            fill="#7239EA"
          />
          <path
            d="M10.665 20.0555C10.2985 20.0555 9.98492 19.9246 9.72416 19.6627C9.46295 19.4003 9.33235 19.085 9.33235 18.7169V10.0158H8.66602V8.67713H11.9977V8.00781H15.9957V8.67713H19.3274V10.0158H18.6611V18.7169C18.6611 19.085 18.5307 19.4003 18.2699 19.6627C18.0087 19.9246 17.6949 20.0555 17.3284 20.0555H10.665ZM17.3284 10.0158H10.665V18.7169H17.3284V10.0158ZM11.9977 17.3783H13.3304V11.3544H11.9977V17.3783ZM14.663 17.3783H15.9957V11.3544H14.663V17.3783Z"
            fill="black"
            fill-opacity="0.2"
          />
        </g>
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
                setActiveTab('container');
              }, 200);
            }}
            position={'relative'}
            sx={{}}
            className={styles.box}
            id={'mapTab'}
          >
            {Icon()}
            <Typography color="black">{translate('Container')}</Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab('container');
            }}
            position={'relative'}
            className={clsx(styles.normalBox1, {
              [styles.active]: activeTab === 'container'
            })}
            id={'mapTab'}
          >
            {Icon()}

            <Typography1 color="black">{translate('Container')}</Typography1>
          </Box>
        )}
      </Box>
    </div>
  );
}

export default Container;
