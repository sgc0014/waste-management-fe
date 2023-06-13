import { useSelector } from "react-redux";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import React from 'react';


export const ContainerDetailsChart = () => {
  const {  selectedTruckWeightDetail, truckWeightLoading, selectedTruckWeight } = useSelector((state) => state.mapReducer);


  const finalValue =
    selectedTruckWeightDetail && !!selectedTruckWeightDetail.length
      ? selectedTruckWeightDetail.map((el) => ({ label: el?.WEIGHT_DATA_TIME, value: el?.WEIGHT_DATA_NET }))
      : [];


  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer  width="100%" height="100%">
        <AreaChart
          width={730}
          height={250}
          data={finalValue}
          margin={{ top: 10, right: 30, left: -25, bottom: 0 }}
          style={{ paddingTop: '5px', borderRadius: "5px"}}
        >
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f86181" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#f86181" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="label" tick={{ fontSize: 10 }} />
          <YAxis tick={{ fontSize: 10 }} />
          <CartesianGrid strokeDasharray="3 3" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#f86181"
            fillOpacity={1}
            fill="url(#colorUv)"
         
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
