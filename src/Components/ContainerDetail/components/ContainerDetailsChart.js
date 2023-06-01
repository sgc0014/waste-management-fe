import FusionCharts from "fusioncharts";
import TimeSeries from "fusioncharts/fusioncharts.timeseries";
import ReactFC from "react-fusioncharts";

import charts from "fusioncharts/fusioncharts.charts";
import ReactFusioncharts from "react-fusioncharts";
import { useSelector } from "react-redux";
import { useEffect } from "react";

// Resolves charts dependancy
charts(FusionCharts);
ReactFC.fcRoot(FusionCharts, TimeSeries);




export const ContainerDetailsChart = () => {
const {graphData} = useSelector(state=>state.mapReducer)
const dataSource = {
    chart: {


    theme: 'fusion',
    caption: 'Time Series Chart',
    subCaption: 'Data Analysis',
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

    paletteColors:'#F86181',
 

    plotHighlightFillAlpha: '10',
    showToolTip: '1',
    toolTipColor: '#ffffff',
    toolTipBorderThickness: '0',
    toolTipBgColor: '#000000',
    toolTipBgAlpha: '80',
    toolTipPadding: '10',
    toolTipBorderRadius: '3',
    legendBgColor: '#f5f5f5',
    legendBorderColor: '#cccccc',
    legendBorderThickness: '1',
    legendShadow: '0',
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
    data: graphData ? graphData : [],
  };
console.log(graphData)
  return (
    <>
   
        <ReactFusioncharts
          type="line"
          width="100%"
          height="100%"
          dataFormat="JSON"
          dataSource={dataSource && dataSource}
        />
    </>
  );
};
