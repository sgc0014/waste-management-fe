import { Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import _ from 'lodash';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CardOverview from '../../Components/ChartOverview';
import ContainerChartOverview from '../../Components/ContainerChartOverview';

import LayoutContainer from '../../Containers/DashboardLayout';
import { setFilter } from '../../Redux/Action/filterAction';
import BarChart from './components/BarChart';
import MapBox from './components/Mapbox';
import ContainerChart from '@/Components/ContainerChart';
import WorkplanChart from './components/WorkplanChart';
import { useTranslation } from 'react-i18next';

function AverageChart(props) {
  const { averageBin, averageLift, name,translate } = props;
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion',
      color: 'red'
    }
  };
  const { dashboardType } = useSelector((state) => state.filterReducer);

  const [currentValue, setCurrentValue] = useState(
    dashboardType === 'input3' ? 'Average Container' : 'Average Bin'
  );

  useEffect(() => {
    setCurrentValue(
      dashboardType === 'input3' ? 'Average Container' : 'Average Bin'
    );
  }, [dashboardType]);

  const final =
    currentValue === 'Average Bin' || currentValue === 'Average Container'
      ? averageBin
      : averageLift;

  const avgOptions = [
    {
      label:
        dashboardType === 'input3'
          ? translate('Average Container')
          : translate('Average Bin'),
      value: dashboardType === 'input3' ? 'Average Container' : 'Average Bin'
    },
    {
      label: translate('Average Lift'),
      value: 'Average Lift'
    }
  ];
  return (
    <BarChart
      title={translate('Avg')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('value', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={avgOptions}
      filterByType={true}
      name={name}
    />
  );
}
function ContainerAverageCollectedChart({ name,translate }) {
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion',
      color: 'red'
    }
  };
  const {
    vehicleAverageFullness,
    vehicleAverageAfterCollected,
    vehicleAverageBeforeCollected
  } = useSelector((state) => state.filterReducer);

  const [currentValue, setCurrentValue] = useState('Average Container');

  const final =
    currentValue === 'Average Fullness'
      ? vehicleAverageFullness
      : currentValue === 'Average After Collected'
      ? vehicleAverageAfterCollected
      : vehicleAverageBeforeCollected;

  const avgOptions = [
    {
      label: translate('Average Fullness'),
      value: 'Average Fullness'
    },
    {
      label: translate('Average After Collected'),
      value: 'Average After Collected'
    },
    {
      label: translate('Average Before Collected'),
      value: 'Average Before Collected'
    }
  ];
  console.log('vehicleAverageFullness', final);
  return (
    <BarChart
      title={translate('Average')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('VALUE', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={avgOptions}
      filterByType={true}
      name={name}
      filterType={'averageContainer'}
    />
  );
}
function VechileChart(props) {
  const { dashboardType } = useSelector((state) => state.filterReducer);
  const {
    vechileBin,
    vechileLift,
    vechileWorkingDays,
    vechileWorkingHours,
    name,
    translate
  } = props;
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion'
    }
  };

  const [currentValue, setCurrentValue] = useState(
    dashboardType === 'input3'
      ? translate('Containers Collected')
      : translate('Bins Collected')
  );

  useEffect(() => {
    setCurrentValue(
      dashboardType === 'input3'
        ? translate('Containers Collected')
        : translate('Bins Collected')
    );
  }, [dashboardType]);

  const final =
    currentValue?.includes('Bins') || currentValue?.includes('Containers')
      ? vechileBin
      : currentValue?.includes('Lift')
      ? vechileLift
      : currentValue.includes('Hours')
      ? vechileWorkingHours
      : vechileWorkingDays;

  const vechileOptions = [
    {
      label:
        dashboardType === 'input3'
          ? translate('Containers Collected')
          : translate('Bins Collected'),
      value:
        dashboardType === 'input3' ? 'Containers Collected' : 'Bins Collected'
    },
    {
      label: translate('Lift Completed'),
      value: 'Lift Completed'
    },
    {
      label: translate('Working Days'),
      value: 'Working Days'
    },
    {
      label: translate('Working Hours'),
      value: 'Working Hours'
    }
  ];
  return (
    <BarChart
      title={translate('Vehicle Performance')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('value', 'desc').value()}
      currentValue={currentValue}
      setCurrentValue={setCurrentValue}
      options={vechileOptions}
      dateFilter
      name={name}
    />
  );
}
function ContainerDriverCollectedChart({ name,translate }) {
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion',
      color: 'red'
    }
  };
  const {
    driverAverageContainerCollected,
    driverAverageFullness,
    driverAverageBeforeCollected,
    driverAverageAfterCollected
  } = useSelector((state) => state.filterReducer);

  const [currentValue, setCurrentValue] = useState('Average Container');

  const final =
    currentValue === 'Average Collected'
      ? driverAverageContainerCollected
      : currentValue === 'Average Fullness'
      ? driverAverageFullness
      : currentValue === 'Average After Collected'
      ? driverAverageAfterCollected
      : driverAverageBeforeCollected;

  const avgOptions = [
    {
      label: translate('Average Collected'),
      value: 'Average Collected'
    },
    {
      label: translate('Average Fullness'),
      value: 'Average Fullness'
    },
    {
      label: translate('Average After Collected'),
      value: 'Average After Collected'
    },
    {
      label: translate('Average Before Collected'),
      value: 'Average Before Collected'
    }
  ];
  return (
    <BarChart
      title={translate('Driver Performance')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('VALUE', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={avgOptions}
      filterByType={true}
      name={name}
      filterType={'driverPerformance'}
    />
  );
}
function ContainerVehicleCollectedChart({ name,translate }) {
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion',
      color: 'red'
    }
  };
  const {
    truckAverageContainerCollected,
    truckAverageFullness,
    truckAverageBeforeCollected,
    truckAverageAfterCollected
  } = useSelector((state) => state.filterReducer);

  const [currentValue, setCurrentValue] = useState('Average Container');

  const final =
    currentValue === 'Average Collected'
      ? truckAverageContainerCollected
      : currentValue === 'Average Fullness'
      ? truckAverageFullness
      : currentValue === 'Average After Collected'
      ? truckAverageBeforeCollected
      : truckAverageAfterCollected;

  const avgOptions = [
    {
      label: translate('Average Collected'),
      value: 'Average Collected'
    },
    {
      label: translate('Average Fullness'),
      value: 'Average Fullness'
    },
    {
      label: translate('Average After Collected'),
      value: 'Average After Collected'
    },
    {
      label: translate('Average Before Collected'),
      value: 'Average Before Collected'
    }
  ];
  return (
    <BarChart
      title={translate('Truck Performance')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('VALUE', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={avgOptions}
      filterByType={true}
      name={name}
      filterType={'truckPerformance'}
    />
  );
}
function TotalChart(props) {
  const [currentValue, setCurrentValue] = useState('Active');

  const { liftData, name,translate } = props;
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion'
    }
  };

  const final = liftData;

  const vechileOptions = [
    {
      label: translate('Active'),
      value: 'Active'
    },
    {
      label: translate('InActive'),
      value: 'InActive'
    }
  ];
  return (
    <BarChart
      title={translate('Total Vehicle')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('VALUE', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={vechileOptions}
      name={name}
    />
  );
}
function TotalInput4Chart(props) {
  const [currentValue, setCurrentValue] = useState('ON_THE_GROUND');

  const { onGround,underGround, name,translate } = props;
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion'
    }
  };

  const final =currentValue === 'ON_THE_GROUND'? onGround : underGround;

  const vechileOptions = [
    {
      label: translate('ON_THE_GROUND'),
      value: 'ON_THE_GROUND'
    },
    {
      label: translate('UNDER_GROUND'),
      value: 'UNDER_GROUND'
    }
  ];
  return (
    <BarChart
      title={translate('Total Vehicle')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('VALUE', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={vechileOptions}
      name={name}
    />
  );
}
function AverageInput4Chart(props) {
  const { averageBin, averageLift, name,translate } = props;
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion',
      color: 'red'
    }
  };
  const { dashboardType } = useSelector((state) => state.filterReducer);

  const [currentValue, setCurrentValue] = useState( 'Average Container'
  );

  useEffect(() => {
    setCurrentValue( 'Average Container'
    );
  }, [dashboardType]);

  const final =
    currentValue === 'Average Container'
      ? averageBin
      : averageLift;

  const avgOptions = [
    {
      label:
      translate('Average Container'),
      value: 'Average Container'
    },
    {
      label: translate('Average Lift'),
      value: 'Average Lift'
    }
  ];
  return (
    <BarChart
      title={translate('Avg')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('value', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={avgOptions}
      filterByType={true}
      name={name}
    />
  );
}
function AveragePlannedCollection({ name,translate }) {
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion',
      color: 'red'
    }
  };
  const {
    averagePlannedCollection,
   
  } = useSelector((state) => state.filterReducer);

  const [currentValue, setCurrentValue] = useState('Average Container');

  const final =
  averagePlannedCollection

  
  const avgOptions = [
    {
      label: translate('Active'),
      value: 'Active'
    },
    {
      label: translate('InActive'),
      value: 'InActive'
    }
  ];
  return (
    <BarChart
      title={translate('Average Planned Collection')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('VALUE', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={[]}
      filterByType={true}
      name={'selectedWorkplan'}

      filterType={'truckPerformance'}
    />
  );
}
function AverageActualCollection({ name,translate }) {
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion',
      color: 'red'
    }
  };
  const {
    averageActualCollection
  } = useSelector((state) => state.filterReducer);

  const [currentValue, setCurrentValue] = useState('Average Container');

  const final =
  averageActualCollection

  
  const avgOptions = [
    {
      label: translate('Active'),
      value: 'Active'
    },
    {
      label: translate('InActive'),
      value: 'InActive'
    }
  ];
  return (
    <BarChart
      title={translate('Average Actual Collection')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('VALUE', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={[]}
      filterByType={true}
      name={'selectedWorkplan'}
     
      filterType={'truckPerformance'}
    />
  );
}
function AverageNotCollection({ name,translate }) {
  const chartSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion',
      color: 'red'
    }
  };
  const {
    averageNotCollected
  } = useSelector((state) => state.filterReducer);

  const [currentValue, setCurrentValue] = useState('Average Container');

  const final =
  averageNotCollected

  
  const avgOptions = [
    {
      label: translate('Active'),
      value: 'Active'
    },
    {
      label: translate('InActive'),
      value: 'InActive'
    }
  ];
  return (
    <BarChart
      title={translate('Average Not Collected')}
      total="3489"
      filter="Last Week"
      chartConfig={chartSource.chart}
      data={_.chain(final).orderBy('VALUE', 'desc').value()}
      currentValue={translate(currentValue)}
      setCurrentValue={setCurrentValue}
      options={[]}
      filterByType={true}
      name={'selectedWorkplan'}
      filterType={'truckPerformance'}
    />
  );
}

function Dashboard() {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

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
    serialData,
    sizeData,
    capacityData,
    selectedCapacityOptions,
    selectBinPositionOptions,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectedVechile,
    group_by,
    vechilePerformance: {
      vechileBin,
      vechileLift,
      vechileWorkingDays,
      vechileWorkingHours
    },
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
      totalSerial,
      driverPerformance
    },
    binAverageFilter,
    liftAverageFilter,
    positionAverageFilter,
    sizeAverageFilter,
    colorAverageFilter,
    capacityAverageFilter,
    binCurrPerDay,
    liftCurrPerDay,
    positionCurrPerDay,
    sizeCurrPerDay,
    colorCurrPerDay,
    capacityCurrPerDay,
    dashboardType,
    totalResponse,
    notCollectedResponse,
    statusResponse,
    capacityResponse,
    collectedResponse,
    pickupReasonChart,
    pickupReason,
    containerCollectedOptions,
    containerStatusOptions,
    containerCapacityOptions,
    pickupOptions,
    containerWeightResponse,
    containerWeightOptions,
    plannedResponse,
    unPlannedResponse,
    weightResponse,
    totalContainersCount,
    entranceNetWeight,
    entranceGrossWeight,
    exitGrossWeight,
    exitNetWeight,
    netWeight,
    placesWeight,
    selectedVehicleWeight,
    totalPlanned,
    collected,
    notCollected,
    placeCollected,
    placeNotCollected,
    collectionReason,
    workplanMode,
    onGround,
    underGround
  } = useSelector((state) => state.filterReducer);
  const colors = [
    'rgba(248, 189, 25, 0.6)',
    'rgba(51, 204, 255, 0.6)',
    '#ffcccc',
    '#ccff66',
    'rgba(248, 189, 25, 0.6)',
    'rgba(51, 204, 255, 0.6)',
    '#ffcccc',
    '#ccff66'
  ];
  const placesSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      placesWeight &&
      placesWeight.map((el) => {
        return { ...el, color: '#49ccff' };
      }),
    average: null,
    current: null
  };
  const entranceNetWeightSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      entranceNetWeight &&
      entranceNetWeight.map((el) => {
        return { ...el, color: '#f8bd19' };
      }),
    average: null,
    current: null
  };
  const entranceGrossWeightSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      selectedVehicleWeight && selectedVehicleWeight.includes('Gross')
        ? entranceGrossWeight &&
          entranceGrossWeight.map((el) => {
            return { ...el, color: '#f8bd19' };
          })
        : entranceGrossWeight &&
          entranceGrossWeight.map((el) => {
            return { ...el, color: '#f8bd19' };
          }),
    average: null,
    current: null
  };

  const exitNetWeightSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      selectedVehicleWeight && selectedVehicleWeight.includes('Gross')
        ? exitGrossWeight &&
          exitGrossWeight.map((el) => {
            return { ...el, color: '#f8bd19' };
          })
        : exitNetWeight &&
          exitNetWeight.map((el) => {
            return { ...el, color: '#f8bd19' };
          }),

    average: null,
    current: null
  };
  const netWeightSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      netWeight &&
      netWeight.map((el) => {
        return { ...el, color: '#f8bd19' };
      }),
    average: null,
    current: null
  };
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
    data:
      liftData &&
      liftData.map((el) => {
        return { ...el, color: '#49ccff' };
      }),
    average: liftAverageFilter ?? null,
    current: liftCurrPerDay ?? null
  };
  const binSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      binData &&
      binData.map((el) => {
        return { ...el, color: '#f8bd19' };
      }),
    average: binAverageFilter ?? null,
    current: binCurrPerDay ?? null
  };
  const serialSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      serialData &&
      serialData.map((el) => {
        return { ...el, color: '#f8bd19' };
      }),
    average: null,
    current: null
  };
  const onGroundSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      onGround &&
      onGround.map((el) => {
        return { ...el, color: '#f8bd19' };
      }),
    average: null,
    current: null
  };
  const underGroundSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      underGround &&
      underGround.map((el) => {
        return { ...el, color: '#f8bd19' };
      }),
    average: null,
    current: null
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

    data: [
      {
        label: 'Bin Position',
        value:
          _.chain(positionData)
            .filter((item) => !_.isNil(item['value']))
            .map((item) => item['value'])
            .sum()
            .value() ?? 0,
        category: positionData.map((elem, index) => {
          return {
            ...elem,
            showLabel: '1',
            color: colors[index] ?? '#DDDDDD',
            category: elem?.category?.map((el) => {
              return { ...el, color: colors[index] ?? '#DDDDDD' };
            })
          };
        })
      }
    ],
    average: positionAverageFilter ?? null,
    current: positionCurrPerDay ?? null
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
    data: [
      {
        label: 'Bin Color',
        value:
          _.chain(colorData)
            .filter((item) => !_.isNil(item['value']))
            .map((item) => item['value'])
            .sum()
            .value() ?? 0,
        category: colorData.map((elem, index) => {
         
          return {
            ...elem,
            color: colors[index] ?? '#DDDDDD',
            showLabel: '1',
            category: elem?.category?.map((el) => {
              return { ...el, color: colors[index] ?? '#DDDDDD' };
            })
          };
        })
      }
    ],
    average: colorAverageFilter ?? null,
    current: colorCurrPerDay ?? null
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
    data: [
      {
        label: 'Bin Size',
        value:
          _.chain(sizeData)
            .filter((item) => !_.isNil(item['value']))
            .map((item) => item['value'])
            .sum()
            .value() ?? 0,
        category: sizeData.map((elem, index) => {
          return {
            ...elem,
            showLabel: '1',
            color: colors[index] ?? '#DDDDDD',
            category: elem?.category?.map((el) => {
              return { ...el, color: colors[index] ?? '#DDDDDD' };
            })
          };
        })
      }
    ],
    average: sizeAverageFilter ?? null,
    current: sizeCurrPerDay ?? null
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
    data: [
      {
        label: 'Bin Capacity',
        value:
          _.chain(capacityData)
            .filter((item) => !_.isNil(item['value']))
            .map((item) => item['value'])
            .sum()
            .value() ?? 0,
        category: capacityData.map((elem, index) => {
          return {
            ...elem,
            showLabel: '1',
            color: colors[index] ?? '#DDDDDD',
            category: elem?.category?.map((el) => {
              return { ...el, color: colors[index] ?? '#DDDDDD' };
            })
          };
        })
      }
    ],
    average: capacityAverageFilter ?? null,
    current: capacityCurrPerDay ?? null
  };

  const totalSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      totalResponse &&
      totalResponse.map((el) => {
        return { ...el, color: '#49ccff' };
      }),
    average: null,
    current: null
  };
  const statusSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data: statusResponse
      ? statusResponse.map((elem, index) => {
          console.log('elem', elem);
          return {
            ...elem,
            showLabel: '1',
            color: colors[index] ?? '#DDDDDD',
            category: elem?.CATEGORY?.map((el) => {
              return { ...el, color: colors[index] ?? '#DDDDDD' };
            })
          };
        })
      : [],

    average: null,
    current: null
  };
  const plannedSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      plannedResponse &&
      plannedResponse.map((el) => {
        return { ...el, color: '#49ccff' };
      }),

    average: null,
    current: null
  };
  const unPlannedSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      unPlannedResponse &&
      unPlannedResponse.map((el) => {
        return { ...el, color: '#49ccff' };
      }),

    average: null,
    current: null
  };
  const weightSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      weightResponse &&
      weightResponse.map((el) => {
        return { ...el, color: '#49ccff' };
      }),

    average: null,
    current: null
  };
  const collectedSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      collectedResponse &&
      collectedResponse.map((el) => {
        return { ...el, color: '#49ccff' };
      }),

    average: null,
    current: null
  };
  const notCollectedSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      notCollectedResponse &&
      notCollectedResponse.map((el) => {
        return { ...el, color: '#49ccff' };
      }),

    average: null,
    current: null
  };
  const containerCapacitySource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },

    data: capacityResponse
      ? capacityResponse.map((elem, index) => {
          console.log('elem', elem);
          return {
            ...elem,
            showLabel: '1',
            color: colors[index] ?? '#DDDDDD',
            category: elem?.CATEGORY?.map((el) => {
              return { ...el, color: colors[index] ?? '#DDDDDD' };
            })
          };
        })
      : [],
    average: null,
    current: null
  };
  const pickupReasonSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data: pickupReason
      ? pickupReason.map((elem, index) => {
          console.log('elem', elem);
          return {
            ...elem,
            showLabel: '1',
            color: colors[index] ?? '#DDDDDD',
            category: elem?.CATEGORY?.map((el) => {
              return { ...el, color: colors[index] ?? '#DDDDDD' };
            })
          };
        })
      : [],

    average: null,
    current: null
  };
  const containerWeightResponseSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion'
    },
    data:
      containerWeightResponse &&
      containerWeightResponse.map((el) => {
        return { ...el, color: '#49ccff' };
      }),
    average: null,
    current: null
  };
  

  const handleFilter = (value, name) => {
    dispatch(
      setFilter({
        name: name,
        value: value
      })
    );
  };
  const selectedFilterRange = isFlexible
    ? selectedRange?.name
      ? selectedRange?.name?.includes('Exact')
        ? ''
        : selectedRange?.name
      : ''
    : selectedDate?.name
    ? selectedDate?.name
    : '';

  const name = group_by?.name.toLowerCase().includes('vehicle')
    ? 'selectedVechile'
    : group_by?.name.toLowerCase().includes('city')
    ? 'selectedCity'
    : group_by?.name.toLowerCase().includes('region')
    ? 'selectedRegion'
    : group_by?.name.toLowerCase().includes('site')
    ? 'selectedSite':
    dashboardType === 'container' && workplanMode?
    "selectedWorkplan"
    : 'selectedZone';

  return (
    <div>
      <LayoutContainer>
        <Box
          sx={{
            paddingTop: '3rem'
          }}
        >
          <MapBox />
          {dashboardType === 'weightDisposal' ? (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
            >
              {/* Total Lifts */}
              <Grid item xs={6} md={3}>
                <CardOverview
                  title={translate('Places')}
                  total={
                    _.chain(placesWeight)
                      .filter((item) => !_.isNil(item['VALUE']))
                      .uniqBy('LABEL')
                      .map((item) => item['VALUE'])
                      .sum()
                      .value() ?? 0
                  }
                  filter={selectedFilterRange}
                  chartConfig={placesSource.chart}
                  data={placesSource.data}
                  options={placesWeight?.map((el) => ({
                    name: el['LABEL']
                  }))}
                  name={name}
                  handleFilter={handleFilter}
                  filterTitle={translate('Select Vehicle')}
                  currentFilterStateData={selectedVechile}
                  average={placesSource?.average}
                  current={placesSource?.current}
                  filterType={'weight'}
                />
              </Grid>

              {/* Total Bins */}
              <Grid item xs={6} md={3}>
                <CardOverview
                  title={translate('Entrance Weight')}
                  total={
                    _.chain(
                      selectedVehicleWeight &&
                        selectedVehicleWeight.includes('Gross')
                        ? entranceGrossWeight
                        : entranceNetWeight
                    )
                      .filter((item) => !_.isNil(item['VALUE']))
                      .map((item) => item['VALUE'])
                      .sum()
                      .value() ?? 0
                  }
                  filter={selectedFilterRange}
                  chartConfig={entranceGrossWeightSource.chart}
                  data={entranceGrossWeightSource?.data}
                  options={liftData?.map((el) => ({
                    name: el['LABEL']
                  }))}
                  name={name}
                  handleFilter={handleFilter}
                  filterTitle={translate('Select Vehicle')}
                  currentFilterStateData={selectedVechile}
                  average={entranceGrossWeightSource?.average}
                  current={entranceGrossWeightSource?.current}
                  filterType={'weight'}
                />
              </Grid>
              {/* Bin Position */}
              {
                <Grid item xs={6} md={3}>
                  <CardOverview
                    title={translate('Exit Weight')}
                    filter={selectedFilterRange}
                    data={exitNetWeightSource?.data}
                    chartConfig={exitNetWeightSource.chart}
                    name={name}
                    options={binPositionOptions}
                    total={
                      _.chain(
                        selectedVehicleWeight &&
                          selectedVehicleWeight.includes('Gross')
                          ? exitGrossWeight
                          : exitNetWeight
                      )
                        .filter((item) => !_.isNil(item['VALUE']))
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Position')}
                    currentFilterStateData={selectBinPositionOptions}
                    average={exitNetWeightSource?.average}
                    current={exitNetWeightSource?.current}
                    filterType={'weight'}
                  />
                </Grid>
              }
              <Grid item xs={6} md={3}>
                <CardOverview
                  title={translate('Total Net Weight')}
                  filter={selectedFilterRange}
                  data={netWeightSource?.data}
                  chartConfig={netWeightSource.chart}
                  name={name}
                  options={binPositionOptions}
                  total={
                    _.chain(netWeight)
                      .filter((item) => !_.isNil(item['VALUE']))
                      .map((item) => item['VALUE'])
                      .sum()
                      .value() ?? 0
                  }
                  handleFilter={handleFilter}
                  filterTitle={translate('Select Position')}
                  currentFilterStateData={selectBinPositionOptions}
                  average={netWeightSource?.average}
                  current={netWeightSource?.current}
                  filterType={'weight'}
                />
              </Grid>
            </Grid>
          ) : dashboardType === 'truck' ? (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
            >
              {/* Total Lifts */}
              {totalLifts && (
                <Grid item xs={6} md={2}>
                  <CardOverview
                    title={translate('Total Lifts')}
                    total={
                      _.chain(liftData)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .uniqBy('LABEL')
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    chartConfig={liftSource.chart}
                    data={liftSource.data}
                    options={liftData?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={name}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Vehicle')}
                    currentFilterStateData={selectedVechile}
                    average={liftSource?.average}
                    current={liftSource?.current}
                  />
                </Grid>
              )}

              {/* Total Bins */}
              {totalBins && (
                <Grid item xs={6} md={2}>
                  <CardOverview
                    title={translate('Total Bin')}
                    total={
                      _.chain(binData)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .uniqBy('LABEL')
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    chartConfig={binSource.chart}
                    data={binSource?.data}
                    options={liftData?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={name}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Vehicle')}
                    currentFilterStateData={selectedVechile}
                    average={binSource?.average}
                    current={binSource?.current}
                  />
                </Grid>
              )}
              {/* Bin Position */}
              {binPosition && (
                <Grid item xs={6} md={2}>
                  <CardOverview
                    title={translate('Bin Position')}
                    filter={selectedFilterRange}
                    data={positionSource?.data}
                    chartConfig={positionSource.chart}
                    name={'selectBinPositionOptions'}
                    options={binPositionOptions}
                    total={
                      _.chain(positionData)
                        .filter((item) => !_.isNil(item['value']))
                        .map((item) => item['value'])
                        .sum()
                        .value() ?? 0
                    }
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Position')}
                    currentFilterStateData={selectBinPositionOptions}
                    type={'multilevel'}
                    average={positionSource?.average}
                    current={positionSource?.current}
                  />
                </Grid>
              )}
              {/* Bin Size */}
              {binSize && (
                <Grid item xs={6} md={2}>
                  <CardOverview
                    title={translate('Bin Size')}
                    total={
                      _.chain(sizeData)
                        .filter((item) => !_.isNil(item['value']))
                        .map((item) => item['value'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    data={sizeSource?.data}
                    options={binSizeOptions}
                    chartConfig={sizeSource.chart}
                    name={'selectBinSizeOptions'}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Size')}
                    currentFilterStateData={selectBinSizeOptions}
                    type={'multilevel'}
                    average={sizeSource?.average}
                    current={sizeSource?.current}
                  />
                </Grid>
              )}
              {/* Bin Color */}
              {binColor && (
                <Grid item xs={6} md={2}>
                  <CardOverview
                    title={translate('Bin Color')}
                    total={
                      _.chain(colorData)
                        .filter((item) => !_.isNil(item['value']))
                        .map((item) => item['value'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    data={colorSource?.data}
                    options={binColorOptions}
                    chartConfig={colorSource.chart}
                    name={'selectBinColorOptions'}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Color')}
                    currentFilterStateData={selectBinColorOptions}
                    type={'multilevel'}
                    average={colorSource?.average}
                    current={colorSource?.current}
                  />
                </Grid>
              )}
              {/* Bin Capacity */}
              {binCapacity && (
                <Grid item xs={6} md={2}>
                  <CardOverview
                    title={translate('Bin Capacity')}
                    filter={selectedFilterRange}
                    data={capacitySource?.data}
                    options={capacityOptions}
                    chartConfig={capacitySource?.chart}
                    name={'selectedCapacityOptions'}
                    handleFilter={handleFilter}
                    total={
                      _.chain(capacityData)
                        .filter((item) => !_.isNil(item['value']))
                        .map((item) => item['value'])
                        .sum()
                        .value() ?? 0
                    }
                    filterTitle={translate('Select Capacity')}
                    currentFilterStateData={selectedCapacityOptions}
                    type={'multilevel'}
                    average={capacitySource?.average}
                    current={capacitySource?.current}
                  />
                </Grid>
              )}
            </Grid>
          ) : 
          dashboardType === 'input3' ? (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
            >
              {/* Total Lifts */}
              {totalLifts && (
                <Grid item xs={6} md={3}>
                  <CardOverview
                    title={translate('Total Lifts')}
                    total={
                      _.chain(liftData)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .uniqBy('LABEL')
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    chartConfig={liftSource.chart}
                    data={liftSource.data}
                    options={liftData?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={name}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Vehicle')}
                    currentFilterStateData={selectedVechile}
                    average={liftSource?.average}
                    current={liftSource?.current}
                  />
                </Grid>
              )}

              {/* Total Bins */}
              {totalBins && (
                <Grid item xs={6} md={3}>
                 
                  <CardOverview
                    title={translate('Total Containers')}
                    total={
                      _.chain(binData)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .uniqBy('LABEL')
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    chartConfig={binSource.chart}
                    data={binSource?.data}
                    options={liftData?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={name}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Vehicle')}
                    currentFilterStateData={selectedVechile}
                    average={binSource?.average}
                    current={binSource?.current}
                  />
                </Grid>
              )}
              {/* Serial lifts */}
              {totalSerial && (
                <Grid item xs={6} md={3}>
                  <CardOverview
                    title={translate('Serial Distribution')}
                    total={
                      _.chain(serialData)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    chartConfig={serialSource.chart}
                    data={serialSource.data}
                    options={serialData?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={'selectSerial'}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Serial')}
                    currentFilterStateData={[]}
                    average={serialSource?.average}
                    current={serialSource?.current}
                  />
                </Grid>
              )}

              {/* Bin Color */}
              {binColor && (
                <Grid item xs={6} md={3}>
                  <CardOverview
                    title={translate('Containers Color')}
                    total={
                      _.chain(colorData)
                        .filter((item) => !_.isNil(item['value']))
                        .map((item) => item['value'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    data={colorSource?.data}
                    options={binColorOptions}
                    chartConfig={colorSource.chart}
                    name={'selectBinColorOptions'}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Color')}
                    currentFilterStateData={selectBinColorOptions}
                    type={'multilevel'}
                    average={colorSource?.average}
                    current={colorSource?.current}
                  />
                </Grid>
              )}
            </Grid>
          ):
          dashboardType === 'input4' ? (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
            >
              {/* Total Lifts */}
              {totalLifts && (
                <Grid item xs={6} md={3}>
                  <CardOverview
                    title={translate('Total Lifts')}
                    total={
                      _.chain(binData)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .uniqBy('LABEL')
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    chartConfig={binSource.chart}
                    data={binSource.data}
                    options={binData?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={name}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Vehicle')}
                    currentFilterStateData={selectedVechile}
                    average={binSource?.average}
                    current={binSource?.current}
                  />
                </Grid>
              )}

            
              {/* Serial lifts */}
              {totalSerial && (
                <Grid item xs={6} md={3}>
                  <CardOverview
                    title={translate('Total On Ground')}
                    total={
                      _.chain(onGround)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    chartConfig={onGroundSource.chart}
                    data={onGroundSource.data}
                    options={onGround?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={name}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Vehicle')}
                    currentFilterStateData={selectedVechile}
                    average={onGroundSource?.average}
                    current={onGroundSource?.current}
                  />
                </Grid>
              )}
               {totalSerial && (
                <Grid item xs={6} md={3}>
                  <CardOverview
                    title={translate('Total Under Ground')}
                    total={
                      _.chain(underGround)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .map((item) => item['VALUE'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    chartConfig={underGroundSource.chart}
                    data={underGroundSource.data}
                    options={underGround?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={name}
                    handleFilter={handleFilter}
                    filterTitle={name}
                    currentFilterStateData={[]}
                    average={underGroundSource?.average}
                    current={underGroundSource?.current}
                  />
                </Grid>
              )}

              {/* Bin Color */}
              <Grid item xs={6} md={3}>
                  <CardOverview
                    title={translate('Containers Color')}
                    total={
                      _.chain(colorData)
                        .filter((item) => !_.isNil(item['value']))
                        .map((item) => item['value'])
                        .sum()
                        .value() ?? 0
                    }
                    filter={selectedFilterRange}
                    data={colorSource?.data}
                    options={binColorOptions}
                    chartConfig={colorSource.chart}
                    name={'selectBinColorOptions'}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Color')}
                    currentFilterStateData={selectBinColorOptions}
                    type={'multilevel'}
                    average={colorSource?.average}
                    current={colorSource?.current}
                  />
                </Grid>
            
            </Grid>
          ) :
          workplanMode ?
          ( <Grid
            container
            spacing={2}
            sx={{
              padding: '2rem 0'
            }}
            
          >
            <WorkplanChart />
            </Grid>

          )
:
          (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
              
            >
              {/* Total Lifts */}
              {totalResponse && (
                <Grid item xs={6} md={2}>
                  <CardOverview
                    title={translate('Total Container')}
                    total={totalContainersCount}
                    filter={null}
                    chartConfig={totalSource.chart}
                    data={totalSource.data}
                    options={totalResponse?.map((el) => ({
                      name: el['LABEL']
                    }))}
                    name={name}
                    handleFilter={handleFilter}
                    filterTitle={translate('Select Vehicle')}
                    currentFilterStateData={selectedVechile}
                    average={totalSource?.average}
                    current={totalSource?.current}
                    filterType={'totalContainer'}
                  />
                </Grid>
              )}
              <Grid item xs={6} md={2}>
                <CardOverview
                  title={translate('Total Collected')}
                  total={
                    _.chain(collectedResponse)
                      .filter((item) => !_.isNil(item['VALUE']))
                      .map((item) => item['VALUE'])
                      .sum()
                      .value() ?? 0
                  }
                  filter={null}
                  chartConfig={collectedSource.chart}
                  data={collectedSource.data}
                  options={[]}
                  name={name}
                  handleFilter={handleFilter}
                  filterTitle={translate('Select Type')}
                  currentFilterStateData={selectedVechile}
                  average={collectedSource?.average}
                  current={collectedSource?.current}
                  filterType={'collected'}
                />
              </Grid>
              <Grid item xs={6} md={2}>
                <CardOverview
                  title={translate('Total Not Collected')}
                  total={
                    _.chain(notCollectedResponse)
                      .filter(
                        (item) =>
                          !_.isNil(
                            item['VALUE'] && item['LABEL'] === 'COLLECTED'
                          )
                      )
                      .map((item) => item['VALUE'])
                      .sum()
                      .value() ?? 0
                  }
                  chartConfig={notCollectedSource.chart}
                  data={notCollectedSource.data}
                  options={[]}
                  name={name}
                  handleFilter={handleFilter}
                  filterTitle={translate('Select Type')}
                  currentFilterStateData={selectedVechile}
                  average={notCollectedSource?.average}
                  current={notCollectedSource?.current}
                  filterType={'collected'}
                />
              </Grid>
              <Grid item xs={6} md={2}>
                <CardOverview
                  title={translate('Collected planned')}
                  total={
                    _.chain(plannedResponse)
                      .filter((item) => !_.isNil(item['VALUE']))
                      .map((item) => item['VALUE'])
                      .sum()
                      .value() ?? 0
                  }
                  chartConfig={plannedSource.chart}
                  data={plannedSource.data}
                  options={[]}
                  name={name}
                  filter={null}
                  handleFilter={handleFilter}
                  filterTitle={translate('Select Type')}
                  currentFilterStateData={selectedVechile}
                  average={plannedSource?.average}
                  current={plannedSource?.current}
                  filterType={'collected'}

                />
              </Grid>
              <Grid item xs={6} md={2}>
                <CardOverview
                  title={translate('Collected Unplanned')}
                  total={
                    _.chain(unPlannedResponse)
                      .filter(
                        (item) =>
                          !_.isNil(
                            item['VALUE'] && item['LABEL'] === 'COLLECTED'
                          )
                      )
                      .map((item) => item['VALUE'])
                      .sum()
                      .value() ?? 0
                  }
                  chartConfig={unPlannedSource.chart}
                  data={unPlannedSource.data}
                  options={[]}
                  name={name}
                  handleFilter={handleFilter}
                  filterTitle={translate('Select Type')}
                  currentFilterStateData={selectedVechile}
                  average={unPlannedSource?.average}
                  current={unPlannedSource?.current}
                  filterType={'collected'}
                />
              </Grid>
              <Grid item xs={6} md={2}>
                {console.log(
                  'summm',
                  _.chain(weightResponse)
                    .filter((item) => !_.isNil(item['VALUE']))
                    .map((item) => item['VALUE'])
                    .sum()
                    .value()
                )}
                <CardOverview
                  title={translate('Weight Collected') + ' (KG)'}
                  total={
                    Math.ceil(
                      _.chain(weightResponse)
                        .filter((item) => !_.isNil(item['VALUE']))
                        .map((item) => item['VALUE'])
                        .sum()
                        .value()
                    ) ?? 0
                  }
                  chartConfig={weightSource.chart}
                  data={weightSource.data}
                  options={[]}
                  name={name}
                  handleFilter={handleFilter}
                  filterTitle={translate('Select Type')}
                  currentFilterStateData={selectedVechile}
                  average={weightSource?.average}
                  current={weightSource?.current}
                  filterType={'collected'}
                />
              </Grid>
            </Grid>
          )}
          {dashboardType === 'truck' ? (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
            >
              {console.log('averageBin',averageBin,'averageLift',averageLift)}
              {/* Average */}
              {average && (
                <Grid item xs={6} md={4}>
                  <AverageChart
                    averageBin={averageBin}
                    averageLift={averageLift}
                    name={name}
                    translate={translate}
                  />
                </Grid>
              )}
              {/* Total Vehicle */}
              {totalVechile && (
                <Grid item xs={6} md={4}>
                  <TotalChart liftData={liftData} name={name} 
                    translate={translate}
                    />
                </Grid>
              )}
              {/* Vehicle Performance */}
              {vechilePerformance && (
                <Grid item xs={6} md={4}>
                  <VechileChart
                    vechileBin={vechileBin}
                    vechileLift={vechileLift}
                    vechileWorkingDays={vechileWorkingDays}
                    vechileWorkingHours={vechileWorkingHours}
                    name={name}
                    translate={translate}

                  />
                </Grid>
              )}
            </Grid>
          ) : 
          dashboardType === 'input4' ? (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
            >
              {/* Average */}
              {average && (
                <Grid item xs={6} md={4}>
                  <AverageInput4Chart
                    averageBin={averageBin}
                    averageLift={averageLift}
                    name={name}
                    translate={translate}

                  />
                </Grid>
              )}
              {/* Total Vehicle */}
              {totalVechile && (
                <Grid item xs={6} md={4}>
                  <TotalInput4Chart name={name} 
                  onGround={onGround} underGround={underGround}
                  translate={translate}

                  />
                </Grid>
              )}
              {/* Vehicle Performance */}
              {vechilePerformance && (
                <Grid item xs={6} md={4}>
                  <VechileChart
                    vechileBin={vechileBin}
                    vechileLift={vechileLift}
                    vechileWorkingDays={vechileWorkingDays}
                    vechileWorkingHours={vechileWorkingHours}
                    name={name}
                    translate={translate}

                  />
                </Grid>
              )}
            </Grid>
          ):
          dashboardType === 'input3' ? (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
            >
              {/* Average */}
              {average && (
                <Grid item xs={6} md={4}>
                  <AverageChart
                    averageBin={averageBin}
                    averageLift={averageLift}
                    name={name}
                    translate={translate}

                  />
                </Grid>
              )}
              {/* Total Vehicle */}
              {totalVechile && (
                <Grid item xs={6} md={4}>
                  <TotalChart liftData={liftData} name={name}
                    translate={translate}
                    />
                </Grid>
              )}
              {/* Vehicle Performance */}
              {vechilePerformance && (
                <Grid item xs={6} md={4}>
                  <VechileChart
                    vechileBin={vechileBin}
                    vechileLift={vechileLift}
                    vechileWorkingDays={vechileWorkingDays}
                    vechileWorkingHours={vechileWorkingHours}
                    name={name}
                    translate={translate}

                  />
                </Grid>
              )}
            </Grid>
          ) : dashboardType === 'weightDisposal' ? (
            <></>
          ) 
         : dashboardType === 'container' && workplanMode ? (
          <Grid
          container
          spacing={2}
          sx={{
            padding: '2rem 0'
          }}
        >
          { (
            <Grid item xs={6} md={4}>
              <AveragePlannedCollection name={name}
                    translate={translate}
               />
            </Grid>
          )}
          {/* Total Vehicle */}
          { (
            <Grid item xs={6} md={4}>
              <AverageActualCollection name={name}
                    translate={translate}
               />
            </Grid>
          )}
          {/* Vehicle Performance */}
          { (
            <Grid item xs={6} md={4}>
              <AverageNotCollection name={name}
                    translate={translate}
               />
            </Grid>
          )}
        </Grid>
          ) 
          
          : (
            <Grid
              container
              spacing={2}
              sx={{
                padding: '2rem 0'
              }}
            >
              {average && (
                <Grid item xs={6} md={4}>
                  <ContainerAverageCollectedChart name={name}
                    translate={translate}
                   />
                </Grid>
              )}
              {/* Total Vehicle */}
              {driverPerformance && (
                <Grid item xs={6} md={4}>
                  <ContainerDriverCollectedChart name={name}
                    translate={translate}
                   />
                </Grid>
              )}
              {/* Vehicle Performance */}
              {vechilePerformance && (
                <Grid item xs={6} md={4}>
                  <ContainerVehicleCollectedChart name={name}
                    translate={translate}
                   />
                </Grid>
              )}
            </Grid>
          )}
        </Box>
      </LayoutContainer>
    </div>
  );
}

export default (Dashboard);
