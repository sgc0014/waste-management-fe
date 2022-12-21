import React, { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import _ from 'lodash';
import LayoutContainer from '../../Containers/NewLayout1';
import MapBox from './components/MapBox';
import CardOverview from '../../Components/ChartOverview';
import Average from './components/Average';
import TotalVehicle from './components/TotalVehicle';
import VehiclePerformance from './components/VehiclePerformance';
import { useDispatch, useSelector } from 'react-redux';
import { filterStart, setFilter } from '../../Redux/Action/filterAction';
import { Box } from '@mui/material';

function AverageChart(props) {
  const [currentValue, setCurrentValue] = useState('Average Bin');

  const { averageBinSource, averageLiftSource } = props;

  const final =
    currentValue === 'Average Bin' ? averageBinSource : averageLiftSource;

  return (
    <Average
      title="Avg"
      total="3489"
      filter="Last Week"
      chartConfig={final.chart}
      data={_.chain(final.data).orderBy('value', 'desc').value()}
      currentValue={currentValue}
      setCurrentValue={setCurrentValue}
      options={['Average Bin', 'Average Lift']}
    />
  );
}

function Dashboard() {
  const dispatch = useDispatch();
  const {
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

    averageData: { averageBin, averageLift }
  } = useSelector((state) => state.filterReducer);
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
    data: liftData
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
    data: binData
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
    data: positionData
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
    data: colorData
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
    data: sizeData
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
    data: capacityData
  };
  const dataSource = {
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
        label: 'Ice Cream Sandwich',
        value: '1000'
      },
      {
        label: 'Jelly Bean',
        value: '5300'
      },
      {
        label: 'Kitkat',
        value: '10500'
      },
      {
        label: 'Lollipop',
        value: '18900'
      },
      {
        label: 'Marshmallow',
        value: '17904'
      }
    ]
  };

  const averageBinSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion'
    },
    data: averageBin
  };
  const averageLiftSource = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion'
    },
    data: averageLift
  };
  const dataSource1 = {
    chart: {
      showLabels: '0',
      alignCaptionWithCanvas: '0',
      theme: 'fusion'
    },
    data: [
      {
        label: 'Bakersfield Central',
        value: '880000'
      },
      {
        label: 'Garden Groove harbour',
        value: '730000'
      },
      {
        label: 'Los Angeles Topanga',
        value: '590000'
      },
      {
        label: 'Compton-Rancho Dom',
        value: '520000'
      },
      {
        label: 'Daly City Serramonte',
        value: '330000'
      }
    ]
  };

  useEffect(() => {
    if (vechiles.length) {
      dispatch(filterStart());
    }
  }, [vechiles]);

  const handleFilter = (value, name) => {
    dispatch(
      setFilter({
        name: name,
        value: value
      })
    );
  };

  return (
    <div>
      <LayoutContainer>
        <Box
          sx={{
            paddingTop: '3rem'
          }}
        >
          <MapBox />

          <Grid
            container
            spacing={2}
            sx={{
              padding: '2rem 0'
            }}
          >
            {/* Total Lifts */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Total Lifts"
                total={
                  _.chain(liftData)
                    .filter((item) => !_.isNil(item['VALUE']))
                    .map((item) => item['VALUE'])
                    .sum()
                    .value() ?? 0
                }
                filter={selectedRange?.name}
                chartConfig={liftSource.chart}
                data={liftSource.data}
                options={liftData?.map((el) => ({
                  name: el['LABEL']
                }))}
                name={'selectedVechile'}
                handleFilter={handleFilter}
                filterTitle={'Select Vechile'}
                currentFilterStateData={selectedVechile}
              />
            </Grid>
            {/* Total Bins */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Total Bin"
                total={
                  _.chain(binData)
                    .filter((item) => !_.isNil(item['VALUE']))
                    .map((item) => item['VALUE'])
                    .sum()
                    .value() ?? 0
                }
                filter={selectedRange?.name}
                chartConfig={binSource.chart}
                data={binSource?.data}
                options={liftData?.map((el) => ({
                  name: el['LABEL']
                }))}
                name={'selectedVechile'}
                handleFilter={handleFilter}
                filterTitle={'Select Vechile'}
                currentFilterStateData={selectedVechile}
              />
            </Grid>
            {/* Bin Position */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Bin Position"
                filter={selectedRange?.name}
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
                filterTitle={'Select Position'}
                currentFilterStateData={selectBinPositionOptions}
              />
            </Grid>
            {/* Bin Size */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Bin Size"
                total={
                  _.chain(sizeData)
                    .filter((item) => !_.isNil(item['value']))
                    .map((item) => item['value'])
                    .sum()
                    .value() ?? 0
                }
                filter={selectedRange?.name}
                data={sizeSource?.data}
                options={binSizeOptions}
                chartConfig={sizeSource.chart}
                name={'selectBinSizeOptions'}
                handleFilter={handleFilter}
                filterTitle={'Select Size'}
                currentFilterStateData={selectBinSizeOptions}
              />
            </Grid>
            {/* Bin Color */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Bin Color"
                total={
                  _.chain(colorData)
                    .filter((item) => !_.isNil(item['value']))
                    .map((item) => item['value'])
                    .sum()
                    .value() ?? 0
                }
                filter={selectedRange?.name}
                data={colorSource?.data}
                options={binColorOptions}
                chartConfig={colorSource.chart}
                name={'selectBinColorOptions'}
                handleFilter={handleFilter}
                filterTitle={'Select Color'}
                currentFilterStateData={selectBinColorOptions}
              />
            </Grid>
            {/* Bin Capacity */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Bin Capacity"
                filter={selectedRange?.name}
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
                filterTitle={'Select Capacity'}
                currentFilterStateData={selectedCapacityOptions}
              />
            </Grid>
          </Grid>
          <Grid
            container
            spacing={2}
            sx={{
              padding: '2rem 0'
            }}
          >
            {/* Average */}
            <Grid item xs={6} md={4}>
              <AverageChart
                averageBinSource={averageBinSource}
                averageLiftSource={averageLiftSource}
              />
            </Grid>
            {/* Total Vehicle */}
            <Grid item xs={6} md={4}>
              <TotalVehicle
                title="Total Vehicle"
                chartConfig={liftSource.chart}
                data={_.chain(liftSource.data).orderBy('VALUE', 'desc').value()}
              />
            </Grid>
            {/* Vehicle Performance */}
            <Grid item xs={6} md={4}>
              <VehiclePerformance
                title="Vehicle Performance"
                chartConfig={dataSource1.chart}
                data={dataSource1.data}
              />
            </Grid>
          </Grid>
        </Box>
      </LayoutContainer>
    </div>
  );
}

export default Dashboard;
