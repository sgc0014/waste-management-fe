import TimeSeries from "fusioncharts/viz/timeseries";
import FusionCharts from 'fusioncharts/core';
import ReactFC from 'react-fusioncharts';
import FusionTheme from 'fusioncharts/themes/fusioncharts.theme.fusion';

import { useSelector } from "react-redux";
import { useEffect } from "react";


// Resolves charts dependancy
// charts(FusionCharts);
ReactFC.fcRoot(FusionCharts, TimeSeries, FusionTheme);




export const ContainerDetailsChart = () => {
  const { graphData } = useSelector(state => state.mapReducer)

  const finalValue = graphData && !!graphData.length ? graphData.map(el => ({ label: el?.LABEL, value: el?.VALUE })) : []
  const dataSource = {
    chart: {
      
      theme: 'fusion',
      caption: '',
      subCaption: '',
      captionFont: 'Roboto',
      captionFontSize: '14',
      captionFontColor: '#666666',
      subCaptionFont: 'Roboto',
      subCaptionFontSize: '10',
      subCaptionFontColor: '#666666',
      bgColor: '#ffffff',
      baseFont: 'Roboto',
      baseFontSize: '12',
      baseFontColor: '#666666',
      showBorder: '0',
      showCanvasBorder: '0',
      showAlternateHGridColor: '0',
      numDivLines: '4',
      xAxisLineColor: '#dcdcdc',
      yAxisLineColor: '#dcdcdc',
      yAxisValueDecimals: '2',
      rotateLabels: '1',
      labelDisplay: 'auto',
      slantLabels: '0',
      showValues: '0',
      paletteColors: '#F86181',
      plotHighlightFillAlpha: '10',
      showToolTip: '1',
      toolTipColor: '#ffffff',
      toolTipBorderThickness: '0',
      toolTipBgColor: '#000000',
      toolTipBgAlpha: '80',
      toolTipPadding: '10',
      toolTipBorderRadius: '3',

      yAxisValueFont: 'Roboto',
      yAxisValueFontSize: '10',
      yAxisValueFontColor: '#666666',
      xAxisLabelFont: 'Roboto',
      xAxisLabelFontSize: '10',
      xAxisLabelFontColor: '#666666',
      yAxisLabelFont: 'Roboto',
      yAxisLabelFontSize: '10',
      yAxisLabelFontColor: '#666666',
      crosslineColor: '#aaaaaa',
      crosslineAlpha: '60',
      crosslineThickness: '1',
      drawCrossLineOnTop: '0',
      canvasLeftMargin: '50',
      canvasRightMargin: '50',
      canvasTopMargin: '30',
      canvasBottomMargin: '30',
    },
    data: [["01-Feb-11", 8866], ["02-Feb-11", 2174]] ?? [],
  };
  console.log('graphData', finalValue)
  return (
    <>
      {finalValue &&
        <div key={finalValue && finalValue.length}>

          <ReactFC
            type="timeseries"
            width="360"
            height="100%"
            dataFormat="JSON"
            dataSource={dataSource}
          />
        </div>
      }

      {/* <ReactFusioncharts
        type="line"
        width="360"
        height="100%"
        dataFormat="JSON"
        dataSource={dataSource && dataSource}
      /> */}
    </>
  );
};
