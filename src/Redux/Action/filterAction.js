import {
  FETCH_BIN_DATA_COUNT,
  FETCH_BIN_DATA_COUNT_FAIL,
  FETCH_BIN_DATA_COUNT_START,
  FETCH_MARKER,
  FILTER_FAIL,
  FILTER_REPORT_FAIL,
  FILTER_REPORT_START,
  FILTER_REPORT_SUCCESS,
  FILTER_START,
  SET_FILTER
} from './types';

import axios from '../../axiosConfig1';

export const onClickChart = (label, name) => async (dispatch, getState) => {
  const filterState = getState().filterReducer;
  if (filterState[name].includes(label)) {
    dispatch(
      setFilter({
        name: name,
        value: filterState[name].filter((el) => el !== String(label))
      })
    );
  } else {
    dispatch(setFilter({ name: name, value: [label] }));
  }
  dispatch(filterStart());
};
export const setFilter = (data) => ({
  type: SET_FILTER,
  payload: data
});

export const fetchMarker = (data) => ({
  type: FETCH_MARKER,
  payload: data
});

export const fetchBinDataCount = () => async (dispatch, getState) => {
  const filterState = getState().filterReducer;
  const authState = getState().authReducer;

  // console.log('here', filterState);
  try {
    // const liftResponse = await axios.get(`api/lift_count`)
    dispatch(fetchBinDataCountStart());
    const filterState = getState().filterReducer;
    const {
      zones,
      destinations,
      vechiles,
      selectedDate,
      selectedCity,
      selectedZone,
      selectedVechile,
      selectBinPosition,
      selectBinColorOptions,
      selectBinSizeOptions,
      selectedCapacityOptions
    } = filterState;

    const filterParams = {
      occurence_from: selectedDate?.dateFrom ?? '1000-01-01',
      occurence_to: selectedDate?.dateTo ?? '3000-01-01'
    };

    const [cityResponse, zoneResponse, vechileResponse] = await Promise.all([
      axios.get(`api/city_list`, {
        params: filterParams
      }),
      axios.get(`api/zone_list`, {
        params: filterParams
      }),
      axios.get(`api/plate_id_list`, {
        params: filterParams
      })
    ]);
    const finalZone = zoneResponse?.data.reduce(
      (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
    );
    const finalCity = cityResponse?.data.reduce(
      (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
    );

    let finalVechile = [];
    if (authState?.AuthData?.is_customer) {
      finalVechile = authState?.AuthData?.liscense_plate.reduce(
        (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
      );
    } else {
      finalVechile = vechileResponse?.data.reduce(
        (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
      );
    }

    const filterQueryParams = {
      bin_type: 'Waste_Bin_Lift',
      zone_list: "'" + finalZone + "'",
      city_list: "'" + finalCity + "'",
      plate_id_list: "'" + finalVechile + "'",
      occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
      occurence_to: selectedDate?.dateTo ?? '2022-01-01',
      green_count: selectBinColorOptions?.includes('green_count')
        ? 1
        : undefined,
      orange_count: selectBinColorOptions?.includes('orange_count')
        ? 1
        : undefined,
      unknown_count: selectBinColorOptions?.includes('unknown_count')
        ? 1
        : undefined,
      position_open: selectBinPosition?.includes('position_open')
        ? 1
        : undefined,
      position_close: selectBinPosition?.includes('position_close')
        ? 1
        : undefined,
      size_240_360: selectBinSizeOptions?.includes('size_240_360')
        ? 1
        : undefined,
      size_770_1100: selectBinSizeOptions?.includes('size_770_1100')
        ? 1
        : undefined,
      capacity_0: selectedCapacityOptions?.includes('capacity_0')
        ? 1
        : undefined,
      capacity_50: selectedCapacityOptions?.includes('capacity_50')
        ? 1
        : undefined,
      capacity_100: selectedCapacityOptions?.includes('capacity_100')
        ? 1
        : undefined
    };

    const [
      liftResponse,
      binResponse,
      mapResponse,
      binFilterResponse,
      averageResponse
    ] = await Promise.all([
      axios.get(`api/lift_count`, {
        params: filterQueryParams
      }),
      axios.get(`api/bin_count`, {
        params: filterQueryParams
      }),
      axios.get(`api/waste_bin_lists`, {
        params: {
          ...filterQueryParams,
          page: 1,
          offset: 100
        }
      }),
      axios.get(`api/filter`, {
        params: filterQueryParams
      }),
      axios.get(`api/avg_bin_lift`, {
        params: filterQueryParams
      })
    ]);
    console.log('binFilterResponse', binFilterResponse);

    let averageBin = [];
    let averageLift = [];

    if (averageResponse?.data) {
      averageResponse?.data?.forEach((data) => {
        averageBin.push({
          label: data?.PLATE_ID,
          value: data?.AVERAGE_BINS
        });
        averageLift.push({
          label: data?.PLATE_ID,
          value: data?.AVERAGE_LIFTS
        });
      });
    }

    let positionData = binFilterResponse?.data?.position ?? [];
    let colorData = binFilterResponse?.data?.color ?? [];
    let capacityData = binFilterResponse?.data?.capacity ?? [];
    let sizeData = binFilterResponse?.data?.size ?? [];

    dispatch(fetchMarker(mapResponse?.data));

    dispatch(
      fetchBinDataCountSuccess({
        liftData: liftResponse?.data,
        binData: binResponse?.data,
        destinations: cityResponse?.data,
        zones: zoneResponse?.data,
        vechiles: vechileResponse?.data,
        binFilterData: binFilterResponse?.data,
        averageData: {
          averageBin,
          averageLift
        },
        positionData,
        colorData,
        capacityData,
        sizeData
      })
    );
  } catch (error) {
    console.log('error', error);
    dispatch(fetchBinDataCountFail());
  }
};

export const filterStart = () => async (dispatch, getState) => {
  const filterState = getState().filterReducer;
  const authState = getState().authReducer;
  dispatch(filterBegin());

  const {
    zones,
    destinations,
    vechiles,
    selectedDate,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectBinPositionOptions,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectedCapacityOptions
  } = filterState;

  try {
    const finalZone = !!selectedZone.length
      ? selectedZone.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`)
      : zones.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
    const finalCity = !!selectedCity.length
      ? selectedCity.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`)
      : destinations.reduce(
          (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
        );

    const finalVechile = !!selectedVechile.length
      ? selectedVechile.reduce(
          (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
        )
      : authState?.AuthData?.is_customer
      ? authState?.AuthData?.liscense_plate.reduce(
          (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
        )
      : vechiles.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);

    const filterQueryParams = {
      bin_type: 'Waste_Bin_Lift',
      zone_list: "'" + finalZone + "'",
      city_list: "'" + finalCity + "'",
      plate_id_list: "'" + finalVechile + "'",
      occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
      occurence_to: selectedDate?.dateTo ?? '2022-01-01',
      green_count: selectBinColorOptions?.includes('color_green')
        ? 1
        : undefined,
      orange_count: selectBinColorOptions?.includes('color_orange')
        ? 1
        : undefined,
      unknown_count: selectBinColorOptions?.includes('color_unknown')
        ? 1
        : undefined,
      position_open: selectBinPositionOptions?.includes('position_open')
        ? 1
        : undefined,
      position_close: selectBinPositionOptions?.includes('position_close')
        ? 1
        : undefined,
      size_240_360: selectBinSizeOptions?.includes('size_240_360')
        ? 1
        : undefined,
      size_770_1100: selectBinSizeOptions?.includes('size_770_1100')
        ? 1
        : undefined,
      capacity_0: selectedCapacityOptions?.includes('capacity_0')
        ? 1
        : undefined,
      capacity_50: selectedCapacityOptions?.includes('capacity_50')
        ? 1
        : undefined,
      capacity_100: selectedCapacityOptions?.includes('capacity_100')
        ? 1
        : undefined
    };

    const [
      liftResponse,
      binResponse,
      mapResponse,
      filterResponse,
      averageResponse
    ] = await Promise.all([
      axios.get(`api/lift_count`, {
        params: filterQueryParams
      }),
      axios.get(`api/bin_count`, {
        params: filterQueryParams
      }),
      axios.get(`api/waste_bin_lists`, {
        params: {
          ...filterQueryParams,
          page: 1,
          offset: 100
        }
      }),
      axios.get(`api/filter`, {
        params: filterQueryParams
      }),
      axios.get(`api/avg_bin_lift`, {
        params: filterQueryParams
      })
    ]);

    let averageBin = [];
    let averageLift = [];

    if (averageResponse?.data) {
      averageResponse?.data?.forEach((data) => {
        averageBin.push({
          label: data?.PLATE_ID,
          value: data?.AVERAGE_BINS
        });
        averageLift.push({
          label: data?.PLATE_ID,
          value: data?.AVERAGE_LIFTS
        });
      });
    }

    let positionData = filterResponse?.data?.position ?? [];
    let colorData = filterResponse?.data?.color ?? [];
    let capacityData = filterResponse?.data?.capacity ?? [];
    let sizeData = filterResponse?.data?.size ?? [];

    dispatch(fetchMarker(mapResponse?.data));

    dispatch(
      fetchBinDataCountSuccess({
        liftData: liftResponse?.data,
        binData: binResponse?.data,
        positionData,
        colorData,
        capacityData,
        sizeData,
        averageData: {
          averageBin,
          averageLift
        }
      })
    );
  } catch (error) {
    console.log('error', error);
    dispatch(filterFail());
  }
};

export const filterReport =
  (page = 1, offset = 10, order = undefined, sort = undefined) =>
  async (dispatch, getState) => {
    const authState = getState().authReducer;
    const filterState = getState().filterReducer;

    dispatch(filterReportStart());

    const {
      zones,
      destinations,
      vechiles,
      selectedDate,
      selectedCity,
      selectedZone,
      selectedVechile,
      selectBinPositionOptions,
      selectBinColorOptions,
      selectBinSizeOptions,
      selectedCapacityOptions,
      reportsData
    } = filterState;

    try {
      const finalZone = !!selectedZone.length
        ? selectedZone.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : zones.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
      const finalCity = !!selectedCity.length
        ? selectedCity.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : destinations.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          );

      const finalVechile = !!selectedVechile.length
        ? selectedVechile.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : authState?.AuthData?.is_customer
        ? authState?.AuthData?.liscense_plate.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : vechiles.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);

      const filterQueryParams = {
        bin_type: 'Waste_Bin_Lift',
        zone_list: "'" + finalZone + "'",
        city_list: "'" + finalCity + "'",
        plate_id_list: "'" + finalVechile + "'",
        occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
        occurence_to: selectedDate?.dateTo ?? '2022-01-01',
        green_count: selectBinColorOptions?.includes('color_green')
          ? 1
          : undefined,
        orange_count: selectBinColorOptions?.includes('color_orange')
          ? 1
          : undefined,
        unknown_count: selectBinColorOptions?.includes('color_unknown')
          ? 1
          : undefined,
        position_open: selectBinPositionOptions?.includes('position_open')
          ? 1
          : undefined,
        position_close: selectBinPositionOptions?.includes('position_close')
          ? 1
          : undefined,
        size_240_360: selectBinSizeOptions?.includes('size_240_360')
          ? 1
          : undefined,
        size_770_1100: selectBinSizeOptions?.includes('size_770_1100')
          ? 1
          : undefined,
        capacity_0: selectedCapacityOptions?.includes('capacity_0')
          ? 1
          : undefined,
        capacity_50: selectedCapacityOptions?.includes('capacity_50')
          ? 1
          : undefined,
        capacity_100: selectedCapacityOptions?.includes('capacity_100')
          ? 1
          : undefined
      };

      const response = await axios.get(`api/event_raw_list`, {
        params: {
          ...filterQueryParams,
          page: page ?? reportsData.page,
          offset: offset ?? reportsData.limit,
          order,
          sort
        }
      });

      dispatch(
        filterReportSuccess({
          count: response.data.count,
          data: response.data.data,
          page: page ?? reportsData.page,
          limit: offset ?? reportsData.limit,
          order,
          sort
        })
      );
    } catch (error) {
      console.log('error', error);
      dispatch(filterReportFail());
    }
  };

export const fetchBinDataCountSuccess = (updatedDriver) => {
  return { type: FETCH_BIN_DATA_COUNT, payload: updatedDriver };
};

export const filterReportStart = () => {
  return { type: FILTER_REPORT_START, payload: {} };
};

export const filterReportSuccess = (updatedDriver) => {
  return { type: FILTER_REPORT_SUCCESS, payload: updatedDriver };
};

export const filterReportFail = (updatedDriver) => {
  return { type: FILTER_REPORT_FAIL, payload: {} };
};

export const filterBegin = (updatedDriver) => {
  return {
    type: FILTER_START,
    payload: {}
  };
};

export const filterFail = (updatedDriver) => {
  return {
    type: FILTER_FAIL,
    payload: {}
  };
};

export const fetchBinDataCountStart = () => {
  return {
    type: FETCH_BIN_DATA_COUNT_START,
    payload: {}
  };
};

export const fetchBinDataCountFail = () => {
  return {
    type: FETCH_BIN_DATA_COUNT_FAIL,
    payload: {}
  };
};
