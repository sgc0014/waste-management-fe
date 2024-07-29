import _, { add, uniqBy } from "lodash";

import {
  FETCH_CONTAINER_LIST_FAIL,
  FETCH_CONTAINER_LIST_START,
  FETCH_CONTAINER_LIST_SUCCESS,
  FETCH_DEFAULT_DATA_START,
  FETCH_MAP_CITY_POLYGON,
  FETCH_MAP_DEFAULT_DATA_FAIL,
  FETCH_MAP_DEFAULT_DATA_START,
  FETCH_MAP_DEFAULT_DATA_SUCCESS,
  FETCH_MAP_MARKER,
  FETCH_MAP_MARKER_CLUSTER,
  FETCH_MAP_MARKER_FAIL,
  FETCH_MAP_MARKER_START,
  FETCH_MAP_ZONE_POLYGON,
  FETCH_VSS_DATA_FAIL,
  FETCH_VSS_DATA_START,
  FETCH_VSS_DATA_SUCCESS,
  FETCH_WORKPLAN_LIST_FAIL,
  FETCH_WORKPLAN_LIST_START,
  FETCH_WORKPLAN_LIST_SUCCESS,
  FILTER_DESTINATION_FAIL,
  FILTER_DESTINATION_START,
  FILTER_DESTINATION_SUCCESS,
  FILTER_MAP_FAIL,
  FILTER_MAP_START,
  RESET_MAP_FILTER,
  SET_MAP_ALL_FILTER,
  SET_MAP_FILTER,
  UPDATE_WORKPLAN_LIST_SUCCESS,
  GET_GRAPH_DETAILS_SUCCESS,
  GET_GRAPH_DETAILS_FAIL,
  GET_DATA_FROM_CLICKED_CONTAINER,
  FETCH_VEHICLES_LIST_START,
  FETCH_VEHICLES_LIST_SUCCESS,
  FETCH_VEHICLES_LIST_FAIL,
  FETCH_TRUCK_WEIGHT_LIST_START,
  FETCH_TRUCK_WEIGHT_LIST_FAIL,
  FETCH_TRUCK_WEIGHT_LIST_SUCCESS,
  FETCH_TRUCK_WEIGHT_DETAIL_LIST_START,
  FETCH_TRUCK_WEIGHT_DETAIL_LIST_FAIL,
  FETCH_TRUCK_WEIGHT_DETAIL_LIST_SUCCESS,
} from "./types";

import axios from "../../axiosConfig1";
import axios3 from "../../axiosConfig3";
import moment from "moment";
import axios1 from "../../axiosConfig1";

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

export const setFilter = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_MAP_FILTER,
      payload: data,
    });
    const authState = getState().authReducer;
    const filterState = getState().mapReducer;
    //add filter data to url
    filterQueryParams(authState, filterState, false, getState);
  };
};

export const setAllFilter = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_MAP_ALL_FILTER,
      payload: data,
    });
    const authState = getState().authReducer;
    const filterState = getState().mapReducer;
    //add filter data to url
    filterQueryParams(authState, filterState, false, getState);
  };
};

export const reset = () => ({
  type: RESET_MAP_FILTER,
  payload: {},
});

export const resetFilterAndFilter = (router) => async (dispatch, getState) => {
  dispatch(reset());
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
  try {
    const queryParams = filterQueryParams(
      authState,
      filterState,
      false,
      getState
    );
    let allSiteIdResponse = null;
    const [userFilterData,] =
      await Promise.all([
        axios3.get(`user/user_live_data/`),
      
      ]);
    try {
      allSiteIdResponse = await axios3.get(
        `site_area/allSitesByUser/${ authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id}/`
      );
    } catch (error) {
      console.log("error", error);
    }
    let containerSensorData = [];
   
    let city_list = [],
      zone_list = [],
      vechiles = [],
      locations = [],
      plate_event = [],
      containers = [],
      mapVehicleList = [],
      trucKDetails = [],
      containerGroupOptions = [],
      containerMonitoringOptions = [],
      containerSiteOptions = [];
    // if (vechileList?.data) {
    //   const formattedValue = vechileList?.data.map(el => ({
    //     ...el,
    //     lat: el?.GPSLAT,
    //     lng: el?.GPSLNG,

    //   }))
    //   plate_event = formattedValue
    // }

    

    if (allSiteIdResponse?.data) {
      containerSiteOptions = allSiteIdResponse?.data?.results?.map((el) => ({
        name: el.id,
        value: el.id,
      }));
    }

    if (
      userFilterData?.data?.city_output &&
      !!userFilterData?.data?.city_output.length
    ) {
      city_list = userFilterData?.data?.city_output.map((elem) => elem?.name);
    }
    if (
      userFilterData?.data?.zone_output &&
      !!userFilterData?.data?.zone_output.length
    ) {
      zone_list = userFilterData?.data?.zone_output.map((elem) => elem?.name);
    }
    if (
      userFilterData?.data?.liscense_plate &&
      !!userFilterData?.data?.liscense_plate.length
    ) {
      vechiles = userFilterData?.data?.liscense_plate;
    }
    if (
      userFilterData?.data?.location_output &&
      !!userFilterData?.data?.location_output.length
    ) {
      locations = userFilterData?.data?.location_output.map(
        (elem) => elem?.name
      );
    }
    if (
      userFilterData?.data?.containers &&
      !!userFilterData?.data?.containers.length
    ) {
      containers = userFilterData?.data?.containers.map(
        (elem) => elem?.container_id
      );
      containerMonitoringOptions = userFilterData?.data?.containers.map(
        (el) => ({ name: el.container_id, value: el.container_id })
      );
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
        cityData: userFilterData?.data?.city_output,
        locations,
        locationsData: userFilterData?.data?.location_output,
        zonesData: userFilterData?.data?.zone_output,
        vss_plates: userFilterData?.data?.vss_plates,
        plate_event,
        containers,
        containerSensorData,
        containerGroupOptions,
        containerSiteOptions,
        containerMonitoringOptions,
        containersData: userFilterData?.data?.containers.map((elem) => {
          const selected = containerSensorData.find(
            (el) => el?.CONTAINER_ID === elem?.container_id
          );
          return { ...elem, ...selected };
        }),
        truckDetails: trucKDetails,
      })
    );
    dispatch(filterDestinationStart());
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
    cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

  };

  return params;
};

export const filterStart = (address, name) => async (dispatch, getState) => {
  const filterState = getState().mapReducer;
  const { Cities } = getState().cityReducer;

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
    const finalVehicle = !!filterState?.vechiles.length
      ? filterState?.vechiles.reduce((f, s) => `${f}','${s}`)
      : undefined;
    console.log("name", name, "address", address, "finalCity", finalCity);
    const cityQuery = address
      ? address?.name
        ? "'" + address?.name + "'"
        : undefined
      : name
      ? "'" + name + "'"
      : "'" + finalCity + "'";

    const [vechileList] = await Promise.all([
      axios.get(`api/plate_id_list_by_event_date`, {
        params: {
          occurence_from: queryParams?.occurence_from,
          occurence_to: queryParams?.occurence_to,
          cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
          city: filterState?.searchMode === 'city' || filterState?.searchMode === 'country' ? cityQuery : undefined,
          site: filterState?.searchMode === 'site' ? "'" + filterState.searchValue + "'" : undefined,
          zone: filterState?.searchMode === 'zone' ? "'" + filterState.searchValue + "'" : undefined,
          region: filterState?.searchMode === 'region' ? "'" + filterState.searchValue + "'" : undefined,
          zone_id_list: filterState?.searchMode === "zone" ? filterState?.searchId ?  "'" + filterState?.searchId + "'"  : undefined  : undefined ,
          city_id_list:  filterState?.searchMode === "city" ? filterState?.searchId ?  "'" + filterState?.searchId + "'"  : undefined  : undefined ,
          site_id:  filterState?.searchMode === "site" ? filterState?.searchId ?  "'" + filterState?.searchId + "'"  : undefined  : undefined ,
          // plate_id_list:  filterState?.searchMode === "city" ? filterState?.searchId ?  "'" + filterState?.searchId + "'"  : undefined  : undefined ,
          region_id:  filterState?.searchMode === "region" ? filterState?.searchId ?  "'" + filterState?.searchId + "'"  : undefined  : undefined ,

          lat: !cityQuery ? address?.lat : undefined,
          lng: !cityQuery ? address?.lng : undefined,
          distance: !cityQuery ? 1000 : undefined,
          plate_id: finalVehicle ? "'" + finalVehicle + "'" : undefined,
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
    dispatch(setAllFilter({ plate_event }));
  } catch (error) {
    console.log("error", error);
    dispatch(filterFail("lift"));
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
export const filterDestinationStart =
  (address) => async (dispatch, getState) => {
    const filterState = getState().mapReducer;

    const authState = getState().authReducer;
    const { Cities } = getState().cityReducer;
  const { Sites } = getState().siteReducer;
  const { Region } = getState().regionReducer;
  const { Zones } = getState().zoneReducer;

    const id =
      filterState.searchMode === "country"
        ? undefined
        : filterState.searchMode === "city"
        ? Cities.find(
            (el) => el?.name === filterState?.searchValue
          )?.id
          : filterState.searchMode === "zone"
            ? Zones && Zones.find(
              (el) => el?.name === filterState?.searchValue
            )?.id
            : filterState.searchMode === "site"
              ? Sites && Sites.find(
                (el) => el?.name === filterState?.searchValue
              )?.id
              : filterState.searchMode === "region"
                ? Region && Region.find(
                  (el) => el?.name === filterState?.searchValue
                )?.id
                : filterState.searchMode === "location"
                  ? filterState?.locationsData.find(
                    (el) => el?.name === filterState?.searchValue
                  )?.id
                  : undefined;

    dispatch(setAllFilter({ searchId: id }));
    dispatch(filterDestinationBegin());
    // dispatch(filterBegin());

    try {
      dispatch(
        onFetchContainerStart(
          filterState.searchMode === "country"
            ? undefined
            : id,
          1,
          10,
          filterState.searchType,
          ""
        )
      );
      dispatch(
        onFetchWorkplanStart(
          filterState.searchMode === "country"
            ? undefined
            : filterState.searchValue,
          1,
          10,
          filterState?.workplanSearchType,
          filterState?.workplanSearchValue
        )
      );
      dispatch(
        onFetchVehicleStart(
          filterState.searchMode === "country"
            ? undefined
            : id,
          1,
          10,
          filterState?.searchType,
          filterState?.workplanSearchValue
        )
      );
      dispatch(
        onFetchTruckWeight(
          filterState.searchMode === "country"
            ? undefined
            : id,
          1,
          10,
          filterState?.searchType,
          filterState?.workplanSearchValue
        )
      );
      dispatch(
        filterStart(
          undefined,
          filterState.searchMode === "country"
            ? undefined
            : filterState.searchValue
        )
      );
    } catch (error) {
      console.log("error", error);
      dispatch(filterFail());
    }
  };

export const filterDestinationBegin = (updatedDriver) => {
  return {
    type: FILTER_DESTINATION_START,
    payload: {},
  };
};
export const filterDestinationSuccess = (updatedDriver) => {
  return {
    type: FILTER_DESTINATION_SUCCESS,
    payload: {},
  };
};

export const filterDestinationFail = (updatedDriver) => {
  return {
    type: FILTER_DESTINATION_FAIL,
    payload: {},
  };
};

export const fetchDefaultStart = () => {
  return {
    type: FETCH_MAP_DEFAULT_DATA_START,
    payload: {},
  };
};

export const fetchDefaultSuccess = (updatedDriver) => {
  return { type: FETCH_MAP_DEFAULT_DATA_SUCCESS, payload: updatedDriver };
};

export const fetchDefaultFail = () => {
  return {
    type: FETCH_MAP_DEFAULT_DATA_FAIL,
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

export const fetchVssPlateDataFail = (value) => {
  return {
    type: FETCH_VSS_DATA_FAIL,
  };
};

export const onFetchWorkplanStart =
  (city = undefined, page = 1, limit = 10, type = "All", search = "",shared = "all") =>
    async (dispatch, getState) => {
      try {
        const {
          containerPageData: pageData,
          searchType,
          containers,
          selectedDate: { dateFrom, dateTo },
          cityData,
          zonesData
        } = getState().mapReducer;
       
        const { Cities } = getState().cityReducer;
        const { Sites } = getState().siteReducer;
        const { Region } = getState().regionReducer;
        const { Zones } = getState().zoneReducer

      const authState = getState().authReducer;
      dispatch(fetchWorkplanListStart());

      // const { data } = await axios.get(
      //   `api/work_plan/work_plan_with_filter_v2`,
      //   {
      //     params: {
      //       city_list: city,
      //       page: page ?? 1,
      //       max: 10 ?? 0,
      //       cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id,
      //       name: !!search.length ? search : undefined,
      //       occurence_from: dateFrom,
      //       occurence_to: dateTo,
      //     },
      //   }
      // );

      const finalCity =
      Cities && Cities.length && city
          ? Cities
              ?.filter((elem) => elem?.name === city)
              .map((el) => el?.id)
              
            : undefined;
       
        const finalZone =
          Zones && Zones.length && city
            ? Zones
              ?.filter((elem) => elem?.name === city)
              .map((el) => el?.id)
            : undefined;
        const finalSite =
          Sites && Sites.length
            ? Sites
              ?.filter((elem) => elem?.name === city)
              .map((el) => el?.id)
          : undefined;
      const finalRegion =
        Region && Region.length
          ? Region
              ?.filter((elem) => elem?.name === city)
              .map((el) => el?.id)
            : undefined;
      

 
        console.log('city', city, 'zonesData', zonesData, 'finalZone', finalZone)

        const { data } = await axios3.get(`/workplan/interactive_map`, {
          params: {
            page_size: 10 ?? 0,
            cities: finalCity && !!finalCity.length ? finalCity.join(",") : undefined,
            sites: finalSite && !!finalSite.length ? finalSite.join(",") : undefined,
            regions: finalRegion && !!finalRegion.length ? finalRegion.join(",") : undefined,
            zones: finalZone && !!finalZone.length ? finalZone.join(",") : undefined,
            zone_id_list: finalZone && !!finalZone.length ? "'" + finalZone.reduce((f, s) => `${f}','${s}`) + "'" : undefined,
            
            city_id_list:  finalCity && !!finalCity.length ? "'" + finalCity.reduce((f, s) => `${f}','${s}`) + "'" : undefined,
            site_id: finalSite && !!finalSite.length ? "'" + finalSite.reduce((f, s) => `${f}','${s}`) + "'" : undefined,
            // plate_id_list:  searchMode === "city" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
            region_id:  finalRegion && !!finalRegion.length ? "'" + finalSite.reduce((f, s) => `${f}','${s}`) + "'" : undefined,
 
            page: page - 1 ?? 0,
            occurence_from: dateFrom,
            occurence_to: dateTo,
            workplan_name: search && !!search.length ? search : undefined,
            status: type && !!type.length && type !== "All" ? type : undefined,
            cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            view_shared:shared === 'all' || shared !== 'user' ? true :shared === 'shared' ? false:undefined,
            view_shared_only:shared === 'shared' ? true : undefined,
            listType:shared

          },
        });
        dispatch(fetchWorkplanListSuccess(data));
      } catch (error) {
        console.log("error", error);
        dispatch(fetchWorkplanListFail(error));
      }
    };

export const fetchWorkplanListStart = (value) => {
  return {
    type: FETCH_WORKPLAN_LIST_START,
  };
};
export const updateWorkplanListStart = (value) => {
  return {
    type: UPDATE_WORKPLAN_LIST_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanListSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_LIST_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanListFail = (value) => {
  return {
    type: FETCH_WORKPLAN_LIST_FAIL,
  };
};

const filterQueryForDjango = (getState, page, page_size, type, search) => {
  const {
    searchMode,
    searchId,
    selectedDate: { dateFrom, dateTo },
  } = getState().mapReducer;
  let link_city, link_zone, link_location, link_site, link_region,zone_id_list,
  city_id_list,
  site_id,
  region_id,
  location_id;

  
  if (searchMode === "city") {
    link_city = searchId;
    city_id_list =  "'" + searchId + "'" ;
  } else if (searchMode === "zone") {
    link_zone = searchId;
    zone_id_list =  "'" + searchId + "'" ;

  } else if (searchMode === "location") {
    link_location = searchId;
    location_id=  "'" + searchId + "'" ;

  } else if (searchMode === "site") {
    link_site = searchId;
    site_id =  "'" + searchId + "'" ;

  } else if (searchMode === "region") {
    link_region = searchId;
    region_id =  "'" + searchId + "'" ;

  } else {
    link_city = undefined;
    link_zone = undefined;
    link_location = undefined;
  }

  return {
    link_site,
    link_region,
    link_city,
    link_zone,
    link_location,
    page,
    page_size,
    search,
    occurence_from: dateFrom,
    occurence_to: dateTo,
    city_id_list,
    zone_id_list,
    site_id,
    location_id,
    region_id
  };
};
export const onFetchVehicleStart =
  (id = undefined, page = 0, page_size = 999999, type, search = "") =>
  async (dispatch, getState) => {
    try {
      const authState = getState().authReducer;

      dispatch(
        fetchVehicleStart(
          (id = undefined),
          page,
          page_size,
          type,
          (search = "")
        )
      );

      const { data } = await axios3.get(`fleet/allVehicles/`, {
        params: {
          ...filterQueryForDjango(
            getState,
            (page = 0),
            (page_size = 999999),
            type,
            (search = "")
          ),
          status: !type || type === "All" ? undefined : type.toLowerCase(),
          cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

        },
      });

      dispatch(fetchVehicleSuccess(data));
    } catch (error) {
      console.log("error", error);
      dispatch(fetchVehicleFail(error));
    }
  };

export const fetchVehicleStart = (value) => {
  return {
    type: FETCH_VEHICLES_LIST_START,
    payload: value,
  };
};

export const fetchVehicleSuccess = (value, containerSensorData) => {
  return {
    type: FETCH_VEHICLES_LIST_SUCCESS,
    payload: { ...value, containerSensorData },
  };
};

export const fetchVehicleFail = (value) => {
  return {
    type: FETCH_VEHICLES_LIST_FAIL,
  };
};
export const onFetchContainerStart =
  (city = undefined, page = 1, page_size = 10, type = "All", search = "",orderBy,order) =>
  async (dispatch, getState) => {
    try {
      const {
        containerPageData: pageData,
        searchMode,
        searchValue,
        searchId,
        searchType,
        containers,
        selectedDate: { dateFrom, dateTo },
        searchContainer,
        containerHeadCells,
        containerSelectedFill,
        containerRangeSymbol,
        containerRangeValue,
        containerTab
      } = getState().mapReducer;

      const authState = getState().authReducer;

      console.log("city_list", containers, city);

      if (!!containers.length) {
        dispatch(
          fetchContainerStart(
            (city = undefined),
            page,
            page_size,
            searchType,
            (search = "")
          )
        );

        const finalContainerIds =
          containers && containers.length
            ? containers?.map((elem) => elem).reduce((f, s) => `${f}','${s}`)
            : undefined;
       
        let containerMarker = null;

          try {
            const { data } = await axios1.post(
              `/api/container/map_list_all_containers`,
              {
                type_ahead_string: searchContainer ? searchContainer : undefined,
                search_keyword: containerHeadCells.filter(el => el?.visible).length !== 0 ?
                  containerHeadCells.filter(el => el?.visible).map(el => (el?.id === 'CONTAINER_ID' ? 'IMEI' : el?.id === 'ADDRESS' ? 'CONTAINER_ADDRESS' : el?.id)) :
                  [
                    "IMEI",
                    "ADDRESS",
                    "SENSOR_ID",
                    "SITE",
                    "CITY",
                    "ZONE",
                    "REGION",
                    "DESCRIPTION",
                    "UPDATED_AT",
                    "LAST_PICKUP_DATE",
                    "CREATED_AT_DATE",
                    "CONTAINER_TYPE",
                    "CONTAINER_NAME",
                    "DAYS",
                    "ACTUAL_VOLUME",
                    "LATITUDE",
                    "LONGITUDE",
                    "FULL_ALARM",
                    "EMPTY_ALARM_THRESHOLD",
                    "TAG_COLLECTED",
                    "CONTAINER_ONLINE",
                    "CONTAINER_OFFLINE",
                    "IS_COLLECTED"],
                city_list:
                  searchMode === "city"
                    ? searchValue === null
                      ? "all"
                      : "'" + searchValue + "'"
                    : undefined ?? undefined,
                    zone_id_list: searchMode === "zone" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                    city_id_list:  searchMode === "city" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                    site_id:  searchMode === "site" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                    // plate_id_list:  searchMode === "city" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                    region_id:  searchMode === "region" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                site:
                  searchMode === "site"
                    ? searchValue === null
                      ? undefined
                      : "'" + searchValue + "'"
                    : undefined ?? undefined,
                region:
                  searchMode === "region"
                    ? searchValue === null
                      ? undefined
                      : "'" + searchValue + "'"
                    : undefined ?? undefined,
                    zone:
                    searchMode === "zone"
                      ? searchValue === null
                        ? undefined
                        : "'" + searchValue + "'"
                      : undefined ?? undefined,
                container_offline:
                  searchType && searchType.toLowerCase() === "offline"
                    ? "1"
                    : undefined,
                container_online:
                  searchType && searchType.toLowerCase() === "online"
                    ? "1"
                    : undefined,
                container_collected:
                  searchType && searchType.toLowerCase() === "collected"
                    ? "1"
                    : undefined,
                container_not_collected:
                  searchType && searchType === "notCollected" ? "1" : undefined,
                page: 1,
                offset: 999999,
                containers_ids: finalContainerIds
                  ? "'" + finalContainerIds + "'"
                  : undefined,
                occurence_from: dateFrom,
                occurence_to: dateTo,
                is_customer_admin: authState?.AuthData?.is_customer_admin,
                is_customer_user_administrator:
                  authState?.AuthData?.is_customer_administrator_user,
                is_customer: authState?.AuthData?.is_customer,
                user_id: authState?.AuthData?.user_id ?? undefined,
                filter:
                containerSelectedFill && !!containerSelectedFill.length
                  ? containerSelectedFill.toUpperCase()
                  : null,
                  containerRangeSymbol:containerRangeSymbol ? containerRangeSymbol : null,
                  containerRangeStartValue:containerRangeValue[0] ? containerRangeValue[0] : null,
                  containerRangeEndValue:containerRangeValue[1] ? containerRangeValue[1] : null,
                  sort:orderBy,
                  order,
            cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            listType:containerTab

              }
            );
            containerMarker = data
          } catch (error) {
            console.log(error)
          }
          try {
            const { data: containerLiftResponse } = await axios1.post(
              `/api/container/list_all_containers`,
              {
                type_ahead_string: searchContainer ? searchContainer : undefined,
                city_list:
                  searchMode === "city"
                    ? searchValue === null
                      ? "all"
                      : "'" + searchValue + "'"
                    : undefined ?? undefined,
                site:
                  searchMode === "site"
                    ? searchValue === null
                      ? undefined
                      : "'" + searchValue + "'"
                    : undefined ?? undefined,
                region:
                  searchMode === "region"
                    ? searchValue === null
                      ? undefined
                      : "'" + searchValue + "'"
                    : undefined ?? undefined,
                    zone:
                    searchMode === "zone"
                      ? searchValue === null
                        ? undefined
                        : "'" + searchValue + "'"
                      : undefined ?? undefined,
                      zone_id_list: searchMode === "zone" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                      city_id_list:  searchMode === "city" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                      site_id:  searchMode === "site" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                      // plate_id_list:  searchMode === "city" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                      region_id:  searchMode === "region" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                container_offline:
                  searchType && searchType.toLowerCase() === "offline"
                    ? "1"
                    : undefined,
                container_online:
                  searchType && searchType.toLowerCase() === "online"
                    ? "1"
                    : undefined,
                container_collected: "1",
                page: 1,
                offset: 999999,
                containers_ids: finalContainerIds
                  ? "'" + finalContainerIds + "'"
                  : undefined,
                occurence_from: dateFrom,
                occurence_to: dateTo,
                is_customer_admin: authState?.AuthData?.is_customer_admin,
                is_customer_user_administrator:
                  authState?.AuthData?.is_customer_administrator_user,
                is_customer: authState?.AuthData?.is_customer,
                user_id: authState?.AuthData?.user_id ?? undefined,
                filter:
                containerSelectedFill && !!containerSelectedFill.length
                  ? containerSelectedFill.toUpperCase()
                  : null,
                containerRangeSymbol:containerRangeSymbol ? containerRangeSymbol : null,
                containerRangeStartValue:containerRangeValue[0] ? containerRangeValue[0] : null,
                containerRangeEndValue:containerRangeValue[1] ? containerRangeValue[1] : null,
                sort:orderBy,
                order,
            cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            listType:containerTab

              }
            );
            dispatch(setAllFilter({
              containerLifts: containerLiftResponse?.data ?? []
            }))
          } catch (error) {
            console.log(error)
          }


        const { data } = await axios1.post(
          `/api/container/list_all_containers`,
          {
            type_ahead_string: searchContainer ? searchContainer : undefined,
            search_keyword:
              containerHeadCells.filter((el) => el?.visible).length !== 0
                ? containerHeadCells
                    .filter((el) => el?.visible)
                    .map((el) =>
                      el?.id === "CONTAINER_ID"
                        ? "IMEI"
                        : el?.id === "ADDRESS"
                        ? "CONTAINER_ADDRESS"
                        : el?.id
                    )
                : [
                    "IMEI",
                    "ADDRESS",
                    "SENSOR_ID",
                    "SITE",
                    "CITY",
                    "ZONE",
                    "REGION",
                    "DESCRIPTION",
                    "UPDATED_AT",
                    "LAST_PICKUP_DATE",
                    "CREATED_AT_DATE",
                    "CONTAINER_TYPE",
                    "CONTAINER_NAME",
                    "DAYS",
                    "ACTUAL_VOLUME",
                    "LATITUDE",
                    "LONGITUDE",
                    "FULL_ALARM",
                    "EMPTY_ALARM_THRESHOLD",
                    "TAG_COLLECTED",
                    "CONTAINER_ONLINE",
                    "CONTAINER_OFFLINE",
                    "IS_COLLECTED",
                  ],
            city_list:
              searchMode === "city"
                ? searchValue === null
                  ? "all"
                  : "'" + searchValue + "'"
                : undefined ?? undefined,
            site:
              searchMode === "site"
                ? searchValue === null
                  ? undefined
                  : "'" + searchValue + "'"
                : undefined ?? undefined,
            region:
              searchMode === "region"
                ? searchValue === null
                  ? undefined
                  : "'" + searchValue + "'"
                : undefined ?? undefined,
                zone:
                searchMode === "zone"
                  ? searchValue === null
                    ? undefined
                    : "'" + searchValue + "'"
                  : undefined ?? undefined,
                  zone_id_list: searchMode === "zone" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                  city_id_list:  searchMode === "city" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                  site_id:  searchMode === "site" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                  // plate_id_list:  searchMode === "city" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
                  region_id:  searchMode === "region" ? searchId ?  "'" + searchId + "'"  : undefined  : undefined ,
            container_offline:
              searchType && searchType.toLowerCase() === "offline"
                ? "1"
                : undefined,
            container_online:
              searchType && searchType.toLowerCase() === "online"
                ? "1"
                : undefined,
            container_collected:
              searchType && searchType.toLowerCase() === "collected"
                ? "1"
                : undefined,
            container_not_collected:
              searchType && searchType === "notCollected" ? "1" : undefined,
            page: page,
            offset: 10,
            containers_ids: finalContainerIds
              ? "'" + finalContainerIds + "'"
              : undefined,
            occurence_from: dateFrom,
            occurence_to: dateTo,
            is_customer_admin: authState?.AuthData?.is_customer_admin,
            is_customer_user_administrator:
              authState?.AuthData?.is_customer_administrator_user,
            is_customer: authState?.AuthData?.is_customer,
            user_id: authState?.AuthData?.user_id ?? undefined,
            filter:
              containerSelectedFill && !!containerSelectedFill.length
                ? containerSelectedFill.toUpperCase()
                : null,
               
              containerRangeSymbol:containerRangeSymbol ? containerRangeSymbol : null,
              containerRangeStartValue:containerRangeValue[0] ? containerRangeValue[0] : null,
              containerRangeEndValue:containerRangeValue[1] ? containerRangeValue[1] : null,
              sort:orderBy,
              order,
            cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            listType:containerTab

          }
        );

        dispatch(fetchContainerSuccess(data, containerMarker?.data ?? []));
      }
    } catch (error) {
      console.log("error", error);
      dispatch(fetchContainerFail(error));
    }
  };

export const fetchContainerStart = (value) => {
  return {
    type: FETCH_CONTAINER_LIST_START,
    payload: value,
  };
};

export const fetchContainerSuccess = (value, containerMarker) => {
  return {
    type: FETCH_CONTAINER_LIST_SUCCESS,
    payload: { ...value, containerMarker },
  };
};

export const fetchContainerFail = (value) => {
  return {
    type: FETCH_CONTAINER_LIST_FAIL,
  };
};

export const getGraphDetails =
  (containerId, period) => async (dispatch, getState) => {
    try {
      const authState = getState().authReducer;

      const { data } = await axios.get(
        `/api/container/get_graph_details_v2`,{
          params:{
            container_id:containerId,group_by:period,
            cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

          }
        }
      );
      dispatch(getGraphDetailsSuccess(data));
    } catch (error) {
      console.log("error", error);
      dispatch(getGraphDetailsFail(error));
    }
  };

export const getGraphDetailsSuccess = (data) => {
  return {
    type: GET_GRAPH_DETAILS_SUCCESS,
    payload: data,
  };
};
export const getGraphDetailsFail = (error) => {
  return {
    type: GET_GRAPH_DETAILS_FAIL,
    payload: error,
  };
};

export const getDataFromClickedContainer = (data) => {
  return {
    type: GET_DATA_FROM_CLICKED_CONTAINER,
    payload: data,
  };
};

export const onFetchTruckWeight =
  (city = undefined, page = 0, page_size = 10, type, search = "") =>
  async (dispatch, getState) => {
    try {
      const workplanState = getState().workplanReducer;
      const authState = getState().authReducer;
      const { truckWeightPageData: pageData, vechiles } = getState().mapReducer;

      const finalVehicle = !!vechiles.length
        ? vechiles.reduce((f, s) => `${f}','${s}`)
        : undefined;

      dispatch(fetchTruckWeightStart());
      console.log("type", type, type === "All" || !pageData, pageData);

      let weightSensorData = [];
      let weightSensorList = [];
      const [weightSensorDataResponse] = await Promise.all([
        axios.get(`/api/truck_weight/list_truck_weight_data`, {
          params: {
            ...filterQueryForDjango(
              getState,
              (page = 0),
              (page_size = 999999),
              type,
              (search = "")
            ),
            plate_id: finalVehicle ? "'" + finalVehicle + "'" : undefined,
            cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,
            
          },
        }),
      ]);

      weightSensorData = weightSensorDataResponse?.data ?? [];

      dispatch(fetchTruckWeightSuccess(weightSensorData));
    } catch (error) {
      console.log("error", error);
      fetchTruckWeightFail(error);
    }
  };

export const fetchTruckWeightStart = (data) => ({
  type: FETCH_TRUCK_WEIGHT_LIST_START,
});
export const fetchTruckWeightFail = (data) => ({
  type: FETCH_TRUCK_WEIGHT_LIST_FAIL,
  payload: data,
});
export const fetchTruckWeightSuccess = (data, weightSensorList) => ({
  type: FETCH_TRUCK_WEIGHT_LIST_SUCCESS,
  payload: { data, weightSensorList },
});

export const onFetchTruckWeighDetailtList =
  (city = undefined, page = 0, page_size = 10, type, search = "") =>
  async (dispatch, getState) => {
    try {
      const {
        truckWeightPageData: pageData,
        truckDetails,
        selectedTruckWeight,
        vechiles,
      } = getState().mapReducer;
      const authState = getState().authReducer;


      dispatch(fetchTruckWeighDetailListtStart());

      const { data } = await axios1.get(`/api/truck_weight/graph_data`, {
        params: {
          date: moment(selectedTruckWeight?.TRUCK_UPDATE_TIME).format(
            "YYYY-MM-DD"
          ),
          vehicle_device_id:
            selectedTruckWeight?.SENSOR_WEIGHT_ID ?? "350317178670695",
            cid:  authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

        },
      });

      dispatch(fetchTruckWeightDetailListSuccess(data));
    } catch (error) {
      console.log("error", error);
      fetchTruckWeightDetailListFail(error);
    }
  };

export const fetchTruckWeighDetailListtStart = (data) => ({
  type: FETCH_TRUCK_WEIGHT_DETAIL_LIST_START,
});
export const fetchTruckWeightDetailListFail = (data) => ({
  type: FETCH_TRUCK_WEIGHT_DETAIL_LIST_FAIL,
  payload: data,
});
export const fetchTruckWeightDetailListSuccess = (data, weightSensorList) => ({
  type: FETCH_TRUCK_WEIGHT_DETAIL_LIST_SUCCESS,
  payload: { data, weightSensorList },
});
