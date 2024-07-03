import CardOverview from "@/Components/ChartOverview";
import { translate } from "@/helpers/common";
import { Grid } from "@mui/material";
import _ from "lodash";
import React from "react";
import { useSelector } from "react-redux";

function WorkplanChart() {
  const {
    totalPlanned,
    collected,
    notCollected,
    placeCollected,
    placeNotCollected,
    collectionReason,
  } = useSelector((state) => state.filterReducer);

  const totalPlannedSource = {
    chart: {
      showLabels: "0",
      showLegend: "0",
      showPercentValues: "1",
      aligncaptionwithcanvas: "0",
      captionpadding: "0",
      decimals: "1",
      theme: "fusion",
    },
    data:
      totalPlanned &&
      totalPlanned.map((el) => {
        return { ...el, color: "#49ccff" };
      }),
    average: null,
    current: null,
  };
  const collectedSource = {
    chart: {
      showLabels: "0",
      showLegend: "0",
      showPercentValues: "1",
      aligncaptionwithcanvas: "0",
      captionpadding: "0",
      decimals: "1",
      theme: "fusion",
    },
    data:
      collected &&
      collected.map((el) => {
        return { ...el, color: "#49ccff" };
      }),
    average: null,
    current: null,
  };
  const notCollectedSource = {
    chart: {
      showLabels: "0",
      showLegend: "0",
      showPercentValues: "1",
      aligncaptionwithcanvas: "0",
      captionpadding: "0",
      decimals: "1",
      theme: "fusion",
    },
    data:
      notCollected &&
      notCollected.map((el) => {
        return { ...el, color: "#49ccff" };
      }),
    average: null,
    current: null,
  };
  const placeCollectedSource = {
    chart: {
      showLabels: "0",
      showLegend: "0",
      showPercentValues: "1",
      aligncaptionwithcanvas: "0",
      captionpadding: "0",
      decimals: "1",
      theme: "fusion",
    },
    data:
      placeCollected &&
      placeCollected.map((el) => {
        return { ...el, color: "#49ccff" };
      }),
    average: null,
    current: null,
  };
  const placeNotCollectedSource = {
    chart: {
      showLabels: "0",
      showLegend: "0",
      showPercentValues: "1",
      aligncaptionwithcanvas: "0",
      captionpadding: "0",
      decimals: "1",
      theme: "fusion",
    },
    data:
      placeNotCollected &&
      placeNotCollected.map((el) => {
        return { ...el, color: "#49ccff" };
      }),
    average: null,
    current: null,
  };
  const collectionReasonSource = {
    chart: {
      showLabels: "0",
      showLegend: "0",
      showPercentValues: "1",
      aligncaptionwithcanvas: "0",
      captionpadding: "0",
      decimals: "1",
      theme: "fusion",
    },
    data:
      collectionReason &&
      collectionReason.map((el) => {
        return { ...el, color: "#49ccff" };
      }),
    average: null,
    current: null,
  };
  return (
    <>
      {totalPlanned && (
        <Grid item xs={6} md={2}>
          <CardOverview
            title={translate("Total Planned")}
            total={
              _.chain(totalPlanned)
                .filter((item) => !_.isNil(item["VALUE"]))
                .uniqBy("LABEL")
                .map((item) => item["VALUE"])
                .sum()
                .value() ?? 0
            }
            filter={null}
            chartConfig={totalPlannedSource.chart}
            data={totalPlannedSource.data}
            options={totalPlanned?.map((el) => ({
              name: el["LABEL"],
            }))}
            name={"selectedWorkplan"}
            handleFilter={() => {}}
            filterTitle={translate("Select Vehicle")}
            currentFilterStateData={[]}
            average={totalPlannedSource?.average}
            current={totalPlannedSource?.current}
            filterType={"totalContainer"}
          />
        </Grid>
      )}
      {collected && (
        <Grid item xs={6} md={2}>
          <CardOverview
            title={translate("Total Planned")}
            total={
              _.chain(collected)
                .filter((item) => !_.isNil(item["VALUE"]))
                .uniqBy("LABEL")
                .map((item) => item["VALUE"])
                .sum()
                .value() ?? 0
            }
            filter={null}
            chartConfig={collectedSource.chart}
            data={collectedSource.data}
            options={collected?.map((el) => ({
              name: el["LABEL"],
            }))}
            name={"selectedWorkplan"}
            handleFilter={() => {}}
            filterTitle={translate("Select Vehicle")}
            currentFilterStateData={[]}
            average={collectedSource?.average}
            current={collectedSource?.current}
            filterType={"totalContainer"}
          />
        </Grid>
      )}
       {notCollected && (
        <Grid item xs={6} md={2}>
          <CardOverview
            title={translate("Total Planned")}
            total={
              _.chain(notCollected)
                .filter((item) => !_.isNil(item["VALUE"]))
                .uniqBy("LABEL")
                .map((item) => item["VALUE"])
                .sum()
                .value() ?? 0
            }
            filter={null}
            chartConfig={notCollectedSource.chart}
            data={notCollectedSource.data}
            options={notCollected?.map((el) => ({
              name: el["LABEL"],
            }))}
            name={"selectedWorkplan"}
            handleFilter={() => {}}
            filterTitle={translate("Select Vehicle")}
            currentFilterStateData={[]}
            average={notCollectedSource?.average}
            current={notCollectedSource?.current}
            filterType={"totalContainer"}
          />
        </Grid>
      )}
       {notCollected && (
        <Grid item xs={6} md={2}>
          <CardOverview
            title={translate("Total Planned")}
            total={
              _.chain(notCollected)
                .filter((item) => !_.isNil(item["VALUE"]))
                .uniqBy("LABEL")
                .map((item) => item["VALUE"])
                .sum()
                .value() ?? 0
            }
            filter={null}
            chartConfig={notCollectedSource.chart}
            data={notCollectedSource.data}
            options={notCollected?.map((el) => ({
              name: el["LABEL"],
            }))}
            name={"selectedWorkplan"}
            handleFilter={() => {}}
            filterTitle={translate("Select Vehicle")}
            currentFilterStateData={[]}
            average={notCollectedSource?.average}
            current={notCollectedSource?.current}
            filterType={"totalContainer"}
          />
        </Grid>
      )}
    </>
  );
}

export default WorkplanChart;
