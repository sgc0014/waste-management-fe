import {
  Typography as MuiTypography,
  Paper,
  styled,
  IconButton,
  Button
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import moment from 'moment';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import styles from '../../../../layout.module.css';
import SourceOrigin from '../Source';
import Wrapper from '../Wrapper';
import Detail from './components/Detail';
import charger from '@/assets/images/charger.svg';
import { useTranslation } from 'react-i18next';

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

function AnalyticDashboard({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,

  stateDashboardType,
  setStateDashboardType,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
  stateGroupBy,
  setStateGroupBy,
  handleFilter,
  handleReset,
  selectedVechile,
  setSelectedVechile,
  setStateWorkplanMode,
  stateWorkplanMode
}) {
  const anchorRef = React.useRef(null);
  const { selectedDate } = useSelector((state) => state.filterReducer);
  const [search, setSearch] = useState('');
  const {t:translate} = useTranslation()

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
        width="19"
        height="19"
        viewBox="0 0 19 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <mask
          id="mask0_101_1187"
          style={{ maskType: 'alpha' }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="19"
          height="19"
        >
          <rect width="18.8598" height="18.8598" fill="#D9D9D9" />
        </mask>
        <g mask="url(#mask0_101_1187)">
          <path
            d="M3.92907 16.5023C3.49687 16.5023 3.12688 16.3484 2.81909 16.0406C2.51131 15.7328 2.35742 15.3628 2.35742 14.9306V3.92907C2.35742 3.49687 2.51131 3.12688 2.81909 2.81909C3.12688 2.51131 3.49687 2.35742 3.92907 2.35742H11.0015V3.92907H3.92907V14.9306H14.9306V7.8582H16.5023V14.9306C16.5023 15.3628 16.3484 15.7328 16.0406 16.0406C15.7328 16.3484 15.3628 16.5023 14.9306 16.5023H3.92907ZM5.50072 13.359H7.07237V7.8582H5.50072V13.359ZM8.64402 13.359H10.2157V5.50072H8.64402V13.359ZM11.7873 13.359H13.359V10.2157H11.7873V13.359ZM13.359 7.07237V5.50072H11.7873V3.92907H13.359V2.35742H14.9306V3.92907H16.5023V5.50072H14.9306V7.07237H13.359Z"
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
          setActiveTab((prev) => (prev === 'analytic' ? null : 'analytic'));
          setTimeout(() => {
            toggleExpand(activeTab ? false : true);
          }, 400);
        }}
        position={'relative'}
        className={clsx(styles.whatBox, {
          [styles.active]: activeTab === 'analytic'
        })}
        style={{
          width: activeTab ? '246px' : '185px',
          transition: 'all .5s'
        }}
      >
        <Box width={'20px'}>
          {Icon(activeTab !== 'analytic' ? 'black' : undefined)}
        </Box>

        <Typography1
          sx={{
            color: (theme) =>
              activeTab === 'analytic' ? theme.palette.primary.main : 'black'
          }}
        >
          {translate('Analytics Dashboard')}
        </Typography1>
        {!activeTab ? (
          <IconButton
            onClick={(e)=>{
              e.stopPropagation()
              handleReset(e)} }
            sx={{
              background:
                'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA'
            }}
          >
            <img src={charger} alt={'charger'} />
          </IconButton>
        ) : (
          <Box>
            <Button
              sx={{
                borderRadius: '40px',
                background:
                  'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA',
                flexDirection:
                  localStorage.getItem('language') === 'he'
                    ? 'row-reverse'
                    : 'row'
              }}
              variant="contained"
              onClick={(e)=>{
              e.stopPropagation()

                handleFilter(e)
                setActiveTab(null)
              }
                }
            >
              <img src={charger} alt="charger" />
              <Typography variant={'subtitle1'} sx={{ marginLeft: '6px' }}>
                {translate('Show')}
              </Typography>
            </Button>
          </Box>
        )}
      </Box>
      <Wrapper
        placement="bottom"
        expand={activeTab}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={'analytic'}
      >
        <Box
          component={Paper}
          p={'20px'}
          sx={{ borderRadius: '30px' }}
          width={'860px'}
          boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
          dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}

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
            selectedVechile={selectedVechile}
            setSelectedVechile={setSelectedVechile}
          />
          <Detail
            stateDashboardType={stateDashboardType}
            search={search}
            setSearch={setSearch}
            stateGroupBy={stateGroupBy}
            setStateGroupBy={setStateGroupBy}
            selectedVechile={selectedVechile}
            setSelectedVechile={setSelectedVechile}
            setStateWorkplanMode={setStateWorkplanMode}
            stateWorkplanMode={stateWorkplanMode}
          />
        </Box>
      </Wrapper>
    </div>
  );
}

export default AnalyticDashboard;
