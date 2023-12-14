import { useSelector } from "react-redux";
import DoughnutChart from "../DoughnutChart";
import MultilevelPieChart from "../MultilevelChart";
import moment from "moment";

// Resolves charts dependancy

export default function ContainerChart(props) {
  const { type = "doughnut" } = props;
  const {
    dashboardType,
    dateMode,
    selectedDate: { dateFrom, dateTo },
  } = useSelector((state) => state.filterReducer);

  const getDateRange = () => {
    const diff =
      moment(dateTo).diff(moment(dateFrom), "days") <= 30
        ? moment(dateTo).diff(moment(dateFrom), "days")
        : 30;
    let arr = [
      {
        LABEL: moment(dateFrom).format("YYYY-MM-DD"),
        VALUE: 1,
        color: "#49ccff",
      },
    ];
    for (let index = 1; index < diff; index++) {
      arr.push({
        LABEL: moment(arr.length === 1 ? dateFrom : arr[arr.length - 1].LABEL)
          .add(1, "days")
          .format("YYYY-MM-DD"),
        VALUE: 1,
        color: "#49ccff",
      });
    }
    arr.push({
      LABEL: moment(dateTo).format("YYYY-MM-DD"),
      VALUE: 1,
      color: "#49ccff",
    });
    return arr;
  };
  const dateRange = dateMode && getDateRange();
  return dashboardType === "truck" || "input3" ? (
    type === "doughnut" ? (
      <DoughnutChart {...props} />
    ) : (
      <MultilevelPieChart {...props} />
    )
  ) : dateMode && dateFrom !== dateTo ? (
    <DoughnutChart
      {...props}
      total={""}
      data={dateRange}
      specialDateMode={true}
      name={"dateFrom"}
    />
  ) : type === "doughnut" ? (
    <DoughnutChart {...props} />
  ) : (
    <MultilevelPieChart {...props} />
  );
}
