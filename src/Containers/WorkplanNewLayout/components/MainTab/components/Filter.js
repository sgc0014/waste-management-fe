import { Divider } from '@mui/material';
import { Box } from '@mui/system';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { resetFilterAndFilter } from '../../../../../Redux/Action/filterAction';
import styles from '../../../layout.module.css';
import AnalyticDashboard from './AnalyticDashboard';
import Where from './TrashOrigin';
import When from './When';
import Policy from "./Policy";

function Filter({
  expand,
  toggleExpand,
  activeTab,
  setActiveTab,
  stateSelectedCity,
  setSelectedCity,
  stateSelectedZone,
  setSelectedZone,
  stateSelectedVechile,
  setSelectedVechile,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange,
  setStateSelectedRange,
  stateIsFlexible,
  setStateIsFlexible,
  stateIsDynamicDate,
  setStateIsDynamicDate,
  stateGroupBy,
  setStateGroupBy,
  stateSelectedLocation,
  setSelectedLocation,
  stateDashboardType,
  setStateDashboardType,
  handleFilter,
  stateSelectedContainer,
  setSelectedContainer,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
  stateSelectedPickup,
  setSelectedPickup,
  stateVehicleGroup,
  setStateVehicleGroup,
  stateContainerGroup,
  setStateContainerGroup,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion
}) {
  const dispatch = useDispatch();


  const router = useLocation();


  const handleReset = () => {
    setSelectedCity([]);
    setSelectedZone([]);
    setSelectedVechile([]);
    dispatch(resetFilterAndFilter(router));
    toggleExpand();
  };
  return (
    <Box
      border={'1px solid #EBEBEB'}
      borderRadius={'40px'}
      maxHeight={'70px'}
      bgcolor="#EBEBEB"
      p={'7px'}
      boxShadow={'0 0 0 1px rgb(0 0 0 / 4%), 0 8px 16px rgb(0 0 0 / 15%)'}
      display={'flex'}
      alignItems={'center'}
      gridgap={'22px'}
    >
      <Where
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        handleReset={handleReset}
        handleFilter={handleFilter}
        setSelectedCity={setSelectedCity}
        selectedCity={stateSelectedCity}
        stateSelectedRegion={stateSelectedRegion}
        stateSelectedSite={stateSelectedSite}
        selectedZone={stateSelectedZone}
        setSelectedZone={setSelectedZone}
        selectedVechile={stateSelectedVechile}
        setSelectedVechile={setSelectedVechile}
        selectedLocation={stateSelectedLocation}
        setSelectedLocation={setSelectedLocation}
        setSelectedRegion={setSelectedRegion}
        setSelectedSite={setSelectedSite}
        stateDashboardType={stateDashboardType}
        setStateDashboardType={setStateDashboardType}
        stateGroupBy={stateGroupBy}
        setStateGroupBy={setStateGroupBy}
      />
      <Divider className={styles.divider} />

      <Policy
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        stateGroupBy={stateGroupBy}
        setStateGroupBy={setStateGroupBy}
        stateDashboardType={stateDashboardType}
        setStateDashboardType={setStateDashboardType}
        handleFilter={handleFilter}
        handleReset={handleReset}
        selectedVechile={stateSelectedVechile}
        setSelectedVechile={setSelectedVechile}
        selectedCity={stateSelectedCity}
        stateSelectedRegion={stateSelectedRegion}
        stateSelectedSite={stateSelectedSite}
        selectedZone={stateSelectedZone}
      />

      <Divider className={styles.divider} />
      {/* <BinDetail
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        handleReset={handleReset}
        stateSelectedDate={stateSelectedDate}
        setStateSelectedDate={setStateSelectedDate}
        stateSelectedRange={stateSelectedRange}
        setStateSelectedRange={setStateSelectedRange}
        stateIsFlexible={stateIsFlexible}
        setStateIsFlexible={setStateIsFlexible}
        setStateIsDynamicDate={setStateIsDynamicDate}
        stateIsDynamicDate={stateIsDynamicDate}
        stateDashboardType={stateDashboardType}
        setStateDashboardType={setStateDashboardType}
      />
      <Divider className={styles.divider} /> */}
        <When
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        handleReset={handleReset}
        stateSelectedDate={stateSelectedDate}
        setStateSelectedDate={setStateSelectedDate}
        stateSelectedRange={stateSelectedRange}
        setStateSelectedRange={setStateSelectedRange}
        stateIsFlexible={stateIsFlexible}
        setStateIsFlexible={setStateIsFlexible}
        setStateIsDynamicDate={setStateIsDynamicDate}
        stateIsDynamicDate={stateIsDynamicDate}
        stateDashboardType={stateDashboardType}
        handleFilter={handleFilter}

        stateSelectedRegion={stateSelectedRegion}
        stateSelectedSite={stateSelectedSite}
        stateSelectedCity={stateSelectedCity}
        stateSelectedZone={stateSelectedZone}
        stateSelectedVechile={stateSelectedVechile}
        stateSelectedLocation={stateSelectedLocation}
        stateSelectedMeasure={stateSelectedMeasure}
        stateGroupBy={stateGroupBy}
         stateSelectedContainer={stateSelectedContainer}
         stateSelectedContainerMeasures={stateSelectedContainerMeasures}
         stateSelectedPickup={stateSelectedPickup}
         stateContainerGroup={stateContainerGroup}
         stateVehicleGroup={stateVehicleGroup}
      />

     
    </Box>
  );
}

export default Filter;
