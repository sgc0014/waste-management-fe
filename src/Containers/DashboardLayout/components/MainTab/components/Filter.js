import { Divider } from '@mui/material';
import { Box } from '@mui/system';
import React, { useEffect, useState } from 'react';
import What from './What';
import When from './When';
import Where from './TrashOrigin';
import styles from '../../../layout.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { resetFilterAndFilter } from '../../../../../Redux/Action/filterAction';
import { useLocation } from 'react-router-dom';
import moment from 'moment';
import BinDetail from './BinDetail';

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
  const {
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedRange,
    selectedDate,
    selectedMeasures,
    isFlexible,
    isDynamicDate,
    dashboardType,
    selectedContainerMeasures,
    selectPickup,
    selectedContainerGroup,
    selectedSite,
    selectedRegion,
    selectedContainers,
    group_by
  } = useSelector((state) => state.filterReducer);

  const router = useLocation();

  useEffect(() => {
    setSelectedCity(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    setSelectedZone(selectedZone);
  }, [selectedZone]);

  useEffect(() => {
    setSelectedVechile(selectedVechile);
  }, [selectedVechile]);

  useEffect(() => {
    setStateSelectedRange(selectedRange);
  }, [selectedRange]);

  useEffect(() => {
    setStateSelectedDate(selectedDate);
  }, [selectedDate]);

  useEffect(() => {
    setSelectedMeasure(selectedMeasures);
  }, [selectedMeasures]);

  useEffect(() => {
    setStateIsFlexible(isFlexible);
  }, [isFlexible]);

  useEffect(() => {
    setStateIsDynamicDate(isDynamicDate);
  }, [isDynamicDate]);

  useEffect(() => {
    setStateDashboardType(dashboardType);
  }, [dashboardType]);

  useEffect(() => {
    setStateSelectedContainerMeasures(selectedContainerMeasures ?? []);
  }, [selectedContainerMeasures]);

  useEffect(() => {
    setSelectedPickup(selectPickup);
  }, [selectPickup]);

  useEffect(() => {
    setSelectedPickup(selectPickup);
  }, [selectPickup]);

  useEffect(() => {
    setStateContainerGroup(selectedContainerGroup);
  }, [selectedContainerGroup]);

  useEffect(() => {
    setSelectedSite(selectedSite);
  }, [selectedSite]);

  useEffect(() => {
    setSelectedRegion(selectedRegion);
  }, [selectedRegion]);

  useEffect(() => {
    setSelectedContainer(selectedContainers);
  }, [selectedContainers]);

  useEffect(() => {
    setStateGroupBy(group_by);
  }, [group_by]);

  console.log(
    'stateSelectedContainer',
    stateSelectedContainer,
    selectedContainers
  );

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
        selectedCity={stateSelectedCity}
        setSelectedCity={setSelectedCity}
        selectedZone={stateSelectedZone}
        setSelectedZone={setSelectedZone}
        selectedVechile={stateSelectedVechile}
        setSelectedVechile={setSelectedVechile}
        selectedLocation={stateSelectedLocation}
        setSelectedLocation={setSelectedLocation}
        stateSelectedRegion={stateSelectedRegion}
        setSelectedRegion={setSelectedRegion}
        stateSelectedSite={stateSelectedSite}
        setSelectedSite={setSelectedSite}
        stateDashboardType={stateDashboardType}
        setStateDashboardType={setStateDashboardType}
      />
      <Divider className={styles.divider} />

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
      />

      <Divider className={styles.divider} />
      <BinDetail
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
      <Divider className={styles.divider} />

      <What
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        handleReset={handleReset}
        stateSelectedDate={stateSelectedDate}
        setStateSelectedDate={setStateSelectedDate}
        stateSelectedRange={stateSelectedRange}
        setStateSelectedRange={setStateSelectedRange}
        selectedCity={stateSelectedCity}
        selectedZone={stateSelectedZone}
        selectedVechile={stateSelectedVechile}
        setSelectedVechile={setSelectedVechile}
        stateSelectedMeasure={stateSelectedMeasure}
        setSelectedMeasure={setSelectedMeasure}
        stateGroupBy={stateGroupBy}
        setStateGroupBy={setStateGroupBy}
        stateDashboardType={stateDashboardType}
        setStateDashboardType={setStateDashboardType}
        handleFilter={handleFilter}
        stateSelectedContainer={stateSelectedContainer}
        setSelectedContainer={setSelectedContainer}
        stateSelectedContainerMeasures={stateSelectedContainerMeasures}
        setStateSelectedContainerMeasures={setStateSelectedContainerMeasures}
        stateSelectedPickup={stateSelectedPickup}
        setSelectedPickup={setSelectedPickup}
        stateVehicleGroup={stateVehicleGroup}
        setStateVehicleGroup={setStateVehicleGroup}
        stateContainerGroup={stateContainerGroup}
        setStateContainerGroup={setStateContainerGroup}
      />
    </Box>
  );
}

export default Filter;
