import _, { add, uniqBy } from 'lodash';

import {
  FETCH_CONTAINER_LIST_FAIL,
  FETCH_CONTAINER_LIST_START,
  FETCH_CONTAINER_LIST_SUCCESS,
  FETCH_DEFAULT_DATA_START, FETCH_MAP_CITY_POLYGON,
  FETCH_MAP_DEFAULT_DATA_FAIL,
  FETCH_MAP_DEFAULT_DATA_START,
  FETCH_MAP_DEFAULT_DATA_SUCCESS,
  FETCH_MAP_MARKER,
  FETCH_MAP_MARKER_CLUSTER,
  FETCH_MAP_MARKER_FAIL,
  FETCH_MAP_MARKER_START,
  FETCH_MAP_ZONE_POLYGON, FETCH_VSS_DATA_FAIL, FETCH_VSS_DATA_START,
  FETCH_VSS_DATA_SUCCESS, FETCH_WORKPLAN_LIST_FAIL, FETCH_WORKPLAN_LIST_START, FETCH_WORKPLAN_LIST_SUCCESS, FILTER_DESTINATION_FAIL, FILTER_DESTINATION_START, FILTER_DESTINATION_SUCCESS, FILTER_MAP_FAIL,
  FILTER_MAP_START, RESET_MAP_FILTER, SET_MAP_ALL_FILTER,
  SET_MAP_FILTER,
  UPDATE_WORKPLAN_LIST_SUCCESS,
  GET_GRAPH_DETAILS_SUCCESS,
  GET_GRAPH_DETAILS_FAIL,
} from './types';

import axios from '../../axiosConfig1';

const getDataFromQuery = (favValue, name, multiple = true, boolean = false) => {
  const getValueFromQueryString = (value) => {
    const urlParams = new URLSearchParams(favValue);
    const myParam = urlParams.get(value);

    return myParam ?? ''
  }
  const data = getValueFromQueryString(name)
  if (data || boolean) {
    if (multiple) {
      return data.split(':')
    }
    if (boolean) {
      return data === 'false' ? false : true
    }

    return data
  }
  return null
}



export const setFilter = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_MAP_FILTER,
      payload: data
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
      payload: data
    });
    const authState = getState().authReducer;
    const filterState = getState().mapReducer;
    //add filter data to url
    filterQueryParams(authState, filterState, false, getState);


  };
};


export const reset = () => ({
  type: RESET_MAP_FILTER,
  payload: {}
});

export const resetFilterAndFilter = (router) => async (dispatch, getState) => {
  dispatch(reset());
  dispatch(filterStart());

};

export const fetchMarker = (cityData, cb) => async (dispatch, getState) => {
  const authState = getState().authReducer;
  const filterState = getState().mapReducer;

  try {
    dispatch(fetchMarkerStart())
    const queryParams = filterQueryParams(authState, filterState, false, getState);

    const { data } = await axios.get(`api/map_list`, {
      params: {
        ...queryParams,
        page: 1,
        offset: 9999999,
        cid: authState?.AuthData?.user_id ?? undefined,
        city_list: cityData?.CITY,

      }
    })

    const uniqData = uniqBy(data.filter((el) => el?.GPSLAT !== 0 && el?.GPSLAT !== '0' && el?.GPSLAT !== null)
      .map((el) => {
        return { ...el, lat: Number(el?.GPSLAT), lng: Number(el?.GPSLNG) };
      }), 'EVENT_ID')


    if (cb) {

      cb(uniqData, cityData)
    }


    dispatch(
      fetchMarkerSuccess(uniqData)
    )

  }
  catch (error) {
    dispatch(fetchMarkerFail(error))

  }


};
export const fetchMarkerStart = (data) => ({
  type: FETCH_MAP_MARKER_START,
});
export const fetchMarkerFail = (data) => ({
  type: FETCH_MAP_MARKER_FAIL,
  payload: data
});
export const fetchMarkerSuccess = (data) => ({
  type: FETCH_MAP_MARKER,
  payload: data
});
export const fetchMapCluster = (data) => ({
  type: FETCH_MAP_MARKER_CLUSTER,
  payload: data
});
export const fetchZone = (data) => ({
  type: FETCH_MAP_ZONE_POLYGON,
  payload: data
});
export const fetchCity = (data) => ({
  type: FETCH_MAP_CITY_POLYGON,
  payload: data
});
export const fetchDefaultData = () => async (dispatch, getState) => {
  const authState = getState().authReducer;
  const filterState = getState().mapReducer;


  dispatch(fetchDefaultStart());
  try {

    const endpoint = 'http://132.145.186.226:8000/api/';


    const queryParams = filterQueryParams(authState, filterState, false, getState);

    const [userFilterData,] = await Promise.all([
      axios.get(
        endpoint + `user/user_live_data/`
      ),

    ])
    let containerSensorData = []
    if (userFilterData?.data?.containers) {

      const finalContainer =
        userFilterData?.data?.containers.map(elem => elem?.container_id).reduce((f, s) => `${f}','${s}`)

      const [containerSensorResponse,] = await Promise.all([
        axios.get(`/api/container/latest_container_details`, {
          params: {
            imei: finalContainer ? "'" + finalContainer + "'" : undefined
          }
        })

      ])
      containerSensorData = containerSensorResponse?.data ?? []


    }
    let city_list = [],
      zone_list = [],
      vechiles = [],
      locations = [],
      plate_event = [],
      containers = []
      ;
    // if (vechileList?.data) {
    //   const formattedValue = vechileList?.data.map(el => ({
    //     ...el,
    //     lat: el?.GPSLAT,
    //     lng: el?.GPSLNG,

    //   }))
    //   plate_event = formattedValue
    // }

    if (userFilterData?.data?.city_output) {
      city_list = userFilterData?.data?.city_output.map(elem => elem?.name);
    }
    if (userFilterData?.data?.zone_output) {

      zone_list = userFilterData?.data?.zone_output.map(elem => elem?.name);
    }
    if (userFilterData?.data?.liscense_plate) {

      vechiles = userFilterData?.data?.liscense_plate;

    }
    if (userFilterData?.data?.location_output) {

      locations = userFilterData?.data?.location_output.map(elem => elem?.name);

    }
    if (userFilterData?.data?.containers) {

      containers = userFilterData?.data?.containers.map(elem => elem?.container_id);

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
        containersData: userFilterData?.data?.containers.map(elem => {
          const selected = containerSensorData.find(el => el?.CONTAINER_ID === elem?.container_id)
          return { ...elem, ...selected }
        })
      })
    );
  } catch (error) {
    console.log('error', error);
    dispatch(fetchDefaultFail());
  }
};

export const filterQueryParams = (authState, filterState, noQuery = false, getState) => {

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
    selectedDate, isFlexible,
    isDynamicDate,
    defaultDateTo,
    defaultDateFrom,
  } = filterState;


  let queryParams = ({
    selectedZone: !!selectedZone.length ? selectedZone.join(':') : undefined,
    selectedCity: !!selectedCity.length ? selectedCity.join(':') : undefined,
    selectedVechile: !!selectedVechile.length ? selectedVechile.join(':') : undefined,
    dateFrom: selectedDate?.dateFrom ?? undefined,
    dateTo: selectedDate?.dateTo ?? undefined,
    selectedDateName: selectedDate?.name ?? undefined,
    selectedRangeName: selectedRange?.name ?? undefined,
    filterDashboardSeparator: true, //property below are dashboard query and above are filter query
    isFlexible: isFlexible,
    isDynamicDate,
    defaultDateTo,
    defaultDateFrom
  })
  const queryString = Object.keys(queryParams)
    .filter((key) => queryParams[key] !== undefined)
    .map((key) => key + '=' + queryParams[key])
    .join('&');
  let currentURL =
    window &&
    window.location.protocol +
    '//' +
    window.location.host +
    window.location.pathname +
    `?${queryString}`;
  if (!noQuery) {
    //update query
    window.history.pushState({ path: currentURL }, '', currentURL);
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
  console.log('finalVechile', finalVechile, vechiles, selectedVechile)

  const params = {
    bin_type: !noQuery ? 'Waste_Bin_Lift' : undefined,
    zone_list: finalZone ? "'" + finalZone + "'" : undefined,
    city_list: finalCity ? "'" + finalCity + "'" : undefined,
    plate_id_list: finalVechile ? "'" + finalVechile + "'" : undefined,
    occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
    occurence_to: selectedDate?.dateTo ?? '2022-01-01',
    group_by: group_by ? group_by?.value : undefined,
    measures: `'Home_Waste_Bin_Position', 'Home_Waste_Bin_Capacity', 'Home_Waste_Bin_Color', 'Home_Waste_Bin_Size'`

  };

  return params;
};

export const filterStart = (address) => async (dispatch, getState) => {
  const filterState = getState().mapReducer;

  const authState = getState().authReducer;

  // dispatch(filterBegin());

  try {
    const queryParams = filterQueryParams(authState, filterState, false, getState);
    const finalCity = !!filterState?.destinations.length
      ? filterState?.destinations.reduce((f, s) => `${f}','${s}`)
      : undefined;

    const cityQuery = address ? address?.name ? "'" + address?.name + "'" : undefined : "'" + finalCity + "'"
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



        }
      })
    ])
    let plate_event = [];
    if (vechileList?.data) {
      const formattedValue = vechileList?.data.map(el => ({
        ...el,
        lat: Number(el?.LAT),
        lng: Number(el?.LNG),

      }))
      plate_event = formattedValue
    }

    const array = [{ lat: "31.729939350000002", lng: "35.06660631082383" }, { lat: "31.8768863", lng: "34.7382974" }, { lat: "29.5569348", lng: "34.9497949" }, { lat: "31.9085744", lng: "35.0069297" }]
    const randomNumber = Math.floor(Math.random() * ((array.length - 1) - 0 + 1) + 0)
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
    dispatch(setAllFilter({ plate_event }))

  } catch (error) {
    console.log('error', error);
    dispatch(filterFail());
  }
};





export const filterBegin = (updatedDriver) => {
  return {
    type: FILTER_MAP_START,
    payload: {}
  };
};

export const filterFail = (updatedDriver) => {
  return {
    type: FILTER_MAP_FAIL,
    payload: {}
  };
};
export const filterDestinationStart = (address) => async (dispatch, getState) => {
  const filterState = getState().mapReducer;

  const authState = getState().authReducer;

  // dispatch(filterBegin());

  try {

    dispatch(onFetchContainerStart(filterState.searchMode === 'country' ? undefined : filterState.searchValue, 0, 10, filterState.searchMode, ''))
    dispatch(onFetchWorkplanStart(filterState.searchMode === 'country' ? undefined : filterState.searchValue, 1, 10, filterState?.workplanSearchType, filterState?.workplanSearchValue))

  } catch (error) {
    console.log('error', error);
    dispatch(filterFail());
  }
};





export const filterDestinationBegin = (updatedDriver) => {
  return {
    type: FILTER_DESTINATION_START,
    payload: {}
  };
};
export const filterDestinationSuccess = (updatedDriver) => {
  return {
    type: FILTER_DESTINATION_SUCCESS,
    payload: {}
  };
};

export const filterDestinationFail = (updatedDriver) => {
  return {
    type: FILTER_DESTINATION_FAIL,
    payload: {}
  };
};



export const fetchDefaultStart = () => {
  return {
    type: FETCH_MAP_DEFAULT_DATA_START,
    payload: {}
  };
};

export const fetchDefaultSuccess = (updatedDriver) => {
  return { type: FETCH_MAP_DEFAULT_DATA_SUCCESS, payload: updatedDriver };
};

export const fetchDefaultFail = () => {
  return {
    type: FETCH_MAP_DEFAULT_DATA_FAIL,
    payload: {}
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

  }
}

export const fetchVssPlateDataFail = (value) => {
  return {
    type: FETCH_VSS_DATA_FAIL,

  }
}

export const onFetchWorkplanStart = (city = undefined, page = 1, limit = 10, type = 'All', search = '') => async (dispatch, getState) => {
  try {
    const filterState = getState().mapReducer;

    const authState = getState().authReducer;
    dispatch(fetchWorkplanListStart())

    const { data } = await axios.get(`api/work_plan/work_plan_with_filter_v2`, {
      params: {
        city_list: city,
        page: page ?? 1,
        max: 10 ?? 0,
        cid: authState?.AuthData?.user_id,
        name: !!search.length ? search : undefined,
        status: type && !!type.length && type !== 'All' ? type : undefined
      }
    })

    dispatch(fetchWorkplanListSuccess(data))

  } catch (error) {
    console.log('error', error)
    dispatch(fetchWorkplanListFail(error))

  }
}

export const fetchWorkplanListStart = (value) => {
  return {
    type: FETCH_WORKPLAN_LIST_START,
  };
};
export const updateWorkplanListStart = (value) => {
  return {
    type: UPDATE_WORKPLAN_LIST_SUCCESS,
    payload: value
  };
};


export const fetchWorkplanListSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_LIST_SUCCESS,
    payload: value

  }
}

export const fetchWorkplanListFail = (value) => {
  return {
    type: FETCH_WORKPLAN_LIST_FAIL,

  }
}
export const onFetchContainerStart = (city = undefined, page = 0, page_size = 10, type, search = '') => async (dispatch, getState) => {
  try {
    const filterState = getState().mapReducer;

    const authState = getState().authReducer;
    dispatch(fetchContainerStart(city = undefined, page, page_size, type, search = ''))

    const endpoint = 'http://132.145.186.226:8000/api/';

    const { data } = await axios.get(endpoint + `container/allContainers/`, {
      params: {
        city_list: city,
        page: page,
        page_size: 10 ?? 0,
        search: !!search.length ? search : undefined,
      }
    })

    const finalContainer =
      data?.results?.map(elem => elem?.container_id).reduce((f, s) => `${f}','${s}`)


    const [containerSensorResponse,] = await Promise.all([
      axios.get(`/api/container/latest_container_details`, {
        params: {
          imei: finalContainer ? "'" + finalContainer + "'" : undefined
        }
      })

    ])
    let containerSensorData = containerSensorResponse?.data ?? []



    dispatch(fetchContainerSuccess(data, containerSensorData))

  } catch (error) {
    console.log('error', error)
    dispatch(fetchContainerFail(error))

  }
}

export const fetchContainerStart = (value) => {
  return {
    type: FETCH_CONTAINER_LIST_START,
    payload: value
  };
};


export const fetchContainerSuccess = (value, containerSensorData) => {
  return {
    type: FETCH_CONTAINER_LIST_SUCCESS,
    payload: { ...value, containerSensorData }

  }
}

export const fetchContainerFail = (value) => {
  return {
    type: FETCH_CONTAINER_LIST_FAIL,

  }
}



export const getGraphDetails = (containerId, period)=>async(dispatch, getState)=>{
  try {
    const {data} = await axios.get(
      `/api/container/get_graph_details_v2?container_id=${containerId}&group_by=${period}`
    );
    dispatch(getGraphDetailsSuccess(data))
  } catch (error) {
    console.log('error', error)
    dispatch(getGraphDetailsFail(error))
  }
}

export const getGraphDetailsSuccess = (data) => {
  return {
    type: GET_GRAPH_DETAILS_SUCCESS,
    payload: data
  }
}
export const getGraphDetailsFail = (error) => {
  return {
    type: GET_GRAPH_DETAILS_FAIL,
    payload: error
  }
}