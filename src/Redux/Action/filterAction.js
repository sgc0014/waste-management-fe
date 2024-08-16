import _, { uniqBy } from "lodash";

import {
  FAVORITE_DASHBOARD_DELETE_FAIL,
  FAVORITE_DASHBOARD_DELETE_START,
  FAVORITE_DASHBOARD_DELETE_SUCCESS,
  FAVORITE_DASHBOARD_FAIL,
  FAVORITE_DASHBOARD_START,
  FAVORITE_DASHBOARD_SUCCESS,
  FETCH_AVERAGE_FILTER_DATA,
  FETCH_AVERAGE_FILTER_DATA_START,
  FETCH_BIN_DATA_COUNT,
  FETCH_BIN_DATA_COUNT_FAIL,
  FETCH_BIN_DATA_COUNT_START,
  FETCH_CITY_POLYGON,
  FETCH_DEFAULT_DATA_FAIL,
  FETCH_DEFAULT_DATA_START,
  FETCH_DEFAULT_DATA_SUCCESS,
  FETCH_FAVORITE_DASHBOARD_FAIL,
  FETCH_FAVORITE_DASHBOARD_START,
  FETCH_FAVORITE_DASHBOARD_SUCCESS,
  FETCH_MARKER,
  FETCH_MARKER_CLUSTER,
  FETCH_MARKER_FAIL,
  FETCH_MARKER_START,
  FETCH_MORE_WASTE_BIN,
  FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_FAIL,
  FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_START,
  FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_SUCCESS,
  FETCH_VSS_DATA_START,
  FETCH_VSS_DATA_SUCCESS,
  FETCH_ZONE_POLYGON,
  FILTER_CONTAINER_REPORT_SUCCESS,
  FILTER_FAIL,
  FILTER_INPUT4_REPORT_SUCCESS,
  FILTER_INPUT_REPORT_SUCCESS,
  FILTER_REPORT_FAIL,
  FILTER_REPORT_START,
  FILTER_REPORT_SUCCESS,
  FILTER_START,
  FILTER_WEIGHT_REPORT_SUCCESS,
  REMOVE_FILTER_DATA,
  RESET_FILTER,
  SELECT_FAVORITE,
  SELECT_FAVORITE_START,
  SET_ALL_FILTER,
  SET_FILTER,
  SET_FILTER_CONTROL,
  SET_FILTER_TAB_VALUE,
} from "./types";

import moment from "moment";
import axios from "../../axiosConfig1";
import axios3 from "../../axiosConfig3";
import { logout } from "./authAction";
import { filterHeaderByGroupBy } from "@/Helper";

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

export const onClickChart =
  (label, name, dontAllowDeselection = false, checkForFavorite = false,allowFilter=true,labelType) =>
  async (dispatch, getState) => {
    const filterState = getState().filterReducer;
    const { Cities } = getState().cityReducer;
    const { Sites } = getState().siteReducer;
    const { Region } = getState().regionReducer;
    const { Zones } = getState().zoneReducer;
  const { Vehicles } = getState().fleetReducer;
  const { allWorkplanList } = getState().workplanReducer;

    if (filterState[name].includes(label)) {
      console.log('test',filterState[name],label)
      //if filterState[name] === 1 it means solo vechile is selected so reset it
      if (filterState[name].length > 1  ) {
        dispatch(setFilter({ name: name, value: [label] }));
      } else {
        //if true dont allow reseting state. This is used in multilevel chart
        if (!dontAllowDeselection) {
      console.log('test 1',filterState[name],label)

          //if there is favorite reset to favorite state
          if (!checkForFavorite) {
            dispatch(setFilter({ name: name, value: [] }));
            if (
              name.includes("selectedCity") ||
              name.includes("selectedZone") ||
              name.includes("selectedSite") ||
              name.includes("selectedRegion")||
              name.includes("selectedWorkplan")
            ) {
              dispatch(
                setAllFilter({
                  [name + "Id"]: [],
                })
              );
            }
          } else {
            if (filterState?.favorite) {
              dispatch(
                setFilter({
                  name: name,
                  value: getDataFromQuery(filterState?.favorite?.value, name)
                    ? getDataFromQuery(filterState?.favorite?.value, name)
                    : [],
                })
              );
              dispatch(
                setAllFilter({
                  [name + "Id"]: getDataFromQuery(
                    filterState?.favorite?.value,
                    name + "Id"
                  )
                    ? getDataFromQuery(
                        filterState?.favorite?.value,
                        name + "Id"
                      )
                    : [],
                })
              );
            } else {
      console.log('test 2',filterState[name],label)

              dispatch(setFilter({ name: name, value: [] }));

              if (
                name.includes("selectedCity") ||
                name.includes("selectedZone") ||
                name.includes("selectedSite") ||
                name.includes("selectedRegion")||
              name.includes("selectedWorkplan")

              ) {
                dispatch(
                  setAllFilter({
                    [name + "Id"]: [],
                  })
                );
              }
            }
          }
          
        }
      }
    } else {
      dispatch(setFilter({ name: name, value: [label] }));
      if (name.includes("selectedCity")){
        let selectedCityId =
        !!label.length && !!Cities.length
          ? !!Cities.filter((d) => label === d?.name).length
          ?
            Cities.filter((d) => label === d?.name).map((el) => el?.id)
            :[]
          : [];
          selectedCityId = label === 'unknown' ? [...selectedCityId,'unknown'] : selectedCityId
          dispatch(
            setAllFilter({
              selectedCityId,
            })
          );

      }
      if (name.includes("selectedZone")){
        let selectedZoneId =
        !!label.length && !!Zones.length
          ? !!Zones.filter((d) => label === d?.name).length
          ?
            Zones.filter((d) => label === d?.name).map((el) => el?.id)
            :[]
          : [];
          selectedZoneId = label === 'unknown' ? [...selectedZoneId,'unknown'] : selectedZoneId

          dispatch(
            setAllFilter({
              selectedZoneId,
            })
          );

      }
      if (name.includes("selectedRegion")){
        let selectedRegionId =
          !!label.length && !!Region.length
            ? !!Region.filter((d) => label === d?.name).length
            ?
              Region.filter((d) => label === d?.name).map((el) => el?.id)
              :[]
            : [];
          selectedRegionId = label === 'unknown' ? [...selectedRegionId,'unknown'] : selectedRegionId

          dispatch(
            setAllFilter({
              selectedRegionId,
            })
          );

      }
      if (name.includes("selectedSite")){
        let selectedSiteId =
          !!label.length && !!Sites.length
            ? !!Sites.filter((d) => label === d?.name).length
            ?
              Sites.filter((d) => label === d?.name).map((el) => el?.id)
              :[]
            : [];
          selectedSiteId = label === 'unknown' ? [...selectedSiteId,'unknown'] : selectedSiteId

          dispatch(
            setAllFilter({
              selectedSiteId,
            })
          );

      }
      if (name.includes("selectedVechile")){
        let finalVehicleId =
        !!label.length && !!Vehicles.length
          ? !!Vehicles.filter((d) => label === d?.vehicle_name || label === d?.licence_plate).length
          ?
            Vehicles.filter((d) => label === d?.vehicle_name || label === d?.licence_plate).map((el) => el?.id)
            :[]
          : [];
      
          dispatch(
            setAllFilter({
              selectedVehicleId:finalVehicleId

            })
          );

      }
      if (name.includes("selectedWorkplan")){
        const workplanId =
        !!label.length && !!allWorkplanList.length
          ? !!allWorkplanList.filter((d) => label === d?.name).length
          ?
            allWorkplanList.filter((d) => label === d?.name).map((el) => String(el?.id))
            :[]
          : [];
      console.log('allWorkplanList',allWorkplanList,workplanId,label)
          dispatch(
            setAllFilter({
              selectedWorkplanId:workplanId

            })
          );

      }
      
    }
    console.log('dontAllowDeselection',dontAllowDeselection,'allowFilter',allowFilter)
    if (!dontAllowDeselection && allowFilter) {
      dispatch(filterStart());
    }
  };

export const setFilter = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_FILTER,
      payload: data,
    });
    const authState = getState().authReducer;
    const filterState = getState().filterReducer;
    //add filter data to url
    filterQueryParams(authState, filterState, false, getState);
  };
};

export const setAllFilter = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_ALL_FILTER,
      payload: data,
    });
    const authState = getState().authReducer;
    const filterState = getState().filterReducer;
    //add filter data to url
    filterQueryParams(authState, filterState, false, getState);
  };
};

export const setFilterControl = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_FILTER_CONTROL,
      payload: data,
    });
    const authState = getState().authReducer;
    const filterState = getState().filterReducer;
    //add filter control data to url
    filterQueryParams(authState, filterState, false, getState);
  };
};
export const reset = () => ({
  type: RESET_FILTER,
  payload: {},
});
export const removeFilterData = () => ({
  type: REMOVE_FILTER_DATA,
  payload: {},
});
export const resetFilterAndFilter = (router) => async (dispatch, getState) => {
  dispatch(reset());
  if (router && router.pathname.includes("reports")) {
    dispatch(filterReport());
  } else {
    dispatch(filterStart());
  }
};

export const fetchMarker = (cityData, cb) => async (dispatch, getState) => {
  const authState = getState().authReducer;
  const filterState = getState().filterReducer;
  try {
    dispatch(fetchMarkerStart());
    const queryParams = filterQueryParams(
      authState,
      filterState,
      false,
      getState
    );
    if (filterState.dashboardType === "truck") {
      const { data } = await axios.get(`api/map_list`, {
        params: {
          ...queryParams,
          page: 1,
          cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          city_id_list: queryParams?.group_by?.includes("city")
            ? "'" + cityData?.CITY_ID + "'"
            : queryParams.city_id_list,
          zone_id_list: queryParams?.group_by?.includes("zone")
            ? "'" + cityData?.ZONE_ID + "'"
            : queryParams.zone_id_list,
          city_list: queryParams?.group_by?.includes("city")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.city_list,
          zone_list: queryParams?.group_by?.includes("zone")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.zone_list,
          site: queryParams?.group_by?.includes("site")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.site,
          region: queryParams?.group_by?.includes("region")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.region,
        },
      });

      const uniqData = uniqBy(
        data
          .filter(
            (el) =>
              el?.GPSLAT !== 0 && el?.GPSLAT !== "0" && el?.GPSLAT !== null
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
    } else if (filterState.dashboardType === "input4") {
      const { data } = await axios.get(`api/input4/map_list_input4`, {
        params: {
          ...queryParams,
          page: 1,
          offset: 9999999,
          cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          city_id_list: queryParams?.group_by?.includes("city")
            ? "'" + cityData?.CITY_ID + "'"
            : queryParams.city_id_list,
          zone_id_list: queryParams?.group_by?.includes("zone")
            ? "'" + cityData?.ZONE_ID + "'"
            : queryParams.zone_id_list,
          city_list: queryParams?.group_by?.includes("city")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.city_list,
          zone_list: queryParams?.group_by?.includes("zone")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.zone_list,
          site: queryParams?.group_by?.includes("site")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.site,
          region: queryParams?.group_by?.includes("region")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.region,
        },
      });

      const uniqData = uniqBy(
        data
          .filter(
            (el) =>
              el?.GPSLAT !== 0 && el?.GPSLAT !== "0" && el?.GPSLAT !== null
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
    } else if (filterState.dashboardType === "input3") {
      const { data } = await axios.get(`api/input3/map_list_input3`, {
        params: {
          ...queryParams,
          page: 1,
          cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          city_id_list: queryParams?.group_by?.includes("city")
            ? "'" + cityData?.CITY_ID + "'"
            : queryParams.city_id_list,
          zone_id_list: queryParams?.group_by?.includes("zone")
            ? "'" + cityData?.ZONE_ID + "'"
            : queryParams.zone_id_list,
          city_list: queryParams?.group_by?.includes("city")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.city_list,
          zone_list: queryParams?.group_by?.includes("zone")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.zone_list,
          site: queryParams?.group_by?.includes("site")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.site,
          region: queryParams?.group_by?.includes("region")
            ? "'" + cityData?.LABEL + "'"
            : queryParams.region,
        },
      });

      const uniqData = uniqBy(
        data
          .filter(
            (el) =>
              el?.GPSLAT !== 0 && el?.GPSLAT !== "0" && el?.GPSLAT !== null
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
    } else {
      const containerQuery = containerFilterQueryParams(
        authState,
        filterState,
        false,
        getState
      );

      const { data } = await axios.get(
        filterState?.workplanMode ? `api/container/view_by_wp/events`: `api/container/container_over_partition`,
        {
          params:
          filterState?.workplanMode ?
          {
            ...containerQuery,
            page: 1,
            offset: 9999999,
            cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            workplan_list: queryParams?.group_by?.includes("city")
              ? "'" + cityData?.LABEL + "'"
              : queryParams.city_list,
            workplan_id_list: queryParams?.group_by?.includes("city")
              ? "'" + cityData?.ID + "'"
              : queryParams.work_plan_ids,
            
          }:
          {
            ...containerQuery,
            page: 1,
            offset: 9999999,
            cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            city_list: queryParams?.group_by?.includes("city")
              ? "'" + cityData?.LABEL + "'"
              : queryParams.city_list,
            zone_list: queryParams?.group_by?.includes("zone")
              ? "'" + cityData?.LABEL + "'"
              : queryParams.zone_list,
            city_id_list: queryParams?.group_by?.includes("city")
              ? "'" + cityData?.CITY_ID + "'"
              : queryParams.city_id_list,
            zone_id_list: queryParams?.group_by?.includes("zone")
              ? "'" + cityData?.ZONE_ID + "'"
              : queryParams.zone_id_list,
            site: queryParams?.group_by?.includes("site")
              ? "'" + cityData?.LABEL + "'"
              : queryParams.site,
            region: queryParams?.group_by?.includes("region")
              ? "'" + cityData?.LABEL + "'"
              : queryParams.region,
          },
        }
      );

      const uniqData = uniqBy(
        data
          .filter(
            (el) =>
              el?.CONTAINER_LAT !== 0 &&
              el?.CONTAINER_LAT !== "0" &&
              el?.CONTAINER_LAT !== null
          )
          .map((el) => {
            return {
              ...el,
              lat: Number(el?.CONTAINER_LAT),
              lng: Number(el?.CONTAINER_LNG),
            };
          }),
        "ID"
      );
      if (cb) {
        cb(uniqData, cityData);
      }

      dispatch(fetchMarkerSuccess(uniqData));
    }
  } catch (error) {
    dispatch(fetchMarkerFail(error));
  }
};
export const fetchMarkerStart = (data) => ({
  type: FETCH_MARKER_START,
});
export const fetchMarkerFail = (data) => ({
  type: FETCH_MARKER_FAIL,
  payload: data,
});
export const fetchMarkerSuccess = (data) => ({
  type: FETCH_MARKER,
  payload: data,
});
export const fetchMapCluster = (data) => ({
  type: FETCH_MARKER_CLUSTER,
  payload: data,
});
export const fetchZone = (data) => ({
  type: FETCH_ZONE_POLYGON,
  payload: data,
});
export const fetchCity = (data) => ({
  type: FETCH_CITY_POLYGON,
  payload: data,
});
export const fetchDefaultData = () => async (dispatch, getState) => {
  
  const authState = getState().authReducer;
  const {selectedDate} = getState().filterReducer;
 
  dispatch(fetchDefaultStart());
  try {
    // const userFilterData = await axios3.get(
    //   `user/user_live_data/`
    // );
    let serialResponse = null;
    let input4SerialResponse = null;
    let vehicleResponse = null;
    let siteResponse = null;
    let input4VehicleResponse = null;
    let input2VehicleResponse = null;
    let truckWeightVehicleResponse = null;

    const userDetails = authState?.AuthData?.userDetails;

    const [ containerTypeResponse, ] =
      await Promise.all([
        // axios3.get(`user/user_live_data/`),
        axios3.get(`container/allContainerTypeLimitedDashboard/`),
      ]);
    try {
      if(authState?.userProfile?.view_by_customer_id || authState?.AuthData?.userDetails?.customer_id){
      siteResponse = await axios3.get(
        `site_area/allSitesByUser/${authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id}/`
      );
    }
    } catch (error) {
      console.log("error", error);
    }
    try {
      serialResponse = await axios.get(`api/input3/serial_list`, {
        params: {
          cid: authState?.userProfile?.view_by_customer_id ?? userDetails?.customer_id,
          created_by_id: userDetails?.created_by_id
            ? userDetails?.created_by_id
            : undefined,
        },
      });
    } catch (error) {
      console.log("error", error);
      
    }
    try {
      input4SerialResponse = await axios.get(`api/input4/serial_list`, {
        params: {
          cid: authState?.userProfile?.view_by_customer_id ?? userDetails?.customer_id,

          created_by_id: userDetails?.created_by_id
            ? userDetails?.created_by_id
            : undefined,
        },
      });
    } catch (error) {
      console.log("error", error);
    }
    try {
      truckWeightVehicleResponse = await axios.get(`api/truck_weight/vehicle_list`, {
        params: {
          cid: authState?.userProfile?.view_by_customer_id ?? userDetails?.customer_id,

          created_by_id: userDetails?.created_by_id
            ? userDetails?.created_by_id
            : undefined,
            occurence_from: selectedDate?.dateFrom ?? undefined,
            occurence_to: selectedDate?.dateTo ?? undefined,
        },
      });
    } catch (error) {
      console.log("error", error);
    }
    
    try {
      input2VehicleResponse = await axios.get(`api/vehicle_list`, {
        params: {
          cid: authState?.userProfile?.view_by_customer_id ?? userDetails?.customer_id,

          created_by_id: userDetails?.created_by_id
            ? userDetails?.created_by_id
            : undefined,
            occurence_from: selectedDate?.dateFrom ?? undefined,
            occurence_to: selectedDate?.dateTo ?? undefined,
        },
      });
    } catch (error) {
      console.log("error", error);
    }
    try {
      vehicleResponse = await axios.get(`api/input3/vehicle_list`, {
        params: {
          cid: authState?.userProfile?.view_by_customer_id ?? userDetails?.customer_id,

          created_by_id: userDetails?.created_by_id
            ? userDetails?.created_by_id
            : undefined,
            occurence_from: selectedDate?.dateFrom ?? undefined,
            occurence_to: selectedDate?.dateTo ?? undefined,
        },
      });
    } catch (error) {
      console.log("error", error);
    }
    try {
      input4VehicleResponse = await axios.get(`api/input4/vehicle_list`, {
        params: {
          cid: authState?.userProfile?.view_by_customer_id ?? userDetails?.customer_id,

          created_by_id: userDetails?.created_by_id
            ? userDetails?.created_by_id
            : undefined,
            occurence_from: selectedDate?.dateFrom ?? undefined,
            occurence_to: selectedDate?.dateTo ?? undefined,
        },
      });
    } catch (error) {
      console.log("error", error);
    }
    let driverData = [];
    try {
      const { data } = await axios3.get(`fleet/driversNameListing/`);
      driverData = data?.results;
    } catch (error) {
      console.log("error", error);
    }
    let city_list = [],
      zone_list = [],
      vechiles = [],
      inputVechiles = [],
      locations = [],
      containers = [],
      containerWeightOptions = [],
      containerTypeOptions = [],
      containerTypeData = [],
      containerGroupOptions = [],
      vehicleGroupOptions = [],
      input4Vechiles = [],
      input2Vechiles = [],
      truckWeightVechiles = [],
      containerSiteOptions = [];

    if (
      truckWeightVehicleResponse &&
      truckWeightVehicleResponse?.data &&
      truckWeightVehicleResponse?.data.length
    ) {
      truckWeightVechiles = truckWeightVehicleResponse?.data.map(
        (elem) => elem?.PLATE_ID
      );
    }
    if (
      input2VehicleResponse &&
      input2VehicleResponse?.data &&
      input2VehicleResponse?.data.length
    ) {
      input2Vechiles = input2VehicleResponse?.data.map(
        (elem) => elem?.PLATE_ID
      );
    }
    if (
      input4VehicleResponse &&
      input4VehicleResponse?.data &&
      input4VehicleResponse?.data.length
    ) {
      input4Vechiles = input4VehicleResponse?.data.map(
        (elem) => elem?.PLATE_ID
      );
    }

    if (
      vehicleResponse &&
      vehicleResponse?.data &&
      vehicleResponse?.data.length
    ) {
      inputVechiles = vehicleResponse?.data.map((elem) => elem?.PLATE_ID);
    }

    let tempSerials = [];
    if (
      serialResponse &&
      serialResponse?.data &&
      serialResponse?.data?.length
    ) {
      tempSerials = serialResponse?.data.map((el) => {
        return ({name:el.SERIAL,value:el.SERIAL});
      });
    }
    let input4Serials = [];
    if (
      input4SerialResponse &&
      input4SerialResponse?.data &&
      input4SerialResponse?.data?.length
    ) {
      input4Serials = input4SerialResponse?.data.map((el) => {
        return ({name:el.SERIAL,value:el.SERIAL});
      });
    }

    if (siteResponse?.data) {
      containerSiteOptions = siteResponse?.data?.results?.map((el) => el?.id);
    }
    if (containerTypeResponse?.data?.results) {
      containerTypeOptions = containerTypeResponse?.data?.results.map(
        (elem) => ({ name: elem?.name, value: elem?.name })
      );
      containerWeightOptions = containerTypeResponse?.data?.results.map(
        (elem) => ({
          name: `${elem?.container_weight}`,
          value: `${elem?.container_weight}`,
        })
      );
      containerTypeData = containerTypeResponse?.data;
    }
    
    // if (groupResponse?.data) {
    //   containerGroupOptions = groupResponse?.data?.container_groups.map(
    //     (elem) => ({ name: elem?.name, value: elem?.name })
    //   );
    //   vehicleGroupOptions = groupResponse?.data?.vehicle_groups.map((elem) => ({
    //     name: elem?.vehicle_group_name,
    //     value: elem?.vehicle_group_name,
    //   }));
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
        // cityData: userFilterData?.data?.city_output,
        locations,
        // locationsData: userFilterData?.data?.location_output,
        // zonesData: userFilterData?.data?.zone_output,
        // vss_plates: userFilterData?.data?.vss_plates,
        containers,
        // containersData: userFilterData?.data?.containers,
        containerWeightOptions,
        containerTypeOptions,
        containerTypeData,
        containerGroupOptions,
        vehicleGroupOptions,
        containerSiteOptions,
        containergroupResponse: [],
        vehiclegroupResponse: [],
        serialsList: tempSerials,
        inputVechiles: inputVechiles,
        input4Vechiles: input4Vechiles,
        input2Vechiles: input2Vechiles,
        driverOptions:
          driverData &&
          driverData.map((el) => ({
            ...el,
            name: el?.first_name + " " + el?.last_name,
            value: el?.first_name + " " + el?.last_name,
          })),
        vehicleOptions: vechiles.map((el) => ({ ...el, name: el, value: el })),
        truckWeightVechiles:truckWeightVechiles,
        input4Serials
      })
    );
  } catch (error) {
    console.log("error==>", error);
    dispatch(fetchDefaultFail());
    // dispatch(logout());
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
    inputVechiles,
    selectedDate,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectBinPositionOptions,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectedCapacityOptions,
    selectedMeasures,
    group_by,
    selectedRange,
    selectLiftStatusOptions,
    selectLiftTypeOptions,
    selectSerial,
    filterControl: {
      totalLifts,
      totalBins,
      binPosition,
      binSize,
      binColor,
      binCapacity,
      average,
      totalVechile,
      vechilePerformance,
      totalSerial,
    },
    favorite,
    isFlexible,
    isDynamicDate,
    defaultDateTo,
    defaultDateFrom,
    dashboardType,
    serials,
    serialsList,
    selectedSite,
    selectedRegion,
    reportsData_detailed_hideHeaders,
    reportsData_main_hideHeaders,
    reportsData_summary_hideHeaders,
    selectedCityId,
    selectedSiteId,
    selectedRegionId,
    selectedZoneId,
    selectedVehicleId,
    selectedContainerClass,
    workplanMode
  } = filterState;
  const userCountry = authState?.AuthData?.country;


  const { Vehicles } = getState().fleetReducer;

  let queryParams = {
    id: favorite ? favorite?.id : undefined,
    selectedCityId: !!selectedCityId.length
      ? selectedCityId.join(":")
      : undefined,
    selectedSiteId: !!selectedSiteId.length
      ? selectedSiteId.join(":")
      : undefined,
    selectedRegionId: !!selectedRegionId.length
      ? selectedRegionId.join(":")
      : undefined,
    selectedZoneId: !!selectedZoneId.length
      ? selectedZoneId.join(":")
      : undefined,
    selectedVehicleId: !!selectedVehicleId.length
      ? selectedVehicleId.join(":")
      : undefined,
    selectedZone: !!selectedZone.length ? selectedZone.join(":") : undefined,
    selectedCity: !!selectedCity.length ? selectedCity.join(":") : undefined,
    selectSerial: !!selectSerial.length ? selectSerial.join(":") : undefined,
    selectedSite: !!selectedSite.length ? selectedSite.join(":") : undefined,
    selectedRegion: !!selectedRegion.length
      ? selectedRegion.join(":")
      : undefined,
    selectedVechile: !!selectedVechile.length
      ? selectedVechile.join(":")
      : undefined,
    selectBinPositionOptions: !!selectBinPositionOptions.length
      ? selectBinPositionOptions.join(":")
      : undefined,
    selectBinColorOptions: !!selectBinColorOptions.length
      ? selectBinColorOptions.join(":")
      : undefined,
    selectedCapacityOptions: !!selectedCapacityOptions.length
      ? selectedCapacityOptions.join(":")
      : undefined,
    dateFrom: selectedDate?.dateFrom ?? undefined,
    dateTo: selectedDate?.dateTo ?? undefined,
    selectedDateName: selectedDate?.name ?? undefined,
    selectedRangeName: selectedRange?.name ?? undefined,
    filterDashboardSeparator: true, //property below are dashboard query and above are filter query
    groupByName: group_by?.name ?? undefined,
    groupByValue: group_by?.value ?? undefined,
    selectedMeasures: !!selectedMeasures.length
      ? selectedMeasures.join(":")
      : undefined,
      workplanMode,
    totalLifts,
    totalSerial,
    totalBins,
    binPosition,
    binSize,
    binColor,
    binCapacity,
    average,
    totalVechile,
    vechilePerformance,
    isFlexible: isFlexible,
    isDynamicDate,
    selectLiftStatusOptions: !!selectLiftStatusOptions.length
      ? selectLiftStatusOptions.join(":")
      : undefined,
    selectLiftTypeOptions: !!selectLiftTypeOptions.length
      ? selectLiftTypeOptions.join(":")
      : undefined,

    defaultDateTo,
    defaultDateFrom,
    dashboardType: dashboardType ? dashboardType : "truck",
    reportsData_detailed_hideHeaders: reportsData_detailed_hideHeaders
      ? reportsData_detailed_hideHeaders.join(":")
      : null,
    reportsData_main_hideHeaders: reportsData_main_hideHeaders
      ? reportsData_main_hideHeaders.join(":")
      : null,
    reportsData_summary_hideHeaders: reportsData_summary_hideHeaders
      ? reportsData_summary_hideHeaders.join(":")
      : null,
      selectedContainerClass: !!selectedContainerClass.length ? selectedContainerClass.join(':') : undefined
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

  console.log("selectedZone==>", selectedZone);


  const finalZoneId =
    !!selectedZone.length && !!selectedZoneId.length
      ? selectedZoneId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalCityId =
    !!selectedCity.length && !!selectedCityId.length
      ? selectedCityId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalSiteId =
    !!selectedSite.length && !!selectedSiteId.length
      ? selectedSiteId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalRegionId =
    !!selectedRegion.length && !!selectedRegionId.length
      ? selectedRegionId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalVehicleId =
    !!selectedVechile.length && !!selectedVehicleId.length
      ? selectedVehicleId.reduce((f, s) => `${f}','${s}`)
      : undefined;

  const finalCity = !!selectedCity.length
    ? selectedCity.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalSerial = !!selectSerial.length
    ? selectSerial.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalVechile = !!selectedVechile.length
    ? selectedVechile.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalMeasure = !!selectedMeasures.length
    ? selectedMeasures.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalShowColor = !!selectBinColorOptions.length
    ? selectBinColorOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalShowSize = !!selectBinSizeOptions.length
    ? selectBinSizeOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalShowCapacity = !!selectedCapacityOptions.length
    ? selectedCapacityOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalShowPosition = !!selectBinPositionOptions.length
    ? selectBinPositionOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalLiftStatus = !!selectLiftStatusOptions.length
    ? selectLiftStatusOptions.reduce(
      (acc, curr) => `${acc}${acc ? "','" : ""}${curr.toUpperCase()}`, // Add separator only if there's a prior value
      ""
    )
    : undefined;
    
  const finalLiftType = !!selectLiftTypeOptions.length
    ? selectLiftTypeOptions.reduce(
        (acc, curr) => `${acc}${acc ? "','" : ""}${curr}`, // Add separator only if there's a prior value
        ""
      )
    : undefined;
  const finaContainerClass = !!selectedContainerClass.length
    ? selectedContainerClass.reduce(
        (acc, curr) => `${acc}${acc ? "','" : ""}${curr}`, // Add separator only if there's a prior value
        ""
      )
    : undefined;

  const finalSite = !!selectedSite.length
    ? selectedSite.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalRegion = !!selectedRegion.length
    ? selectedRegion.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const params = {
    bin_type: !noQuery ? "Waste_Bin_Lift" : undefined,
    zone_list: finalZone ? "'" + finalZone + "'" : undefined,
    city_list: finalCity ? "'" + finalCity + "'" : undefined,
    zone_id_list: finalZoneId ? "'" + finalZoneId + "'" : undefined,
    city_id_list: finalCityId ? "'" + finalCityId + "'" : undefined,
    site_id: finalSiteId ? "'" + finalSiteId + "'" : undefined,
    plate_id_list: finalVechile ? "'" + finalVechile + "'" : undefined,
    region_id: finalRegionId ? "'" + finalRegionId + "'" : undefined,
    site: finalSite ? "'" + finalSite + "'" : undefined,
    region: finalRegion ? "'" + finalRegion + "'" : undefined,
    serial:
      finalSerial && (dashboardType === "input3" || dashboardType === "input4")
        ? "'" + finalSerial + "'"
        : undefined,
    vehicle_ids: finalVehicleId ?"'" +  finalVehicleId  + "'": undefined,
    occurence_from: selectedDate?.dateFrom ?? "2022-01-01",
    occurence_to: selectedDate?.dateTo ?? "2022-01-01",
    blue_count: selectBinColorOptions?.includes("color_blue") ? 1 : undefined,
    green_count: selectBinColorOptions?.includes("color_green") ? 1 : undefined,
    orange_count: selectBinColorOptions?.includes("color_orange")
      ? 1
      : undefined,
    unknown_count: selectBinColorOptions?.includes("color_unknown")
      ? 1
      : undefined,
    position_open: selectBinPositionOptions?.includes("position_open")
      ? 1
      : undefined,
    position_close: selectBinPositionOptions?.includes("position_close")
      ? 1
      : undefined,
    size_240_360: selectBinSizeOptions?.includes("size_240_360")
      ? 1
      : undefined,
    size_770_1100: selectBinSizeOptions?.includes("size_770_1100")
      ? 1
      : undefined,
    capacity_0: selectedCapacityOptions?.includes("capacity_0") ? 1 : undefined,
    capacity_50: selectedCapacityOptions?.includes("capacity_50")
      ? 1
      : undefined,
    capacity_100: selectedCapacityOptions?.includes("capacity_100")
      ? 1
      : undefined,
    measures: finalMeasure ? "'" + finalMeasure + "'" : undefined,
    show_only_color: finalShowColor ? "'" + finalShowColor + "'" : undefined,
    show_only_position: finalShowPosition
      ? "'" + finalShowPosition + "'"
      : undefined,

    show_only_capacity: finalShowCapacity
      ? "'" + finalShowCapacity + "'"
      : undefined,

    show_only_size: finalShowSize ? "'" + finalShowSize + "'" : undefined,

    group_by: group_by ? group_by?.value : undefined,
    lift_status: finalLiftStatus ? "'" + finalLiftStatus + "'" : undefined,
    lift_type: finalLiftType ? "'" + finalLiftType + "'" : undefined,
    container_class: finaContainerClass ? "'" + finaContainerClass + "'" : undefined,
    country: userCountry ?? "Israel",
  };

  return params;
};
export const filterWeightQueryParams = (
  authState,
  filterState,
  noQuery = false,
  getState
) => {
  const {
    zones,
    destinations,
    vechiles,
    inputVechiles,
    selectedDate,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectBinPositionOptions,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectedCapacityOptions,
    selectedMeasures,
    group_by,
    selectedRange,
    selectLiftStatusOptions,
    selectLiftTypeOptions,
    selectSerial,
    filterControl: {
      totalLifts,
      totalBins,
      binPosition,
      binSize,
      binColor,
      binCapacity,
      average,
      totalVechile,
      vechilePerformance,
      totalSerial,
    },
    favorite,
    isFlexible,
    isDynamicDate,
    defaultDateTo,
    defaultDateFrom,
    dashboardType,
    serials,
    serialsList,
    selectedSite,
    selectedRegion,
    selectedEntrancePoint,
    selectedExitPoint,
    weightReport_detailed_hideHeaders,
    weightReport_main_hideHeaders,
    weightReport_summary_hideHeaders,
    selectedCityId,
    selectedSiteId,
    selectedRegionId,
    selectedZoneId,
    selectedVehicleId
  } = filterState;
  const userCountry = authState?.AuthData?.country;

  const { Cities } = getState().cityReducer;
  const { Sites } = getState().siteReducer;
  const { Region } = getState().regionReducer;
  const { Zones } = getState().zoneReducer;
  const { Vehicles } = getState().fleetReducer;

  let queryParams = {
    id: favorite ? favorite?.id : undefined,
    selectedCityId: !!selectedCityId.length
      ? selectedCityId.join(":")
      : undefined,
    selectedSiteId: !!selectedSiteId.length
      ? selectedSiteId.join(":")
      : undefined,
    selectedRegionId: !!selectedRegionId.length
      ? selectedRegionId.join(":")
      : undefined,
    selectedZoneId: !!selectedZoneId.length
      ? selectedZoneId.join(":")
      : undefined,
      selectedVehicleId: !!selectedVehicleId.length
      ? selectedVehicleId.join(":")
      : undefined,
    selectedZone: !!selectedZone.length ? selectedZone.join(":") : undefined,
    selectedCity: !!selectedCity.length ? selectedCity.join(":") : undefined,
    selectSerial: !!selectSerial.length ? selectSerial.join(":") : undefined,
    selectedSite: !!selectedSite.length ? selectedSite.join(":") : undefined,
    selectedRegion: !!selectedRegion.length
      ? selectedRegion.join(":")
      : undefined,
    selectedEntrancePoint: !!selectedEntrancePoint.length
      ? selectedEntrancePoint.join(":")
      : undefined,
    selectedExitPoint: !!selectedExitPoint.length
      ? selectedExitPoint.join(":")
      : undefined,
    selectedVechile: !!selectedVechile.length
      ? selectedVechile.join(":")
      : undefined,
    selectBinPositionOptions: !!selectBinPositionOptions.length
      ? selectBinPositionOptions.join(":")
      : undefined,
    selectBinColorOptions: !!selectBinColorOptions.length
      ? selectBinColorOptions.join(":")
      : undefined,
    selectedCapacityOptions: !!selectedCapacityOptions.length
      ? selectedCapacityOptions.join(":")
      : undefined,
    dateFrom: selectedDate?.dateFrom ?? undefined,
    dateTo: selectedDate?.dateTo ?? undefined,
    selectedDateName: selectedDate?.name ?? undefined,
    selectedRangeName: selectedRange?.name ?? undefined,
    filterDashboardSeparator: true, //property below are dashboard query and above are filter query
    groupByName: group_by?.name ?? undefined,
    groupByValue: group_by?.value ?? undefined,
    selectedMeasures: !!selectedMeasures.length
      ? selectedMeasures.join(":")
      : undefined,
    totalLifts,
    totalSerial,
    totalBins,
    binPosition,
    binSize,
    binColor,
    binCapacity,
    average,
    totalVechile,
    vechilePerformance,
    isFlexible: isFlexible,
    isDynamicDate,
    selectLiftStatusOptions: !!selectLiftStatusOptions.length
      ? selectLiftStatusOptions.join(":")
      : undefined,
    selectLiftTypeOptions: !!selectLiftTypeOptions.length
      ? selectLiftTypeOptions.join(":")
      : undefined,

    defaultDateTo,
    defaultDateFrom,
    dashboardType: dashboardType ? dashboardType : "truck",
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
  const finalZoneId =
    !!selectedZone.length && !!selectedZoneId.length
      ? selectedZoneId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalCityId =
    !!selectedCity.length && !!selectedCityId.length
      ? selectedCityId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalSiteId =
    !!selectedSite.length && !!selectedSiteId.length
      ? selectedSiteId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalRegionId =
    !!selectedRegion.length && !!selectedRegionId.length
      ? selectedRegionId.reduce((f, s) => `${f}','${s}`)
      : undefined;
      const finalVehicleId =
      !!selectedVechile.length && !!selectedVehicleId.length
        ? selectedVehicleId.reduce((f, s) => `${f}','${s}`)
        : undefined;
  const finalCity = !!selectedCity.length
    ? selectedCity.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalSerial = !!selectSerial.length
    ? selectSerial.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalVechile = !!selectedVechile.length
    ? selectedVechile.reduce((f, s) => `${f}','${s}`)
    : undefined;
 
  const finalMeasure = !!selectedMeasures.length
    ? selectedMeasures.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalShowColor = !!selectBinColorOptions.length
    ? selectBinColorOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalShowSize = !!selectBinSizeOptions.length
    ? selectBinSizeOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalShowCapacity = !!selectedCapacityOptions.length
    ? selectedCapacityOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalShowPosition = !!selectBinPositionOptions.length
    ? selectBinPositionOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalSite = !!selectedSite.length
    ? selectedSite.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalRegion = !!selectedRegion.length
    ? selectedRegion.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalEntrance = !!selectedEntrancePoint.length
    ? selectedEntrancePoint.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalExit = !!selectedExitPoint.length
    ? selectedExitPoint.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const params = {
    zone_list: finalZone ? "'" + finalZone + "'" : undefined,
    zone_id_list: finalZoneId ? "'" + finalZoneId + "'" : undefined,
    city_list: finalCity ? "'" + finalCity + "'" : undefined,
    city_id_list: finalCityId ? "'" + finalCityId + "'" : undefined,
    site: finalSite ? "'" + finalSite + "'" : undefined,
    site_id: finalSiteId ? "'" + finalSiteId + "'" : undefined,
    region: finalRegion ? "'" + finalRegion + "'" : undefined,
    region_id: finalRegionId ? "'" + finalRegionId + "'" : undefined,
    entrance_locations: finalEntrance ? "'" + finalEntrance + "'" : undefined,
    exit_locations: finalExit ? "'" + finalExit + "'" : undefined,
    serial:
      finalSerial && (dashboardType === "input3" || dashboardType === "input4")
        ? "'" + finalSerial + "'"
        : undefined,
    plate_id_list: finalVechile ? "'" + finalVechile + "'" : undefined,
    vehicle_ids: finalVehicleId ?"'" +  finalVehicleId  + "'": undefined,

    occurence_from: selectedDate?.dateFrom ?? "2022-01-01",
    occurence_to: selectedDate?.dateTo ?? "2022-01-01",
    blue_count: selectBinColorOptions?.includes("color_blue") ? 1 : undefined,
    green_count: selectBinColorOptions?.includes("color_green") ? 1 : undefined,
    orange_count: selectBinColorOptions?.includes("color_orange")
      ? 1
      : undefined,
    unknown_count: selectBinColorOptions?.includes("color_unknown")
      ? 1
      : undefined,
    position_open: selectBinPositionOptions?.includes("position_open")
      ? 1
      : undefined,
    position_close: selectBinPositionOptions?.includes("position_close")
      ? 1
      : undefined,
    size_240_360: selectBinSizeOptions?.includes("size_240_360")
      ? 1
      : undefined,
    size_770_1100: selectBinSizeOptions?.includes("size_770_1100")
      ? 1
      : undefined,
    capacity_0: selectedCapacityOptions?.includes("capacity_0") ? 1 : undefined,
    capacity_50: selectedCapacityOptions?.includes("capacity_50")
      ? 1
      : undefined,
    capacity_100: selectedCapacityOptions?.includes("capacity_100")
      ? 1
      : undefined,
    measures: finalMeasure ? "'" + finalMeasure + "'" : undefined,
    show_only_color: finalShowColor ? "'" + finalShowColor + "'" : undefined,
    show_only_position: finalShowPosition
      ? "'" + finalShowPosition + "'"
      : undefined,

    show_only_capacity: finalShowCapacity
      ? "'" + finalShowCapacity + "'"
      : undefined,

    show_only_size: finalShowSize ? "'" + finalShowSize + "'" : undefined,

    group_by: group_by ? group_by?.value : undefined,
    country: userCountry ?? "Israel",
    weightReport_detailed_hideHeaders: weightReport_detailed_hideHeaders
      ? weightReport_detailed_hideHeaders.join(",")
      : null,
    weightReport_main_hideHeaders: weightReport_main_hideHeaders
      ? weightReport_main_hideHeaders.join(",")
      : null,
    weightReport_summary_hideHeaders: weightReport_summary_hideHeaders
      ? weightReport_summary_hideHeaders.join(",")
      : null,
  };

  return params;
};
export const containerFilterQueryParams = (
  authState,
  filterState,
  noQuery = false,
  getState
) => {
  const {
    zones,
    destinations,
    vechiles,
    selectedDate,
    selectedCity,
    selectedZone,
    selectedDriverClass,
    selectedType,
    selectedVechile,
    selectBinPositionOptions,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectedCapacityOptions,
    selectedMeasures,
    group_by,
    selectedRange,
    selectLiftStatusOptions,
    selectLiftTypeOptions,
    selectedContainers,
    filterControl: {
      totalLifts,
      totalBins,
      binPosition,
      binSize,
      binColor,
      binCapacity,
      average,
      totalVechile,
      vechilePerformance,
      driverPerformance,
      totalSerial,
    },
    favorite,
    isFlexible,
    isDynamicDate,
    defaultDateTo,
    defaultDateFrom,
    dashboardType,
    containerCapacity,
    containerWeight,
    containerStatus,
    containerType,
    selectContainerStatusOptions,
    selectedContainerCapacityOptions,
    selectBinWeightOptions,
    selectContainerTypeOptions,
    selectContainerWeightOptions,
    containers,
    containersData,
    selectPickup,
    containerTypeOptions,
    show_only_pickup_reason,
    show_only_collected_not_collected,
    show_only_capacity,
    show_only_status,
    selectedContainerGroup,
    containergroupResponse,
    selectedContainerFullnessOptions,
    selectedRegion,
    selectedSite,
    containerReport_main_hideHeaders,
    containerReport_detailed_hideHeaders,
    containerReport_summaryCity_hideHeaders,
    containerReport_summaryWorkplan_hideHeaders,
    selectedZoneId,
    selectedCityId,
    selectedSiteId,
    selectedRegionId,
    selectedContainerConnectivity,
    selectedWorkplan,
    workplanMode,
    selectedWorkplanId,
    selectedCollectionReason,
    workplanPlanned
  } = filterState;

  const { Cities } = getState().cityReducer;
  const { Sites } = getState().siteReducer;
  const { Region } = getState().regionReducer;
  const { Zones } = getState().zoneReducer;
  const { Vehicles } = getState().fleetReducer;

  let queryParams = {
    id: favorite ? favorite?.id : undefined,
    selectedCityId: !!selectedCityId.length
      ? selectedCityId.join(":")
      : undefined,
    selectedSiteId: !!selectedSiteId.length
      ? selectedSiteId.join(":")
      : undefined,
    selectedRegionId: !!selectedRegionId.length
      ? selectedRegionId.join(":")
      : undefined,
    selectedZoneId: !!selectedZoneId.length
      ? selectedZoneId.join(":")
      : undefined,
    selectedWorkplan: !!selectedWorkplan.length
      ? selectedWorkplan.join(":")
      : undefined,
    selectedWorkplanId: !!selectedWorkplanId.length
      ? selectedWorkplanId.join(":")
      : undefined,
      workplanMode : workplanMode ? 'true':'false',
    selectedZone: !!selectedZone.length ? selectedZone.join(":") : `'all'`,
    selectedCity: !!selectedCity.length ? selectedCity.join(":") : `'all'`,
    selectedType: !!selectedType.length ? selectedType.join(":") : `'all'`,
    selectedRegion: !!selectedRegion.length
      ? selectedRegion.join(":")
      : undefined,
    selectedSite: !!selectedSite.length ? selectedSite.join(":") : undefined,
    selectedDriverClass: !!selectedDriverClass.length
      ? selectedDriverClass.join(":")
      : undefined,
    selectedContainers: !!selectedContainers.length
      ? selectedContainers.join(":")
      : undefined,
    selectedContainerConnectivity: !!selectedContainerConnectivity.length
      ? selectedContainerConnectivity.join(":")
      : undefined,
    selectedVechile: !!selectedVechile.length
      ? selectedVechile.join(":")
      : undefined,
    selectBinPositionOptions: !!selectBinPositionOptions.length
      ? selectBinPositionOptions.join(":")
      : undefined,
    selectedContainerFullnessOptions: !!selectedContainerFullnessOptions.length
      ? selectedContainerFullnessOptions.join(":")
      : undefined,
    selectBinColorOptions: !!selectBinColorOptions.length
      ? selectBinColorOptions.join(":")
      : undefined,
    selectedCapacityOptions: !!selectedCapacityOptions.length
      ? selectedCapacityOptions.join(":")
      : undefined,
    dateFrom: selectedDate?.dateFrom ?? undefined,
    dateTo: selectedDate?.dateTo ?? undefined,
    selectedDateName: selectedDate?.name ?? undefined,
    selectedRangeName: selectedRange?.name ?? undefined,
    filterDashboardSeparator: true, //property below are dashboard query and above are filter query
    groupByName: group_by?.name ?? undefined,
    groupByValue: group_by?.value ?? undefined,
    selectedMeasures: !!selectedMeasures.length
      ? selectedMeasures.join(":")
      : undefined,
    totalLifts,
    totalBins,
    binPosition,
    binSize,
    binColor,
    binCapacity,
    average,
    totalVechile,
    vechilePerformance,
    driverPerformance,
    totalSerial,
    isFlexible: isFlexible,
    isDynamicDate,
    selectLiftStatusOptions: !!selectLiftStatusOptions.length
      ? selectLiftStatusOptions.join(":")
      : undefined,
    selectLiftTypeOptions: !!selectLiftTypeOptions.length
      ? selectLiftTypeOptions.join(":")
      : undefined,
    selectPickup: !!selectPickup.length ? selectPickup.join(":") : undefined,

    defaultDateTo,
    defaultDateFrom,
    dashboardType: dashboardType ? dashboardType : "truck",
    containerReport_main_hideHeaders: containerReport_main_hideHeaders
      ? containerReport_main_hideHeaders.join(":")
      : null,
    containerReport_detailed_hideHeaders: containerReport_detailed_hideHeaders
      ? containerReport_detailed_hideHeaders.join(":")
      : null,
    containerReport_summaryCity_hideHeaders:
      containerReport_summaryCity_hideHeaders
        ? containerReport_summaryCity_hideHeaders.join(":")
        : null,
    containerReport_summaryWorkplan_hideHeaders:
      containerReport_summaryWorkplan_hideHeaders
        ? containerReport_summaryWorkplan_hideHeaders.join(":")
        : null,
    selectedCollectionReason:
      selectedCollectionReason
        ? selectedCollectionReason.join(":")
        : null,
    workplanPlanned:
      workplanPlanned
        ? workplanPlanned.join(":")
        : null,
  };
  const queryString = Object.keys(queryParams)
    .filter((key) => queryParams[key] !== undefined)
    .map((key) => key + "=" + queryParams[key])
    .join("&");
    console.log('queryString',queryString)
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

  const finalZone =
    !!selectedZone.length &&
    !selectedZone.includes("all") &&
    !selectedZone.includes("'all'")
      ? selectedZone.reduce((f, s) => `${f}','${s}`)
      : undefined;

  const finalCity =
    !!selectedCity.length &&
    !selectedCity.includes("all") &&
    !selectedCity.includes("'all'")
      ? selectedCity.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalZoneId =
    !!selectedZone.length && !!selectedZoneId.length
      ? selectedZoneId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalCityId =
    !!selectedCity.length && !!selectedCityId.length
      ? selectedCityId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalSiteId =
    !!selectedSite.length && !!selectedSiteId.length
      ? selectedSiteId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalRegionId =
    !!selectedRegion.length && !!selectedRegionId.length
      ? selectedRegionId.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalRegion = !!selectedRegion.length
    ? selectedRegion.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalSite = !!selectedSite.length
    ? selectedSite.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalSelectedCollectionReason = !!selectedCollectionReason.length
    ? selectedCollectionReason.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalWorkplanPlanned = !!workplanPlanned.length
    ? workplanPlanned.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalVechile =
    !!selectedVechile.length &&
    !selectedVechile.includes("all") &&
    !selectedVechile.includes("'all'")
      ? selectedVechile.reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalVehicleId =
    !!selectedVechile.length && !!Vehicles.length
      ? !!Vehicles.filter((d) => selectedVechile?.includes(d?.vehicle_name))
          .length &&
        Vehicles.filter((d) => selectedVechile?.includes(d?.vehicle_name))
          .map((el) => el?.id)
          .reduce((f, s) => `${f}','${s}`)
      : undefined;
  const finalDriverClass = !!selectedDriverClass.length
    ? selectedDriverClass.reduce((f, s) => `${f}','${s}`)
    : undefined;
    const finalWorkplanId = !!selectedWorkplanId.length
    ? selectedWorkplanId.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const getSensorId = (array = []) => {
    return containersData
      .filter((el) => array.includes(el?.container_id))
      .map((data) => {
        return data?.container_id;
      });
  };

  let allContainerIdFromContainerGroup = [];
  if (!!selectedContainerGroup.length) {
    const selectedGroup = containergroupResponse.filter((el) =>
      selectedContainerGroup.includes(el?.name)
    );
    selectedGroup.map((el) => {
      allContainerIdFromContainerGroup = [
        ...allContainerIdFromContainerGroup,
        ...el?.containers.map((el) => el?.container_id),
      ];
      return el;
    });
  }

  console.log(
    "allContainerIdFromContainerGroup",
    allContainerIdFromContainerGroup,
    selectedContainers,
    containersData,
    containersData.filter((el) => selectedContainers.includes(el?.container_id))
  );
  const userCountry = authState?.AuthData?.country;

  const finalContainer =
    dashboardType === "containerGroup" &&
    !!allContainerIdFromContainerGroup.length
      ? allContainerIdFromContainerGroup.reduce((f, s) => `${f}','${s}`)
      : !!selectedContainers.length
      ? selectedContainers.reduce((f, s) => `${f}','${s}`)
      : undefined;


  const finalVolume = !!selectContainerWeightOptions.length
    ? selectContainerWeightOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalContainerFullness = !!selectedContainerFullnessOptions.length
    ? selectedContainerFullnessOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalStatus = !!selectContainerStatusOptions.length
    ? selectContainerStatusOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalCapacity = !!selectedContainerCapacityOptions.length
    ? selectedContainerCapacityOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalContainerType = !!selectContainerTypeOptions.length
    ? selectContainerTypeOptions.reduce((f, s) => `${f}','${s}`)
    : undefined;
  const finalContainerConnectivity = !!selectedContainerConnectivity.length
    ? selectedContainerConnectivity.reduce((f, s) => `${f}','${s}`)
    : undefined;

  const finalPickup = !!selectPickup.length
    ? selectPickup.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`)
    : undefined;
  const finalShowPickup =
    show_only_pickup_reason && show_only_pickup_reason.length
      ? show_only_pickup_reason.reduce(
          (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
        )
      : undefined;
  const finalShowCollected =
    show_only_collected_not_collected &&
    show_only_collected_not_collected.length
      ? show_only_collected_not_collected.reduce(
          (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
        )
      : undefined;
  const finalShowcapacity =
    show_only_capacity && show_only_capacity.length
      ? show_only_capacity.reduce(
          (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
        )
      : undefined;
  const finalShowStatus =
    show_only_status && show_only_status.length
      ? show_only_status.reduce(
          (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
        )
      : undefined;

  const params = {
    bin_type: !noQuery ? "Waste_Bin_Lift" : undefined,
    zone_list: finalZone ? "'" + finalZone + "'" : undefined,
    zone_id_list: finalZoneId ? "'" + finalZoneId + "'" : undefined,
    city_list: finalCity ? "'" + finalCity + "'" : undefined,
    city_id_list: finalCityId ? "'" + finalCityId + "'" : undefined,
    site: finalSite ? "'" + finalSite + "'" : undefined,
    site_id: finalSiteId ? "'" + finalSiteId + "'" : undefined,
    region: finalRegion ? "'" + finalRegion + "'" : undefined,
    region_id: finalRegionId ? "'" + finalRegionId + "'" : undefined,
    work_plan_ids: finalWorkplanId ? "'" + finalWorkplanId + "'" : undefined,
    // city_list: finalType ? "'" + finalType + "'" : "all",
    imei: finalContainer ? "'" + finalContainer + "'" : `'all'`,
    container_ids: finalContainer ? "'" + finalContainer + "'" : `'all'`,

    sensor_or_work_plan_driver_id: finalDriverClass
      ? "'" + finalDriverClass + "'"
      : undefined,
    sensor_or_work_plan_licence_plate: finalVechile
      ? "'" + finalVechile + "'"
      : undefined,
    occurence_from: selectedDate?.dateFrom ?? "2022-01-01",
    occurence_to: selectedDate?.dateTo ?? "2022-01-01",
    total_volume: finalVolume ? "'" + finalVolume + "'" : undefined,
    capacity: finalCapacity ? "'" + finalCapacity + "'" : undefined,
    // collect_not_collect: finalContainerType ? "'" + finalContainerType + "'" : undefined,
    container_type: finalContainerType
      ? "'" + finalContainerType + "'"
      : undefined,
    status: finalStatus ? "'" + finalStatus + "'" : undefined,
    fullness: finalContainerFullness
      ? "'" + finalContainerFullness + "'"
      : undefined,
    group_by: group_by
      ? group_by?.value
      : undefined,
    finalPickup: finalPickup ? "'" + finalPickup + "'" : undefined,
    show_only_pickup_reason: finalShowPickup
      ? "'" + finalShowPickup + "'"
      : undefined,
    show_only_collected_not_collected: finalShowCollected
      ? "'" + finalShowCollected + "'"
      : undefined,
    show_only_capacity: finalShowcapacity
      ? "'" + finalShowcapacity + "'"
      : undefined,
    show_only_status: finalShowStatus ? "'" + finalShowStatus + "'" : undefined,
    containerConnectivity: finalContainerConnectivity ? "'" + finalContainerConnectivity + "'" : undefined,
    country: userCountry ?? "Israel",
    collection_reason: finalSelectedCollectionReason ? "'" + finalSelectedCollectionReason + "'" : undefined,
    planned_unplanned: finalWorkplanPlanned ? "'" + finalWorkplanPlanned + "'" : undefined
    
  };

  return params;
};

const santizeMapData = (arrayToSanitize,workplanMode) => {
  const array = [
    { lat: "31.729939350000002", lng: "35.06660631082383" },
    { lat: "31.8768863", lng: "34.7382974" },
    { lat: "29.5569348", lng: "34.9497949" },
    { lat: "31.9085744", lng: "35.0069297" },
  ];

  const randomNumber = Math.floor(
    Math.random() * (array.length - 1 - 0 + 1) + 0
  );

  return arrayToSanitize
    .filter((el) =>  workplanMode || el?.GPSLAT_POLYGON !== 0 || el?.GPSLAT_POLYGON !== "0.0")
    .map((el) => {
      if (el?.GPSLAT_POLYGON !== null || el?.GPSLAT_POLYGON !== "0.0") {
        return {
          ...el,
          lat: Number(el?.GPSLAT_POLYGON),
          lng: Number(el?.GPSLNG_POLYGON),
        };
      }

      const latLngData = array[randomNumber];

      return {
        ...el,
        lat: Number(latLngData?.lat),
        lng: Number(latLngData?.lng),
        GPSLAT_POLYGON: Number(latLngData?.lat),
        GPSLNG_POLYGON: Number(latLngData?.lng),
      };
    });
};
export const filterStart =
  (loading = true) =>
  async (dispatch, getState) => {
    const filterState = getState().filterReducer;
    const authState = getState().authReducer;
    if (loading) {
      dispatch(filterBegin());
    }
    dispatch(fetchDefaultData())

    try {
      const queryParams = filterQueryParams(
        authState,
        filterState,
        false,
        getState
      );

      const { selectedRange, isFlexible, dashboardType,workplanMode } = filterState;
      console.log('authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id',authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id)
      if (dashboardType === "truck") {
        const [
          liftResponse,
          binResponse,
          mapResponse,
          filterResponse,
          averageResponse,
          vechilePerformanceResponse,
        ] = await Promise.all([
          axios.get(`api/lift_count`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/bin_count`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/bin_count_with_city`, {
            params: {
              ...queryParams,
              page: 1,
              offset: 100,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              bin_type: undefined,
            },
          }),
          axios.get(`api/filter`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/avg_bin_lift`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/vehicle_performance`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
        ]);
        if (isFlexible) {
          dispatch(fetchAverageFilterData());
        } else {
          dispatch(
            fetchAverageFilterDataSuccess({
              binAverageFilter: null,
              liftAverageFilter: null,
              positionAverageFilter: null,
              sizeAverageFilter: null,
              colorAverageFilter: null,
              capacityAverageFilter: null,
            })
          );
        }

        console.log(
          "RESPONSES=========>",
          liftResponse,
          binResponse,
          mapResponse,
          filterResponse,
          averageResponse,
          vechilePerformanceResponse
        );

        //vechile performance data sanitize
        let vechileBin = [];
        let vechileLift = [];
        let vechileWorkingDays = [];
        let vechileWorkingHours = [];

        if (vechilePerformanceResponse?.data) {
          vechilePerformanceResponse?.data?.forEach((data) => {
            vechileBin.push({
              label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
              value: data?.BINS,
            });
            vechileLift.push({
              label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
              value: data?.LIFTS,
            });
            vechileWorkingDays.push({
              label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
              value: data?.WORKING_DAYS,
            });
            vechileWorkingHours.push({
              label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
              value: data?.WORKING_HOURS,
            });
          });
        }

        //average performance data sanitize
        let averageBin = [];
        let averageLift = [];

        if (averageResponse?.data) {
          averageResponse?.data?.forEach((data) => {
            averageBin.push({
              label: data?.LABEL,
              value: data?.AVERAGE_BINS,
            });
            averageLift.push({
              label: data?.LABEL,
              value: data?.AVERAGE_LIFTS,
            });
          });
        }

        let positionData = filterResponse?.data?.Position ?? [];
        let colorData = filterResponse?.data?.Color ?? [];
        let capacityData = filterResponse?.data?.Capacity ?? [];
        let sizeData = filterResponse?.data?.Size ?? [];

        const array = [
          { lat: "31.729939350000002", lng: "35.06660631082383" },
          { lat: "31.8768863", lng: "34.7382974" },
          { lat: "29.5569348", lng: "34.9497949" },
          { lat: "31.9085744", lng: "35.0069297" },
        ];
        const randomNumber = Math.floor(
          Math.random() * (array.length - 1 - 0 + 1) + 0
        );
        const finalData = santizeMapData(mapResponse?.data);

        dispatch(fetchMapCluster(finalData));

        // filterState?.destinations
        const filteredCity =
          !!filterState?.selectedCity.length && filterState?.cityData.length
            ? _.filter(filterState?.cityData, (el) =>
                filterState?.selectedCity.includes(el?.name)
              )
            : [];

        const filteredZone =
          filterState?.selectedZone &&
          !!filterState?.selectedZone.length &&
          filterState?.zonesData.length
            ? _.filter(filterState?.zonesData, (el) =>
                filterState?.selectedZone.includes(el?.name)
              )
            : [];
        const cityPolygon = !!filteredCity.length
          ? filteredCity.map((data) => data?.city_coordinates)
          : [];
        const zonePolygon = !!filteredZone.length
          ? filteredZone.map((data) => data?.polygons?.polygon_latlng[0] ?? [])
          : [];
        console.log(
          "cityPolygon",
          cityPolygon,
          filteredCity,
          "zonePolygon",
          zonePolygon,
          filteredZone
        );
        dispatch(fetchCity(cityPolygon));
        dispatch(
          setAllFilter({
            zonePloygons: zonePolygon,
          })
        );

        dispatch(
          fetchBinDataCountSuccess({
            liftData: liftResponse?.data,
            binData: binResponse?.data,
            binFilterData: filterResponse?.data,
            averageData: {
              averageBin,
              averageLift,
            },
            positionData,
            colorData,
            capacityData,
            sizeData,
            vechilePerformance: {
              vechileBin,
              vechileLift,
              vechileWorkingDays,
              vechileWorkingHours,
            },
          })
        );
      } else if (dashboardType === "input3") {
        const [
          liftResponse,
          binResponse,
          mapResponse,
          filterResponse,
          averageResponse,
          vechilePerformanceResponse,
          serialResponse,
        ] = await Promise.all([
          axios.get(`api/input3/lift_count`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/input3/input3_count`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/input3/input3_count_with_city`, {
            params: {
              ...queryParams,
              page: 1,
              offset: 100,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              bin_type: undefined,
            },
          }),
          axios.get(`api/input3/filter`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/input3/avg_input3_lift`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/input3/vehicle_performance`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
          axios.get(`api/input3/serial_count`, {
            params: {
              ...queryParams,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            },
          }),
        ]);
        if (isFlexible) {
          dispatch(fetchAverageFilterData());
        } else {
          dispatch(
            fetchAverageFilterDataSuccess({
              binAverageFilter: null,
              liftAverageFilter: null,
              positionAverageFilter: null,
              sizeAverageFilter: null,
              colorAverageFilter: null,
              capacityAverageFilter: null,
            })
          );
        }

        console.log(
          "RESPONSES=========>",
          liftResponse,
          binResponse,
          mapResponse,
          filterResponse,
          averageResponse,
          vechilePerformanceResponse
        );

        //vechile performance data sanitize
        let vechileBin = [];
        let vechileLift = [];
        let vechileWorkingDays = [];
        let vechileWorkingHours = [];

        if (vechilePerformanceResponse?.data) {
          vechilePerformanceResponse?.data?.forEach((data) => {
            vechileBin.push({
              label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
              value: data?.BINS,
            });
            vechileLift.push({
              label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
              value: data?.LIFTS,
            });
            vechileWorkingDays.push({
              label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
              value: data?.WORKING_DAYS,
            });
            vechileWorkingHours.push({
              label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
              value: data?.WORKING_HOURS,
            });
          });
        }

        //average performance data sanitize
        let averageBin = [];
        let averageLift = [];

        if (averageResponse?.data) {
          averageResponse?.data?.forEach((data) => {
            averageBin.push({
              label: data?.LABEL,
              value: data?.AVERAGE_BINS,
            });
            averageLift.push({
              label: data?.LABEL,
              value: data?.AVERAGE_LIFTS,
            });
          });
        }

        let positionData = filterResponse?.data?.Position ?? [];
        let colorData = filterResponse?.data?.Color ?? [];
        let capacityData = filterResponse?.data?.Capacity ?? [];
        let sizeData = filterResponse?.data?.Size ?? [];

        const array = [
          { lat: "31.729939350000002", lng: "35.06660631082383" },
          { lat: "31.8768863", lng: "34.7382974" },
          { lat: "29.5569348", lng: "34.9497949" },
          { lat: "31.9085744", lng: "35.0069297" },
        ];
        const randomNumber = Math.floor(
          Math.random() * (array.length - 1 - 0 + 1) + 0
        );
        const finalData = santizeMapData(mapResponse?.data);
        console.log("finalData", finalData);
        dispatch(fetchMapCluster(finalData));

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
        const tempSerials = [];
        if (serialResponse?.data) {
          serialResponse.data.forEach((el) => {
            if (el.LABEL !== null) {
              tempSerials.push(el.LABEL);
            }
          });
        }

        console.log("tempSerialss=======>", tempSerials);

        dispatch(
          fetchBinDataCountSuccess({
            liftData: liftResponse?.data,
            binData: binResponse?.data,
            serialData: serialResponse?.data,
            serials: tempSerials,
            binFilterData: filterResponse?.data,
            averageData: {
              averageBin,
              averageLift,
            },
            positionData,
            colorData,
            capacityData,
            sizeData,
            vechilePerformance: {
              vechileBin,
              vechileLift,
              vechileWorkingDays,
              vechileWorkingHours,
            },
          })
        );
      } else if (dashboardType === "input4") {
        try {
          const [
            containerClassResponse,
            binResponse,
            mapResponse,
            filterResponse,
            averageResponse,
            vechilePerformanceResponse,
          
          ] = await Promise.all([
            axios.get(`api/input4/container_class_count`, {
              params: {
                ...queryParams,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              },
            }),
            axios.get(`api/input4/input4_count`, {
              params: {
                ...queryParams,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              },
            }),
            axios.get(`api/input4/input4_count_with_city`, {
              params: {
                ...queryParams,
                page: 1,
                offset: 100,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
            axios.get(`api/input4/filter`, {
              params: {
                ...queryParams,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              },
            }),
            axios.get(`api/input4/avg_input4_lift`, {
              params: {
                ...queryParams,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              },
            }),
            axios.get(`api/input4/vehicle_performance`, {
              params: {
                ...queryParams,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              },
            }),
          
          ]);
          if (isFlexible) {
            dispatch(fetchAverageFilterData());
          } else {
            dispatch(
              fetchAverageFilterDataSuccess({
                binAverageFilter: null,
                liftAverageFilter: null,
                positionAverageFilter: null,
                sizeAverageFilter: null,
                colorAverageFilter: null,
                capacityAverageFilter: null,
              })
            );
          }
  
          console.log(
            "RESPONSES=========>",
            containerClassResponse,
            binResponse,
            mapResponse,
            filterResponse,
            averageResponse,
            vechilePerformanceResponse
          );
  
          //vechile performance data sanitize
          let vechileBin = [];
          let vechileLift = [];
          let vechileWorkingDays = [];
          let vechileWorkingHours = [];
          let underGround = [];
          let onGround = [];

          if(containerClassResponse?.data){
            containerClassResponse?.data?.forEach((data) => {
              underGround.push({
                LABEL: data?.LABEL,
                VALUE: data?.UNDERGROUND_COUNT,
              });
              onGround.push({
                LABEL: data?.LABEL,
                VALUE: data?.ON_GROUND_COUNT,
              });
            });
          }
  
          if (vechilePerformanceResponse?.data) {
            vechilePerformanceResponse?.data?.forEach((data) => {
              vechileBin.push({
                label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
                value: data?.BINS,
              });
              vechileLift.push({
                label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
                value: data?.LIFTS,
              });
              vechileWorkingDays.push({
                label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
                value: data?.WORKING_DAYS,
              });
              vechileWorkingHours.push({
                label: data?.PLATE_ID ?? data?.ZONE ?? data?.CITY,
                value: data?.WORKING_HOURS,
              });
            });
          }
  
          //average performance data sanitize
          let averageBin = [];
          let averageLift = [];
  
          if (averageResponse?.data) {
            averageResponse?.data?.forEach((data) => {
              averageBin.push({
                label: data?.LABEL,
                value: data?.AVERAGE_BINS,
              });
              averageLift.push({
                label: data?.LABEL,
                value: data?.AVERAGE_LIFTS,
              });
            });
          }
  
        let colorData = filterResponse?.data?.Color ?? [];

         
          const array = [
            { lat: "31.729939350000002", lng: "35.06660631082383" },
            { lat: "31.8768863", lng: "34.7382974" },
            { lat: "29.5569348", lng: "34.9497949" },
            { lat: "31.9085744", lng: "35.0069297" },
          ];
          const randomNumber = Math.floor(
            Math.random() * (array.length - 1 - 0 + 1) + 0
          );
          const finalData = santizeMapData(mapResponse?.data);
          console.log("finalData", finalData);
          dispatch(fetchMapCluster(finalData));
  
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
         
         
          dispatch(
            fetchBinDataCountSuccess({
              containerClassResponse: containerClassResponse?.data,
              binData: binResponse?.data,
              averageData: {
                averageBin,
                averageLift,
              },
              colorData,
              vechilePerformance: {
                vechileBin,
                vechileLift,
                vechileWorkingDays,
                vechileWorkingHours,
              },
              onGround,
              underGround
            })
          );
        } catch (error) {
          dispatch(fetchMapCluster([]));

          dispatch(
            fetchBinDataCountSuccess({
              liftData: [],
              binData: [],
              serialData: [],
              serials: [],
              binFilterData: [],
              averageData: {
                averageBin:[],
                averageLift:[],
              },
              positionData:[],
              colorData:[],
              capacityData:[],
              sizeData:[],
              vechilePerformance: {
                vechileBin:[],
                vechileLift:[],
                vechileWorkingDays:[],
                vechileWorkingHours:[],
              },
            })
          );
        }
       
      }
      
       else if (dashboardType === "container") {
        console.log("filterState", filterState);

        const containerQuery = containerFilterQueryParams(
          authState,
          filterState,
          false,
          getState
        );
        if(workplanMode){
          const [
            totalResponse,
            collectedResponse,
           collectedPlaceResponse,
           mapResponse,
            totalCollectionReasonResponse,
            avgResponse,
           
          ] = await Promise.all([
            axios.get(`api/container/view_by_wp/total_planned`, {
              params: {
                ...containerQuery,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
  
            axios.get(`/api/container/view_by_wp/total_collected_not_collected`, {
              params: {
                ...containerQuery,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
  
            axios.get(`/api/container/view_by_wp/total_collected_not_collected_by_places`, {
              params: {
                ...containerQuery,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
  
            axios.get(`/api/container/view_by_wp/events`, {
              params: {
                ...containerQuery,
  
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
            axios.get(`/api/container/view_by_wp/total_collection_by_reason`, {
              params: {
                ...containerQuery,
  
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
            axios.get(`/api/container/view_by_wp/avg_collection`, {
              params: {
                ...containerQuery,
  
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
                group_by: containerQuery.group_by.toLowerCase(),
              },
            }),
           
          ]);
  
          const finalData = santizeMapData(totalResponse?.data,true).map((data) => ({...data,LABEL:data?.WORK_PLAN_NAME,VALUE:data?.TOTAL_PLANNED,ID:data?.WORK_PLAN_ID}));
          dispatch(fetchMapCluster(finalData));

          let totalPlanned = [];
          let collected = [];
          let notCollected = [];
          let placeCollected = [];
          let placeNotCollected = [];
          let collectionReason = [];
          let averagePlannedCollection = [];
          let averageActualCollection = [];
          let averageNotCollected = [];

          if(avgResponse?.data){
            avgResponse?.data?.forEach((data) => { 
               averagePlannedCollection.push({ LABEL: data?.WORK_PLAN_NAME, VALUE: data?.AVG_PLANNED_COLLECTION,WORKPLANID:data?.WORK_PLAN_ID })
               averageActualCollection.push({ LABEL: data?.WORK_PLAN_NAME, VALUE: data?.AVG_ACTUAL_COLLECTION,WORKPLANID:data?.WORK_PLAN_ID })
 averageNotCollected.push({ LABEL: data?.WORK_PLAN_NAME, VALUE: data?.AVG_NOT_COLLECTED,WORKPLANID:data?.WORK_PLAN_ID })
            })
           
          }
          

          if(totalResponse?.data){
            totalPlanned = totalResponse?.data?.map(
              (el) => ({ LABEL: el?.WORK_PLAN_NAME, VALUE: el?.TOTAL_PLANNED,ID:el?.WORK_PLAN_ID })
            );
          }
          if(collectedResponse?.data){
            collected = collectedResponse?.data?.map(
              (el) => ({ LABEL: el?.WORK_PLAN_NAME, VALUE: el?.TOTAL_COLLECTED,ID:el?.WORK_PLAN_ID })
            )
          }
          if(collectedResponse?.data){
            notCollected = collectedResponse?.data?.map(
              (el) => ({ LABEL: el?.WORK_PLAN_NAME, VALUE: el?.TOTAL_NOT_COLLECTED,ID:el?.WORK_PLAN_ID })
            );
          }
          if(collectedPlaceResponse?.data){
            placeCollected = collectedPlaceResponse?.data?.map(
              (el) => ({ LABEL: el?.LABEL, VALUE: el?.TOTAL_COLLECTED,LABEL_TYPE:el?.LABEL_TYPE })
            );
          }
          if(collectedPlaceResponse?.data){
            placeNotCollected = collectedPlaceResponse?.data?.map(
              (el) => ({ LABEL: el?.LABEL, VALUE: el?.TOTAL_NOT_COLLECTED,LABEL_TYPE:el?.LABEL_TYPE })
            );
          }
          if(totalCollectionReasonResponse?.data){
            collectionReason = totalCollectionReasonResponse?.data?.map(
              (el) => ({ LABEL: el?.COLLECTION_REASON, VALUE: el?.TOTAL_COLLECTED})
            );
          }
          
          
          dispatch(
            fetchBinDataCountSuccess({
              totalWorkplanRespose:totalResponse?.data,
              collectedRespose:collectedResponse?.data,
              collectedPlaceResponse:collectedPlaceResponse?.data,
              totalCollectionReasonResponse:mapResponse?.data,
            
                totalPlanned:totalPlanned,
           collected:collected,
           notCollected:notCollected,
           placeCollected:placeCollected,
           placeNotCollected:placeNotCollected,
           collectionReason:collectionReason,
            averagePlannedCollection,
            averageActualCollection,
            averageNotCollected,
            }))

          

        }else{
          const [
            totalResponse,
            collectedResponse,
            plannedResponse,
            containerMapResponse,
            weightResponse,
            vehiclePerformanceResponse,
            truckPerformanceResponse,
            driverPerformanceResponse,
            totalContainerCountResponse,
          ] = await Promise.all([
            axios.get(`api/container/total_containers_count`, {
              params: {
                ...containerQuery,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
  
            axios.get(`/api/container/collected_not_collected`, {
              params: {
                ...containerQuery,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
                collect_not_collect: `collected`,
              },
            }),
  
            axios.get(`/api/container/planned_unplanned`, {
              params: {
                ...containerQuery,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
                planned_unplanned: "planned",
              },
            }),
  
            axios.get(`/api/container/container_lat_lng`, {
              params: {
                ...containerQuery,
  
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
            axios.get(`/api/container/total_weight_collected`, {
              params: {
                ...containerQuery,
  
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
              },
            }),
            axios.get(`/api/container/vehicle_performace`, {
              params: {
                ...containerQuery,
  
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
                group_by: containerQuery.group_by.toLowerCase(),
              },
            }),
            axios.get(`/api/container/truck_driver_performace_average`, {
              params: {
                ...containerQuery,
                group_by: containerQuery.group_by.toLowerCase(),
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
                performance_type: "sensor_or_work_plan_licence_plate",
              },
            }),
            axios.get(`/api/container/truck_driver_performace_average`, {
              params: {
                ...containerQuery,
  
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
                performance_type: "sensor_or_work_plan_driver_name",
                group_by: containerQuery.group_by.toLowerCase(),
              },
            }),
            axios.get(`/api/container/total_containers`, {
              params: {
                ...containerQuery,
  
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                bin_type: undefined,
                group_by: containerQuery.group_by.toLowerCase(),
              },
            }),
          ]);
  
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
          const finalData = santizeMapData(containerMapResponse?.data);
  
          dispatch(fetchMapCluster(finalData));
  
          let vehicleAverageFullness = [];
          let vehicleAverageAfterCollected = [];
          let vehicleAverageBeforeCollected = [];
          if (
            vehiclePerformanceResponse?.data &&
            !!vehiclePerformanceResponse?.data?.length
          ) {
            vehicleAverageFullness = vehiclePerformanceResponse?.data?.map(
              (el) => ({ LABEL: el?.LABEL, VALUE: el?.AVERAGE_FULLNESS_CHANGE })
            );
            vehicleAverageAfterCollected = vehiclePerformanceResponse?.data?.map(
              (el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_AFTER_COLLECTED_CAPACITY,
              })
            );
            vehicleAverageBeforeCollected = vehiclePerformanceResponse?.data?.map(
              (el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_BEFORE_COLLECTED_CAPACITY,
              })
            );
          }
  
          let truckAverageContainerCollected = [];
          let truckAverageFullness = [];
          let truckAverageBeforeCollected = [];
          let truckAverageAfterCollected = [];
          if (
            truckPerformanceResponse?.data &&
            !!truckPerformanceResponse?.data?.length
          ) {
            truckAverageContainerCollected = truckPerformanceResponse?.data?.map(
              (el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_CONTAINER_COLLECTED,
              })
            );
            truckAverageFullness = truckPerformanceResponse?.data?.map((el) => ({
              LABEL: el?.LABEL,
              VALUE: el?.AVERAGE_FULLNESS_CHANGE,
            }));
            truckAverageAfterCollected = truckPerformanceResponse?.data?.map(
              (el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_AFTER_COLLECTED_CAPACITY,
              })
            );
            truckAverageBeforeCollected = truckPerformanceResponse?.data?.map(
              (el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_BEFORE_COLLECTED_CAPACITY,
              })
            );
          }
          let driverAverageContainerCollected = [];
          let driverAverageFullness = [];
          let driverAverageBeforeCollected = [];
          let driverAverageAfterCollected = [];
          if (
            driverPerformanceResponse?.data &&
            !!driverPerformanceResponse?.data?.length
          ) {
            driverAverageContainerCollected =
              driverPerformanceResponse?.data?.map((el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_CONTAINER_COLLECTED,
              }));
            driverAverageFullness = driverPerformanceResponse?.data?.map(
              (el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_FULLNESS_CHANGE,
              })
            );
            driverAverageAfterCollected = driverPerformanceResponse?.data?.map(
              (el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_AFTER_COLLECTED_CAPACITY,
              })
            );
            driverAverageBeforeCollected = driverPerformanceResponse?.data?.map(
              (el) => ({
                LABEL: el?.LABEL,
                VALUE: el?.AVERAGE_BEFORE_COLLECTED_CAPACITY,
              })
            );
          }
          dispatch(
            fetchBinDataCountSuccess({
              totalResponse: totalResponse?.data,
              plannedResponse:
                plannedResponse?.data &&
                plannedResponse?.data.map((el) => ({
                  LABEL: el?.LABEL,
                  VALUE: el?.PLANNED_COLLECTED,
                })),
              unPlannedResponse:
                plannedResponse?.data &&
                plannedResponse?.data.map((el) => ({
                  LABEL: el?.LABEL,
                  VALUE: el?.UNPLANNED_COLLECTED,
                })),
              collectedResponse:
                collectedResponse?.data &&
                collectedResponse?.data.map((el) => ({
                  LABEL: el?.LABEL,
                  VALUE: el?.COLLECTED,
                })),
              notCollectedResponse:
                collectedResponse?.data &&
                collectedResponse?.data.map((el) => ({
                  LABEL: el?.LABEL,
                  VALUE: el?.NOT_COLLECTED,
                })),
  
              containerMapResponse: containerMapResponse?.data,
              weightResponse:
                weightResponse?.data &&
                weightResponse?.data.map((el) => ({
                  LABEL: el?.LABEL,
                  VALUE: el?.TOTAL_WEIGHT_COLLECTED,
                })),
              vehiclePerformanceResponse: vehiclePerformanceResponse?.data,
              truckPerformanceResponse: truckPerformanceResponse?.data,
              driverPerformanceResponse: driverPerformanceResponse?.data,
              vehicleAverageFullness,
              vehicleAverageAfterCollected,
              vehicleAverageBeforeCollected,
              truckAverageContainerCollected,
              truckAverageFullness,
              truckAverageBeforeCollected,
              truckAverageAfterCollected,
              driverAverageContainerCollected,
              driverAverageFullness,
              driverAverageBeforeCollected,
              driverAverageAfterCollected,
              totalContainersCount:
                totalContainerCountResponse?.data &&
                !!totalContainerCountResponse?.data.length
                  ? totalContainerCountResponse?.data[0]?.COUNT
                  : 0,
            })
          );
          
        }
      
      } else {
        const queryParams1 = filterWeightQueryParams(authState, filterState,false,getState);

        const [truckResponse] = await Promise.all([
          axios.post(`api/truck_weight/truck_weight_places`, {
            ...queryParams1,
            cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          }),
        ]);
        let entranceNetWeight = [],
          entranceGrossWeight = [],
          exitGrossWeight = [],
          exitNetWeight = [],
          netWeight = [],
          placesWeight = [];
        if (truckResponse?.data && !!truckResponse?.data?.length) {
          entranceNetWeight = truckResponse?.data?.map((el) => ({
            LABEL: el?.SITE ?? el?.CITY ?? el?.ZONE ?? el?.REGION,
            VALUE: el?.ENTRANCE_NET_WEIGHT,
          }));

          entranceGrossWeight = truckResponse?.data?.map((el) => ({
            LABEL: el?.SITE ?? el?.CITY ?? el?.ZONE ?? el?.REGION,
            VALUE: el?.ENTRANCE_GROSS_WEIGHT,
          }));

          exitNetWeight = truckResponse?.data?.map((el) => ({
            LABEL: el?.SITE ?? el?.CITY ?? el?.ZONE ?? el?.REGION,
            VALUE: el?.EXIT_NET_WEIGHT,
          }));

          exitGrossWeight = truckResponse?.data?.map((el) => ({
            LABEL: el?.SITE ?? el?.CITY ?? el?.ZONE ?? el?.REGION,
            VALUE: el?.EXIT_GROSS_WEIGHT,
          }));

          placesWeight = truckResponse?.data?.map((el) => ({
            LABEL: el?.SITE ?? el?.CITY ?? el?.ZONE ?? el?.REGION,
            VALUE: 1,
          }));

          netWeight = truckResponse?.data?.map((el) => ({
            LABEL: el?.SITE ?? el?.CITY ?? el?.ZONE ?? el?.REGION,
            VALUE: el?.NET_WEIGHT,
          }));
        }
        dispatch(onFetchTruckWeightMarker());
        dispatch(
          fetchBinDataCountSuccess({
            entranceNetWeight,
            entranceGrossWeight,
            exitGrossWeight,
            exitNetWeight,
            netWeight,
            placesWeight,
          })
        );
      }
    } catch (error) {
      console.log("error", error);
      dispatch(filterFail());
    }
  };

export const fetchAverageFilterData = () => async (dispatch, getState) => {
  try {
    dispatch(fetchAverageFilterDataStart());
    const filterState = getState().filterReducer;
    const authState = getState().authReducer;
    const { selectedRange, isFlexible, defaultDateFrom, defaultDateTo } =
      filterState;

    const dFrom = selectedRange?.name?.toLowerCase()?.includes("year")
      ? moment(filterState?.selectedDate?.dateFrom)
          .startOf("year")
          .format("YYYY-MM-DD")
      : selectedRange?.name?.toLowerCase()?.includes("month")
      ? moment(filterState?.selectedDate?.dateFrom)
          .startOf("month")
          .format("YYYY-MM-DD")
      : selectedRange?.name?.toLowerCase()?.includes("week")
      ? moment(filterState?.selectedDate?.dateFrom)
          .startOf("week")
          .format("YYYY-MM-DD")
      : moment(filterState?.selectedDate?.dateFrom)
          .startOf("quarter")
          .format("YYYY-MM-DD");
    const dTo = selectedRange?.name?.toLowerCase()?.includes("year")
      ? moment(filterState?.selectedDate?.dateFrom)
          .endOf("year")
          .format("YYYY-MM-DD")
      : selectedRange?.name?.toLowerCase()?.includes("month")
      ? moment(filterState?.selectedDate?.dateFrom)
          .endOf("month")
          .format("YYYY-MM-DD")
      : selectedRange?.name?.toLowerCase()?.includes("week")
      ? moment(filterState?.selectedDate?.dateFrom)
          .endOf("week")
          .format("YYYY-MM-DD")
      : moment(filterState?.selectedDate?.dateFrom)
          .endOf("quarter")
          .format("YYYY-MM-DD");
    const queryParams1 = filterQueryParams(
      authState,
      filterState,
      true,
      getState
    );

    const [averageResponse] = await Promise.all([
      axios.get(`api/get_average`, {
        params: {
          ...queryParams1,
          cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          occurence_to_prev: defaultDateTo,
          occurence_from_prev: defaultDateFrom,
          occurence_to_curr: dTo,
          occurence_from_curr: dFrom,
          prev_days:
            moment(defaultDateTo).diff(moment(defaultDateFrom), "days") + 1,
          curr_days: moment(dTo).diff(moment(dFrom), "days") + 1,
        },
      }),
    ]);
    const getPercentage = (curr, prev) => {
      const finalValue = (
        Math.round(((curr - prev) / prev) * 100 * 100) / 100
      ).toFixed(2);
      return isNaN(finalValue) ? 0 : finalValue;
    };

    const binAverageFilter = getPercentage(
      averageResponse?.data?.bin?.curr,
      averageResponse?.data?.bin?.prev
    );
    const liftAverageFilter = getPercentage(
      averageResponse?.data?.lift?.curr,
      averageResponse?.data?.lift?.prev
    );
    const positionAverageFilter = getPercentage(
      averageResponse?.data?.position?.curr,
      averageResponse?.data?.position?.prev
    );
    const sizeAverageFilter = getPercentage(
      averageResponse?.data?.size?.curr,
      averageResponse?.data?.size?.prev
    );
    const colorAverageFilter = getPercentage(
      averageResponse?.data?.color?.curr,
      averageResponse?.data?.color?.prev
    );
    const capacityAverageFilter = getPercentage(
      averageResponse?.data?.capacity?.curr,
      averageResponse?.data?.capacity?.prev
    );
    const binCurrPerDay =
      (averageResponse?.data?.bin?.curr
        ? Number(averageResponse?.data?.bin?.curr).toFixed(2)
        : null) ?? null;
    const liftCurrPerDay =
      (averageResponse?.data?.lift?.curr
        ? Number(averageResponse?.data?.lift?.curr).toFixed(2)
        : null) ?? null;
    const positionCurrPerDay =
      (averageResponse?.data?.position?.curr
        ? Number(averageResponse?.data?.position?.curr).toFixed(2)
        : null) ?? null;
    const sizeCurrPerDay =
      (averageResponse?.data?.size?.curr
        ? Number(averageResponse?.data?.size?.curr).toFixed(2)
        : null) ?? null;
    const colorCurrPerDay =
      (averageResponse?.data?.color?.curr
        ? Number(averageResponse?.data?.color?.curr).toFixed(2)
        : null) ?? null;
    const capacityCurrPerDay =
      (averageResponse?.data?.capacity?.curr
        ? Number(averageResponse?.data?.capacity?.curr).toFixed(2)
        : null) ?? null;

    dispatch(
      fetchAverageFilterDataSuccess({
        binAverageFilter,
        liftAverageFilter,
        positionAverageFilter,
        sizeAverageFilter,
        colorAverageFilter,
        capacityAverageFilter,
        binCurrPerDay,
        liftCurrPerDay,
        positionCurrPerDay,
        sizeCurrPerDay,
        colorCurrPerDay,
        capacityCurrPerDay,
      })
    );
  } catch (error) {
    dispatch(
      fetchAverageFilterDataSuccess({
        binAverageFilter: null,
        liftAverageFilter: null,
        positionAverageFilter: null,
        sizeAverageFilter: null,
        colorAverageFilter: null,
        capacityAverageFilter: null,
        binCurrPerDay: null,
        liftCurrPerDay: null,
        positionCurrPerDay: null,
        sizeCurrPerDay: null,
        colorCurrPerDay: null,
        capacityCurrPerDay: null,
      })
    );
  }
};

export const fetchAverageFilterDataStart = (updatedDriver) => {
  return { type: FETCH_AVERAGE_FILTER_DATA_START, payload: updatedDriver };
};

export const fetchAverageFilterDataSuccess = (updatedDriver) => {
  return { type: FETCH_AVERAGE_FILTER_DATA, payload: updatedDriver };
};

export const filterReport =
  (page = 1, offset = 10, order = "desc", sort = "EVENT_START", type = "All") =>
  async (dispatch, getState) => {
    const authState = getState().authReducer;
    const filterState = getState().filterReducer;
    dispatch(filterReportStart());
    dispatch(fetchDefaultData())


    const {
      reportsData,
      dashboardType,
      containerReport,
      selectBinPositionOptions,
      selectBinColorOptions,
      selectBinSizeOptions,
      selectedCapacityOptions,
    } = filterState;

    try {
      const queryParams = filterQueryParams(
        authState,
        filterState,
        false,
        getState
      );
      if (dashboardType === "truck") {
        let detailedResponse = {},
          summaryResponse = {},
          mainResponse = {};
        let detailed = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        let summary = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        let main = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };

        if (type === "All" || type === "summary") {
          try {
            summaryResponse = await axios.post(`api/summary_report_v2`, {
              ...queryParams,
              page: page ?? reportsData.page,
              offset: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              position: selectBinPositionOptions && !!selectBinPositionOptions.length ?selectBinPositionOptions.map((el) => el?.toUpperCase()):undefined,
              color: selectBinColorOptions && !!selectBinColorOptions.length ?selectBinColorOptions.map((el) => el?.toUpperCase()):undefined,
              size: selectBinSizeOptions && !!selectBinSizeOptions.length ?selectBinSizeOptions.map((el) => el?.toUpperCase()):undefined,
              capacity: selectedCapacityOptions && !!selectedCapacityOptions.length ?selectedCapacityOptions.map((el) => el?.toUpperCase()):undefined,
              zones: queryParams?.zone_list,
              plate_ids: queryParams?.plate_id_list,
            });
            summary = {
              count: summaryResponse.data.count,
              data: summaryResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };
            dispatch(
              filterReportSuccess({
                summary,
              })
            );
          } catch (error) {
            console.log(error);
            dispatch(filterReportFail());
          }
        }
        if (type === "All" || type === "detailed") {
          try {
            let columns_headers = [
              "LIFT_ID",
              "CITY",
              "ZONE",
              "REGION",
              "SITE",
              "PLATE_ID",
              "EVENT_START",
              "EVENT_END",
              "ADDRESS",
              "GPS_LOCATION",
              "TOTAL_BINS",
              "BEGIN_URL",
              "MIDDLE_URL",
              "END_URL",
            ]
    console.log('arr===>',filterHeaderByGroupBy(columns_headers,filterState.group_by))

            detailedResponse = await axios.post(`api/details_report`, {
              ...queryParams,
              page: page ?? reportsData.page,
              offset: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              columns_headers:filterHeaderByGroupBy(columns_headers,filterState.group_by)
              
            });
            detailed = {
              count: detailedResponse.data.count,
              data: detailedResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };
            dispatch(
              filterReportSuccess({
                detailed,
              })
            );
          } catch {
            dispatch(filterReportFail());
          }
        }
        if (type === "All" || type === "main") {
          try {
            mainResponse = await axios.get(`api/event_raw_list`, {
              params: {
                ...queryParams,
                page: page ?? reportsData.page,
                offset: offset ?? reportsData.limit,
                order,
                sort,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              },
            });
            main = {
              count: mainResponse.data.count,
              data: mainResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };
            dispatch(
              filterReportSuccess({
                main,
              })
            );
          } catch (error) {
            console.log(error);
            dispatch(filterReportFail());
          }
        }
      }
      else if (dashboardType === "input3") {
        let detailedResponse = {},
          summaryResponse = {},
          mainResponse = {};
        let detailed = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        let summary = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        let main = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        if (type === "All" || type === "detailed") {
          try {
            detailedResponse = await axios.post(`api/input3/details_report`, {
              ...queryParams,
              page: page ?? reportsData.page,
              offset: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              columns_headers: [
                "LIFT_ID",
                "CITY",
                "ZONE",
                "REGION",
                "SITE",
                "PLATE_ID",
                "EVENT_START",
                "EVENT_END",
                "ADDRESS",
                "GPS_LOCATION",
                "TOTAL_BINS",
                "SERIAL_URL",
                "SERIAL",
              ],
            });

            detailed = {
              count: detailedResponse.data.count,
              data: detailedResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };

            dispatch(
              filterInputReportSuccess({
                detailed,
              })
            );
          } catch (error) {
            console.log("error==>", error);
            detailed = {
              count: 0,
              data: [],
              page: 1 ?? reportsData.page,
              limit: 10 ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };
            dispatch(
              filterInputReportSuccess({
                detailed,
              })
            );
          }
        }

        if (type === "All" || type === "summary") {
          try {
            summaryResponse = await axios.post(`api/input3/summary_report`, {
              ...queryParams,
              page: page ?? reportsData.page,
              offset: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              
            });
            summary = {
              count: summaryResponse.data.count,
              data: summaryResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };
            dispatch(
              filterInputReportSuccess({
                summary,
              })
            );
          } catch (error) {
            console.log("error==>", error);
          }
        }
        if (type === "All" || type === "main") {
          try {
            mainResponse = await axios.post(`api/input3/main_report`, {
              ...queryParams,
              page: page ?? reportsData.page,
              offset: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              columns_headers: [
                "LIFT_ID",
                "PLATE_ID",
                "EVENT_START",
                "SERIAL",
                "EVENT_END",
                "CITY",
                "ZONE",
                "REGION",
                "SITE",
                "TOTAL_BINS",
              ],
            });
          } catch (error) {
            console.log("error==>", error);
          }

          main = {
            count: mainResponse?.data?.count,
            data: mainResponse?.data?.data,
            page: page ?? reportsData.page,
            limit: offset ?? reportsData.limit,
            order,
            sort,
            cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          };
          dispatch(
            filterInputReportSuccess({
              main,
            })
          );
        }
      }
       else if (dashboardType === "input4") {
        let detailedResponse = {},
          summaryResponse = {},
          mainResponse = {};
        let detailed = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        let summary = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        let main = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        if (type === "All" || type === "detailed") {
          let columns_headers = [
            "LIFT_ID",
            "CITY",
            "ZONE", "REGION",
            "SITE",
            "LICENSE_PLATE_ID",
            "EVENT_START",
            "EVENT_END",
            "ADDRESS",
            "GPS_LOCATION",
            "TOTAL_BINS",
            "SERIAL_URL",
            "SERIAL",
            "CONTAINER_CLASS",
           "LIFT_STATUS",
    "PIC_URL",
    "BIN_POSITION",
    "BIN_POSITION_URL",
    "BIN_CAPACITY",
    "BIN_CAPACITY_URL",
    "BIN_COLOR",
    "BIN_COLOR_URL",
    "BIN_SIZE",
    "BIN_SIZE_URL",
          ]
          try {
            detailedResponse = await axios.post(`api/input4/details_report`, {
              ...queryParams,
              page: page ?? reportsData.page,
              offset: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              columns_headers:filterHeaderByGroupBy(columns_headers,filterState.group_by)

            });

            detailed = {
              count: detailedResponse.data.count,
              data: detailedResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };

            dispatch(
              filterInput4ReportSuccess({
                detailed,
              })
            );
          } catch (error) {
            console.log("error==>", error);
            main = {
              count:0,
              data: [],
              page: 1,
              limit: 10,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };
            dispatch(
              filterInputReportSuccess({
                main,
              })
            );
          }
        }

        if (type === "All" || type === "summary") {
          try {
            summaryResponse = await axios.post(`api/input4/summary_report`, {
              ...queryParams,
              page: page ?? reportsData.page,
              offset: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
             
            });
            summary = {
              count: summaryResponse.data.count,
              data: summaryResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };
            dispatch(
              filterInput4ReportSuccess({
                summary,
              })
            );
          } catch (error) {
            console.log("error==>", error);
          }
        }
        if (type === "All" || type === "main") {
          try {
            let columns_headers =  [
              "LIFT_ID",
              "PLATE_ID",
              "EVENT_START",
              "SERIAL",
              "EVENT_END",
              "CITY",
              "ZONE",
              "REGION",
              "SITE",
              "TOTAL_BINS",
              "CONTAINER_CLASS",
              "ADDRESS",
              "GPS_LOCATION",
              "PIC_URL",
              "LIFT_STATUS",
    "PIC_URL",
    "BIN_POSITION",
    "BIN_POSITION_URL",
    "BIN_CAPACITY",
    "BIN_CAPACITY_URL",
    "BIN_COLOR",
    "BIN_COLOR_URL",
    "BIN_SIZE",
    "BIN_SIZE_URL",
            ]
            mainResponse = await axios.post(`api/input4/main_report`, {
              ...queryParams,
              page: page ?? reportsData.page,
              offset: offset ?? reportsData.limit,
              order,
              sort,
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              columns_headers:filterHeaderByGroupBy(columns_headers,filterState.group_by)

            
            });
          } catch (error) {
            console.log("error==>", error);
          }

          main = {
            count: mainResponse?.data?.count,
            data: mainResponse?.data?.data,
            page: page ?? reportsData.page,
            limit: offset ?? reportsData.limit,
            order,
            sort,
            cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          };
          dispatch(
            filterInput4ReportSuccess({
              main,
            })
          );
        }
      } else if (dashboardType === "weightDisposal") {
        let detailedResponse = {};

        let detailed = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };

        let main = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };

        let summary = {
          count: 0,
          data: [],
          page: 1,
          limit: 10,
        };
        console.log("weightDisposal", type);
        if (type === "All" || type === "detailed") {
          try {
         
      const queryParams1 = filterWeightQueryParams(authState, filterState,false,getState);

            detailedResponse = await axios.post(
              `api/truck_weight/detail_report`,
              {
                ...queryParams1,
                page: page ?? reportsData.page,
                offset: offset ?? reportsData.limit,
                order,
                sort: sort === "EVENT_START" ? "EXIT_TIMESTAMP" : sort,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              }
            );

            detailed = {
              count: detailedResponse.data.count,
              data: detailedResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort: sort === "EVENT_START" ? "EXIT_TIMESTAMP" : sort,

              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };

            dispatch(
              filterWeightReportSuccess({
                detailed,
              })
            );
          } catch (error) {
            console.log("error==>", error);
          }
        }
        if (type === "All" || type === "main") {
          try {
            const queryParams1 = filterWeightQueryParams(
              authState,
              filterState,
              false,getState
            );
            detailedResponse = await axios.post(
              `api/truck_weight/main_report`,
              {
                ...queryParams1,
                page: page ?? reportsData.page,
                offset: offset ?? reportsData.limit,
                order,
                sort: sort === "EVENT_START" ? "EXIT_TIMESTAMP" : sort,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              }
            );

            main = {
              count: detailedResponse.data.count,
              data: detailedResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort: sort === "EVENT_START" ? "EXIT_TIMESTAMP" : sort,

              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };

            dispatch(
              filterWeightReportSuccess({
                main,
              })
            );
          } catch (error) {
            console.log("error==>", error);
          }
        }
        if (type === "All" || type === "summary") {
          try {
            const queryParams1 = filterWeightQueryParams(
              authState,
              filterState,
              false,getState
            );
            detailedResponse = await axios.post(
              `api/truck_weight/summary_report`,
              {
                ...queryParams1,
                page: page ?? reportsData.page,
                offset: offset ?? reportsData.limit,
                order,
                sort: sort === "EVENT_START" ? "EXIT_TIMESTAMP" : sort,
                cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              }
            );

            summary = {
              count: detailedResponse.data.count,
              data: detailedResponse.data.data,
              page: page ?? reportsData.page,
              limit: offset ?? reportsData.limit,
              order,
              sort: sort === "EVENT_START" ? "EXIT_TIMESTAMP" : sort,

              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            };

            dispatch(
              filterWeightReportSuccess({
                summary,
              })
            );
          } catch (error) {
            console.log("error==>", error);
          }
        }
      } else {
        if(filterState?.workplanMode){
          const containerQuery = containerFilterQueryParams(
            authState,
            filterState,
            false,
            getState
          );
  
          if (type === "All" || type === "detailed") { 
            let columns_headers=[
              "DATE",
              "DAY",
              "WORK_PLAN_NAME",
              "CODE_ID",
              "CONTAINER_NAME",
              "CONTAINER_ADDRESS",
              "CONTAINER_TYPE",
              "MAX_WASTE_HEIGHT",
              "MAX_WASTE_WEIGHT",
              "IMEI",
              "COLLECTED",
              "NOT_COLLECTED",
              "BEFORE_COLLECTED_CAPACITY",
              "AFTER_COLLECTED_CAPACITY",
              "COLLECTION_REASON",
              "DRIVER_NAME",
              "LICENSE_PLATE",
            ]

            try {
              let detailed = {
                count: 0,
                data: [],
                page: 1,
                limit: 10,
              };
              let detailedResponse = {};
              detailedResponse = await axios.post(
                `/api/container/view_by_wp/details_report`,
                {
                  ...containerQuery,
                  page: page ?? reportsData.page,
                  offset: offset ?? reportsData.limit,
                  order: order.toUpperCase(),
                  sort:  (sort === "EVENT_START" ? "DATE" : sort) ??
                  "DATE",
                  occurence_from: queryParams?.occurence_from ?? "2022-01-01",
                  occurence_to: queryParams?.occurence_to ?? "2022-01-01",
                  bin_type: undefined,
                  cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
              columns_headers:filterHeaderByGroupBy(columns_headers,filterState.group_by)
  
                }
              );
              detailed = {
                count: detailedResponse.data.total_count,
                data: detailedResponse.data.data,
                page: page ?? reportsData.page,
                limit: offset ?? reportsData.limit,
                order: order.toUpperCase(),
                sort:"DATE"
                ,
  
              };
              dispatch(
                filterContainerReportSuccess({
                  detailed,
                })
              );
            } catch (error) {
              console.log(error);
              dispatch(filterReportFail());
            }
          }
  
          if (type === "All" || type === "main") {
          let  columns_headers = [
              "DATE",
              "DAY",
              "WORK_PLAN_NAME",
              "CODE_ID",
              "CONTAINER_NAME",
              "CONTAINER_ADDRESS",
              "CONTAINER_TYPE",
              "MAX_WASTE_HEIGHT",
              "MAX_WASTE_WEIGHT",
              "IMEI",
              "COLLECTED_NOT_COLLECTED",
              "COLLECTION_REASON",
              "DRIVER_NAME",
              "LICENSE_PLATE",
              "DRIVER_REPORTED_COLLECTION_REASON",
              "DRIVER_REPORTED_COLLECTION_TIME",
          ]
            try {
              let main = {
                count: 0,
                data: [],
                page: 1,
                limit: 10,
              };
              let mainResponse = {};
              mainResponse = await axios.post(
                `/api/container/view_by_wp/main_report`,
                {
                  ...containerQuery,
                  page: page ?? reportsData.page,
                  offset: offset ?? reportsData.limit,
                  order: order.toUpperCase(),
                  sort:  (sort === "EVENT_START" ? "DATE" : sort) ??
                  "DATE",
                  occurence_from: queryParams?.occurence_from ?? "2022-01-01",
                  occurence_to: queryParams?.occurence_to ?? "2022-01-01",
                  bin_type: undefined,
                  cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                  columns_headers:filterHeaderByGroupBy(columns_headers,filterState.group_by)
  
                }
                
              );
              main = {
                count: mainResponse.data.total_count,
                data: mainResponse.data.data,
                page: page ?? reportsData.page,
                limit: offset ?? reportsData.limit,
                order: order.toUpperCase(),
                sort:  (sort === "EVENT_START" ? "DATE" : sort) ??
                  "DATE",
  
              };
              dispatch(
                filterContainerReportSuccess({
                  main,
                })
              );
            } catch (error) {
              console.log(error);
              dispatch(filterReportFail());
            }
          }
          if (type === "All" || type === "summary") {
            let columns_headers = [
              "DATE",
              "WORK_PLAN_NAME",
              "DRIVER",
              "LICENSE_PLATE",
              "TOTAL_CONTAINERS",
              "TOTAL_PLANNED_CONTAINERS",
              "TOTAL_OVERALL_COLLECTED",
              "TOTAL_PLANNED_COLLECTED",
              "TOTAL_UNPLANNED_COLLECTED",
              "TOTAL_NOT_COLLECTED",
              "TOTAL_STATUS_FULL",    
              "TOTAL_STATUS_EMPTY",   
              "TOTAL_STATUS_PARTIAL"
                      ]
            try {
              let summaryWorkplan = {
                count: 0,
                data: [],
                page: 1,
                limit: 10,
              };
              let summaryCityResponse = {};
              summaryCityResponse = await axios.post(
                `/api/container/view_by_wp/summary_report`,
                {
                  ...containerQuery,
                  page: page ?? reportsData.page,
                  offset: offset ?? reportsData.limit,
                  order: order.toUpperCase(),
                  sort:  (sort === "EVENT_START" ? "DATE" : sort) ??
                  "DATE",
  
                  occurence_from: queryParams?.occurence_from ?? "2022-01-01",
                  occurence_to: queryParams?.occurence_to ?? "2022-01-01",
                  bin_type: undefined,
                  cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
                  columns_headers:filterHeaderByGroupBy(columns_headers,filterState.group_by)
  
                }
              );
              summaryWorkplan = {
                count: summaryCityResponse.data.total_count,
                data: summaryCityResponse.data.data,
                page: page ?? reportsData.page,
                limit: offset ?? reportsData.limit,
                order,
                sort:"DATE",
  
              };
              dispatch(
                filterContainerReportSuccess({
                  summaryWorkplan,
                })
              );
            } catch (error) {
              console.log(error);
              dispatch(filterReportFail());
            }
          }
        

        }else{
          const containerQuery = containerFilterQueryParams(
            authState,
            filterState,
            false,
            getState
          );
  
          if (type === "All" || type === "detailed") {
            try {
              let detailed = {
                count: 0,
                data: [],
                page: 1,
                limit: 10,
              };
              let detailedResponse = {};
              detailedResponse = await axios.post(
                `/api/container/container_detail_status_report`,
                {
                  ...containerQuery,
                  page: page ?? reportsData.page,
                  offset: offset ?? reportsData.limit,
                  order: order.toUpperCase(),
                  sort:
                    (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                    "CREATED_AT_DATE",
                  occurence_from: queryParams?.occurence_from ?? "2022-01-01",
                  occurence_to: queryParams?.occurence_to ?? "2022-01-01",
                  bin_type: undefined,
                  cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
  
                }
              );
              detailed = {
                count: detailedResponse.data.total_count,
                data: detailedResponse.data.data,
                page: page ?? reportsData.page,
                limit: offset ?? reportsData.limit,
                order: order.toUpperCase(),
                sort:
                  (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                  "CREATED_AT_DATE",
  
              };
              dispatch(
                filterContainerReportSuccess({
                  detailed,
                })
              );
            } catch (error) {
              console.log(error);
              dispatch(filterReportFail());
            }
          }
  
          if (type === "All" || type === "main") {
            try {
              let main = {
                count: 0,
                data: [],
                page: 1,
                limit: 10,
              };
              let mainResponse = {};
              mainResponse = await axios.post(
                `/api/container/container_summary_status_report`,
                {
                  ...containerQuery,
                  page: page ?? reportsData.page,
                  offset: offset ?? reportsData.limit,
                  order: order.toUpperCase(),
                  sort:
                    (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                    "CREATED_AT_DATE",
                  occurence_from: queryParams?.occurence_from ?? "2022-01-01",
                  occurence_to: queryParams?.occurence_to ?? "2022-01-01",
                  bin_type: undefined,
                  cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
  
                }
                
              );
              main = {
                count: mainResponse.data.total_count,
                data: mainResponse.data.data,
                page: page ?? reportsData.page,
                limit: offset ?? reportsData.limit,
                order: order.toUpperCase(),
                sort:
                  (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                  "CREATED_AT_DATE",
  
              };
              dispatch(
                filterContainerReportSuccess({
                  main,
                })
              );
            } catch (error) {
              console.log(error);
              dispatch(filterReportFail());
            }
          }
          if (type === "All" || type === "mainCollection") {
            try {
              let main = {
                count: 0,
                data: [],
                page: 1,
                limit: 10,
              };
              let mainResponse = {};
              mainResponse = await axios.post(
                `/api/container/main_collection_report`,
                {
                  ...containerQuery,
                  page: page ?? reportsData.page,
                  offset: offset ?? reportsData.limit,
                  order: order.toUpperCase(),
                  sort:
                    (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                    "CREATED_AT_DATE",
                  occurence_from: queryParams?.occurence_from ?? "2022-01-01",
                  occurence_to: queryParams?.occurence_to ?? "2022-01-01",
                  bin_type: undefined,
                  cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
  
                }
                
              );
              main = {
                count: mainResponse.data.total_count,
                data: mainResponse.data.data,
                page: page ?? reportsData.page,
                limit: offset ?? reportsData.limit,
                order: order.toUpperCase(),
                sort:
                  (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                  "CREATED_AT_DATE",
  
              };
              dispatch(
                filterContainerReportSuccess({
                  mainCollection: main,
                })
              );
            } catch (error) {
              console.log(error);
              dispatch(filterReportFail());
            }
          }
          if (type === "All" || type === "summaryCity") {
            try {
              let summaryCity = {
                count: 0,
                data: [],
                page: 1,
                limit: 10,
              };
              let summaryCityResponse = {};
              summaryCityResponse = await axios.post(
                `/api/container/summary_collection_report`,
                {
                  ...containerQuery,
                  page: page ?? reportsData.page,
                  offset: offset ?? reportsData.limit,
                  order: order.toUpperCase(),
                  sort:
                    (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                    "CREATED_AT_DATE",
                  occurence_from: queryParams?.occurence_from ?? "2022-01-01",
                  occurence_to: queryParams?.occurence_to ?? "2022-01-01",
                  bin_type: undefined,
                  cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
  
                }
              );
              summaryCity = {
                count: summaryCityResponse.data.total_count,
                data: summaryCityResponse.data.data,
                page: page ?? reportsData.page,
                limit: offset ?? reportsData.limit,
                order,
                sort:
                  (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                  "CREATED_AT_DATE",
  
              };
              dispatch(
                filterContainerReportSuccess({
                  summaryCity,
                })
              );
            } catch (error) {
              console.log(error);
              dispatch(filterReportFail());
            }
          }
          if (type === "All" || type === "summaryWorkplan") {
            try {
              let summaryWorkplan = {
                count: 0,
                data: [],
                page: 1,
                limit: 10,
              };
              let summaryWorkplanResponse = {};
              summaryWorkplanResponse = await axios.post(
                `/api/container/detail_collection_report`,
                {
                  ...containerQuery,
                  page: page ?? reportsData.page,
                  offset: offset ?? reportsData.limit,
                  order: order.toUpperCase(),  sort:
                  (sort === "EVENT_START" ? "CREATED_AT_DATE" : sort) ??
                  "CREATED_AT_DATE",
                  occurence_from: queryParams?.occurence_from ?? "2022-01-01",
                  occurence_to: queryParams?.occurence_to ?? "2022-01-01",
                  bin_type: undefined,
                  cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
  
                }
              );
              summaryWorkplan = {
                count: summaryWorkplanResponse.data.total_count,
                data: summaryWorkplanResponse.data.data,
                page: page ?? reportsData.page,
                limit: offset ?? reportsData.limit,
                order,
                sort,
              };
              dispatch(
                filterContainerReportSuccess({
                  summaryWorkplan,
                })
              );
            } catch (error) {
              console.log(error);
              dispatch(filterReportFail());
            }
          }
        }
       
      }
    } catch (error) {
      console.log("error", error);
      dispatch(filterReportFail());
    }
  };

export const fetchBinDataCountSuccess = (updatedDriver) => {
  return { type: FETCH_BIN_DATA_COUNT, payload: updatedDriver };
};

export const filterReportStart = () => {
  return { type: FILTER_REPORT_START, payload: {} };
};

export const filterInputReportSuccess = (updatedDriver) => {
  return { type: FILTER_INPUT_REPORT_SUCCESS, payload: updatedDriver };
};
export const filterReportSuccess = (updatedDriver) => {
  return { type: FILTER_REPORT_SUCCESS, payload: updatedDriver };
};
export const filterContainerReportSuccess = (updatedDriver) => {
  return { type: FILTER_CONTAINER_REPORT_SUCCESS, payload: updatedDriver };
};
export const filterWeightReportSuccess = (updatedDriver) => {
  return { type: FILTER_WEIGHT_REPORT_SUCCESS, payload: updatedDriver };
};
export const filterInput4ReportSuccess = (updatedDriver) => {
  return { type: FILTER_INPUT4_REPORT_SUCCESS, payload: updatedDriver };
};

export const filterReportFail = (updatedDriver) => {
  return { type: FILTER_REPORT_FAIL, payload: {} };
};

export const filterBegin = (updatedDriver) => {
  return {
    type: FILTER_START,
    payload: {},
  };
};

export const filterFail = (updatedDriver) => {
  return {
    type: FILTER_FAIL,
    payload: {},
  };
};

export const fetchBinDataCountStart = () => {
  return {
    type: FETCH_BIN_DATA_COUNT_START,
    payload: {},
  };
};

export const fetchBinDataCountFail = () => {
  return {
    type: FETCH_BIN_DATA_COUNT_FAIL,
    payload: {},
  };
};

export const fetchDefaultStart = () => {
  return {
    type: FETCH_DEFAULT_DATA_START,
    payload: {},
  };
};

export const fetchDefaultSuccess = (updatedDriver) => {
  return { type: FETCH_DEFAULT_DATA_SUCCESS, payload: updatedDriver };
};

export const fetchDefaultFail = () => {
  return {
    type: FETCH_DEFAULT_DATA_FAIL,
    payload: {},
  };
};

const serialize = function (obj) {
  var str = [];
  for (var p in obj)
    if (obj.hasOwnProperty(p)) {
      str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));
    }
  return str.join("&");
};
export const favoriteDashboard =
  (favData, cb) => async (dispatch, getState) => {
    const authState = getState().authReducer;
    const filterState = getState().filterReducer;

    dispatch(favoriteDashboardStart());

    const { favoriteList, favorite } = filterState;

    try {
      const power_filter_value = window.location.search.slice(1); //remove ? at begining
      let queryParams = filterQueryParams(
        authState,
        filterState,
        false,
        getState
      );
      if (filterState?.dashboardType === "truck") {
        queryParams = filterQueryParams(
          authState,
          filterState,
          false,
          getState
        );
      } else if (filterState?.dashboardType === "container") {
        queryParams = containerFilterQueryParams(
          authState,
          filterState,
          false,
          getState
        );
      } else if (filterState?.dashboardType === "input3" || filterState?.dashboardType === "input4") {
        queryParams = filterQueryParams(
          authState,
          filterState,
          false,
          getState
        );
      } else {
        queryParams = filterWeightQueryParams(authState, filterState,false,getState);
      }

      let body = {};
      let edit = false;
      body["user_id"] = authState?.AuthData?.user_id ?? undefined;
      body["email"] = authState?.AuthData?.email;
      if (filterState?.selectedDate) {
        if (filterState?.selectedDate?.name?.includes("7")) {
          body["schedule_type"] = "LAST_7_DAY";
        } else if (filterState?.selectedDate?.name?.includes("14")) {
          body["schedule_type"] = "LAST_14_DAY";
        } else if (filterState?.selectedDate?.name?.includes("30")) {
          body["schedule_type"] = "LAST_30_DAY";
        } else if (filterState?.selectedDate?.name?.includes("Exact")) {
          body["schedule_type"] = "EXACT_DAY";
        } else if (filterState?.selectedDate?.name?.includes("Last Day")) {
          body["schedule_type"] = "LAST_DAY";
        } else {
          body["schedule_type"] = "LAST_MONTHS";
        }
      }
      if (favData?.type === "filter") {
        body["power_filter_name"] =
          favData?.name ??
          `Favorite Power Filter ${
            !!favoriteList.length
              ? favoriteList?.filter((el) => el.type === "filter").length + 1
              : 1
          }`;
        body["power_filter_value"] = power_filter_value;
      }
      console.log("favData", favData, queryParams);
      //if favorite is selected and type is same update it or else create
      if (!favData.update && (!favorite || favorite?.type !== favData?.type)) {
        const { data } = await axios.post(
          `api/favourite_dashboard_filter/create`,
          {
            ...body,
            ...queryParams,
            favorite_type:
              filterState?.dashboardType === "truck"
                ? "truck"
                : filterState?.dashboardType === "container"
                ? "container"
                : filterState?.dashboardType === "input3"
                ? "input3"
                : filterState?.dashboardType === "input4"
                ? "input4"
                : "weightDisposal",
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

          }
        );

        dispatch(favoriteDashboardSuccess(data));
        if (cb) {
          cb();
        }
      } else {
        edit = true;
        const { data } = await axios.put(
          `api/favourite_dashboard_filter/${
            favData.update ? favData?.id : favorite?.id
          }`,
          {
            name: body?.dashboard_name ?? body?.power_filter_name,
            value: body?.dashboard_value ?? body?.power_filter_value,
            email: authState?.AuthData?.email,
            schedule_time: favData?.schedule_time,
            is_enable: favData?.is_enable,
            schedule_type: body?.schedule_type,
            ...queryParams,
            favorite_type:
            filterState?.dashboardType === "truck"
              ? "truck"
              : filterState?.dashboardType === "container"
              ? "container"
              : filterState?.dashboardType === "input3"
              ? "input3"
              : filterState?.dashboardType === "input4"
              ? "input4"
              : "weightDisposal",
              cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

          }
        );

        dispatch(favoriteDashboardSuccess({ data, edit }));
        if (cb) {
          cb();
        }
      }
    } catch (error) {
      console.log("error", error);
      dispatch(favoriteDashboardFail());
    }
  };

export const favoriteDashboardStart = () => {
  return {
    type: FAVORITE_DASHBOARD_START,
    payload: {},
  };
};

export const favoriteDashboardSuccess = (updatedDriver) => {
  return { type: FAVORITE_DASHBOARD_SUCCESS, payload: updatedDriver };
};

export const favoriteDashboardFail = () => {
  return {
    type: FAVORITE_DASHBOARD_FAIL,
    payload: {},
  };
};

export const fetchFavoriteDashboard = () => async (dispatch, getState) => {
  const authState = getState().authReducer;
  const filterState = getState().filterReducer;

  dispatch(fetchFavoriteDashboardStart());

  try {
    const { data } = await axios.get(
      `api/favourite_dashboard_filter/list_by_user/${authState?.AuthData?.user_id}`
    );

    dispatch(fetchFavoriteDashboardSuccess(data));
  } catch (error) {
    console.log("error", error);
    dispatch(fetchFavoriteDashboardFail(error));
  }
};

export const fetchFavoriteDashboardStart = () => {
  return {
    type: FETCH_FAVORITE_DASHBOARD_START,
    payload: {},
  };
};

export const fetchFavoriteDashboardSuccess = (updatedDriver) => {
  return { type: FETCH_FAVORITE_DASHBOARD_SUCCESS, payload: updatedDriver };
};

export const fetchFavoriteDashboardFail = () => {
  return {
    type: FETCH_FAVORITE_DASHBOARD_FAIL,
    payload: {},
  };
};

export const favoriteDashboardDelete = (id) => async (dispatch, getState) => {
  dispatch(favoriteDashboardDeleteStart());

  try {
    const { data } = await axios.delete(`api/favourite_dashboard_filter/${id}`);

    dispatch(favoriteDashboardDeleteSuccess(id));
  } catch (error) {
    console.log("error", error);
    dispatch(favoriteDashboardDeleteFail(error));
  }
};

export const favoriteDashboardDeleteStart = () => {
  return {
    type: FAVORITE_DASHBOARD_DELETE_START,
    payload: {},
  };
};

export const favoriteDashboardDeleteSuccess = (updatedDriver) => {
  return { type: FAVORITE_DASHBOARD_DELETE_SUCCESS, payload: updatedDriver };
};

export const favoriteDashboardDeleteFail = () => {
  return {
    type: FAVORITE_DASHBOARD_DELETE_FAIL,
    payload: {},
  };
};
export const selectFavoriteStart = (id) => {
  return {
    type: SELECT_FAVORITE_START,
    payload:id
  };
};
export const onSelectFavorite = (id, router) => async (dispatch, getState) => {
  const { favoriteList } = getState().filterReducer;
  dispatch(selectFavoriteStart(id));
  const favorite = favoriteList.find((el) => el?.id === id);
  const favoriteIndexToSetOnDahboardTab = favoriteList.findIndex(
    (elem) => elem?.id === favorite?.id
  );
  if (favoriteIndexToSetOnDahboardTab !== -1) {
    dispatch(setFilterTabValue(favoriteIndexToSetOnDahboardTab + 1));
  }
  console.log("urlParams==>", favorite);

  const getDataFromQuery = (name, multiple = true, boolean = false) => {
    const getValueFromQueryString = (value) => {
      const urlParams = new URLSearchParams(favorite?.value);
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
  const queryParams = {
    isDynamicDate: getDataFromQuery("isDynamicDate", false, true),
    isFlexible: getDataFromQuery("isFlexible") === "true" ? true : false,
    id: favorite?.id,
    selectedZone: getDataFromQuery("selectedZone")
      ? getDataFromQuery("selectedZone")
      : [],
    selectedCity: getDataFromQuery("selectedCity")
      ? getDataFromQuery("selectedCity")
      : [],
    selectedRegion: getDataFromQuery("selectedRegion")
      ? getDataFromQuery("selectedRegion")
      : [],
    selectedSite: getDataFromQuery("selectedSite")
      ? getDataFromQuery("selectedSite")
      : [],
    selectedVechile: getDataFromQuery("selectedVechile")
      ? getDataFromQuery("selectedVechile")
      : [],
    selectedMeasures: getDataFromQuery("selectedMeasures")
      ? getDataFromQuery("selectedMeasures")
      : [],
    selectSerial: getDataFromQuery("selectSerial")
      ? getDataFromQuery("selectSerial")
      : [],
    selectedCollectionReason: getDataFromQuery("selectedCollectionReason")
      ? getDataFromQuery("selectedCollectionReason")
      : [],
      selectedCityId: getDataFromQuery("selectedCityId"),
      selectedSiteId: getDataFromQuery("selectedSiteId"),
      selectedRegionId: getDataFromQuery("selectedRegionId"),
      selectedZoneId: getDataFromQuery("selectedZoneId"),
      selectedVehicleId: getDataFromQuery("selectedVehicleId") ? !getDataFromQuery("selectedVehicleId")?.find(el => el?.includes('all')) ? getDataFromQuery("selectedVehicleId") : null : null,

    selectBinPositionOptions: getDataFromQuery("selectBinPositionOptions"),
    selectBinColorOptions: getDataFromQuery("selectBinColorOptions"),
    selectedCapacityOptions: getDataFromQuery("selectedCapacityOptions"),
    selectedWorkplan:  getDataFromQuery("selectedWorkplan"),
    selectedWorkplanId:  getDataFromQuery("selectedWorkplanId"),
    workplanMode:getDataFromQuery("workplanMode", false, true),
    workplanPlanned: getDataFromQuery("workplanPlanned") ? !getDataFromQuery("workplanPlanned")?.find(el => el?.includes('all')) ? getDataFromQuery("workplanPlanned") : null : null,
   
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
          }
        : null,
    filterControl: {
      binPosition: getDataFromQuery("binPosition", false, true),
      binSize: getDataFromQuery("binSize", false, true),
      binCapacity: getDataFromQuery("binCapacity", false, true),
      binColor: getDataFromQuery("binColor", false, true),
      totalVechile: getDataFromQuery("totalVechile", false, true),
      vechilePerformance: getDataFromQuery("vechilePerformance", false, true),
      totalLifts: getDataFromQuery("totalLifts", false, true),
      totalBins: getDataFromQuery("totalBins", false, true),
      average: getDataFromQuery("average", false, true),
      totalSerial: getDataFromQuery("totalSerial", false, true),
    },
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
      console.log("7");
      date0 = moment().subtract(7, "days").format("YYYY-MM-DD");
      date1 = moment().format("YYYY-MM-DD");
    } else if (queryParams?.selectedDate?.name?.includes("14")) {
      date0 = moment().subtract(14, "days").format("YYYY-MM-DD");
      date1 = moment().format("YYYY-MM-DD");
    } else if (queryParams?.selectedDate?.name?.includes("30")) {
      date0 = moment().subtract(30, "days").format("YYYY-MM-DD");
      date1 = moment().format("YYYY-MM-DD");
    }else if (queryParams?.selectedDate?.name?.includes("Month")) {
      date0 = moment().subtract(1, "months").startOf("month").format("YYYY-MM-DD")
      date1 = moment().subtract(1, "months").endOf("month").format("YYYY-MM-DD")
     
    } 
    else {
      date0 = moment().subtract(1, "days").format("YYYY-MM-DD");
      date1 = moment().format("YYYY-MM-DD");
    }
    queryParams.selectedDate.dateFrom = date0;
    queryParams.selectedDate.dateTo = date1;
  }

  let filteredNullValues = Object.fromEntries(
    Object.entries(queryParams).filter(([_, v]) => v != null)
  );
  console.log("filteredNullValues", filteredNullValues);
  dispatch(setAllFilter(filteredNullValues));

  dispatch(setFavorite(favorite?.id));
  if (router) {
    if (router.pathname.includes("dashboard")) {
      dispatch(filterStart());
    } else if (router.pathname.includes("reports")) {
      dispatch(filterReport());
    }
  }
};

export const setFavorite = (id) => {
  return {
    type: SELECT_FAVORITE,
    payload: id,
  };
};

export const setFilterTabValue = (value) => {
  return {
    type: SET_FILTER_TAB_VALUE,
    payload: value,
  };
};

export const fetchWasteBinMoreSuccess = (value) => {
  return {
    type: FETCH_MORE_WASTE_BIN,
    payload: value,
  };
};

export const fetchWasteBinMore = () => async (dispatch, getState) => {
  const authState = getState().authReducer;
  const filterState = getState().filterReducer;

  try {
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
        cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
      },
    });
    dispatch(fetchWasteBinMoreSuccess(data));
  } catch (error) {
    console.log("error", error);
    dispatch(fetchFavoriteDashboardFail(error));
  }
};

export const onFetchTruckWeightMarker =
  (city = undefined, page = 0, page_size = 10, type, search = "") =>
  async (dispatch, getState) => {
    try {
      const authState = getState().authReducer;
      const filterState = getState().filterReducer;
      const queryParams1 = filterWeightQueryParams(
        authState,
        filterState,
        false,
        getState
      );

      const { truckWeightPageData: pageData, vechiles } = getState().mapReducer;

      const finalVehicle = !!vechiles.length
        ? vechiles.reduce((f, s) => `${f}','${s}`)
        : undefined;

      dispatch(fetchTruckWeightStart());
      console.log("type", type, type === "All" || !pageData, pageData);

      let entranceData = [];
      let exitData = [];
      const [EntranceDataResponse] = await Promise.all([
        axios.get(`/api/truck_weight/truck_weight_map_listing_entrance`, {
          params: {
            ...queryParams1,
          },
        }),
      ]);
      const [exitDataResponse] = await Promise.all([
        axios.get(`/api/truck_weight/truck_weight_map_listing_exit`, {
          params: {
            ...queryParams1,
          },
        }),
      ]);

      entranceData = EntranceDataResponse?.data ?? [];
      exitData = exitDataResponse?.data ?? [];

      dispatch(
        fetchTruckWeightSuccess({
          entranceData: entranceData.map((el) => ({
            ...el,
            lat: el?.LAT,
            lng: el?.LNG,
          })),
          exitData: exitData.map((el) => ({
            ...el,
            lat: el?.LAT,
            lng: el?.LNG,
          })),
        })
      );
    } catch (error) {
      console.log("error", error);
      fetchTruckWeightFail(error);
    }
  };

export const fetchTruckWeightStart = (data) => ({
  type: FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_START,
});
export const fetchTruckWeightFail = (data) => ({
  type: FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_FAIL,
  payload: data,
});
export const fetchTruckWeightSuccess = (data) => ({
  type: FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_SUCCESS,
  payload: data,
});
