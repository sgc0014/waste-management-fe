import { Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import _ from 'lodash';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CardOverview from '../../Components/ChartOverview';
import LayoutContainer from '../../Containers/DashboardLayout';
import { setFilter } from '../../Redux/Action/filterAction';
import BarChart from './components/BarChart';
import MapBox from './components/Mapbox1.1';


function Dashboard() {
  const dispatch = useDispatch();
  const {
    isFlexible,
    selectedDate,
    vechiles,
    selectedRange,
    capacityOptions,
    binColorOptions,
    binSizeOptions,
    binPositionOptions,
    positionData,
    colorData,
    binData,
    liftData,
    sizeData,
    capacityData,
    selectedCapacityOptions,
    selectBinPositionOptions,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectedVechile,
    group_by,
    vechilePerformance: { vechileBin,
      vechileLift,
      vechileWorkingDays,
      vechileWorkingHours, },
    averageData: { averageBin, averageLift },
    filterControl: {
      average,
      totalVechile,
      vechilePerformance,
      totalLifts,
      totalBins,
      binPosition,
      binSize,
      binColor,
      binCapacity,
    },
    binAverageFilter,
    liftAverageFilter,
    positionAverageFilter,
    sizeAverageFilter,
    colorAverageFilter,
    capacityAverageFilter
  } = useSelector((state) => state.filterReducer);
  const colors = ['rgba(248, 189, 25, 0.6)', 'rgba(51, 204, 255, 0.6)', '#ffcccc', '#ccff66']
  const liftSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data: liftData && liftData.map(el => {
      return { ...el, color: '#49ccff' }
    }),
    average: liftAverageFilter ?? null
  };
  const binSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion',

    },
    data: binData && binData.map(el => {
      return { ...el, color: '#f8bd19' }
    }),
    average: binAverageFilter ?? null
  };
  const positionSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },

    data: [{
      label: 'Bin_Position',
      value:
        _.chain(positionData)
          .filter((item) => !_.isNil(item['value']))
          .map((item) => item['value'])
          .sum()
          .value() ?? 0
      ,
      category: positionData.map((elem, index) => { return { ...elem, showLabel: '1', color: colors[index] ?? '#DDDDDD', category: elem?.category?.map((el) => { return { ...el, color: colors[index] ?? '#DDDDDD' } }) } })
    }],
    average: positionAverageFilter ?? null
  };
  const colorSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data: [{
      label: 'Bin_Color',
      value:
        _.chain(colorData)
          .filter((item) => !_.isNil(item['value']))
          .map((item) => item['value'])
          .sum()
          .value() ?? 0
      ,

      category: colorData.map((elem, index) => { return { ...elem, color: colors[index] ?? '#DDDDDD', showLabel: '1', category: elem?.category?.map((el) => { return { ...el, color: colors[index] ?? '#DDDDDD' } }) } })
    }],
    average: colorAverageFilter ?? null

  };
  const sizeSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data: [{
      label: 'Bin_Size',
      value:
        _.chain(sizeData)
          .filter((item) => !_.isNil(item['value']))
          .map((item) => item['value'])
          .sum()
          .value() ?? 0
      ,

      category: sizeData.map((elem, index) => { return { ...elem, showLabel: '1', color: colors[index] ?? '#DDDDDD', category: elem?.category?.map((el) => { return { ...el, color: colors[index] ?? '#DDDDDD' } }) } })
    }],
    average: sizeAverageFilter ?? null

  };
  const capacitySource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data: [{
      label: 'Bin_Capacity',
      value:
        _.chain(capacityData)
          .filter((item) => !_.isNil(item['value']))
          .map((item) => item['value'])
          .sum()
          .value() ?? 0
      ,
      category: capacityData.map((elem, index) => { return { ...elem, showLabel: '1', color: colors[index] ?? '#DDDDDD', category: elem?.category?.map((el) => { return { ...el, color: colors[index] ?? '#DDDDDD' } }) } })
    }],
    average: capacityAverageFilter ?? null
  };



  const handleFilter = (value, name) => {
    dispatch(
      setFilter({
        name: name,
        value: value
      })
    );
  };
  const selectedFilterRange = isFlexible ?
    (selectedRange?.name ?
      selectedRange?.name?.includes('Exact') ? '' : selectedRange?.name : '')
    :
    (selectedDate?.name ?
      selectedDate?.name : '')

  const name = group_by?.name.toLowerCase().includes('vehicle') ? 'selectedVechile' : group_by?.name.toLowerCase().includes('city') ? 'selectedCity' : 'selectedZone'
  return (
    <div>
      <LayoutContainer>
        <Box
          sx={{
            paddingTop: '3rem'
          }}
        >
          <MapBox />

        </Box>
      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
