import {
  IconButton,
  Typography as MuiTypography,
  Paper,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import clsx from 'clsx';
import React, { useState } from 'react';

import { StyledTab, StyledTabs } from '../../../../../../Components/CustomTabs';
import charger from '../../../../../../assets/images/charger.svg';
import styles from '../../../../layout.module.css';
import ClassesComponent from './components/Classes';
import MeasuresComponent from './components/Measures';
import PowerComponent from './components/Power';
import SourceComponent from './components/SourcesList';
import Wrapper from '../Wrapper';
import { useLocation } from 'react-router-dom';
import {  useSelector } from "react-redux";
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

function What({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateGroupBy,
  setStateGroupBy,
  handleFilter,
  selectedVechile,
  setSelectedVechile,
  stateDashboardType,
  setStateDashboardType,
  stateSelectedContainer,
  setSelectedContainer,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
  stateSelectedPickup,
  setSelectedPickup,
  stateVehicleGroup,
  setStateVehicleGroup,
  stateContainerGroup,
  setStateContainerGroup
}) {
  const anchorRef = React.useRef(null);
  const {t:translate} = useTranslation()

  const {
    selectedPolicy,
  } = useSelector((state) => state.workplanReducer);

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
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
          id="mask0_57_1151"
          style={{ maskType: 'alpha' }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="19"
          height="19"
        >
          <rect width="18.8598" height="18.8598" fill="#D9D9D9" />
        </mask>
        <g mask="url(#mask0_57_1151)">
          <path
            d="M3.92907 16.5023C3.49687 16.5023 3.12688 16.3484 2.81909 16.0406C2.51131 15.7328 2.35742 15.3628 2.35742 14.9306V3.92907C2.35742 3.49687 2.51131 3.12688 2.81909 2.81909C3.12688 2.51131 3.49687 2.35742 3.92907 2.35742H11.0015V3.92907H3.92907V14.9306H14.9306V7.8582H16.5023V14.9306C16.5023 15.3628 16.3484 15.7328 16.0406 16.0406C15.7328 16.3484 15.3628 16.5023 14.9306 16.5023H3.92907ZM5.50072 13.359H7.07237V7.8582H5.50072V13.359ZM8.64402 13.359H10.2157V5.50072H8.64402V13.359ZM11.7873 13.359H13.359V10.2157H11.7873V13.359ZM13.359 7.07237V5.50072H11.7873V3.92907H13.359V2.35742H14.9306V3.92907H16.5023V5.50072H14.9306V7.07237H13.359Z"
            fill={color}
          />
        </g>
      </svg>
    );
  };
  const location = useLocation();
  return (
    <div ref={anchorRef}>
      <Box
        onClick={() => {
          if(selectedPolicy.length !== 0){
            setActiveTab((prev) => (prev === 'what' ? null : 'what'));

          }else{
            setActiveTab('where');

          }
        }}
        position={'relative'}
        className={clsx(styles.whatBox, {
          [styles.active]: activeTab === 'what'
        })}
      >
        <Box
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          flexDirection={'row'}
          gap={'5px'}
        >
          <Box width={'20px'}>
            {Icon(activeTab !== 'what' ? 'black' : undefined)}
          </Box>

          <Typography1
            sx={{
              color: (theme) =>
                activeTab === 'what' ? theme.palette.primary.main : 'black'
            }}
          >
            {translate('Analytics Dashboard')}
          </Typography1>
          <IconButton
            onClick={handleReset}
            sx={{
              background:
                'linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA'
            }}
          >
            <img src={charger} alt={'charger'} />
          </IconButton>
        </Box>
      </Box>
      <Wrapper
        placement="bottom-start"
        expand={activeTab}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={'what'}
      >
        <Box
          component={Paper}
          p={'20px'}
          style={{ borderRadius: '30px' }}
          width={'775px'}
          boxShadow={'0px 0px 20px 10px rgba(0, 0, 0, 0.05)'}
        >
          <StyledTabs value={value} onChange={handleChange} whatSection={true}>
            <StyledTab whatSection={true} label={translate('Source')} />

            <StyledTab whatSection={true} label={translate('Classes')} />
            <StyledTab whatSection={true} label={translate('Measures')} />
            {!location.pathname.includes('interactivemap') && (
              <StyledTab
                whatSection={true}
                label={translate('Power Analytics')}
              />
            )}
          </StyledTabs>

          {location.pathname.includes('interactivemap') ? (
            <Box pt={'30px'}>
              {value === 0 ? (
                <SourceComponent
                  handleReset={handleReset}
                  stateSelectedMeasure={stateSelectedMeasure}
                  setSelectedMeasure={setSelectedMeasure}
                  selectedVechile={selectedVechile}
                  setSelectedVechile={setSelectedVechile}
                  stateDashboardType={stateDashboardType}
                  setStateDashboardType={setStateDashboardType}
                  stateSelectedContainer={stateSelectedContainer}
                  setSelectedContainer={setSelectedContainer}
                  stateVehicleGroup={stateVehicleGroup}
                  setStateVehicleGroup={setStateVehicleGroup}
                  stateContainerGroup={stateContainerGroup}
                  setStateContainerGroup={setStateContainerGroup}
                />
              ) : value === 1 ? (
                <ClassesComponent
                  handleReset={handleReset}
                  stateSelectedMeasure={stateSelectedMeasure}
                  setSelectedMeasure={setSelectedMeasure}
                  stateDashboardType={stateDashboardType}
                  stateSelectedContainerMeasures={
                    stateSelectedContainerMeasures
                  }
                  setStateSelectedContainerMeasures={
                    setStateSelectedContainerMeasures
                  }
                />
              ) : (
                value === 2 && (
                  <MeasuresComponent
                    handleReset={handleReset}
                    stateGroupBy={stateGroupBy}
                    setStateGroupBy={setStateGroupBy}
                    setStateDashboardType={setStateDashboardType}
                    stateDashboardType={stateDashboardType}
                  />
                )
              )}
            </Box>
          ) : (
            <Box pt={'30px'}>
              {value === 0 ? (
                <SourceComponent
                  handleReset={handleReset}
                  stateSelectedMeasure={stateSelectedMeasure}
                  setSelectedMeasure={setSelectedMeasure}
                  selectedVechile={selectedVechile}
                  setSelectedVechile={setSelectedVechile}
                  stateDashboardType={stateDashboardType}
                  setStateDashboardType={setStateDashboardType}
                  stateSelectedContainer={stateSelectedContainer}
                  setSelectedContainer={setSelectedContainer}
                  stateVehicleGroup={stateVehicleGroup}
                  setStateVehicleGroup={setStateVehicleGroup}
                  stateContainerGroup={stateContainerGroup}
                  setStateContainerGroup={setStateContainerGroup}
                />
              ) : value === 1 ? (
                <ClassesComponent
                  handleReset={handleReset}
                  stateSelectedMeasure={stateSelectedMeasure}
                  setSelectedMeasure={setSelectedMeasure}
                  stateDashboardType={stateDashboardType}
                  stateSelectedContainerMeasures={
                    stateSelectedContainerMeasures
                  }
                  setStateSelectedContainerMeasures={
                    setStateSelectedContainerMeasures
                  }
                />
              ) : value === 2 ? (
                <MeasuresComponent
                  handleReset={handleReset}
                  stateGroupBy={stateGroupBy}
                  setStateGroupBy={setStateGroupBy}
                  setStateDashboardType={setStateDashboardType}
                  stateDashboardType={stateDashboardType}
                />
              ) : (
                <PowerComponent
                  handleReset={handleReset}
                  stateSelectedPickup={stateSelectedPickup}
                  setSelectedPickup={setSelectedPickup}
                  stateDashboardType={stateDashboardType}
                />
              )}
            </Box>
          )}
        </Box>
      </Wrapper>
    </div>
  );
}

export default What;
