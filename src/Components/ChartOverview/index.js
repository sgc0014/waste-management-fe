

import FusionCharts from 'fusioncharts/core';
import Multilevelpie from 'fusioncharts/viz/multilevelpie';

import FusionTheme from 'fusioncharts/themes/fusioncharts.theme.fusion';
import ReactFC from 'react-fusioncharts';
import MultilevelPieChart from './MultilevelChart';
import DoughnutChart from './DoughnutChart';

// Resolves charts dependancy
ReactFC.fcRoot(FusionCharts, Multilevelpie, FusionTheme);



export default function CardOverview(props) {
  const { type = "doughnut" } = props

  return (
    type === 'doughnut' ?
      <DoughnutChart {...props} />
      :
      <MultilevelPieChart {...props} />
  );
}
