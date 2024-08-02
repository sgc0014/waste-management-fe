import _, { differenceBy, uniqBy } from "lodash";

import {
  ADD_NOTE_WORKPLAN_FAIL,
  ADD_NOTE_WORKPLAN_START,
  ADD_NOTE_WORKPLAN_SUCCESS,
  ASSIGN_WORKPLAN_FAIL,
  ASSIGN_WORKPLAN_START,
  ASSIGN_WORKPLAN_SUCCESS,
  COMPARE_WORKPLAN_FAIL,
  COMPARE_WORKPLAN_START,
  COMPARE_WORKPLAN_SUCCESS,
  DELETE_WORKPLAN_POLICY_FAIL,
  DELETE_WORKPLAN_POLICY_START,
  DELETE_WORKPLAN_POLICY_SUCCESS,
  DELETE_WORKPLAN_ROUTES_FAIL,
  DELETE_WORKPLAN_ROUTES_START,
  DELETE_WORKPLAN_ROUTES_SUCCESS,
  DELETE_WORKPLAN_RULE_FAIL,
  DELETE_WORKPLAN_RULE_START,
  DELETE_WORKPLAN_RULE_SUCCESS,
  EXECUTE_WORKPLAN_FAIL,
  EXECUTE_WORKPLAN_START,
  EXECUTE_WORKPLAN_SUCCESS,
  FETCH_DRIVER_LIST_FAIL,
  FETCH_DRIVER_LIST_START,
  FETCH_DRIVER_LIST_SUCCESS,
  FETCH_MAP_CITY_POLYGON,
  FETCH_MAP_MARKER,
  FETCH_MAP_MARKER_CLUSTER,
  FETCH_MAP_MARKER_FAIL,
  FETCH_MAP_MARKER_START,
  FETCH_MAP_ZONE_POLYGON,
  FETCH_SELECTED_POLICY_FAIL,
  FETCH_SELECTED_POLICY_START,
  FETCH_SELECTED_POLICY_SUCCESS,
  FETCH_VSS_DATA_START,
  FETCH_VSS_DATA_SUCCESS,
  FETCH_WORKPLAN_ACTUAL_ROUTE_FAIL,
  FETCH_WORKPLAN_ACTUAL_ROUTE_START,
  FETCH_WORKPLAN_ACTUAL_ROUTE_SUCCESS,
  FETCH_WORKPLAN_DEFAULT_DATA_FAIL,
  FETCH_WORKPLAN_DEFAULT_DATA_START,
  FETCH_WORKPLAN_DEFAULT_DATA_SUCCESS,
  FETCH_WORKPLAN_DETAILS_FAIL,
  FETCH_WORKPLAN_DETAILS_START,
  FETCH_WORKPLAN_DETAILS_SUCCESS,
  FETCH_WORKPLAN_FAIL,
  FETCH_WORKPLAN_PERFORMANCE_FAIL,
  FETCH_WORKPLAN_PERFORMANCE_START,
  FETCH_WORKPLAN_PERFORMANCE_SUCCESS,
  FETCH_WORKPLAN_POLICY_FAIL,
  FETCH_WORKPLAN_POLICY_START,
  FETCH_WORKPLAN_POLICY_SUCCESS,
  FETCH_WORKPLAN_ROUTES_FAIL,
  FETCH_WORKPLAN_ROUTES_START,
  FETCH_WORKPLAN_ROUTES_SUCCESS,
  FETCH_WORKPLAN_START,
  FETCH_WORKPLAN_SUCCESS,
  FETCH_WORKPLAN_VEHICLE_DATA_SUCCESS,
  FILTER_MAP_FAIL,
  FILTER_MAP_START,
  GET_DETAILED_WORKPLAN_FAIL,
  GET_DETAILED_WORKPLAN_START,
  GET_DETAILED_WORKPLAN_SUCCESS,
  GET_SUMMARY_DOWNLOAD_DATA,
  GET_SUMMARY_WORKPLAN_FAIL,
  GET_SUMMARY_WORKPLAN_START,
  GET_SUMMARY_WORKPLAN_SUCCESS,
  RESET_WORKPLAN,
  RESET_WORKPLAN_FILTER,
  RESET_WORKPLAN_POLICY,
  SAVE_WORKPLAN_FAIL,
  SAVE_WORKPLAN_POLICY_FAIL,
  SAVE_WORKPLAN_POLICY_START,
  SAVE_WORKPLAN_POLICY_SUCCESS,
  SAVE_WORKPLAN_ROUTES_FAIL,
  SAVE_WORKPLAN_ROUTES_START,
  SAVE_WORKPLAN_ROUTES_SUCCESS,
  SAVE_WORKPLAN_RULE_FAIL,
  SAVE_WORKPLAN_RULE_START,
  SAVE_WORKPLAN_RULE_SUCCESS,
  SAVE_WORKPLAN_START,
  SAVE_WORKPLAN_SUCCESS,
  SELECT_WORKPLAN,
  SET_WORKPLAN_ALL_FILTER,
  SET_WORKPLAN_FILTER,
  WORKPLAN_DASHBOARD_DELETE_FAIL,
  WORKPLAN_DASHBOARD_DELETE_START,
  WORKPLAN_DASHBOARD_DELETE_SUCCESS,
} from "./types";

import { getWorkplanType } from "@/Helper";
import moment from "moment";
import { toast } from "react-toastify";
import axios from "../../axiosConfig1";
import axios3 from "../../axiosConfig3";
import { updateWorkplanListStart } from "./mapAction";
import { translate } from "@/helpers/common";

const getDataFromQuery = (favValue, name, multiple = true, boolean = false) => {
  const getValueFromQueryString = (value) => {
    const urlParams = new URLSearchParams(favValue);
    const myParam = urlParams.get(value);

    return myParam ?? "";
  };
  const data = getValueFromQueryString(name);
  if (data || boolean) {
    if (multiple) {
      return data.split(":");
    }
    if (boolean) {
      return data === "false" ? false : true;
    }

    return data;
  }
  return null;
};


export const setWorkplanFilter = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_WORKPLAN_FILTER,
      payload: data,
    });
    const authState = getState().authReducer;
    const filterState = getState().mapReducer;
    //add filter data to url
    filterQueryParams(authState, filterState, false, getState);
  };
};

export const setWorkplanAllFilter = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_WORKPLAN_ALL_FILTER,
      payload: data,
    });
    const authState = getState().authReducer;
    const filterState = getState().mapReducer;
    //add filter data to url
    filterQueryParams(authState, filterState, false, getState);
  };
};

export const resetWorkplanFilter = () => ({
  type: RESET_WORKPLAN_FILTER,
  payload: {},
});

export const resetFilterAndFilter = (router) => async (dispatch, getState) => {
  dispatch(resetWorkplanFilter());
  dispatch(filterStart());
};

export const fetchMarker = (cityData, cb) => async (dispatch, getState) => {
  const authState = getState().authReducer;
  const filterState = getState().mapReducer;

  try {
    dispatch(fetchMarkerStart());
    const queryParams = filterQueryParams(
      authState,
      filterState,
      false,
      getState
    );

    const { data } = await axios.get(`api/map_list`, {
      params: {
        ...queryParams,
        page: 1,
        offset: 9999999,
        cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
        city_list: "'" + cityData?.CITY + "'",
      },
    });

    const uniqData = uniqBy(
      data
        .filter(
          (el) => el?.GPSLAT !== 0 && el?.GPSLAT !== "0" && el?.GPSLAT !== null
        )
        .map((el) => {
          return { ...el, lat: Number(el?.GPSLAT), lng: Number(el?.GPSLNG) };
        }),
      "EVENT_ID"
    );

    if (cb) {
      cb(uniqData, cityData);
    }

    dispatch(fetchMarkerSuccess(uniqData));
  } catch (error) {
    dispatch(fetchMarkerFail(error));
  }
};
export const fetchMarkerStart = (data) => ({
  type: FETCH_MAP_MARKER_START,
});
export const fetchMarkerFail = (data) => ({
  type: FETCH_MAP_MARKER_FAIL,
  payload: data,
});
export const fetchMarkerSuccess = (data) => ({
  type: FETCH_MAP_MARKER,
  payload: data,
});
export const fetchMapCluster = (data) => ({
  type: FETCH_MAP_MARKER_CLUSTER,
  payload: data,
});
export const fetchZone = (data) => ({
  type: FETCH_MAP_ZONE_POLYGON,
  payload: data,
});
export const fetchCity = (data) => ({
  type: FETCH_MAP_CITY_POLYGON,
  payload: data,
});
export const fetchDefaultData = () => async (dispatch, getState) => {
  const authState = getState().authReducer;
  const filterState = getState().mapReducer;

  dispatch(fetchDefaultStart());
  console.log("defaulttesting");

  try {
    let vehicleResponse = null;
    const userDetails = authState?.AuthData?.userDetails;

    try {
      vehicleResponse = await axios.get(`api/input3/vehicle_list`, {
        params: {
          cid: userDetails?.customer_id
            ? userDetails?.customer_id
            : undefined,
          created_by_id: userDetails?.created_by_id
            ? userDetails?.created_by_id
            : undefined,
        },
      });
    } catch (error) {
      console.log("error", error);
    }

    console.log("defaulttesting");
    let containerSensorData = [];

    let city_list = [],
      zone_list = [],
      vechiles = [],
      locations = [],
      plate_event = [],
      containers = [],
      containerOptions = [],
      dumpingStations = [],
      containerGroupOptions = [],
      ruleList = [],
      inputVechiles = [],
      vehicleListing = [];

    if (
      vehicleResponse &&
      vehicleResponse?.data &&
      vehicleResponse?.data.length
    ) {
      inputVechiles = vehicleResponse?.data.map((elem) => elem?.PLATE_ID);
    }

    console.log("rrulelist", ruleList);
    // if (vechileList?.data) {
    //   const formattedValue = vechileList?.data.map(el => ({
    //     ...el,
    //     lat: el?.GPSLAT,
    //     lng: el?.GPSLNG,

    //   }))
    //   plate_event = formattedValue
    // }

    const cityPolygon = !!city_list.length
      ? city_list.map((data) => data?.city_coordinates)
      : [];
    dispatch(fetchCity(cityPolygon));
    dispatch(
      fetchDefaultSuccess({
        destinations: _.uniq(city_list),
        zones: zone_list,
        vechiles: vechiles,
        vehicleListing: vehicleListing,
        ruleList,
        locations,
        plate_event,
        containers,
        containerOptions,
        containerSensorData,
        dumpingStations,
        containerGroupOptions,
        inputVechiles,
      })
    );
  } catch (error) {
    console.log("error", error);
    dispatch(fetchDefaultFail());
  }
};

export const fetchGroupData = () => async (dispatch, getState) => {
  try {
    const [groupResponse] = await Promise.all([
      axios3.get(`user/getContainerAndVehicleGroups/`),
    ]);

    let containerGroupOptions = [];
    if (groupResponse?.data) {
      containerGroupOptions = groupResponse?.data?.container_groups.map(
        (elem) => ({ name: elem?.name, id: elem?.id })
      );
    }

    dispatch(
      fetchDefaultSuccess({
        containerGroupOptions,
        containergroupResponse: groupResponse?.data?.container_groups,
      })
    );
  } catch (error) {
    console.log("error", error);
    dispatch(fetchDefaultFail());
  }
};

export const filterQueryParams = (
  authState,
  filterState,
  noQuery = false,
  getState
) => {
  const {
    zones,
    destinations,

    vechiles,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedRange,
    selectLiftStatusOptions,
    group_by,
    selectedDate,
    isFlexible,
    isDynamicDate,
    defaultDateTo,
    defaultDateFrom,
  } = filterState;

  const finalZone = !!selectedZone.length
    ? selectedZone.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalCity = !!selectedCity.length
    ? selectedCity.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalVechile = !!selectedVechile.length
    ? selectedVechile.reduce((f, s) => `${f}','${s}`)
    : !!vechiles.length
    ? vechiles.reduce((f, s) => `${f}','${s}`)
    : undefined;
  console.log("finalVechile", finalVechile, vechiles, selectedVechile);

  const params = {
    bin_type: !noQuery ? "Waste_Bin_Lift" : undefined,
    zone_list: finalZone ? "'" + finalZone + "'" : undefined,
    city_list: finalCity ? "'" + finalCity + "'" : undefined,
    plate_id_list: finalVechile ? "'" + finalVechile + "'" : undefined,
    occurence_from: selectedDate?.dateFrom ?? "2022-01-01",
    occurence_to: selectedDate?.dateTo ?? "2022-01-01",
    group_by: group_by ? group_by?.value : undefined,
    measures: `'Home_Waste_Bin_Position', 'Home_Waste_Bin_Capacity', 'Home_Waste_Bin_Color', 'Home_Waste_Bin_Size'`,
  };

  return params;
};

export const filterStart = (address) => async (dispatch, getState) => {
  const filterState = getState().mapReducer;

  const authState = getState().authReducer;

  // dispatch(filterBegin());

  try {
    const queryParams = filterQueryParams(
      authState,
      filterState,
      false,
      getState
    );
    const finalCity = !!filterState?.destinations.length
      ? filterState?.destinations.reduce((f, s) => `${f}','${s}`)
      : undefined;

    const cityQuery = address
      ? address?.name
        ? "'" + address?.name + "'"
        : undefined
      : "'" + finalCity + "'";
    const [vechileList] = await Promise.all([
      axios.get(`api/plate_id_list_by_event_date`, {
        params: {
          occurence_from: queryParams?.occurence_from,
          occurence_to: queryParams?.occurence_to,
          cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          city: cityQuery,
          lat: !cityQuery ? address?.lat : undefined,
          lng: !cityQuery ? address?.lng : undefined,
          distance: !cityQuery ? 1000 : undefined,
        },
      }),
    ]);
    let plate_event = [];
    if (vechileList?.data) {
      const formattedValue = vechileList?.data.map((el) => ({
        ...el,
        lat: Number(el?.LAT),
        lng: Number(el?.LNG),
      }));
      plate_event = formattedValue;
    }

    const array = [
      { lat: "31.729939350000002", lng: "35.06660631082383" },
      { lat: "31.8768863", lng: "34.7382974" },
      { lat: "29.5569348", lng: "34.9497949" },
      { lat: "31.9085744", lng: "35.0069297" },
    ];
    const randomNumber = Math.floor(
      Math.random() * (array.length - 1 - 0 + 1) + 0
    );
    // const finalData = mapResponse?.data.filter((el) => el?.GPSLAT_POLYGON !== 0)
    //   .map((el) => {
    //     if (el?.GPSLAT_POLYGON !== null) {
    //       return { ...el, lat: Number(el?.GPSLAT_POLYGON), lng: Number(el?.GPSLNG_POLYGON) };
    //     }

    //     const latLngData = array[randomNumber]
    //     console.log('latLngData', latLngData, Number(latLngData?.lat), randomNumber)

    //     return { ...el, lat: Number(latLngData?.lat), lng: Number(latLngData?.lng), GPSLAT_POLYGON: Number(latLngData?.lat), GPSLNG_POLYGON: Number(latLngData?.lng) };
    //   })

    // dispatch(fetchMapCluster(finalData));

    // filterState?.destinations
    const filteredCity =
      !!filterState?.selectedCity.length && filterState?.cityData.length
        ? _.filter(filterState?.cityData, (el) =>
            filterState?.selectedCity.includes(el?.name)
          )
        : [];
    const cityPolygon = !!filteredCity.length
      ? filteredCity.map((data) => data?.city_coordinates)
      : [];

    dispatch(fetchCity(cityPolygon));
    dispatch(setWorkplanAllFilter({ plate_event }));
  } catch (error) {
    console.log("error", error);
    dispatch(filterFail());
  }
};

export const filterBegin = (updatedDriver) => {
  return {
    type: FILTER_MAP_START,
    payload: {},
  };
};

export const filterFail = (updatedDriver) => {
  return {
    type: FILTER_MAP_FAIL,
    payload: {},
  };
};

export const fetchDefaultStart = () => {
  return {
    type: FETCH_WORKPLAN_DEFAULT_DATA_START,
    payload: {},
  };
};

export const fetchDefaultSuccess = (updatedDriver) => {
  return { type: FETCH_WORKPLAN_DEFAULT_DATA_SUCCESS, payload: updatedDriver };
};

export const fetchDefaultFail = () => {
  return {
    type: FETCH_WORKPLAN_DEFAULT_DATA_FAIL,
    payload: {},
  };
};

export const fetchVssPlateDataStart = (value) => {
  return {
    type: FETCH_VSS_DATA_START,
  };
};

export const fetchVssPlateDataSuccess = (value) => {
  return {
    type: FETCH_VSS_DATA_SUCCESS,
  };
};

export const assignWorkplanSave =
  (workplanData, type = "driver", cb) =>
  async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;

      dispatch(assignWorkplanStart(workplanData));
      let containerData = [];

      if (type === "driver") {
        const { data } = await axios.post(
          `api/work_plan/assign_drivers_to_work_plan/${workplanData?.id}`,
          {
            drivers_ids:
              workplanData?.drivers && !!workplanData?.drivers.length
                ? workplanData?.drivers.map((el) => Number(el))
                : [],
            is_active: type,
            driver_id: workplanData?.driver
              ? Number(workplanData?.driver)
              : undefined,
            drivers_ids_remove: workplanData?.removeDriverIds ?? [],
          }
        );
        dispatch(
          assignWorkplanSuccess({
            ...data,
            drivers: data.drivers,
            driversData: data.drivers,
          })
        );
        const { data: containerData } = await axios.get(
          `/api/container/get_filtered_containers/${workplanData?.id}`
        );

        dispatch(selectWorkplan(workplanData?.id, containerData ?? []));
        dispatch(updateWorkplanListStart({ ...data }));
      } else {
        const { data } = await axios.post(
          `api/work_plan/assign_vehicles_to_work_plan/${workplanData?.id}`,
          {
            vehicles_ids:
              workplanData?.assignedVechile &&
              !!workplanData?.assignedVechile.length
                ? workplanData?.assignedVechile.map((el) => el)
                : [],
            is_active: type,
            plate_id: workplanData?.vechile ? workplanData?.vechile : undefined,
            vehicles_ids_remove: workplanData?.removeVechileIds ?? [],
          }
        );
        console.log("driverData", data);

        dispatch(updateWorkplanListStart({ ...data }));

        dispatch(assignWorkplanSuccess(data));
        const { data: containerresData } = await axios.get(
          `/api/container/get_filtered_containers/${workplanData?.id}`
        );
        containerData = containerresData;

        dispatch(selectWorkplan(workplanData?.id, containerData ?? []));
      }

      if (cb) {
        cb(workplanData, containerData ?? []);
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.detail ??
          "Something went wrong while assigning driver."
      );
      dispatch(assignWorkplanFail(error));
    }
  };

export const assignWorkplanStart = (value) => {
  return {
    type: ASSIGN_WORKPLAN_START,
    payload: value,
  };
};

export const assignWorkplanSuccess = (value) => {
  return {
    type: ASSIGN_WORKPLAN_SUCCESS,
    payload: value,
  };
};

export const assignWorkplanFail = (value) => {
  return {
    type: ASSIGN_WORKPLAN_FAIL,
  };
};

export const resetWorkplan = () => {
  return {
    type: RESET_WORKPLAN,
    payload: {},
  };
};
export const saveWorkplanSave = (cb) => async (dispatch, getState) => {
  try {
    dispatch(saveWorkplanStart());
    const { Sites } = getState().siteReducer;
    const { Region } = getState().regionReducer;
    const { Zones } = getState().zoneReducer;
    const { Cities } = getState().cityReducer;

    const workplanState = getState().workplanReducer;
    const authState = getState().authReducer;

    const findPriority = (type) => {
      const typeIndex = workplanState?.priority?.dustbins?.findIndex(
        (el) => el?.name === type
      );
      switch (typeIndex) {
        case 0:
          return "HIGH_PRIORITY";
        case 1:
          return "MEDIUM_PRIORITY";
        case 2:
          return "MODERATE_PRIORITY";
        case 3:
          return "LOW_PRIORITY";
        default:
          return "";
      }
    };

    const finalCityIds = Cities
      ? Cities?.filter((el) =>
          workplanState?.selectedCity?.includes(el?.name)
        )?.map((el) => el?.id)
      : [];
    const finalZoneIds = Zones
      ? Zones?.filter((el) =>
          workplanState?.selectedZone?.includes(el?.name)
        )?.map((el) => el?.id)
      : [];

    const finalSiteIds = Sites
      ? Sites?.filter((el) =>
          workplanState?.selectedSite?.includes(el?.name)
        )?.map((el) => el?.id)
      : [];
    const finalRegionIds = Region
      ? Region?.filter((el) =>
          workplanState?.selectedRegion?.includes(el?.name)
        )?.map((el) => el?.id)
      : [];

    let finalBody = {
      customer:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id,
      contract: authState?.AuthData?.userDetails?.contract_id,
      name: workplanState?.workplanName,
      cities: finalCityIds,
      sites: finalSiteIds,
      regions: finalRegionIds,
      zones: finalZoneIds,
      custom_collected_container_number:
        workplanState?.target.stateActiveTasks.includes(
          "collectedContainerNumber"
        ),
      reason_choice: workplanState?.thresholdList[0]?.threshold_type,
      full_range:
        workplanState?.thresholdList[0]?.threshold_type === "FULL"
          ? workplanState?.thresholdList[0]?.threshold_value[1]
          : null,

      //  managed_route:[1],

      start_time_type: workplanState?.start_time?.type,
      start_date_gmt: "UTC",

      end_date:
        workplanState?.repeat === "INSTANT" || workplanState?.end_date === null
          ? null
          : `${workplanState?.end_date} 12:00`,
      schedule_date:
        workplanState?.start_date +
        " " +
        `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
      start_date:
        workplanState?.start_date +
        " " +
        `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
      day_week_month: workplanState?.repeat,

      month_type_date: null,

      // work_plan_threshold: workplanState?.selectedThresholdList,
      week_days: workplanState?.day_week_month,
      vehicle: workplanState?.selectedVehicle,
      period: workplanState?.period,
      fastest_route: workplanState?.bestRoute, //false

      working_hour: workplanState?.target?.workingHours[1],

      waste_origin: workplanState?.wasteOrigin.find(
        (d) => d?.type === workplanState?.dashboardType
      )?.id,
      policies: workplanState?.selectedPolicy
        ? workplanState?.selectedPolicy.map((d) => d?.id)
        : [],
      target: workplanState?.selectedPolicy
        ? workplanState?.selectedPolicy
            .map((d) => d?.target ?? 0)
            .reduce((a, b) => a + b, 0)
        : 0,
      total_planned: workplanState?.selectedPolicy
        ? workplanState?.selectedPolicy
            .map((d) => d?.collection_container_number ?? 0)
            .reduce((a, b) => a + b, 0)
        : 0,
        update_type:workplanState?.editWorkplan ? workplanState?.update_type : undefined
    };
    if (workplanState?.editWorkplan) {
      const { data } = await axios3.patch(
        `/workplan/work_plan_update/${workplanState?.editWorkplan?.id}/`,
        finalBody
      );
      dispatch(
        setWorkplanAllFilter({
          editWorkplanPressed: true,
        })
      );
      workplanState?.editWorkplan === null && dispatch(resetWorkplan());
      let workplanDetail = null;
      try {
        const { data: workplanDetail } = await axios3.get(
          `workplan/workplan_status/${workplanState?.editWorkplan?.id}`
        );
        if (workplanDetail?.data?.status === "ACTIVE") {
          try {
            const { data: initializeResp } = await axios3.post(
              `/workplan/initialize/`,
              {
                work_plan_id: workplanState?.editWorkplan?.id,
                trigger_type: "MANUAL",
              }
            );
            // dispatch(resetWorkplan());

            dispatch(saveWorkplanSuccess(initializeResp, true));
          } catch (error) {
            // dispatch(resetWorkplan());

            dispatch(saveWorkplanSuccess(data, true));
          }
        }
      } catch (error) {
        // dispatch(resetWorkplan());
        console.log("error", error);
        dispatch(saveWorkplanSuccess(data, true));
      }

      if (cb) {
        cb(data);
      }
    } else {
      const { data } = await axios3.post(
        `/workplan/work_plan/`,

        finalBody
      );
      dispatch(resetWorkplan());

      dispatch(saveWorkplanSuccess(data));

      if (cb) {
        cb(data);
      }
    }
  } catch (error) {
    console.log("workplan save error", error);
    if (error && error?.response && error?.response?.status === 403) {
      toast.error("You do not have permission to perform this action.");
    }
    dispatch(saveWorkplanFail(error));
  }
};

export const saveWorkplanStart = (value) => {
  return {
    type: SAVE_WORKPLAN_START,
  };
};

export const saveWorkplanSuccess = (value, edit = false) => {
  return {
    type: SAVE_WORKPLAN_SUCCESS,
    payload: { ...value, edit },
  };
};
export const saveWorkplanFail = (value) => {
  return {
    type: SAVE_WORKPLAN_FAIL,
    payload: value,
  };
};
export const saveWorkplanRoutesSave =
  (route, cb) => async (dispatch, getState) => {
    try {
      dispatch(saveWorkplanRoutesStart());

      const workplanState = getState().workplanReducer;
      const authState = getState().authReducer;

      if (route && route?.id) {
        const { data } = await axios3.patch(
          `/workplan/managed_route/${route?.id}`,
          {
            name: route?.name ?? "managed route 3",
            start_point_address: route?.start_point_address,
            end_point_address: route?.end_point_address,
          }
        );
        toast.success("Route edited");

        dispatch(saveWorkplanRoutesSuccess(data));

        if (cb) {
          cb();
        }
      } else {
        const { data } = await axios3.post(`/workplan/managed_route/`, {
          name: route?.name ?? "managed route 3",
          start_point_address: route?.start_point_address,
          end_point_address: route?.end_point_address,
        });

        dispatch(saveWorkplanRoutesSuccess(data));
        toast.success("Route created");

        if (cb) {
          cb();
        }
      }
    } catch (error) {
      console.log("workplan save error", error);
      if (error && error?.response && error?.response?.status === 403) {
        toast.error("You do not have permission to perform this action.");
      }
      dispatch(saveWorkplanRoutesFail(error));
    }
  };

export const saveWorkplanRoutesStart = (value) => {
  return {
    type: SAVE_WORKPLAN_ROUTES_START,
  };
};

export const saveWorkplanRoutesSuccess = (value, edit = false) => {
  return {
    type: SAVE_WORKPLAN_ROUTES_SUCCESS,
    payload: value,
  };
};
export const saveWorkplanRoutesFail = (value) => {
  return {
    type: SAVE_WORKPLAN_ROUTES_FAIL,
    payload: value,
  };
};
export const fetchWorkplanRoutesSave = (cb) => async (dispatch, getState) => {
  try {
    dispatch(fetchWorkplanRoutesStart());

    const { data } = await axios3.get(`/workplan/managed_route/`);

    dispatch(fetchWorkplanRoutesSuccess(data));

    if (cb) {
      cb();
    }
  } catch (error) {
    console.log("workplan save error", error);
    if (error && error?.response && error?.response?.status === 403) {
      toast.error("You do not have permission to perform this action.");
    }
    dispatch(fetchWorkplanRoutesFail(error));
  }
};

export const fetchWorkplanRoutesStart = (value) => {
  return {
    type: FETCH_WORKPLAN_ROUTES_START,
  };
};

export const fetchWorkplanRoutesSuccess = (value, edit = false) => {
  return {
    type: FETCH_WORKPLAN_ROUTES_SUCCESS,
    payload: value,
  };
};
export const fetchWorkplanRoutesFail = (value) => {
  return {
    type: FETCH_WORKPLAN_ROUTES_FAIL,
    payload: value,
  };
};

export const deleteWorkplanRoutesSave =
  (route, cb) => async (dispatch, getState) => {
    try {
      dispatch(deleteWorkplanRoutesStart());
      const workplanState = getState().workplanReducer;

      const { data } = await axios3.delete(
        `/workplan/managed_route/${route?.id}`
      );

      dispatch(deleteWorkplanRoutesSuccess(route));
      toast.success("Policy Deleted");

      if (cb) {
        cb();
      }
    } catch (error) {
      console.log("workplan save error", error);
      if (error && error?.response && error?.response?.status === 403) {
        toast.error("You do not have permission to perform this action.");
      }
      toast.error(translate("Something went wrong"));

      dispatch(deleteWorkplanRoutesFail(error));
    }
  };

export const deleteWorkplanRoutesStart = (value) => {
  return {
    type: DELETE_WORKPLAN_ROUTES_START,
  };
};

export const deleteWorkplanRoutesSuccess = (value) => {
  return {
    type: DELETE_WORKPLAN_ROUTES_SUCCESS,
    payload: { ...value },
  };
};
export const deleteWorkplanRoutesFail = (value) => {
  return {
    type: DELETE_WORKPLAN_ROUTES_FAIL,
    payload: value,
  };
};

export const fetchSelectedPolicy =
  (policy, setAsSelected, cb) => async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;

      dispatch(fetchSelectedPolicyStart(policy));
      const { data } = await axios3.get(
        `/workplan/policy/${policy?.id ?? policy?.id}`
      );
      if (setAsSelected) {
        dispatch(
          setWorkplanAllFilter({
            selectedPolicy: [...workplanState?.selectedPolicy, data],
          })
        );
        return;
      }else{
        if(cb){

          cb(data)
        }
        dispatch(fetchSelectedPolicySuccess(data));
      }
    
    } catch (e) {
      dispatch(fetchSelectedPolicyFail(policy));
    }
  };

export const fetchSelectedPolicyStart = (value) => {
  return {
    type: FETCH_SELECTED_POLICY_START,
  };
};

export const fetchSelectedPolicySuccess = (value) => {
  return {
    type: FETCH_SELECTED_POLICY_SUCCESS,
    payload: { ...value },
  };
};
export const fetchSelectedPolicyFail = (value) => {
  return {
    type: FETCH_SELECTED_POLICY_FAIL,
    payload: value,
  };
};
export const saveWorkplanPolicySave =
  (quickEditPolicy, cb) => async (dispatch, getState) => {
    try {
      dispatch(saveWorkplanPolicyStart(quickEditPolicy));

      const workplanState = getState().workplanReducer;
      const authState = getState().authReducer;
      let finalBody = quickEditPolicy
        ? {
            ...quickEditPolicy,
            managed_routes:
              (workplanState?.selectedManagedRoute
                ? workplanState?.selectedManagedRoute.map((d) => d?.id)
                : []) ?? [],
          }
        : {
            customer:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id,
            contract: authState?.AuthData?.userDetails?.contract_id,
            name: workplanState?.policyName,

            custom_collected_container_number:
              workplanState?.target.stateActiveTasks.includes(
                "collectedContainerNumber"
              ),
            reason_choice: workplanState?.threshold?.threshold_type,
            full_range:
              workplanState?.threshold?.threshold_type === "FULL"
                ? workplanState?.threshold?.threshold_value[1]
                : null,

            //  managed_route:[1],
            assigned_drivers: workplanState?.selectedDriver?.map(
              (el) => el?.id
            ),
            assigned_vehicles: workplanState?.selectedVechile?.map(
              (el) => el?.id
            ),

            fastest_route: workplanState?.bestRoute, //false

            collection_container_number:
              workplanState?.target?.stateActiveTasks?.includes(
                "collectedContainerNumber"
              )
                ? workplanState?.containersCount
                : null,
            target: workplanState?.target?.stateActiveTasks?.includes(
              "collectedContainerNumber"
            )
              ? workplanState?.target?.collectedContainerNumber[1]
              : null,
            collection_container_weight:
              workplanState?.target?.stateActiveTasks?.includes(
                "collection_container_weight"
              )
                ? workplanState?.target?.collection_container_weight[1]
                : null,

            working_hour: workplanState?.target?.workingHours[1],
            priority: null,
            limitation: null,
            is_overwrite_container_full_alarm:
              workplanState?.is_overwrite_container_full_alarm,
            containers: [],
            container_groups: [],
            managed_routes:
              (workplanState?.selectedManagedRoute
                ? workplanState?.selectedManagedRoute.map((d) => d?.id)
                : []) ?? [],
            cities: [],
            zones: [],
            regions: [],
            sites: [],

          };

      if (workplanState?.editWorkplanPolicy ?? quickEditPolicy) {
        toast.info("Saving Policy");

        console.log("workState", workplanState?.day_week_month);
        let workplan = workplanState?.editWorkplanPolicy ?? quickEditPolicy;

        let placesBody = quickEditPolicy
          ? {
              assigned_drivers:
                (quickEditPolicy?.assigned_drivers
                  ? quickEditPolicy?.assigned_drivers.map((d) => d?.id)
                  : []) ?? [],
              assigned_vehicles:
                (quickEditPolicy?.assigned_vehicles
                  ? quickEditPolicy?.assigned_vehicles.map((d) => d?.id)
                  : []) ?? [],

              containers: quickEditPolicy?.containers
                ? quickEditPolicy?.containers.map((d) => d?.id)
                : [],
              container_groups: quickEditPolicy?.container_groups
                ? quickEditPolicy?.container_groups.map((d) => d?.id)
                : [],
              cities: quickEditPolicy?.cities
                ? quickEditPolicy?.cities.map((d) => d?.id)
                : [],
              zones: quickEditPolicy?.zones ? quickEditPolicy?.zones.map((d) => d?.id) : [],
              regions: quickEditPolicy?.regions
                ? quickEditPolicy?.regions.map((d) => d?.id)
                : [],
              sites: quickEditPolicy?.sites ? quickEditPolicy?.sites.map((d) => d?.id) : [],
              update_type:workplanState?.policy_update_type

            }
          : {
              assigned_drivers:
                workplanState?.assigned_driver.map((d) => d?.id) ?? [],
              assigned_vehicles:
                workplanState?.assigned_vehicle.map((d) => d?.id) ?? [],
              containers:
                workplanState?.assigned_containers.map((d) => d?.id) ?? [],
              container_groups:
                workplanState?.assigned_containerGroup.map((d) => d?.id) ?? [],
              cities:
                workplanState?.assigned_containerCities.map((d) => d?.id) ?? [],
              zones:
                workplanState?.assigned_containerZones.map((d) => d?.id) ?? [],
              regions:
                workplanState?.assigned_containerRegion.map((d) => d?.id) ?? [],
              sites:
                workplanState?.assigned_containerSite.map((d) => d?.id) ?? [],
                update_type:workplanState?.policy_update_type

            };

        const { data } = await axios3.patch(
          `/workplan/policy/${workplan?.id ?? workplan?.id}`,

          {
            ...finalBody,
            ...placesBody,
          }
        );
        dispatch(saveWorkplanPolicySuccess(data));
        toast.success("Policy edited");

        if (cb) {
          cb();
        }
      } else {
        if (!finalBody?.name) {
          toast.info("Please add policy name");
          dispatch(saveWorkplanPolicyFail(""));

          return;
        }
        toast.info("Saving Policy");

        const { data } = await axios3.post(`/workplan/policy/`, {
          ...finalBody,

          assigned_drivers:
            workplanState?.assigned_driver.map((d) => d?.id) ?? [],
          assigned_vehicles:
            workplanState?.assigned_vehicle.map((d) => d?.id) ?? [],
          containers:
            workplanState?.assigned_containers.map((d) => d?.id) ?? [],
          container_groups:
            workplanState?.assigned_containerGroup.map((d) => d?.id) ?? [],
          cities:
            workplanState?.assigned_containerCities.map((d) => d?.id) ?? [],
          zones: workplanState?.assigned_containerZones.map((d) => d?.id) ?? [],
          regions:
            workplanState?.assigned_containerRegion.map((d) => d?.id) ?? [],
          sites: workplanState?.assigned_containerSite.map((d) => d?.id) ?? [],
        });

        dispatch(saveWorkplanPolicySuccess(data));
        toast.success("Policy created");

        if (cb) {
          cb();
        }
      }
    } catch (error) {
      console.log("workplan save error", error);
      if (error && error?.response && error?.response?.status === 403) {
        toast.error("You do not have permission to perform this action.");
      }else{
        toast.error("Saving policy failed.");

      }
      dispatch(saveWorkplanPolicyFail(error));
    }
  };

export const saveWorkplanPolicyStart = (value) => {
  return {
    type: SAVE_WORKPLAN_POLICY_START,
    payload: value,
  };
};

export const saveWorkplanPolicySuccess = (value, edit = false) => {
  return {
    type: SAVE_WORKPLAN_POLICY_SUCCESS,
    payload: value,
  };
};
export const saveWorkplanPolicyFail = (value) => {
  return {
    type: SAVE_WORKPLAN_POLICY_FAIL,
    payload: value,
  };
};
export const resetWorkplanPolicy = () => {
  return {
    type: RESET_WORKPLAN_POLICY,
  };
};
export const fetchWorkplanPolicySave = (cb) => async (dispatch, getState) => {
  try {
    dispatch(fetchWorkplanPolicyStart());

    const { data } = await axios3.get(`/workplan/policy/`);

    dispatch(fetchWorkplanPolicySuccess(data));

    if (cb) {
      cb();
    }
  } catch (error) {
    console.log("workplan save error", error);
    if (error && error?.response && error?.response?.status === 403) {
      toast.error("You do not have permission to perform this action.");
    }
    dispatch(fetchWorkplanPolicyFail(error));
  }
};

export const fetchWorkplanPolicyStart = (value) => {
  return {
    type: FETCH_WORKPLAN_POLICY_START,
  };
};

export const fetchWorkplanPolicySuccess = (value, edit = false) => {
  return {
    type: FETCH_WORKPLAN_POLICY_SUCCESS,
    payload: value,
  };
};
export const fetchWorkplanPolicyFail = (value) => {
  return {
    type: FETCH_WORKPLAN_POLICY_FAIL,
    payload: value,
  };
};
export const deleteWorkplanPolicySave =
  (policy, cb) => async (dispatch, getState) => {
    try {
      dispatch(deleteWorkplanPolicyStart());
      const workplanState = getState().workplanReducer;

      const { data } = await axios3.delete(`/workplan/policy/${policy?.id}`);

      dispatch(deleteWorkplanPolicySuccess(policy));
      toast.success("Policy Deleted");

      if (cb) {
        cb();
      }
    } catch (error) {
      console.log("workplan save error", error);
      if (error && error?.response && error?.response?.status === 403) {
        toast.error("You do not have permission to perform this action.");
      }
      toast.error(translate("Something went wrong"));

      dispatch(deleteWorkplanPolicyFail(error));
    }
  };

export const deleteWorkplanPolicyStart = (value) => {
  return {
    type: DELETE_WORKPLAN_POLICY_START,
  };
};

export const deleteWorkplanPolicySuccess = (value, edit = false) => {
  return {
    type: DELETE_WORKPLAN_POLICY_SUCCESS,
    payload: { ...value, edit },
  };
};
export const deleteWorkplanPolicyFail = (value) => {
  return {
    type: DELETE_WORKPLAN_POLICY_FAIL,
    payload: value,
  };
};
export const executeWorkplanSave =
  (workplan, cb) => async (dispatch, getState) => {
    try {
      dispatch(executeWorkplanStart());

      const workplanState = getState().workplanReducer;
      const { data } = await axios3.post(`/workplan/initialize/`, {
        work_plan_id: workplan?.id,
        trigger_type: "MANUAL",
      });
      dispatch(onSelectCurrentWorkplan(workplan, false));
      dispatch(executeWorkplanSuccess(data));
      toast.success("Workplan executed successfully!");
      if (cb) {
        cb();
      }
    } catch (error) {
      console.log("error execute", error);
      dispatch(executeWorkplanFail(error));
    }
  };
export const exportWorkplanSummary =
  (email, cb) => async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;
    const authState = getState().authReducer;

      const { data } = await axios.post(
        `/api/work_plan/export_work_plan_summary/${workplanState?.selectedWorkplan?.id}`,
        {
          isHebrew: localStorage.getItem("language") === "he" ? true : false,
          email: email,
          file_format: "xls",
          cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

        }
      );
      toast.success("Workplan export successfully!");
      if (cb) {
        cb();
      }
    } catch (error) {
      console.log("error execute", error);
    }
  };



  export const dynamicUpdateWorkplanSave =(workplan,dyanmicUpdate, cb) =>async (dispatch, getState) => {
    try {
      const { data } = await axios3.patch(
        `/workplan/work_plan_update/${workplan?.id ?? workplan?.id}/`,

        {
          dynamic_update:dyanmicUpdate,
          work_plan_id:workplan?.id
        }
      );
    
      dispatch(onSelectCurrentWorkplan(workplan, false));

      if (cb) {
        cb();
      }
    } catch (error) {
      toast.error("Workplan update failed!");

      console.log("error execute", error);
      dispatch(executeWorkplanFail(error));
    }
  };

export const deactivateWorkplanSave =
  (workplan, autoSelect, preSelectedWorkplan = false, cb) =>
  async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;
      const { data } = await axios3.post(`/workplan/deactivate/`, {
        work_plan_id: workplan?.id,
        status_reason:
          workplan?.status === "DEACTIVATED" ? "ACTIVE" : "DEACTIVATED",
      });
      dispatch(onSelectCurrentWorkplan(workplan, false));

      toast.success("Workplan deactivated successfully!");
      if (cb) {
        cb();
      }
    } catch (error) {
      toast.error("Workplan deactivation failed!");

      console.log("error execute", error);
      dispatch(executeWorkplanFail(error));
    }
  };

export const executeWorkplanStart = (value) => {
  return {
    type: EXECUTE_WORKPLAN_START,
  };
};

export const executeWorkplanSuccess = (value) => {
  return {
    type: EXECUTE_WORKPLAN_SUCCESS,
    payload: value,
  };
};

export const executeWorkplanFail = (value) => {
  return {
    type: EXECUTE_WORKPLAN_FAIL,
  };
};

export const fetchWorkplan = (noLoading,shared='all') => async (dispatch, getState) => {
  try {
    const authState = getState().authReducer;
    const {
      searchCity,
      searchZone,
      searchCustomer,
      searchSite,
      searchRegion,
      searchVehicle,
      searchDriver,
      page,
      searchDateFrom,
      searchDateTo,
      searchExecutedDate,
      searchWord,
      searchStatus,
    } = getState().workplanReducer;

    const finalCity =
      searchCity && searchCity.length
        ? searchCity?.map((elem) => elem?.id).join(",")
        : undefined;
    const finalVehicle =
      searchVehicle && searchVehicle.length
        ? searchVehicle?.map((elem) => elem?.id).join(",")
        : undefined;
    const finalDriver =
      searchDriver && searchDriver.length
        ? searchDriver?.map((elem) => elem?.id).join(",")
        : undefined;
    const finalZone =
      searchZone && searchZone.length
        ? searchZone?.map((elem) => elem?.id).join(",")
        : undefined;
    const finalSite =
      searchSite && searchSite.length
        ? searchSite?.map((elem) => elem?.id).join(",")
        : undefined;
    const finalRegion =
      searchRegion && searchRegion.length
        ? searchRegion?.map((elem) => elem?.id).join(",")
        : undefined;
    const finalCustomer =
      searchCustomer && searchCustomer.length
        ? searchCustomer?.map((elem) => elem?.id).join(",")
        : undefined;
    //hide loading overlay for certain scenarios like on type search
    if (!noLoading) {
      dispatch(fetchWorkplanStart());
    }

    const { data } = await axios3.get(`/workplan/work_plan/`, {
      params: {
        page_size: 10 ?? 0,
        page: page * 10 ?? 0,
        cities: finalCity,
        sites: finalSite,
        regions: finalRegion,
        zones: finalZone,
        customer: finalCustomer,
        occurence_from: searchDateFrom,
        occurence_to: searchDateTo,
        last_executed_date: searchExecutedDate,
        workplan_name: !!searchWord.length ? searchWord : undefined,
        status: !!searchStatus.length
          ? searchStatus.map((el) => el?.value).join(",")
          : undefined,
        assigned_vehicles: finalVehicle,
        assigned_drivers: finalDriver,
        listType:shared ? shared : 'all'
      },
    });
    console.log("workplanlist", data);
    dispatch(fetchWorkplanSuccess(data));
    if (data.count !== 0) {
      dispatch(fetchWorkplanPerformance());
    }
  } catch (error) {
    console.log("workplan error", error);
    dispatch(fetchWorkplanFail(error));
  }
};
export const shareWorkplan = ({email, type,workplanId}) => async (dispatch, getState) => {
  try {
    const { data } = await axios3.post(`/workplan/share_to_customers/`, {
      "work_plan_id": workplanId,
      "emails": email.split(','),
      "role": type
  
    }
    )
    toast.success("Workplan shared successfully`");

  } catch (error) {
    toast.fail("Something went wrong");
    
  }
  
}

export const fetchWorkplanStart = (value) => {
  return {
    type: FETCH_WORKPLAN_START,
  };
};

export const fetchWorkplanSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanFail = (value) => {
  return {
    type: FETCH_WORKPLAN_FAIL,
    payload: value,
  };
};

export const workplanDashboardDelete = (id) => async (dispatch, getState) => {
  try {
    dispatch(workplanDashboardDeleteStart());

    const response = await axios3.delete(`/workplan/work_plan_delete/${id}`);
    if (response && response.status === 204) {
      dispatch(workplanDashboardDeleteSuccess(id));
      dispatch(resetWorkplanFilter(id));
      toast.success("Workplan successfully deleted");
    }
  } catch (error) {
    console.log("error", error);
    dispatch(workplanDashboardDeleteFail(error));
  }
};

export const workplanDashboardDeleteStart = () => {
  return {
    type: WORKPLAN_DASHBOARD_DELETE_START,
    payload: {},
  };
};

export const workplanDashboardDeleteSuccess = (updatedDriver) => {
  return { type: WORKPLAN_DASHBOARD_DELETE_SUCCESS, payload: updatedDriver };
};

export const workplanDashboardDeleteFail = () => {
  return {
    type: WORKPLAN_DASHBOARD_DELETE_FAIL,
    payload: {},
  };
};

export const onSelectWorkplan =
  (id, type, workplan) => async (dispatch, getState) => {
    const { workplanList } = getState().workplanReducer;
    try {
      if (id) {
        const favorite = workplanList.find((el) => el?.id === id);
        if (favorite) {
          const { data } = await axios.get(`/api/workplan/work_plan/${id}/`);

          dispatch(selectWorkplan(id, data ?? []));

          dispatch(
            setWorkplanAllFilter({
              showWorkplanRoute: true,
              previewWorkplan: false,
            })
          );
        }
      } else {
        dispatch(
          setWorkplanAllFilter({
            selectedWorkplan: null,
          })
        );
      }
    } catch (error) {
      console.log("error", error);
      if (id) {
        const favorite = workplanList.find((el) => el?.id === id);
        if (favorite) {
          dispatch(selectWorkplan(id, []));
          dispatch(
            setWorkplanAllFilter({
              showWorkplanRoute: true,

              previewWorkplan: false,
            })
          );
        }
      } else {
        dispatch(
          setWorkplanAllFilter(
            {
              selectedWorkplan: null,
            },
            []
          )
        );
      }
    }
  };

export const onSelectCurrentWorkplan =
  (workplan, edit = false, noResult = false) =>
  async (dispatch, getState) => {
    const { searchWorkplanList, selectedWorkplan, wasteOrigin } =
      getState().workplanReducer;
      const authState = getState().authReducer;
    try {
      const { data: latestWorkplanDetail } = await axios3.get(
        `/workplan/work_plan/${workplan?.id}`,
        {
          params:{
            cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
  
              }
        }
      );

      if (!edit) {
        dispatch(
          setWorkplanAllFilter({
            selectWorkplanLoading: true,
          })
        );
        //get container list of workplan

        let allContainers = [];
        console.log("workplan", workplan);
        if (!noResult && workplan?.last_executed) {
          try {
            const query = {
              date: workplan?.last_executed
                ? moment(workplan?.last_executed).format("YYYY-MM-DD")
                : null,
              workplan_id: workplan?.id,
              status: "ENDED",
            };
            const { data } = await axios3.get(`/workplan/workplan_details/`, {
              params: {
                ...query,
              },
            });
            dispatch(
              setWorkplanAllFilter({
                completedDetails:
                  data &&
                  data?.result?.hasOwnProperty("collected_planned_count")
                    ? data.result
                    : null,
                currentWpReportDate: moment(workplan?.last_executed).format(
                  "YYYY-MM-DD"
                ),
                activeWorkplanResult: {
                  id: workplan?.id,
                  name: workplan?.name,
                  ...data?.result,
                },
              })
            );
          } catch (error) {
            dispatch(
              setWorkplanAllFilter({
                completedDetails: null,
              })
            );
          }
        }

        try {
          const { data } = await axios3.get(
            `workplan/workplan_status/${workplan?.id}`
          );
          if (
            data?.data &&
            data?.data?.containers &&
            !!data?.data?.containers.length
          ) {
            const finalContainer = !!data?.data?.containers.length
              ? data?.data?.containers
                  .map((el) => el?.imei)
                  .reduce((f, s) => `${f}','${s}`)
              : [];
              const finalContainerIds = !!data?.data?.containers.length
              ? data?.data?.containers
                  .map((el) => el?.container_id)
                  .reduce((f, s) => `${f}','${s}`)
              : [];
            const [containerSensorResponse] = await Promise.all([
              axios.post(`/api/container/latest_container_details`, {
                imei: finalContainer ? "'" + finalContainer + "'" : undefined,
    container_ids: finalContainerIds ? "'" + finalContainerIds + "'" : undefined,
    cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

              }),
            ]);
            allContainers = containerSensorResponse?.data
              ? uniqBy(containerSensorResponse?.data, "CONTAINER_ID")
              : [];
          }
console.log('searchWorkplanList==>',searchWorkplanList)

          dispatch(
            setWorkplanAllFilter({
              selectedWorkplan: latestWorkplanDetail,
              selectedWorkplanCountainers: allContainers,
              plannedContainerCount: data?.data?.count ?? 0,

              selectWorkplanLoading: false,
              searchWorkplanList:
                searchWorkplanList && !!searchWorkplanList.length
                  ? searchWorkplanList.find(
                      (d) => d?.id === latestWorkplanDetail?.id
                    )
                    ? searchWorkplanList.map((el) =>
                        el?.id === latestWorkplanDetail?.id
                          ? latestWorkplanDetail
                          : el
                      )
                    : [...searchWorkplanList, latestWorkplanDetail]
                  : [],
            })
          );
        } catch (error) {
console.log('searchWorkplanList==>',searchWorkplanList,getState())
          
          dispatch(
            setWorkplanAllFilter({
              selectedWorkplan: latestWorkplanDetail,
              selectedWorkplanCountainers: allContainers,
              plannedContainerCount:0,

              selectWorkplanLoading: false,
              searchWorkplanList: searchWorkplanList && !!searchWorkplanList.length
                ? searchWorkplanList.map((el) =>
                    el?.id === latestWorkplanDetail?.id
                      ? latestWorkplanDetail
                      : el
                  )
                : [],
            })
          );
        }

        dispatch(fetchWorkplanActualRoute());

        dispatch(fetchWorkplanPerformance());
      } else {
        dispatch(
          setWorkplanAllFilter({
            selectWorkplanForEditLoading: true,
          })
        );

        dispatch(
          setWorkplanAllFilter({
            previewMode: edit,
            workplanName: latestWorkplanDetail.name,
            selectedCity:
              (latestWorkplanDetail.cities
                ? latestWorkplanDetail.cities.map((el) => el?.name)
                : []) ?? [],

            custom_collected_container_number:
              latestWorkplanDetail?.custom_collected_container_number,
            selectedZone:
              (latestWorkplanDetail.zones
                ? latestWorkplanDetail.zones?.map((el) => el?.name)
                : []) ?? [],
            selectedSite:
              (latestWorkplanDetail.sites
                ? latestWorkplanDetail.sites?.map((el) => el?.name)
                : []) ?? [],
            selectedRegion:
              (latestWorkplanDetail.regions
                ? latestWorkplanDetail.regions?.map((el) => el?.name)
                : []) ?? [],
            containerGroup:
              (latestWorkplanDetail.container_group_id
                ? latestWorkplanDetail.container_group_id
                : []) ?? [],
            // selectedLocation:
            //   (latestWorkplanDetail.location
            //     ? latestWorkplanDetail.location.map((el) => el?.name)
            //     : []) ?? [],

            totalContainers: latestWorkplanDetail.total_containers
              ? latestWorkplanDetail.total_containers
              : 0,
            lastExecutionDate: latestWorkplanDetail.last_schedule_date
              ? latestWorkplanDetail.last_schedule_date
              : null,
            selectedContainers:
              (latestWorkplanDetail.container_id
                ? latestWorkplanDetail.container_id
                : []) ?? [],
            selectedVehicle:
              (latestWorkplanDetail.selectedVehicle
                ? latestWorkplanDetail.selectedVehicle
                : []) ?? [],
            start_date:
              (latestWorkplanDetail.schedule_date
                ? latestWorkplanDetail.schedule_date.split("T")[0]
                : moment().format("YYYY-MM-DD")) ??
              moment().format("YYYY-MM-DD"),
            end_date:
              (latestWorkplanDetail.end_date
                ? latestWorkplanDetail.end_date.split("T")[0]
                : moment().format("YYYY-MM-DD")) ??
              moment().format("YYYY-MM-DD"),
            day_week_month:
              latestWorkplanDetail.repeat !== "MONTH"
                ? latestWorkplanDetail.week_days
                : [
                    latestWorkplanDetail.week_days[0],
                    { dateTo: latestWorkplanDetail.month_type_date },
                  ],

            start_time: {
              hours:
                (latestWorkplanDetail.schedule_date
                  ? latestWorkplanDetail.schedule_date
                      ?.split("T")[1]
                      ?.split(":")[0]
                  : "12") ?? "12",
              minutes:
                (latestWorkplanDetail.schedule_date
                  ? latestWorkplanDetail.schedule_date
                      ?.split("T")[1]
                      ?.split(":")[1]
                  : "00") ?? "00",
              type: latestWorkplanDetail.start_time_type ?? "am",
            },
            repeat: latestWorkplanDetail.day_week_month
              ? latestWorkplanDetail.day_week_month
              : "DAY",
            period: latestWorkplanDetail.period ?? 3,

            type: latestWorkplanDetail.type ?? "container",

            activeDriver: latestWorkplanDetail.driver ?? null,
            dashboardType: latestWorkplanDetail?.waste_origin
              ? wasteOrigin.find(
                  (d) => d?.id === latestWorkplanDetail?.waste_origin
                )?.type
              : null,
              dynamicUpdate:latestWorkplanDetail?.dynamic_update

          })
        );
        dispatch(
          setWorkplanAllFilter({
            selectedPolicy: [],
          })
        );
        let policyDetailList=[]
         //fetch policy detail and set in reducer
       
        for (let index = 0; index < latestWorkplanDetail?.policies.length; index++) {
          const policy = latestWorkplanDetail?.policies[index];
          dispatch(fetchSelectedPolicyStart(policy));
          const { data } = await axios3.get(
            `/workplan/policy/${policy?.id ?? policy?.id}`
          );
          policyDetailList = [...policyDetailList,data]
           
        }
       
        dispatch(
          setWorkplanAllFilter({
            selectedPolicy:policyDetailList
          })
        );
       

        dispatch(
          setWorkplanAllFilter({
            editWorkplan: {
              ...latestWorkplanDetail,
            },
          })
        );
        dispatch(
          setWorkplanAllFilter({
            selectWorkplanForEditLoading: false,
          })
        );
      }
    } catch (error) {
      console.log(error);
      const finalWorkplan = {
        ...workplan,
        status: "INACTIVE",
      };

      dispatch(
        setWorkplanAllFilter({
          selectedWorkplan: finalWorkplan,
          searchWorkplanList:  searchWorkplanList && !!searchWorkplanList.length
            ? searchWorkplanList.map((el) =>
                el?.id === finalWorkplan?.id ? finalWorkplan : el
              )
            : [],
          selectedWorkplanCountainers: [],
          selectWorkplanLoading: false,
          plannedContainerCount:0,
          selectWorkplanLoading: false
        })
      );
      dispatch(fetchWorkplanActualRoute());
    }
  };

export const selectWorkplan = (id, data) => {
  return {
    type: SELECT_WORKPLAN,
    payload: { id, data },
  };
};

export const fetchDriverList = () => async (dispatch, getState) => {
  try {
    dispatch(fetchDriverListStart());

    const { data } = await axios3.get(`fleet/driversNameListing/`);
    dispatch(fetchDriverListSuccess(data?.results));
  } catch (error) {
    console.log("error", error);
    fetchDriverListFail(error);
  }
};
export const fetchDriverListStart = (data) => ({
  type: FETCH_DRIVER_LIST_START,
});
export const fetchDriverListFail = (data) => ({
  type: FETCH_DRIVER_LIST_FAIL,
  payload: data,
});
export const fetchDriverListSuccess = (data) => ({
  type: FETCH_DRIVER_LIST_SUCCESS,
  payload: data,
});

export const compareWorkplan =
  (page = 1, offset = 10) =>
  async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;

      dispatch(compareWorkplanStart());

      const { data } = await axios.get(
        `/api/work_plan/executed_data/${workplanState?.selectedWorkplan?.id}`,
        {
          params: {
            page: page ?? 1,
            offset: offset ?? 0,
            occurence_from: workplanState?.selectedDate.dateFrom,
            occurence_to: workplanState?.selectedDate.dateTo,
          },
        }
      );
      dispatch(compareWorkplanSuccess(data));
      dispatch(
        setWorkplanAllFilter({
          isCompareMode: true,
        })
      );
    } catch (error) {
      console.log("error", error);
      dispatch(compareWorkplanFail(error));
    }
  };

export const compareWorkplanStart = (data) => ({
  type: COMPARE_WORKPLAN_START,
});
export const compareWorkplanFail = (data) => ({
  type: COMPARE_WORKPLAN_FAIL,
  payload: data,
});
export const compareWorkplanSuccess = (data) => ({
  type: COMPARE_WORKPLAN_SUCCESS,
  payload: data,
});

export const onGetSummaryWorkplan =
  (page = 1, offset = 0, cb) =>
  async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;

      dispatch(getSummaryWorkplanStart(workplanState?.executedData));
      const { data } = await axios.get(
        `/api/work_plan/report/summery/${workplanState?.selectedWorkplan?.id}`,
        {
          params: {
            page: page ?? 1,
            offset: 10 ?? 0,
            occurence_from:
              moment(workplanState?.executedData?.EXECUTION_DATE).format(
                "YYYY-MM-DD"
              ) ?? moment().format("YYYY-MM-DD"),
            occurence_to:
              moment(workplanState?.executedData?.EXECUTION_DATE).format(
                "YYYY-MM-DD"
              ) ?? moment().format("YYYY-MM-DD"),
          },
        }
      );
      dispatch(getSummaryWorkplanSuccess(data));
      if (cb) {
        cb();
      }
    } catch (error) {
      console.log("error", error);
      getSummaryWorkplanFail(error);
    }
  };

export const getSummaryWorkplanStart = (data) => ({
  type: GET_SUMMARY_WORKPLAN_START,
});
export const getSummaryWorkplanFail = (data) => ({
  type: GET_SUMMARY_WORKPLAN_FAIL,
  payload: data,
});
export const getSummaryWorkplanSuccess = (data) => ({
  type: GET_SUMMARY_WORKPLAN_SUCCESS,
  payload: data,
});

export const onGetDetailedWorkplan =
  (page = 1, offset = 0, cb) =>
  async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;

      dispatch(getDetailedWorkplanStart(workplanState?.executedData));

      const { data } = await axios.get(
        `/api/work_plan/report/details/${workplanState?.selectedWorkplan?.id}`,
        {
          params: {
            page: page ?? 1,
            offset: 10 ?? 0,
            occurence_from:
              moment(workplanState?.executedData?.EXECUTION_DATE).format(
                "YYYY-MM-DD"
              ) ?? moment().format("YYYY-MM-DD"),
            occurence_to:
              moment(workplanState?.executedData?.EXECUTION_DATE).format(
                "YYYY-MM-DD"
              ) ?? moment().format("YYYY-MM-DD"),
          },
        }
      );
      dispatch(getDetailedWorkplanSuccess(data));
      if (cb) {
        cb();
      }
    } catch (error) {
      console.log("error", error);
      getDetailedWorkplanFail(error);
    }
  };

export const getDetailedWorkplanStart = (data) => ({
  type: GET_DETAILED_WORKPLAN_START,
});
export const getDetailedWorkplanFail = (data) => ({
  type: GET_DETAILED_WORKPLAN_FAIL,
  payload: data,
});
export const getDetailedWorkplanSuccess = (data) => ({
  type: GET_DETAILED_WORKPLAN_SUCCESS,
  payload: data,
});

export const onDownloadSummary = () => async (dispatch, getState) => {
  try {
    const { data } = await axios.get(
      "/api/work_plan/report/summery/4/download"
    );
    dispatch(getSummaryDownloadData(data));
  } catch (error) {
    console.log(error);
  }
};

export const getSummaryDownloadData = (data) => {
  return {
    type: GET_SUMMARY_DOWNLOAD_DATA,
    payload: data,
  };
};

export const onSaveNote =
  ({ executedData, note }, cb) =>
  async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;

      dispatch(onSaveNoteStart(workplanState?.executedData));

      const { data } = await axios.post(
        `/api/work_plan/update_work_plan_schedule_by_schedule_id/${executedData?.WORK_PLAN_SCHEDULE_ID}`,
        {
          note,
        }
      );
      dispatch(onSaveNoteSuccess({ ...executedData, note: data?.note }));

      toast.success(executedData?.NOTES ? "Note updated" : "Note created");
      if (cb) {
        cb();
      }
    } catch (error) {
      console.log("error", error);
      onSaveNoteFail(error);
    }
  };

export const onSaveNoteStart = (data) => ({
  type: ADD_NOTE_WORKPLAN_START,
});
export const onSaveNoteFail = (data) => ({
  type: ADD_NOTE_WORKPLAN_FAIL,
  payload: data,
});
export const onSaveNoteSuccess = (data) => ({
  type: ADD_NOTE_WORKPLAN_SUCCESS,
  payload: data,
});

export const fetchWorkplanPerformance = () => async (dispatch, getState) => {
  try {
    const authState = getState().authReducer;
    const {
      searchWorkplanList: workplanList,
      performanceGroupBy,
      performanceContainerCollection,
      selectedDriverGraph,
      selectedVehicleGraph,
      selectedDate,
      selectedWorkplan,
      selectedCustomerGraph,
      selectedCities,
      selectedSites,
      selectedRegions,
      selectedZones,
      searchDateFrom,
      searchDateTo,
    } = getState().workplanReducer;
    dispatch(fetchWorkplanPerformanceStart());

    const finalWorkplan = selectedWorkplan ? selectedWorkplan?.id : undefined;

    const final_driver_ids = !!selectedDriverGraph.length
      ? selectedDriverGraph.join(",")
      : undefined;

    const final_license_plate_ids = !!selectedVehicleGraph.length
      ? selectedVehicleGraph.join(",")
      : undefined;

    const finalCustomer = !!selectedCustomerGraph.length
      ? selectedCustomerGraph.join(",")
      : undefined;
    const finalCities = !!selectedCities.length
      ? selectedCities.join(",")
      : undefined;
    const finalSites = !!selectedSites.length
      ? selectedSites.join(",")
      : undefined;
    const finalRegions = !!selectedRegions.length
      ? selectedRegions.join(",")
      : undefined;
    const finalZones = !!selectedZones.length
      ? selectedZones.join(",")
      : undefined;
    if (finalWorkplan) {
    }
    try {
      let finalData = [];

      const { data } = await axios3.get(
        performanceContainerCollection
          ? `workplan/workplan_container_performance`
          : `workplan/workplan_duration_performance`,
        {
          params: {
            group_by:
              performanceGroupBy === "daily" ? "day" : performanceGroupBy,
            container_collection: performanceContainerCollection,
            occurence_from: searchDateFrom,
            occurence_to: searchDateTo,
            work_plan_id: finalWorkplan,
          },
        }
      );
      if (!performanceContainerCollection) {
        //convert sec to hours
        finalData =
          data?.results && !!data?.results.length
            ? data?.results.map((el) => ({
                ...el,
                VALUE: Math.ceil(el?.VALUE / 60),
              }))
            : data?.results;
      } else {
        finalData = data?.results;
      }
      dispatch(fetchWorkplanPerformanceSuccess(finalData));
    } catch (error) {
      console.log("error", error);
      dispatch(fetchWorkplanPerformanceFail(error));
    }

    try {
      const { data: vehicledata } = await axios3.get(
        `workplan/workplan_vehicle_performance`,
        {
          params: {
            work_plan_id: finalWorkplan,
            group_by: performanceGroupBy,
            container_collection: performanceContainerCollection,
            occurence_from: searchDateFrom,
            occurence_to: searchDateTo,
            zones: finalZones ? finalZones : undefined,
            sites: finalSites ? finalSites : undefined,
            cities: finalCities ? finalCities : undefined,
            region: finalRegions ? finalRegions : undefined,
            drivers: final_driver_ids ? final_driver_ids : undefined,
            customers: finalCustomer ? finalCustomer : undefined,
            vehicles: final_license_plate_ids
              ? final_license_plate_ids
              : undefined,
          },
        }
      );
      dispatch(fetchWorkplanVehicleSuccess(vehicledata));
    } catch (error) {
      dispatch(fetchWorkplanPerformanceFail(error));
    }
  } catch (error) {
    dispatch(fetchWorkplanPerformanceFail(error));
  }
};

export const fetchWorkplanPerformanceStart = (value) => {
  return {
    type: FETCH_WORKPLAN_PERFORMANCE_START,
  };
};

export const fetchWorkplanPerformanceSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_PERFORMANCE_SUCCESS,
    payload: value,
  };
};
export const fetchWorkplanVehicleSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_VEHICLE_DATA_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanPerformanceFail = (value) => {
  return {
    type: FETCH_WORKPLAN_PERFORMANCE_FAIL,
    payload: value,
  };
};

export const fetchWorkplanDetails = () => async (dispatch, getState) => {
  try {
    const authState = getState().authReducer;
    const { workplanList, selectedWorkplan } = getState().workplanReducer;

    dispatch(fetchWorkplanDetailsStart());

    const finalWorkplan = !!workplanList.length
      ? workplanList.map((el) => el?.id).reduce((f, s) => `${f}','${s}`)
      : undefined;

    let res;
    if (selectedWorkplan) {
      if (getWorkplanType[selectedWorkplan?.status] === "FINISHED") {
        try {
          const { data } = await axios.get(
            `/api/work_plan/completed_status_details/${selectedWorkplan?.id}`,
            {
              params: {},
            }
          );
          res = data;
        } catch (error) {
          console.log(error);
          dispatch(fetchWorkplanDetailsFail(error));
        }
      } else if (getWorkplanType[selectedWorkplan?.status] === "IN PROGRESS") {
        try {
          const { data } = await axios.get(
            `/api/work_plan/inprogress_status_details/${selectedWorkplan?.id}`,
            {
              params: {},
            }
          );
          res = data;
        } catch (error) {
          console.log(error);

          dispatch(fetchWorkplanDetailsFail(error));
        }
      } else {
        try {
          const { data } = await axios.get(
            `/api/work_plan/active_status_detail/${selectedWorkplan?.id}`,
            {
              params: {},
            }
          );
          res = data;
        } catch (error) {
          console.log(error);

          dispatch(fetchWorkplanDetailsFail(error));
        }
      }
    }

    dispatch(fetchWorkplanDetailsSuccess(res));
  } catch (error) {
    console.log(error);

    dispatch(fetchWorkplanDetailsFail(error));
  }
};

export const fetchWorkplanDetailsStart = (value) => {
  return {
    type: FETCH_WORKPLAN_DETAILS_START,
  };
};

export const fetchWorkplanDetailsSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_DETAILS_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanDetailsFail = (value) => {
  return {
    type: FETCH_WORKPLAN_DETAILS_FAIL,
    payload: value,
  };
};

export const fetchWorkplanActualRoute = () => async (dispatch, getState) => {
  try {
    const authState = getState().authReducer;
    const { selectedWorkplan } = getState().workplanReducer;
    if (selectedWorkplan && selectedWorkplan?.id !== "new") {
      dispatch(fetchWorkplanActualRouteStart());

      const { data: containerData } = await axios.get(
        `/api/work_plan/actual_route/${selectedWorkplan?.id}`,
        {
          params: {
            occurence_from: selectedWorkplan?.last_schedule_date
              ? moment(selectedWorkplan?.last_schedule_date).format(
                  "YYYY-MM-DD"
                )
              : undefined,
            occurence_to: selectedWorkplan?.last_schedule_date
              ? moment(selectedWorkplan?.last_schedule_date).format(
                  "YYYY-MM-DD"
                )
              : undefined,
          },
        }
      );

      let containerSensorData = [];
      try {
        const finalContainer = containerData
          .map((elem) => elem?.CONTAINER_ID)
          .reduce((f, s) => `${f}','${s}`);

        // const [containerSensorResponse] = await Promise.all([
        //   axios.post(`/api/container/latest_container_details`, {
        //     imei: finalContainer ? "'" + finalContainer + "'" : undefined,
        //   }),
        // ]);
        // containerSensorData = containerSensorResponse?.data ?? [];
      } catch {
        dispatch(fetchWorkplanActualRouteSuccess(containerData));
      }

      dispatch(
        fetchWorkplanActualRouteSuccess(
          containerData.map((elem) => {
            const selected = containerSensorData.find(
              (el) => el?.CONTAINER_ID === elem?.CONTAINER_ID
            );
            return { ...elem, ...selected };
          })
        )
      );
    }
  } catch (error) {
    console.log(error);

    dispatch(fetchWorkplanActualRouteFail(error));
  }
};

export const fetchWorkplanActualRouteStart = (value) => {
  return {
    type: FETCH_WORKPLAN_ACTUAL_ROUTE_START,
  };
};

export const fetchWorkplanActualRouteSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_ACTUAL_ROUTE_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanActualRouteFail = (value) => {
  return {
    type: FETCH_WORKPLAN_ACTUAL_ROUTE_FAIL,
    payload: value,
  };
};

export const filterVehicles = () => async (dispatch, getState) => {
  const siteState = getState().siteReducer;
  const regionState = getState().regionReducer;
  const zoneState = getState().zoneReducer;
  const workplanState = getState().workplanReducer;

  const finalCityIds = workplanState?.cityData
    ? workplanState?.cityData
        .filter((el) => workplanState?.selectedCity.includes(el?.name))
        .map((data) => data?.id)
    : [];
  const finalZoneIds = zoneState?.allZone?.results
    ?.filter((el) => workplanState?.selectedZone?.includes(el?.name))
    ?.map((el) => el?.id);

  const finalSiteIds = siteState?.allSite?.results
    ?.filter((el) => workplanState?.selectedSite?.includes(el?.name))
    ?.map((el) => el?.id);
  const finalRegionIds = regionState?.allRegion?.results
    ?.filter((el) => workplanState?.selectedRegion?.includes(el?.name))
    ?.map((el) => el?.id);
  let url = `/fleet/allVehicles/?&page=0&page_size=999999`;

  if (finalCityIds && finalCityIds?.length > 0)
    url += `&link_city=${finalCityIds}`;
  if (finalZoneIds && finalZoneIds?.length > 0)
    url += `&link_zone=${finalZoneIds}`;
  if (finalSiteIds && finalSiteIds?.length > 0)
    url += `&link_site=${finalSiteIds}`;
  if (finalRegionIds && finalRegionIds?.length > 0)
    url += `&link_region=${finalRegionIds}`;

  const vehicleListResponse = axios3.get(url);

  vehicleListResponse
    ?.then((res) => {
      console.log("listvehicle", res);
      dispatch(
        setWorkplanAllFilter({
          vehicleListing: res?.data?.results ?? [],
        })
      );
    })
    .catch((err) => {
      console.log(err);
    });
};

export const saveWorkplanRuleSave = (cb) => async (dispatch, getState) => {
  try {
    dispatch(saveWorkplanRuleStart());

    const {
      newRule: {
        id,
        containers,
        name,
        regular_bin_vehicles,
        larger_container_vehicles,
        container_groups,
        container_sites,
        container_regions,
        type,
      },
      newRule,
      editWorkplan,
      previewMode,
      containerOptions,
      thresholdList,
      allSelectedRuleList,
    } = getState().workplanReducer;
    console.log(
      "payloaddd",
      containerOptions,
      containers,
      newRule,
      regular_bin_vehicles,
      larger_container_vehicles
    );
    const authState = getState().authReducer;
    const userDetails = authState?.AuthData?.userDetails;
    if (!type && id) {
      if (
        (containers && !!containers.length) ||
        (container_groups && !!container_groups.length) ||
        (container_sites && !!container_sites.length) ||
        (container_regions && !!container_regions.length)
      ) {
        const { data } = await axios3.patch(
          `workplan/waste_category_update/${id}/`,
          {
            name: name, // required
            customer:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id,
            contract: authState?.AuthData?.userDetails?.contract_id,
            containers:
              containers && containers?.length
                ? containers?.map((el) =>
                    typeof el === "object" ? el?.value : el
                  )
                : [], // id

            container_groups:
              container_groups && !!container_groups.length
                ? container_groups?.map((el) =>
                    typeof el === "object" ? el?.value : el
                  )
                : [], // id
            container_sites:
              container_sites && !!container_sites.length
                ? container_sites?.map((el) =>
                    typeof el === "object" ? el?.value : el
                  )
                : [], // id
            container_regions:
              container_regions && !!container_regions.length
                ? container_regions?.map((el) =>
                    typeof el === "object" ? el.value : el
                  )
                : [],

            regular_bin_vehicles:
              regular_bin_vehicles && !!regular_bin_vehicles.length
                ? regular_bin_vehicles?.map((el) =>
                    typeof el === "object" ? el?.value : el
                  )
                : [],
            larger_container_vehicles:
              larger_container_vehicles && !!larger_container_vehicles.length
                ? larger_container_vehicles?.map((el) =>
                    typeof el === "object" ? el?.value : el
                  )
                : [],
          }
        );
        const formattedValue = {
          ...data,
          containers: !!data?.containers.length
            ? data?.containers.map((el) => ({ name: el?.name, value: el?.id }))
            : [],
          container_groups: !!data?.container_groups.length
            ? data?.container_groups.map((el) => ({
                name: el?.name,
                value: el?.id,
              }))
            : [],
          container_regions: !!data?.container_regions.length
            ? data?.container_regions.map((el) => ({
                name: el?.name,
                value: el?.id,
              }))
            : [],
          container_sites: !!data?.container_sites.length
            ? data?.container_sites.map((el) => ({
                name: el?.name,
                value: el?.id,
              }))
            : [],
          larger_container_vehicles: !!data?.larger_container_vehicles.length
            ? data?.larger_container_vehicles.map((el) => ({
                name: el?.vehicle_name,
                value: el?.id,
              }))
            : [],
          regular_bin_vehicles: !!data?.regular_bin_vehicles.length
            ? data?.regular_bin_vehicles.map((el) => ({
                name: el?.vehicle_name,
                value: el?.id,
              }))
            : [],
        };

        //mutate threshold to show currate value in preview screen
        dispatch(saveWorkplanRuleSuccess(formattedValue));
        dispatch(
          setWorkplanAllFilter({
            allSelectedRuleList: [...allSelectedRuleList, id],
          })
        );
        const finalThresholdList = thresholdList.map((threshold) => {
          let newRule = threshold?.rules.map((rule) => {
            if (rule?.id === id) {
              return formattedValue;
            }
            return rule;
          });
          return { ...threshold, rules: newRule };
        });
        dispatch(
          setWorkplanAllFilter({
            allSelectedRuleList: [...allSelectedRuleList, data?.id],
          })
        );
        dispatch(
          setWorkplanAllFilter({
            thresholdList: finalThresholdList,
          })
        );
      } else {
        toast.error("Please select atleast one value.");
        dispatch(saveWorkplanRuleFail());
      }
    } else {
      if (
        (containers && !!containers.length) ||
        (container_groups && !!container_groups.length) ||
        (container_sites && !!container_sites.length) ||
        (container_regions && !!container_regions.length)
      ) {
        const { data } = await axios3.post(`workplan/waste_category_create/`, {
          name: name, // required
          customer:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id,
          contract: authState?.AuthData?.userDetails?.contract_id,
          containers:
            containers && containers?.length
              ? containers?.map((el) =>
                  typeof el === "object" ? el?.value : el
                )
              : [], // id

          container_groups:
            container_groups && !!container_groups.length
              ? container_groups?.map((el) =>
                  typeof el === "object" ? el?.value : el
                )
              : [], // id
          container_sites:
            container_sites && !!container_sites.length
              ? container_sites?.map((el) =>
                  typeof el === "object" ? el?.value : el
                )
              : [], // id
          container_regions:
            container_regions && !!container_regions.length
              ? container_regions?.map((el) =>
                  typeof el === "object" ? el.value : el
                )
              : [],

          regular_bin_vehicles:
            regular_bin_vehicles && !!regular_bin_vehicles.length
              ? regular_bin_vehicles?.map((el) =>
                  typeof el === "object" ? el.value : el
                )
              : [],
          larger_container_vehicles:
            larger_container_vehicles && !!larger_container_vehicles.length
              ? larger_container_vehicles?.map((el) =>
                  typeof el === "object" ? el.value : el
                )
              : [],
        });
        const formattedValue = {
          ...data,
          containers: !!data?.containers.length
            ? data?.containers.map((el) => ({ name: el?.name, value: el?.id }))
            : [],
          container_groups: !!data?.container_groups.length
            ? data?.container_groups.map((el) => ({
                name: el?.name,
                value: el?.id,
              }))
            : [],
          container_regions: !!data?.container_regions.length
            ? data?.container_regions.map((el) => ({
                name: el?.name,
                value: el?.id,
              }))
            : [],
          container_sites: !!data?.container_sites.length
            ? data?.container_sites.map((el) => ({
                name: el?.name,
                value: el?.id,
              }))
            : [],
          larger_container_vehicles: !!data?.larger_container_vehicles.length
            ? data?.larger_container_vehicles.map((el) => ({
                name: el?.vehicle_name,
                value: el?.id,
              }))
            : [],
          regular_bin_vehicles: !!data?.regular_bin_vehicles.length
            ? data?.regular_bin_vehicles.map((el) => ({
                name: el?.vehicle_name,
                value: el?.id,
              }))
            : [],
        };
        dispatch(saveWorkplanRuleSuccess(formattedValue));
        dispatch(
          setWorkplanAllFilter({
            allSelectedRuleList: [...allSelectedRuleList, data?.id],
          })
        );
      } else {
        toast.error("Please select atleast one value.");
        dispatch(saveWorkplanRuleFail());
      }
    }

    if (cb) {
      cb();
    }
  } catch (error) {
    console.log("workplan save error", error);
    dispatch(saveWorkplanRuleFail(error));
  }
};

export const saveWorkplanRuleStart = (value) => {
  return {
    type: SAVE_WORKPLAN_RULE_START,
  };
};

export const saveWorkplanRuleSuccess = (value) => {
  return {
    type: SAVE_WORKPLAN_RULE_SUCCESS,
    payload: value,
  };
};

export const saveWorkplanRuleFail = (value) => {
  return {
    type: SAVE_WORKPLAN_RULE_FAIL,
    payload: value,
  };
};

export const deleteWorkplanSuccess = (value) => {
  return {
    type: DELETE_WORKPLAN_RULE_SUCCESS,
    payload: value,
  };
};

export const deleteWorkplanRuleDelete =
  (rule, cb) => async (dispatch, getState) => {
    const { ruleList } = getState().workplanReducer;
    try {
      dispatch(deleteWorkplanRuleStart());
      const response = await axios3.delete(
        `workplan/waste_category_delete/${rule?.id}/`
      );
      if (response && response.status === 204) {
        const filteredRules = ruleList?.filter((each) => each?.id !== rule?.id);

        dispatch(deleteWorkplanRuleSuccess(filteredRules));
        toast.success("Waste Category deleted successfully");
      }
    } catch (error) {
      console.log(error);
      dispatch(deleteWorkplanRuleFailure());
    }
  };

export const deleteWorkplanRuleStart = (value) => {
  return {
    type: DELETE_WORKPLAN_RULE_START,
    payload: value,
  };
};
export const deleteWorkplanRuleSuccess = (value) => {
  return {
    type: DELETE_WORKPLAN_RULE_SUCCESS,
    payload: value,
  };
};

export const deleteWorkplanRuleFailure = (value) => {
  return {
    type: DELETE_WORKPLAN_RULE_FAIL,
    payload: value,
  };
};


export const removeSharedCustomer =(workplan,customerId, cb) =>async (dispatch, getState) => {
  try {
    const { data } = await axios3.patch(
      `/workplan/remove_customers_workplan/`,

      {
        work_plan_id:workplan?.id,
        customer_ids:[customerId]
      }
    );
  

    if (cb) {
      cb();
    }
  } catch (error) {
    toast.error("Workplan update failed!");

    console.log("error execute", error);
    dispatch(executeWorkplanFail(error));
  }
};

export const fetchWorkplanLimited = (noLoading) => async (dispatch, getState) => {
  try {
    const authState = getState().authReducer;
  
    //hide loading overlay for certain scenarios like on type search
   
    const { data } = await axios3.get(`/workplan/work_plan/`, {
      params: {
        page_size: 999999,
        page: 0,
       
      },
    });
    console.log("workplanlist", data);
   dispatch(setWorkplanAllFilter({
    allWorkplanList: data?.results
   }))
  } catch (error) {
    console.log("workplan error", error);
    dispatch(fetchWorkplanFail(error));
  }
};