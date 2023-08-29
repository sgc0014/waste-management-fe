import _, { add, isEmpty, uniq, uniqBy, differenceBy } from "lodash";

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
  EXECUTE_WORKPLAN_FAIL,
  EXECUTE_WORKPLAN_START,
  EXECUTE_WORKPLAN_SUCCESS,
  FETCH_DEFAULT_DATA_START,
  FETCH_DRIVER_CONTAINER,
  FETCH_DRIVER_CONTAINER_FAIL,
  FETCH_DRIVER_CONTAINER_SUCCESS,
  FETCH_DRIVER_LIST_FAIL,
  FETCH_DRIVER_LIST_START,
  FETCH_DRIVER_LIST_SUCCESS,
  FETCH_MAP_CITY_POLYGON,
  FETCH_MAP_DEFAULT_DATA_FAIL,
  FETCH_MAP_DEFAULT_DATA_START,
  FETCH_MAP_DEFAULT_DATA_SUCCESS,
  FETCH_MAP_MARKER,
  FETCH_MAP_MARKER_CLUSTER,
  FETCH_MAP_MARKER_FAIL,
  FETCH_MAP_MARKER_START,
  FETCH_MAP_ZONE_POLYGON,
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
  FETCH_WORKPLAN_RULE_FAIL,
  FETCH_WORKPLAN_RULE_START,
  FETCH_WORKPLAN_RULE_SUCCESS,
  FETCH_WORKPLAN_START,
  FETCH_WORKPLAN_SUCCESS,
  FETCH_WORKPLAN_THRESHOLD_FAIL,
  FETCH_WORKPLAN_THRESHOLD_START,
  FETCH_WORKPLAN_THRESHOLD_SUCCESS,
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
  RESET_MAP_FILTER,
  RESET_WORKPLAN_FILTER,
  SAVE_WORKPLAN_FAIL,
  SAVE_WORKPLAN_RULE_FAIL,
  SAVE_WORKPLAN_RULE_START,
  SAVE_WORKPLAN_RULE_SUCCESS,
  SAVE_WORKPLAN_START,
  SAVE_WORKPLAN_SUCCESS,
  SAVE_WORKPLAN_THRESHOLD_FAIL,
  SAVE_WORKPLAN_THRESHOLD_START,
  SAVE_WORKPLAN_THRESHOLD_SUCCESS,
  SELECT_WORKPLAN,
  SET_MAP_ALL_FILTER,
  SET_MAP_FILTER,
  SET_WORKPLAN_ALL_FILTER,
  SET_WORKPLAN_FILTER,
  WORKPLAN_DASHBOARD_DELETE_FAIL,
  WORKPLAN_DASHBOARD_DELETE_START,
  WORKPLAN_DASHBOARD_DELETE_SUCCESS,
  DELETE_WORKPLAN_RULE_SUCCESS,
  DELETE_WORKPLAN_RULE_FAIL,
  DELETE_WORKPLAN_RULE_START,
  DELETE_WORKPLAN_THRESHOLD_START,
  DELETE_WORKPLAN_THRESHOLD_SUCCESS,
  DELETE_WORKPLAN_THRESHOLD_FAIL,
  RESET_WORKPLAN,
} from "./types";

import axios from "../../axiosConfig1";
import djangoAxios from "../../axiosConfig";
import axios3 from "../../axiosConfig3";
import { toast } from "react-toastify";
import moment from "moment";
import { updateWorkplanListStart } from "./mapAction";
import { getWorkplanType } from "@/Helper";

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
        cid: authState?.AuthData?.user_id ?? undefined,
        city_list: cityData?.CITY,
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
    const [
      userFilterData,
      groupResponse,
      ruleListResponse,
      vehicleListResponse,
    ] = await Promise.all([
      axios3.get(`user/user_live_data/`),
      axios3.get(`user/getContainerAndVehicleGroups/`),
      axios3.get(`/workplan/waste_category/`),
      axios3.get(`/fleet/allVehicles/?&page=0&page_size=999999`),
    ]);
    console.log("defaulttesting");
    let containerSensorData = [];
    if (userFilterData?.data?.containers) {
      const finalContainer = userFilterData?.data?.containers
        .map((elem) => elem?.container_id)
        .reduce((f, s) => `${f}','${s}`);

      // const [containerSensorResponse] = await Promise.all([
      //   axios.post(`/api/container/latest_container_details`, {
      //     imei: finalContainer ? "'" + finalContainer + "'" : undefined,
      //   }),
      // ]);
      // containerSensorData = containerSensorResponse?.data ?? [];
    }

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
      vehicleListing = [];

    if (groupResponse?.data) {
      containerGroupOptions = groupResponse?.data?.container_groups.map(
        (elem) => ({ name: elem?.name, value: elem?.id })
      );
    }
    console.log("vehicleListResponse", vehicleListResponse);

    if (ruleListResponse?.data) {
      ruleList = ruleListResponse?.data.map((data) => ({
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
      }));
    }

    if (vehicleListResponse?.data?.results) {
      vehicleListing = vehicleListResponse?.data?.results;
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

    if (userFilterData?.data?.city_output) {
      city_list = userFilterData?.data?.city_output.map((elem) => elem?.name);
    }
    if (userFilterData?.data?.zone_output) {
      zone_list = userFilterData?.data?.zone_output.map((elem) => elem?.name);
    }
    if (userFilterData?.data?.liscense_plate) {
      vechiles = userFilterData?.data?.liscense_plate;
    }
    if (userFilterData?.data?.location_output) {
      locations = userFilterData?.data?.location_output.map(
        (elem) => elem?.name
      );
    }
    if (userFilterData?.data?.location_output) {
      dumpingStations = userFilterData?.data?.location_output.map(
        (elem) => elem?.name
      );
    }
    console.log("userfiltered", userFilterData?.data);
    if (userFilterData?.data?.containers) {
      containers = userFilterData?.data?.containers.map(
        (elem) => elem?.container_id
      );
      containerOptions = userFilterData?.data?.containers?.map((elem) => ({
        name: elem?.container_id,
        value: elem?.id,
      }));

      console.log("defaulttesting", containerOptions, containers);
    }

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
        cityData: userFilterData?.data?.city_output,
        locations,
        locationsData: userFilterData?.data?.location_output,
        zonesData: userFilterData?.data?.zone_output,
        vss_plates: userFilterData?.data?.vss_plates,
        plate_event,
        containers,
        containerOptions,
        containerSensorData,
        containersData: userFilterData?.data?.containers.map((elem) => {
          const selected = containerSensorData.find(
            (el) => el?.IMEI === elem?.container_id
          );
          return { ...elem, ...selected };
        }),
        dumpingStations,
        dumpingStationsData: userFilterData?.data?.location_output,
        containerGroupOptions,
        containergroupResponse: groupResponse?.data?.container_groups,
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
        (elem) => ({ name: elem?.name, value: elem?.id })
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

  let queryParams = {
    selectedZone: !!selectedZone.length ? selectedZone.join(":") : undefined,
    selectedCity: !!selectedCity.length ? selectedCity.join(":") : undefined,
    selectedVechile: !!selectedVechile.length
      ? selectedVechile.join(":")
      : undefined,
    dateFrom: selectedDate?.dateFrom ?? undefined,
    dateTo: selectedDate?.dateTo ?? undefined,
    selectedDateName: selectedDate?.name ?? undefined,
    selectedRangeName: selectedRange?.name ?? undefined,
    filterDashboardSeparator: true, //property below are dashboard query and above are filter query
    isFlexible: isFlexible,
    isDynamicDate,
    defaultDateTo,
    defaultDateFrom,
  };
  const queryString = Object.keys(queryParams)
    .filter((key) => queryParams[key] !== undefined)
    .map((key) => key + "=" + queryParams[key])
    .join("&");
  let currentURL =
    window &&
    window.location.protocol +
    "//" +
    window.location.host +
    window.location.pathname +
    `?${queryString}`;
  if (!noQuery) {
    //update query
    window.history.pushState({ path: currentURL }, "", currentURL);
  }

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
    zone_list: finalZone ? "'" + finalZone + "'" : "all",
    city_list: finalCity ? "'" + finalCity + "'" : "all",
    plate_id_list: finalVechile ? "'" + finalVechile + "'" : "all",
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
      : "all";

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
          cid: authState?.AuthData?.user_id ?? undefined,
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
// export const saveWorkplanSave =
//   (preSelectedWorkplan, cb) => async (dispatch, getState) => {
//     try {
//       dispatch(saveWorkplanStart());

//       const workplanState = getState().workplanReducer;
//       const authState = getState().authReducer;

//       const getUniqIdFromContainer = (array = []) => {
//         return workplanState?.containersData
//           .filter((el) => array.includes(el?.container_id))
//           .map((data) => {
//             return data?.id;
//           });
//       };
//       const finalWorkplan = !!workplanState?.selectedContainers.length
//         ? workplanState?.selectedContainers.reduce((f, s) => `${f},${s}`)
//         : undefined;

//       const finalSensorId = !!workplanState?.selectedContainers.length
//         ? getUniqIdFromContainer(workplanState?.selectedContainers).reduce(
//           (f, s) => `${f},${s}`
//         )
//         : undefined;

//       const finalZone = !!workplanState?.selectedZone.length
//         ? workplanState?.selectedZone.reduce((f, s) => `${f},${s}`)
//         : undefined;

//       const finalContainerGroup = !!workplanState?.containerGroup.length
//         ? workplanState?.containerGroup.reduce((f, s) => `${f},${s}`)
//         : undefined;

//       const finalCity = !!workplanState?.selectedCity.length
//         ? workplanState?.selectedCity.reduce((f, s) => `${f},${s}`)
//         : undefined;
//       const finalDumping = !!workplanState?.selectedDumpingStation.length
//         ? workplanState?.selectedDumpingStation.reduce((f, s) => `${f},${s}`)
//         : undefined;
//       const finalLocation = !!workplanState?.selectedLocation.length
//         ? workplanState?.selectedLocation.reduce((f, s) => `${f},${s}`)
//         : undefined;
//       const finalVehicle = !!workplanState?.selectedVechile.length
//         ? workplanState?.selectedVechile.reduce((f, s) => `${f},${s}`)
//         : undefined;

//       const finalAlarm = !!workplanState?.container_alarm.length
//         ? workplanState?.container_alarm.reduce((f, s) => `${f}','${s}`)
//         : undefined;
//       console.log(
//         "workplanState?.day_week_month",
//         workplanState?.day_week_month
//       );
//       const finalDay =
//         workplanState?.day_week_month &&
//           !isEmpty(workplanState?.day_week_month) &&
//           !!workplanState?.day_week_month.length
//           ? workplanState?.day_week_month
//           : undefined;

//       if (workplanState?.selectedContainers.length === 0) {
//         toast.error("Atleast one container must be selected.");
//         dispatch(saveWorkplanFail("Atleast one container must be selected."));

//         return;
//       }
//       if (workplanState?.container_alarm.length === 0) {
//         toast.error("Atleast one collection cause must be selected.");
//         dispatch(
//           saveWorkplanFail("Atleast one collection cause must be selected.")
//         );

//         return;
//       }
//       const selected = !isEmpty(preSelectedWorkplan)
//         ? preSelectedWorkplan
//         : !isEmpty(workplanState?.selectedWorkplan)
//           ? workplanState?.selectedWorkplan
//           : null;
//       console.log(
//         "time ===>",
//         moment.utc(
//           `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`
//         ),
//         moment().format("YYYY")
//       );
//       if (isEmpty(selected)) {
//         const { data } = await axios.post(`/api/work_plan/create`, {
//           is_customer_admin: authState?.AuthData?.is_customer_admin,
//           is_customer_user_administrator:
//             authState?.AuthData?.is_customer_administrator_user,
//           is_customer: authState?.AuthData?.is_customer,
//           user_id: authState?.AuthData?.user_id ?? undefined,
//           container_id: finalWorkplan ? finalWorkplan : undefined,
//           container_unique_id: finalSensorId ? finalSensorId : undefined,
//           zone_list: finalZone ? finalZone : "",
//           city_list: finalCity ? finalCity : "",
//           dumping_list: finalDumping ? finalDumping : "",
//           vehicle_list: finalVehicle ? finalVehicle : "",
//           location_list: finalLocation ? finalLocation : "",
//           start_date:
//             workplanState?.start_date +
//             " " +
//             `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
//           start_time:
//             workplanState?.start_date +
//             " " +
//             `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
//           start_time_type: `${workplanState?.start_time?.type}`,
//           repeat: workplanState?.repeat,
//           period: workplanState?.period,
//           day_week_month: finalDay ? finalDay : null,
//           containers_quote: workplanState?.containers_quote,
//           name:
//             workplanState?.name ??
//             "Workplan " + workplanState?.workplanList.length,
//           type: workplanState?.type ?? "truck",
//           container_alarm: finalAlarm.length
//             ? "'" + finalAlarm + "'"
//             : "'FULL_ALARM",
//           bestRoute: workplanState.bestRoute ?? false,
//           custom_full_alarm:
//             (workplanState.container_alarm.includes("FULL_ALARM") &&
//               workplanState?.custom_full_alarm) > 0
//               ? String(workplanState?.custom_full_alarm)
//               : "",
//           is_container_group:
//             workplanState?.type === "containerGroup" ? true : false,
//           container_group_id:
//             workplanState?.type === "containerGroup" ? finalContainerGroup : "",
//         });
//         dispatch(saveWorkplanSuccess(data));
//         dispatch(onSelectWorkplan(data?.id, "save"));

//         dispatch(
//           setWorkplanAllFilter({
//             showWorkplanRoute: true,
//           })
//         );
//         if (cb) {
//           cb({
//             ...data,
//             finalDrivers: workplanState?.drivers,
//             finalVehicle: workplanState?.assignedVechile,
//           });
//         }
//       } else {
//         const final_disposal_city = !!workplanState?.disposal_city.length
//           ? workplanState?.disposal_city.reduce((f, s) => `${f},${s}`)
//           : undefined;
//         const final_disposal_zone = !!workplanState?.disposal_zone.length
//           ? workplanState?.disposal_zone.reduce((f, s) => `${f},${s}`)
//           : undefined;
//         const final_disposal_vehicle = !!workplanState?.disposal_vehicle.length
//           ? workplanState?.disposal_vehicle.reduce((f, s) => `${f},${s}`)
//           : undefined;
//         const { data } = await axios.put(`/api/work_plan/${selected?.id}`, {
//           user_id: authState?.AuthData?.user_id ?? undefined,
//           container_id: finalWorkplan ? finalWorkplan : undefined,
//           sensor_id: finalSensorId ? finalSensorId : undefined,
//           vehicle_list: finalVehicle ? finalVehicle : "",
//           zone_list: finalZone ? finalZone : "all",
//           city_list: finalCity ? finalCity : "all",
//           dumping_list: finalDumping ? finalDumping : "",
//           location_list: finalLocation ? finalLocation : "",
//           start_date:
//             workplanState?.start_date +
//             " " +
//             `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
//           start_time:
//             workplanState?.start_date +
//             " " +
//             `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
//           start_time_type: `${workplanState?.start_time?.type}`,
//           repeat: workplanState?.repeat,
//           period: workplanState?.period,
//           day_week_month: finalDay ? finalDay : null,

//           containers_quote: workplanState?.containers_quote,
//           name:
//             workplanState?.name ??
//             "Workplan " + workplanState?.workplanList.length,
//           type: workplanState?.type ?? "truck",
//           lifts_quote: workplanState?.lifts_quote ?? 20,
//           bins_quote: workplanState?.bins_quote ?? 25,
//           disposal_city: final_disposal_city ? final_disposal_city : undefined,
//           disposal_vehicle: final_disposal_vehicle
//             ? final_disposal_vehicle
//             : undefined,
//           disposal_zone: final_disposal_zone ? final_disposal_zone : undefined,
//           driver: Number(workplanState?.driver) ?? "driver_001",
//           container_alarm: finalAlarm.length
//             ? "'" + finalAlarm + "'"
//             : "'FULL_ALARM",
//           bestRoute: workplanState.bestRoute ?? false,
//           custom_full_alarm:
//             (workplanState.container_alarm.includes("FULL_ALARM") &&
//               workplanState?.custom_full_alarm) > 0
//               ? String(workplanState?.custom_full_alarm)
//               : "",
//           container_group_id:
//             workplanState?.type === "containerGroup" ? finalContainerGroup : "",
//           is_container_group:
//             workplanState?.type === "containerGroup" ? true : false,
//         });
//         dispatch(saveWorkplanSuccess({ ...data, edit: true }));
//         console.log("preSelectedWorkplan", preSelectedWorkplan);
//         //update workplan list in mapReducer
//         if (preSelectedWorkplan) {
//           dispatch(updateWorkplanListStart({ ...data, edit: true }));
//         }
//         if (!preSelectedWorkplan) {
//           dispatch(onSelectWorkplan(data?.id, "edit", data));
//         }
//         if (cb) {
//           cb(data);
//         }
//       }
//     } catch (error) {
//       console.log("workplan save error", error);
//       dispatch(saveWorkplanFail(error));
//     }
//   };
export const resetWorkplan = () => {
  return {
    type: RESET_WORKPLAN,
    payload: {},
  };
};
export const saveWorkplanSave = (cb) => async (dispatch, getState) => {
  try {
    dispatch(saveWorkplanStart());
    const siteState = getState().siteReducer;
    const regionState = getState().regionReducer;
    const zoneState = getState().zoneReducer;
    const workplanState = getState().workplanReducer;
    const authState = getState().authReducer;

    console.log(
      "ttesty",
      typeof workplanState?.day_week_month?.map((el) =>
        typeof el === "string" ? el?.toUpperCase() : el
      )
    );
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



    if (workplanState?.editWorkplan) {
      console.log("workState", workplanState?.day_week_month);
      const { data } = await axios3.patch(
        `/workplan/work_plan_update/${workplanState?.editWorkplan?.id}/`,
        {
          name: workplanState?.workplanName,
          cities: finalCityIds,
          sites: finalSiteIds,
          regions: finalRegionIds,
          thresholds: workplanState?.thresholdList?.map((el) => ({
            id: el?.id && typeof el?.id === "number" ? el?.id : undefined,
            name: el?.name,
            threshold_type: el?.threshold_type,
            waste_categories: el?.rules?.map((d) => d?.id),
            threshold_value: el?.thresholdValue[1],
            threshold_unit: el?.threshold_type === "FULL" ? "%" : null,
          })),
          removed_threshold: differenceBy(
            workplanState?.editWorkplan?.thresholds?.map((el) => el?.id),
            workplanState?.thresholdList
              .filter((d) => d?.id && typeof d?.id === "number")
              .map((el) => el?.id)
          ),
          //  managed_route:[1],
          assigned_drivers: workplanState?.selectedDriver?.map(
            (el) => el?.value
          ),
          assigned_vehicles: workplanState?.selectedVechile?.map(
            (el) => el?.value
          ),

          start_time_type: workplanState?.start_time?.type,
          week_days:
            workplanState?.repeat !== "MONTH"
              ? workplanState?.day_week_month
              : [`${workplanState?.day_week_month[0]}`],
          start_date_gmt: "UTC",
          schedule_date:
            workplanState?.start_date +
            " " +
            `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
          day_week_month: workplanState?.repeat,
          month_type_date:
            workplanState?.repeat === "MONTH"
              ? `${workplanState?.day_week_month[1]?.dateTo} 12:00`
              : null,
          customer: authState?.AuthData?.userDetails?.customer_id,
          contract: authState?.AuthData?.userDetails?.contract_id,
          zones: finalZoneIds,
          // work_plan_threshold: workplanState?.selectedThresholdList,

          period: workplanState?.period,

          collection_container_number:
            workplanState?.target?.collectedContainerNumber[1],

          working_hour: workplanState?.target?.workingHours[1],
        }
      );
      workplanState?.editWorkplan === null && dispatch(resetWorkplan());

      dispatch(saveWorkplanSuccess(data, true));
      if (cb) {
        cb();
      }
    } else {
      const { data } = await axios3.post(
        `/workplan/work_plan_create/`,

        {
          customer: authState?.AuthData?.userDetails?.customer_id,
          contract: authState?.AuthData?.userDetails?.contract_id,
          name: workplanState?.workplanName,
          cities: finalCityIds,
          sites: finalSiteIds,
          regions: finalRegionIds,
          zones: finalZoneIds,
          thresholds: workplanState?.thresholdList?.map((el) => ({
            name: el?.name,
            threshold_type: el?.threshold_type,
            waste_categories: el?.rules?.map((d) => d?.id),
            threshold_value: el?.thresholdValue[1],
            threshold_unit: el?.threshold_type === "FULL" ? "%" : null,
          })),

          //  managed_route:[1],
          assigned_drivers: workplanState?.selectedDriver?.map(
            (el) => el?.value
          ),
          assigned_vehicles: workplanState?.selectedVechile?.map(
            (el) => el?.value
          ),

          start_time_type: workplanState?.start_time?.type,
          week_days:
            workplanState?.repeat !== "month"
              ? workplanState?.day_week_month
              : [`${workplanState?.day_week_month[0]}`],
          start_date_gmt: "UTC",
          schedule_date:
            workplanState?.start_date +
            " " +
            `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
          day_week_month: workplanState?.repeat,

          month_type_date:
            workplanState?.repeat === "month"
              ? `${workplanState?.day_week_month[1]?.dataTo} 12:00`
              : null,

          // work_plan_threshold: workplanState?.selectedThresholdList,

          vehicle: workplanState?.selectedVehicle,
          period: workplanState?.period,
          fastest_route: workplanState?.bestRoute, //false

          collection_container_number:
            workplanState?.target?.collectedContainerNumber[1],

          working_hour: workplanState?.target?.workingHours[1],
        }
      );
      dispatch(resetWorkplan());

      dispatch(saveWorkplanSuccess(data));
      if (cb) {
        cb();
      }
    }
  } catch (error) {
    console.log("workplan save error", error);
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
export const executeWorkplanSave =
  (id, autoSelect, preSelectedWorkplan = false, cb) =>
    async (dispatch, getState) => {
      try {
        dispatch(executeWorkplanStart());

        const workplanState = getState().workplanReducer;
        const { data } = await axios.get(
          `/api/work_plan/execute_work_plan_now/${id}`
        );
        dispatch(executeWorkplanSuccess(data));
        if (autoSelect) {
          const { data: containerData } = await axios3.get(
            `/api/workplan/work_plan/${id}/`
          );

          dispatch(selectWorkplan(id, containerData ?? []));
        }
        if (preSelectedWorkplan) {
          dispatch(
            updateWorkplanListStart({
              ...preSelectedWorkplan,
              last_schedule_date: data.last_schedule_date,
              next_schedule_date: data.next_schedule_date,
              status: data?.status,
            })
          );
        }
        if (cb) {
          cb();
        }
      } catch (error) {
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

export const fetchWorkplan = (noLoading) => async (dispatch, getState) => {
  try {
    const authState = getState().authReducer;
    const {
      searchCity,
      searchCustomer,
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
        city: finalCity,
        customer: finalCustomer,
        occurence_from: searchDateFrom,
        occurence_to: searchDateTo,
        last_executed_date: searchExecutedDate,
        workplan_name: !!searchWord.length ? searchWord : undefined,
        status: !!searchStatus.length ? searchStatus : undefined,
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
  (workplan, edit = false) =>
    async (dispatch, getState) => {
      try {
        if (!edit) {
          dispatch(
            setWorkplanAllFilter({
              selectWorkplanLoading: true
            })
          );
          const { ruleList } = getState().workplanReducer;
          //get container list of workplan

          let allContainers = []
          if (!!workplan?.thresholds.length) {
            let container_ids = []
            let container_sites_ids = []
            let container_regions_ids = []
            let container_groups_ids = []
            workplan?.thresholds.map(threshold => {
              console.log('threshold', threshold, 'ruleList', ruleList)

              ruleList?.filter((each) =>
                threshold?.waste_categories?.includes(each?.id)
              ).map(rule => {

                container_ids = [...container_ids, ...rule?.containers.map(el => el?.name)]
                container_sites_ids = [...container_sites_ids, ...rule?.container_sites.map(el => el?.value)]
                container_regions_ids = [...container_regions_ids, ...rule?.container_regions.map(el => el?.value)]
                container_groups_ids = [...container_groups_ids, ...rule?.container_groups.map(el => el?.value)
                ]

              })




            })

            const params = {
              site: container_sites_ids.join(','),
              region: container_regions_ids.join(','),
              group: container_groups_ids.join(','),
              container: container_ids.join(',')
            }
            const { data } = await djangoAxios.get(
              '/container/total_container_count/', {
              params: params
            }
            );

            const finalContainer = !!data?.containers.length ?
              data?.containers
                .reduce((f, s) => `${f}','${s}`)
              : [];
            if (!!finalContainer.length) {
              const [containerSensorResponse] = await Promise.all([
                axios.post(`/api/container/latest_container_details`, {
                  imei: finalContainer ? "'" + finalContainer + "'" : undefined,
                }),
              ]);
              allContainers = containerSensorResponse?.data
            }


          }
          dispatch(
            setWorkplanAllFilter({
              selectedWorkplan: {
                ...workplan,
              },
              selectedWorkplanCountainers: allContainers,
              selectWorkplanLoading: false

            })
          );
        } else {
          dispatch(
            setWorkplanAllFilter({
              editWorkplan: {
                ...workplan,
              },
            })
          );
        }
      } catch (error) {
        console.log(error)

        dispatch(
          setWorkplanAllFilter({

            selectedWorkplanCountainers: [],
            selectWorkplanLoading: false

          })
        );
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
    } = getState().workplanReducer;
    if (!!workplanList.length) {
      dispatch(fetchWorkplanPerformanceStart());

      const finalWorkplan = !!workplanList.length
        ? workplanList.map((el) => el?.id).reduce((f, s) => `${f}','${s}`)
        : undefined;

      const final_driver_ids = !!selectedDriverGraph.length
        ? selectedDriverGraph
          .map((el) => el?.id)
          .reduce((f, s) => `${f}','${s}`)
        : undefined;

      const final_license_plate_ids = !!selectedVehicleGraph.length
        ? selectedVehicleGraph.map((el) => el).reduce((f, s) => `${f}','${s}`)
        : undefined;

      try {
        const { data } = await axios.get(
          `/api/work_plan/graph/get_work_plan_performance`,
          {
            params: {
              work_plan_ids: finalWorkplan
                ? "'" + finalWorkplan + "'"
                : undefined,
              license_plate_ids: final_license_plate_ids
                ? "'" + final_license_plate_ids + "'"
                : undefined,
              driver_ids: final_driver_ids
                ? "'" + final_driver_ids + "'"
                : undefined,
              group_by: performanceGroupBy,
              container_collection: performanceContainerCollection,
            },
          }
        );
        dispatch(fetchWorkplanPerformanceSuccess(data));
      } catch (error) {
        dispatch(fetchWorkplanPerformanceFail(error));
      }

      try {
        const { data: vehicledata } = await axios.get(
          `/api/work_plan/graph/get_work_plan_vehicle`,
          {
            params: {
              work_plan_ids: finalWorkplan
                ? "'" + finalWorkplan + "'"
                : undefined,
              group_by: performanceGroupBy,
              container_collection: performanceContainerCollection,
              occurence_from: selectedDate?.dateFrom,
              occurence_to: selectedDate?.dateTo,
            },
          }
        );
        dispatch(fetchWorkplanVehicleSuccess(vehicledata));
      } catch (error) {
        dispatch(fetchWorkplanPerformanceFail(error));
      }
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
    if (selectedWorkplan) {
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

export const fetchWorkplanThreshold = (cb) => async (dispatch, getState) => {
  try {
    dispatch(fetchWorkplanThresholdStart());

    const authState = getState().authReducer;
    const { data } = await axios3.get(`/workplan/threshold/`);

    // dispatch(fetchWorkplanThresholdSuccess(data));
  } catch (error) {
    console.log("workplan save error", error);
    dispatch(fetchWorkplanThresholdFail(error));
  }
};

export const fetchWorkplanThresholdStart = (value) => {
  return {
    type: FETCH_WORKPLAN_THRESHOLD_START,
  };
};

export const fetchWorkplanThresholdSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_THRESHOLD_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanThresholdFail = (value) => {
  return {
    type: FETCH_WORKPLAN_THRESHOLD_FAIL,
    payload: value,
  };
};
export const saveWorkplanThresholdSave = (cb) => async (dispatch, getState) => {
  try {
    dispatch(saveWorkplanThresholdStart());

    const {
      threshold: {
        id,
        name,
        threshold_type,
        min_threshold_value,
        max_threshold_value,
        since_last_pickup_repeat_type,
        since_last_pickup_repeat,
      },
      selectedRuleList,
    } = getState().workplanReducer;
    const authState = getState().authReducer;
    if (id) {
      const { data } = await axios3.patch(`/workplan/threshold/${id}/`, {
        name,
        threshold_type:
          threshold_type && !!threshold_type.length
            ? threshold_type?.toUpperCase()
            : "threshold",
        min_threshold_value,
        max_threshold_value,
        since_last_pickup_repeat_type,
        since_last_pickup_repeat,
        rules:
          selectedRuleList && !!selectedRuleList.length ? selectedRuleList : [],
      });
      dispatch(saveWorkplanThresholdSuccess(data));
      if (cb) {
        cb();
      }
    } else {
      const { data } = await axios3.post(`/workplan/threshold/`, {
        name,
        threshold_type:
          threshold_type && !!threshold_type.length
            ? threshold_type?.toUpperCase()
            : "threshold",
        min_threshold_value,
        max_threshold_value,
        since_last_pickup_repeat_type,
        since_last_pickup_repeat,
        rules:
          selectedRuleList && !!selectedRuleList.length ? selectedRuleList : [],
      });
      dispatch(saveWorkplanThresholdSuccess(data));
      if (cb) {
        cb();
      }
    }
  } catch (error) {
    console.log("workplan save error", error);
    dispatch(saveWorkplanThresholdFail(error));
  }
};

export const saveWorkplanThresholdStart = (value) => {
  return {
    type: SAVE_WORKPLAN_THRESHOLD_START,
  };
};

export const saveWorkplanThresholdSuccess = (value) => {
  return {
    type: SAVE_WORKPLAN_THRESHOLD_SUCCESS,
    payload: value,
  };
};

export const saveWorkplanThresholdFail = (value) => {
  return {
    type: SAVE_WORKPLAN_THRESHOLD_FAIL,
    payload: value,
  };
};

export const fetchWorkplanRule = (cb) => async (dispatch, getState) => {
  try {
    dispatch(fetchWorkplanRuleStart());

    const authState = getState().authReducer;
    const { data } = await axios3.get(`workplan/rules`);
    dispatch(fetchWorkplanRuleSuccess(data));
  } catch (error) {
    console.log("workplan save error", error);
    dispatch(fetchWorkplanRuleFail(error));
  }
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

export const fetchWorkplanRuleStart = (value) => {
  return {
    type: FETCH_WORKPLAN_RULE_START,
  };
};

export const fetchWorkplanRuleSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_RULE_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanRuleFail = (value) => {
  return {
    type: FETCH_WORKPLAN_RULE_FAIL,
    payload: value,
  };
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

      containerOptions,
    } = getState().workplanReducer;
    console.log("payloaddd", containerOptions, containers, newRule);
    const authState = getState().authReducer;
    if (!type && id) {
      const { data } = await axios3.patch(`workplan/waste_category_update/${id}/`, {
        name: name, // required

        containers:
          containers && containers?.length
            ? containers?.map((el) => (typeof el === "object" ? el?.value : el))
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
      };
      dispatch(saveWorkplanRuleSuccess(formattedValue));
    } else {
      const { data } = await axios3.post(`workplan/waste_category_create/`, {
        name: name, // required

        containers:
          containers && containers?.length
            ? containers?.map((el) => (typeof el === "object" ? el?.value : el))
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
            ? regular_bin_vehicles
            : [], // id
        larger_container_vehicles:
          regular_bin_vehicles && !!regular_bin_vehicles.length
            ? regular_bin_vehicles
            : [], // id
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
      };
      dispatch(saveWorkplanRuleSuccess(formattedValue));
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

export const deleteWorkplanThresholdDelete =
  (rule, cb) => async (dispatch, getState) => {
    const { thresholdList } = getState().workplanReducer;
    try {
      dispatch(deleteWorkplanThresholdStart());
      const response = await axios3.delete(`workplan/threshold/${rule?.id}/`);
      if (response && response.status === 204) {
        const filteredRules = thresholdList?.filter(
          (each) => each?.id !== rule?.id
        );

        dispatch(deleteWorkplanThresholdSuccess(filteredRules));
      }
    } catch (error) {
      console.log(error);
      dispatch(deleteWorkplanThresholdFailure());
    }
  };

export const deleteWorkplanThresholdStart = (value) => {
  return {
    type: DELETE_WORKPLAN_THRESHOLD_START,
    payload: value,
  };
};
export const deleteWorkplanThresholdSuccess = (value) => {
  return {
    type: DELETE_WORKPLAN_THRESHOLD_SUCCESS,
    payload: value,
  };
};

export const deleteWorkplanThresholdFailure = (value) => {
  return {
    type: DELETE_WORKPLAN_THRESHOLD_FAIL,
    payload: value,
  };
};

/// saveworkplansave payload for ref
/* 




    {
          customer_id: authState?.userDetails?.customer_id,
          contract_id: authState?.userDetails?.contract_id,
          name: workplanState?.workplanName,
          city: finalCityIds,
          zone: finalZoneIds,
          location: finalLocationIds,

          // "dumping_city": [502],
          work_plan_threshold: workplanState?.selectedThresholdList,
          // "managed_route": [1],
          driver: workplanState?.selectedDriver,
          selectedVehicle: workplanState?.selectedVechile,
          day_week_month: [workplanState?.repeat], // WEEK/ MONTH
          week_days: workplanState?.day_week_month,
          period: workplanState?.period,
          schedule_time:
            workplanState?.start_date +
            " " +
            `${workplanState?.start_time?.hours}:${workplanState?.start_time?.minutes}`,
          min_collected_container:
            workplanState?.target?.collectedContainerNumber[0],
          max_collected_container:
            workplanState?.target?.collectedContainerNumber[1],
          min_collected_container_percentage:
            workplanState?.target?.collectedContainerPercentage[0],
          max_collected_container_percentage:
            workplanState?.target?.collectedContainerPercentage[1],
          min_collected_container_weight:
            workplanState?.target?.collectedWeight[0],
          max_collected_container_weight:
            workplanState?.target?.collectedWeight[1],
          min_working_hour: workplanState?.target?.workingHours[0],
          max_working_hour: workplanState?.target?.workingHours[1],
          fastest_route: workplanState?.bestRoute, //false
          limitation: {
            // if selected
            min_time: `${[workplanState?.limitation?.time[0]]}:00`,
            max_time: `${[
              workplanState?.limitation?.time[1] === 24
                ? 23
                : workplanState?.limitation?.time[1],
            ]}:00`,
            min_truck_weight: workplanState?.limitation?.weight[0],
            max_truck_weight: workplanState?.limitation?.weight[1],
          },
          priority: {
            // if selected
            full_priority: findPriority("FULL"), //'HIGH_PRIORITY' /'MEDIUM_PRIORITY' / 'MODERATE_PRIORITY' /LOW_PRIORITY'
            must_priority: findPriority("MUST"), //'HIGH_PRIORITY' /'MEDIUM_PRIORITY' / 'MODERATE_PRIORITY' /LOW_PRIORITY'
            offline_priority: findPriority("OFFLINE"), //'HIGH_PRIORITY' /'MEDIUM_PRIORITY' / 'MODERATE_PRIORITY' /LOW_PRIORITY'
            last_priority: findPriority("LAST"), //'HIGH_PRIORITY' /'MEDIUM_PRIORITY' / 'MODERATE_PRIORITY' /LOW_PRIORITY',
            min_container_fullness: 20,
            max_container_fullness: 50,
            min_container_weight: 20,
            max_container_weight: 30,
            weight_unit: "kg",
          },
        }
*/
