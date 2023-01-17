


import DoughnutChart from './DoughnutChart';
import MultilevelPieChart from './MultilevelChart';

// Resolves charts dependancy



export default function CardOverview(props) {
  const { type = "doughnut" } = props
  return (
    type === 'doughnut' ?
      <DoughnutChart {...props} />
      :
      <MultilevelPieChart {...props} />
  );
}
