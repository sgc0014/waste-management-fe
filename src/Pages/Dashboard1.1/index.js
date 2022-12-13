import React, { useEffect } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import _ from 'lodash'
import LayoutContainer from '../../Containers/NewLayout1';
import MapBox from './components/MapBox';
import CardOverview from '../../Components/ChartOverview';
import Average from './components/Average';
import TotalVehicle from './components/TotalVehicle';
import VehiclePerformance from './components/VehiclePerformance';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBinDataCount, setFilter } from '../../Redux/Action/filterAction';
import { Box } from '@mui/material';

function Dashboard() {
  const dispatch = useDispatch()
  const { selectedRange, capacityOptions, binColorOptions, binSizeOptions, binPosition, positionData, colorData, binData, liftData, sizeData, capacityData } = useSelector((state) => state.filterReducer);



  const liftSource = {
    chart: {
      showLabels: '0',
      showLegend: '0',
      showPercentValues: '1',
      aligncaptionwithcanvas: '0',
      captionpadding: '0',
      decimals: '1',
      theme: 'fusion',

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
    dispatch(fetchBinDataCount())
  }, [])

  const handleFilter = (value, name) => {
    dispatch(setFilter({
      name: name,
      value: value
    }))
  }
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
              {console.log('liftData', liftData)}
              <CardOverview
                title="Total Lifts"
                total={_.sumBy(liftData, 'value')}
                filter={selectedRange?.name}
                chartConfig={liftSource.chart}
                data={liftSource.data}

              />
            </Grid>
            {/* Total Bins */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Total Bin"
                total={_.sumBy(binData, 'value')}
                filter={selectedRange?.name}
                chartConfig={binSource.chart}

                data={binSource?.data}
              />
            </Grid>
            {/* Bin Position */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Bin Position"
                total="3489"
                filter={selectedRange?.name}
                data={positionSource?.data}
                chartConfig={positionSource.chart}
                name={'selectBinPosition'}
                options={binPosition}
                handleFilter={handleFilter}

              />
            </Grid>
            {/* Bin Size */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Bin Size"
                total="3489"
                filter={selectedRange?.name}
                data={dataSource}
                options={binSizeOptions}
                chartConfig={dataSource.chart}
                name={'selectBinSizeOptions'}
                handleFilter={handleFilter}

              />
            </Grid>
            {/* Bin Color */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Bin Color"
                total="3489"
                filter={selectedRange?.name}
                data={colorSource?.data}
                options={binColorOptions}
                chartConfig={colorSource.chart}
                name={'selectBinColorOptions'}
                handleFilter={handleFilter}

              />
            </Grid>
            {/* Bin Capacity */}
            <Grid item xs={6} md={2}>
              <CardOverview
                title="Bin Capacity"
                total="3489"
                filter={selectedRange?.name}
                data={dataSource}
                options={capacityOptions}
                chartConfig={dataSource.chart}
                name={'selectedCapacityOptions'}
                handleFilter={handleFilter}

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
                  total="3489"
                  filter="Last Week"
                  chartConfig={dataSource.chart}
                  data={dataSource.data}
                />
              </Grid>
              {/* Total Bins */}
              <Grid item xs={6} md={2}>
                <CardOverview
                  title="Total Bin"
                  total="3489"
                  filter="Last Week"
                  chartConfig={dataSource.chart}
                  data={dataSource.data}
                />
              </Grid>
              {/* Bin Position */}
              <Grid item xs={6} md={2}>
                <CardOverview
                  title="Bin Position"
                  total="3489"
                  filter="Last Week"
                  chartConfig={dataSource.chart}
                  data={dataSource.data}
                />
              </Grid>
              {/* Bin Size */}
              <Grid item xs={6} md={2}>
                <CardOverview
                  title="Bin Size"
                  total="3489"
                  filter="Last Week"
                  chartConfig={dataSource.chart}
                  data={dataSource.data}
                />
              </Grid>
              {/* Bin Color */}
              <Grid item xs={6} md={2}>
                <CardOverview
                  title="Bin Color"
                  total="3489"
                  filter="Last Week"
                  chartConfig={dataSource.chart}
                  data={dataSource.data}
                />
              </Grid>
              {/* Bin Capacity */}
              <Grid item xs={6} md={2}>
                <CardOverview
                  title="Bin Capacity"
                  total="3489"
                  filter="Last Week"
                  chartConfig={dataSource.chart}
                  data={dataSource.data}
                />
              </Grid>
            </Grid>
            {/* Total Vehicle */}
            <Grid item xs={6} md={4}>
              <TotalVehicle title="Total Vehicle" data={liftSource} />
            </Grid>
            {/* Vehicle Performance */}
            <Grid item xs={6} md={4}>
              <VehiclePerformance
                title="Vehicle Performance"
                data={dataSource1}
              />
            </Grid>
          </Grid>
        </Box>
      </LayoutContainer>
    </div>
  );
}

export default Dashboard;
