import { Typography as MuiTypography, Paper, styled } from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import moment from 'moment';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { translate } from '@/helpers/common';
import styles from '../../../../layout.module.css';
import SourceOrigin from '../Source';
import Wrapper from '../Wrapper';
import Detail from '../TrashOrigin/components/Detail';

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
  fontWeight: 400,
  lineHeight: '18px'
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '18px'
}));

function BinDetail({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange,
  setStateSelectedRange,
  stateIsFlexible,
  setStateIsFlexible,
  stateIsDynamicDate,
  setStateIsDynamicDate,
  stateDashboardType,
  setStateDashboardType,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures
}) {
  const anchorRef = React.useRef(null);
  const { selectedDate } = useSelector((state) => state.filterReducer);
  const [search, setSearch] = useState('');

  const getText = () => {
    console.log('stateSelectedDate', selectedDate);
    if (selectedDate?.dateFrom && selectedDate?.dateTo) {
      return `${moment(selectedDate.dateFrom).format('DD/MM/YY')}-${moment(
        selectedDate?.dateTo
      ).format('DD/MM/YY')}`;
    }
    return '';
  };

  const Icon = (color = '#7239EA') => {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <mask
          id="mask0_57_1273"
          style={{ maskType: 'alpha' }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="20"
          height="20"
        >
          <rect width="19.8598" height="19.8598" fill="#D9D9D9" />
        </mask>
        <g mask="url(#mask0_57_1273)">
          <path
            d="M12.4127 14.8948V13.2398H15.7226V14.8948H12.4127ZM12.4127 8.27484V6.61985H18.2051V8.27484H12.4127ZM12.4127 11.5848V9.92982H17.3776V11.5848H12.4127ZM2.48277 6.61985H1.65527V4.96487H4.96524V3.72363H8.27521V4.96487H11.5852V6.61985H10.7577V14.0673C10.7577 14.5224 10.5956 14.912 10.2715 15.2361C9.94743 15.5602 9.55782 15.7223 9.1027 15.7223H4.13775C3.68263 15.7223 3.29302 15.5602 2.96892 15.2361C2.64482 14.912 2.48277 14.5224 2.48277 14.0673V6.61985ZM4.13775 6.61985V14.0673H9.1027V6.61985H4.13775Z"
            fill={color}
          />
        </g>
      </svg>
    );
  };

  return (
    <div ref={anchorRef}>
      <Box
        onClick={() => {
          setActiveTab((prev) => (prev === 'binDetail' ? null : 'binDetail'));
        }}
        position={'relative'}
        className={clsx(styles.normalBox, {
          [styles.active]: activeTab === 'binDetail'
        })}
      >
        {Icon(activeTab !== 'binDetail' ? 'black' : undefined)}

        <Typography1
          sx={{
            color: (theme) =>
              activeTab === 'binDetail' ? theme.palette.primary.main : 'black'
          }}
        >
          {translate('Bin Details')}
        </Typography1>
      </Box>
      <Wrapper
        placement="bottom"
        expand={activeTab}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={'binDetail'}
      >
        <Box
          component={Paper}
          p={'20px'}
          sx={{ borderRadius: '30px' }}
          width={'860px'}
          boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
        >
          <SourceOrigin
            stateDashboardType={stateDashboardType}
            setStateDashboardType={setStateDashboardType}
            stateSelectedMeasure={stateSelectedMeasure}
            setSelectedMeasure={setSelectedMeasure}
            stateSelectedContainerMeasures={stateSelectedContainerMeasures}
            setStateSelectedContainerMeasures={
              setStateSelectedContainerMeasures
            }
            search={search}
            setSearch={setSearch}
          />
          <Detail
            stateDashboardType={stateDashboardType}
            search={search}
            setSearch={setSearch}
          />
        </Box>
      </Wrapper>
    </div>
  );
}

export default BinDetail;
