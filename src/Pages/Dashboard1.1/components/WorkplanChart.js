import CardOverview from "@/Components/ChartOverview";
import { Grid } from "@mui/material";
import _ from "lodash";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { BarChart } from "recharts";

function WorkplanChart() {
  const {
    totalPlanned,
    collected,
    notCollected,
    placeCollected,
    placeNotCollected,
    collectionReason,
    workplanPlanned,
  } = useSelector((state) => state.filterReducer);
  const {t:translate} = useTranslation()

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
        return { ...el, color: "#f8bd19" };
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
        return { ...el, color: "#f8bd19" };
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
        return { ...el, color: "#f8bd19" };
      }),
    average: null,
    current: null,
  };

  return (
    <>
      {totalPlanned &&  !workplanPlanned.includes("unplanned") &&(
        <Grid item xs={6} md={2}>
          <CardOverview
            title={
              workplanPlanned.includes("all")
                ? translate("Total")
                : workplanPlanned.includes("unplanned")
                ? translate("Total Unplanned")
                : translate("Total Planned")
            }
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
        <Grid item xs={6} md={workplanPlanned.includes("unplanned") ? 4 :2}>
          <CardOverview
            title={
              workplanPlanned.includes("all")
                ? translate("Total Collected")
                : workplanPlanned.includes("unplanned")
                ? translate("Total Unplanned Collected")
                : translate("Total Planned Collected")
            }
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
      {notCollected && !workplanPlanned.includes("unplanned") && (
        <Grid item xs={6} md={2}>
          <CardOverview
            title={
              workplanPlanned.includes("all")
                ? translate("Total Not Collected")
                : workplanPlanned.includes("unplanned")
                ? translate("Total Unplanned Not Collected")
                : translate("Total Planned Not Collected")
            }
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
      {placeCollected && (
        <Grid item xs={6} md={workplanPlanned.includes("unplanned") ? 4:2}>
          <CardOverview
           title={
            workplanPlanned.includes("all")
              ? translate("Linked Place Collected")
              : workplanPlanned.includes("unplanned")
              ? translate("Linked Place Unplanned Collected")
              : translate("Linked Place Planned Collected")
          }
            total={
              _.chain(placeCollected)
                .filter((item) => !_.isNil(item["VALUE"]))
                .uniqBy("LABEL")
                .map((item) => item["VALUE"])
                .sum()
                .value() ?? 0
            }
            filter={null}
            chartConfig={placeCollectedSource.chart}
            data={placeCollectedSource.data}
            options={placeCollected?.map((el) => ({
              name: el["LABEL"],
            }))}
            name={"selectedWorkplan"}
            handleFilter={() => {}}
            filterTitle={translate("Select Vehicle")}
            currentFilterStateData={[]}
            average={placeCollectedSource?.average}
            current={placeCollectedSource?.current}
            filterType={"totalContainer"}
          />
        </Grid>
      )}
      {placeNotCollected && !workplanPlanned.includes("unplanned") && (
        <Grid item xs={6} md={2}>
          <CardOverview
           title={
            workplanPlanned.includes("all")
              ? translate("Linked Place Not Collected")
              : workplanPlanned.includes("unplanned")
              ? translate("Linked Place Unplanned Not Collected")
              : translate("Linked Place Planned Not Collected")
          }
            total={
              _.chain(placeNotCollected)
                .filter((item) => !_.isNil(item["VALUE"]))
                .uniqBy("LABEL")
                .map((item) => item["VALUE"])
                .sum()
                .value() ?? 0
            }
            filter={null}
            chartConfig={placeNotCollectedSource.chart}
            data={placeNotCollectedSource.data}
            options={placeNotCollected?.map((el) => ({
              name: el["LABEL"],
            }))}
            name={"selectedWorkplan"}
            handleFilter={() => {}}
            filterTitle={translate("Select Vehicle")}
            currentFilterStateData={[]}
            average={placeNotCollectedSource?.average}
            current={placeNotCollectedSource?.current}
            filterType={"totalContainer"}
          />
        </Grid>
      )}

      {collectionReason && (
        <Grid item xs={6} md={workplanPlanned.includes("unplanned") ? 4 :2}>
          <CardOverview
            title={
              workplanPlanned.includes("all")
                ? translate("Collection Distribution by Reason")
                : workplanPlanned.includes("unplanned")
                ? translate("Unplanned Collection Distribution by Reason")
                : translate("Planned Collection Distribution by Reason")
            }
            total={
              _.chain(collectionReason)
                .filter((item) => !_.isNil(item["VALUE"]))
                .uniqBy("LABEL")
                .map((item) => item["VALUE"])
                .sum()
                .value() ?? 0
            }
            filter={null}
            chartConfig={collectionReasonSource.chart}
            data={collectionReasonSource.data}
            options={collectionReason?.map((el) => ({
              name: el["LABEL"],
            }))}
            name={"selectedCollectionReason"}
            handleFilter={() => {}}
            filterTitle={translate("Select Vehicle")}
            currentFilterStateData={[]}
            average={collectionReasonSource?.average}
            current={collectionReasonSource?.current}
            filterType={"totalContainer"}
          />
        </Grid>
      )}
    </>
  );
}

export default WorkplanChart;
