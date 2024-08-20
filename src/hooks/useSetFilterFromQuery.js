import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useSearchParams } from "react-router-dom";

import {
  filterReport,
  filterStart,
  onSelectFavorite,
  setAllFilter,
} from "../Redux/Action/filterAction";
import { filterStart as mapFilterStart } from "../Redux/Action/mapAction";

import moment from "moment";

export default function useSetFilterFromQuery() {
  const dispatch = useDispatch();
  const router = useLocation();
  const { vechiles, defaultLoading } = useSelector(
    (state) => state.filterReducer
  );
  const { vechiles: mapVechiles } = useSelector((state) => state.mapReducer);

  let [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (
      router.pathname.includes("/dashboard") ||
      router.pathname.includes("/reports")
    ) {
      const getDataFromQuery = (name, multiple = true, boolean = false) => {
        const data = searchParams.get(name);
        if (data || boolean) {
          if (multiple) {
            return data.split(":");
          }
          if (boolean) {
            return data === "true"
              ? true
              : data === null
              ? name === "workplanMode"
                ? null
                : true
              : false;
          }

          return data;
        }
        return null;
      };

      const queryParams = {
        isDynamicDate: getDataFromQuery("isDynamicDate", false, true),
        isFlexible: searchParams.get("isFlexible") === "true" ? true : false,
        selectedCityId: getDataFromQuery("selectedCityId"),
        selectedSiteId: getDataFromQuery("selectedSiteId"),
        selectedRegionId: getDataFromQuery("selectedRegionId"),
        selectedZoneId: getDataFromQuery("selectedZoneId"),
        selectedWorkplanId: getDataFromQuery("selectedWorkplanId"),
        selectedWorkplan: getDataFromQuery("selectedWorkplan"),
        workplanMode: getDataFromQuery("workplanMode", false, true),

        selectedContainerConnectivity: getDataFromQuery(
          "selectedContainerConnectivity"
        ),
        selectedZone: getDataFromQuery("selectedZone")
          ? !getDataFromQuery("selectedZone")?.find((el) => el?.includes("all"))
            ? getDataFromQuery("selectedZone")
            : null
          : null,
        selectedCity: getDataFromQuery("selectedCity")
          ? !getDataFromQuery("selectedCity")?.find((el) => el?.includes("all"))
            ? getDataFromQuery("selectedCity")
            : null
          : null,
        selectSerial: getDataFromQuery("selectSerial")
          ? !getDataFromQuery("selectSerial")?.find((el) => el?.includes("all"))
            ? getDataFromQuery("selectSerial")
            : null
          : null,
        selectedSite: getDataFromQuery("selectedSite")
          ? !getDataFromQuery("selectedSite")?.find((el) => el?.includes("all"))
            ? getDataFromQuery("selectedSite")
            : null
          : null,
        selectedRegion: getDataFromQuery("selectedRegion")
          ? !getDataFromQuery("selectedRegion")?.find((el) =>
              el?.includes("all")
            )
            ? getDataFromQuery("selectedRegion")
            : null
          : null,
        selectedVechile: getDataFromQuery("selectedVechile")
          ? !getDataFromQuery("selectedVechile")?.find((el) =>
              el?.includes("all")
            )
            ? getDataFromQuery("selectedVechile")
            : null
          : null,
        selectedVehicleId: getDataFromQuery("selectedVehicleId")
          ? !getDataFromQuery("selectedVehicleId")?.find((el) =>
              el?.includes("all")
            )
            ? getDataFromQuery("selectedVehicleId")
            : null
          : null,
        selectedCollectionReason: getDataFromQuery("selectedCollectionReason")
          ? !getDataFromQuery("selectedCollectionReason")?.find((el) =>
              el?.includes("all")
            )
            ? getDataFromQuery("selectedCollectionReason")
            : null
          : null,
        workplanPlanned: getDataFromQuery("workplanPlanned")
          ? !getDataFromQuery("workplanPlanned")?.find((el) =>
              el?.includes("all")
            )
            ? getDataFromQuery("workplanPlanned")
            : null
          : null,

        selectedMeasures: getDataFromQuery("selectedMeasures"),
        selectBinPositionOptions: getDataFromQuery("selectBinPositionOptions"),
        selectBinColorOptions: getDataFromQuery("selectBinColorOptions"),
        selectedCapacityOptions: getDataFromQuery("selectedCapacityOptions"),
        selectedContainerClass: getDataFromQuery("selectedContainerClass"),
        group_by:
          getDataFromQuery("groupByName", false) &&
          getDataFromQuery("groupByValue", false)
            ? {
                name: getDataFromQuery("groupByName", false),
                value: getDataFromQuery("groupByValue", false),
              }
            : null,
        selectedRange: getDataFromQuery("selectedRangeName", false)
          ? {
              name: getDataFromQuery("selectedRangeName", false),
            }
          : null,
        selectedDate:
          getDataFromQuery("selectedDateName", false) &&
          getDataFromQuery("dateFrom", false) &&
          getDataFromQuery("dateTo", false)
            ? {
                name: getDataFromQuery("selectedDateName", false),
                dateFrom: getDataFromQuery("dateFrom", false),
                dateTo: getDataFromQuery("dateTo", false),
                defaultDateTo: getDataFromQuery("defaultDateTo", false),
                defaultDateFrom: getDataFromQuery("defaultDateFrom", false),
              }
            : null,

        filterControl: {
          binPosition: getDataFromQuery("binPosition", false, true),
          binSize: getDataFromQuery("binSize", false, true),
          binCapacity: getDataFromQuery("binCapacity", false, true),
          binColor: getDataFromQuery("binColor", false, true),
          totalVechile: getDataFromQuery("totalVechile", false, true),
          vechilePerformance: getDataFromQuery(
            "vechilePerformance",
            false,
            true
          ),
          driverPerformance: getDataFromQuery("driverPerformance", false, true),
          totalLifts: getDataFromQuery("totalLifts", false, true),
          totalBins: getDataFromQuery("totalBins", false, true),
          average: getDataFromQuery("average", false, true),
          totalSerial: getDataFromQuery("totalSerial", false, true),
        },
        defaultDateTo: getDataFromQuery("defaultDateTo", false),
        defaultDateFrom: getDataFromQuery("defaultDateFrom", false),
        selectLiftStatusOptions: getDataFromQuery("selectLiftStatusOptions"),
        dashboardType: getDataFromQuery("dashboardType", false),
        reportsData_summary_hideHeaders: getDataFromQuery(
          "reportsData_summary_hideHeaders"
        )
          ? getDataFromQuery("reportsData_summary_hideHeaders")
          : [],
        reportsData_detailed_hideHeaders: getDataFromQuery(
          "reportsData_detailed_hideHeaders"
        )
          ? getDataFromQuery("reportsData_detailed_hideHeaders")
          : [],
        reportsData_main_hideHeaders: getDataFromQuery(
          "reportsData_main_hideHeaders"
        )
          ? getDataFromQuery("reportsData_main_hideHeaders")
          : [],

        weightReport_detailed_hideHeaders: getDataFromQuery(
          "weightReport_detailed_hideHeaders"
        )
          ? getDataFromQuery("weightReport_detailed_hideHeaders")
          : [],
        weightReport_main_hideHeaders: getDataFromQuery(
          "weightReport_main_hideHeaders"
        )
          ? getDataFromQuery("weightReport_main_hideHeaders")
          : [],
        weightReport_summary_hideHeaders: getDataFromQuery(
          "weightReport_summary_hideHeaders"
        )
          ? getDataFromQuery("weightReport_summary_hideHeaders")
          : [],

        containerReport_main_hideHeaders: getDataFromQuery(
          "containerReport_main_hideHeaders"
        )
          ? getDataFromQuery("containerReport_main_hideHeaders")
          : [],
        containerReport_detailed_hideHeaders: getDataFromQuery(
          "containerReport_detailed_hideHeaders"
        )
          ? getDataFromQuery("containerReport_detailed_hideHeaders")
          : [],
        containerReport_summaryCity_hideHeaders: getDataFromQuery(
          "containerReport_summaryCity_hideHeaders"
        )
          ? getDataFromQuery("containerReport_summaryCity_hideHeaders")
          : [],
        containerReport_summaryWorkplan_hideHeaders: getDataFromQuery(
          "containerReport_summaryWorkplan_hideHeaders"
        )
          ? getDataFromQuery("containerReport_summaryWorkplan_hideHeaders")
          : [],

        inputReportsData_summary_hideHeaders: getDataFromQuery(
          "inputReportsData_summary_hideHeaders"
        )
          ? getDataFromQuery("inputReportsData_summary_hideHeaders")
          : [],
        inputReportsData_main_hideHeaders: getDataFromQuery(
          "inputReportsData_main_hideHeaders"
        )
          ? getDataFromQuery("inputReportsData_main_hideHeaders")
          : [],
        inputReportsData_detailed_hideHeaders: getDataFromQuery(
          "inputReportsData_detailed_hideHeaders"
        )
          ? getDataFromQuery("inputReportsData_detailed_hideHeaders")
          : [],
      };

      if (
        queryParams?.isDynamicDate &&
        !queryParams?.isFlexible &&
        queryParams?.selectedDate &&
        !queryParams?.selectedDate?.name?.includes("Exact")
      ) {
        //set dynamic date for last day , last 7 day last 14 days...
        let date0 = queryParams?.selectedDate?.dateFrom;
        let date1 = queryParams?.selectedDate?.dateTo;
        if (queryParams?.selectedDate?.name?.includes("7")) {
          date0 = moment().subtract(7, "days").format("YYYY-MM-DD");
          date1 = moment().format("YYYY-MM-DD");
        } else if (queryParams?.selectedDate?.name?.includes("14")) {
          date0 = moment().subtract(14, "days").format("YYYY-MM-DD");
          date1 = moment().format("YYYY-MM-DD");
        } else if (queryParams?.selectedDate?.name?.includes("30")) {
          date0 = moment().subtract(30, "days").format("YYYY-MM-DD");
          date1 = moment().format("YYYY-MM-DD");
        } else if (queryParams?.selectedDate?.name?.includes("Month")) {
          date0 = moment()
            .subtract(1, "months")
            .startOf("month")
            .format("YYYY-MM-DD");
          date1 = moment()
            .subtract(1, "months")
            .endOf("month")
            .format("YYYY-MM-DD");
        } else {
          date0 = moment().subtract(1, "days").format("YYYY-MM-DD");
          date1 = moment().format("YYYY-MM-DD");
        }
        queryParams.selectedDate.dateFrom = date0;
        queryParams.selectedDate.dateTo = date1;
      }
      let filteredNullValues = Object.fromEntries(
        Object.entries(queryParams).filter(([_, v]) => v != null)
      );
      if (getDataFromQuery("id", false)) {
        dispatch(onSelectFavorite(Number(getDataFromQuery("id", false))));
      }
      dispatch(setAllFilter(filteredNullValues));

      if (router.pathname.includes("dashboard")) {
        dispatch(filterStart());
        // dispatch(fetchWasteBinMore())
      } else if (router.pathname.includes("reports")) {
        dispatch(filterReport());
      }
    }
  }, [router.pathname]);
  useEffect(() => {
    if (mapVechiles.length) {
      if (router.pathname.includes("/interactivemap")) {
        if (mapVechiles.length) {
          dispatch(mapFilterStart());
          // dispatch(fetchWasteBinMore())
        }
      }
    }
  }, [mapVechiles, router.pathname]);

  return null;
}
