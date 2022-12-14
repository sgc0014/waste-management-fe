import axios from 'axios';
import {
  FETCH_BIN_DATA_COUNT,
  FETCH_MARKER,
  FILTER_FAIL,
  FILTER_START,
  SET_FILTER
} from './types';

export const API = 'https://bi.projaix.com/';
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
  // console.log('here', filterState);
  try {
    // const liftResponse = await axios.get(API + `api/lift_count`)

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
      : vechiles.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
    const [
      liftResponse,
      binResponse,
      cityResponse,
      zoneResponse,
      vechileResponse,
      binFilterResponse,
      averageResponse,
      mapResponse
    ] = await Promise.all([
      axios.get(API + `api/lift_count`),
      axios.get(API + `api/bin_count`),
      axios.get(API + `api/city_list`),
      axios.get(API + `api/zone_list`),
      axios.get(API + `api/plate_id_list`),
      axios.get(API + `api/waste_bin_sum_count`),
      axios.get(API + `api/avg_bin_lift`),
      axios.get(
        API +
          `api/waste_bin_lists?bin_type=Waste_Bin_Lift&occurence_from=${
            selectedDate?.dateFrom ?? '2022-01-01'
          }&occurence_to=${
            selectedDate?.dateTo ?? '2022-01-01'
          }&zone_list='${finalZone}'&plate_id_list='${finalVechile}'&city_list='${finalCity}'${
            selectBinColorOptions?.includes('green_count')
              ? '&green_count='
              : ''
          }${
            selectBinColorOptions?.includes('blue_count') ? '&blue_count=1' : ''
          }${
            selectBinColorOptions?.includes('orange_count')
              ? '&orange_count=1'
              : ''
          }${
            selectBinColorOptions?.includes('unknown_count')
              ? '&unknown_count=1'
              : ''
          }${
            selectBinPosition?.includes('position_open')
              ? '&position_open=1'
              : ''
          }${
            selectBinPosition?.includes('position_close')
              ? '&position_close=1'
              : ''
          }`
      )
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
    let binData = binFilterResponse?.data?.bin_unique ?? [];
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
        sizeData,
        binData
      })
    );
  } catch (error) {
    console.log('error', error);
  }
};

export const filterStartObj =
  ({ name, value }) =>
  async (dispatch, getState) => {
    dispatch(
      setFilter({
        name: name,
        value: value
      })
    );
    const filterState = getState().filterReducer;
    dispatch(filterBegin());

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
        : vechiles.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
      console.log(
        'finalZone',
        finalZone,
        'finalCity',
        finalCity,
        'finalVechile',
        finalVechile
      );
      const [filterResponse, mapResponse] = await Promise.all([
        axios.get(
          API +
            `api/filter?bin_type=Waste_Bin_Lift&occurence_from=${
              selectedDate?.dateFrom ?? '2022-01-01'
            }&occurence_to=${
              selectedDate?.dateTo ?? '2022-01-01'
            }&zone_list='${finalZone}'&plate_id_list='${finalVechile}'&city_list='${finalCity}'${
              selectBinColorOptions?.includes('green_count')
                ? '&green_count=1'
                : ''
            }${
              selectBinColorOptions?.includes('blue_count')
                ? '&blue_count=1'
                : ''
            }${
              selectBinColorOptions?.includes('orange_count')
                ? '&orange_count=1'
                : ''
            }${
              selectBinColorOptions?.includes('unknown_count')
                ? '&unknown_count=1'
                : ''
            }${
              selectBinPosition?.includes('position_open')
                ? '&position_open=1'
                : ''
            }${
              selectBinPosition?.includes('position_close')
                ? '&position_close=1'
                : ''
            }`
        ),
        axios.get(
          API +
            `api/waste_bin_lists?bin_type=Waste_Bin_Lift&occurence_from=${
              selectedDate?.dateFrom ?? '2022-01-01'
            }&occurence_to=${
              selectedDate?.dateTo ?? '2022-01-01'
            }&zone_list='${finalZone}'&plate_id_list='${finalVechile}'&city_list='${finalCity}'${
              selectBinColorOptions?.includes('green_count')
                ? '&green_count='
                : ''
            }${
              selectBinColorOptions?.includes('blue_count')
                ? '&blue_count=1'
                : ''
            }${
              selectBinColorOptions?.includes('orange_count')
                ? '&orange_count=1'
                : ''
            }${
              selectBinColorOptions?.includes('unknown_count')
                ? '&unknown_count=1'
                : ''
            }${
              selectBinPosition?.includes('position_open')
                ? '&position_open=1'
                : ''
            }${
              selectBinPosition?.includes('position_close')
                ? '&position_close=1'
                : ''
            }`
        )
      ]);
      let binData = filterResponse?.data?.bin_unique ?? [];
      let positionData = filterResponse?.data?.position ?? [];
      let colorData = filterResponse?.data?.color ?? [];

      dispatch(
        fetchBinDataCountSuccess({
          positionData,
          colorData,
          binData
        })
      );
      dispatch(fetchMarker(mapResponse?.data));
    } catch (error) {
      console.log('error', error);
    }
  };

export const filterStart = () => async (dispatch, getState) => {
  const filterState = getState().filterReducer;
  dispatch(filterBegin());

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
      : vechiles.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
    console.log(
      'finalZone',
      finalZone,
      'finalCity',
      finalCity,
      'finalVechile',
      finalVechile
    );
    const [filterResponse, mapResponse] = await Promise.all([
      axios.get(
        API +
          `api/filter?bin_type=Waste_Bin_Lift&occurence_from=${
            selectedDate?.dateFrom ?? '2022-01-01'
          }&occurence_to=${
            selectedDate?.dateTo ?? '2022-01-01'
          }&zone_list='${finalZone}'&plate_id_list='${finalVechile}'&city_list='${finalCity}'${
            selectBinColorOptions?.includes('green_count')
              ? '&green_count=1'
              : ''
          }${
            selectBinColorOptions?.includes('blue_count') ? '&blue_count=1' : ''
          }${
            selectBinColorOptions?.includes('orange_count')
              ? '&orange_count=1'
              : ''
          }${
            selectBinColorOptions?.includes('unknown_count')
              ? '&unknown_count=1'
              : ''
          }${
            selectBinPosition?.includes('position_open')
              ? '&position_open=1'
              : ''
          }${
            selectBinPosition?.includes('position_close')
              ? '&position_close=1'
              : ''
          }`
      ),
      axios.get(
        API +
          `api/waste_bin_lists?bin_type=Waste_Bin_Lift&occurence_from=${
            selectedDate?.dateFrom ?? '2022-01-01'
          }&occurence_to=${
            selectedDate?.dateTo ?? '2022-01-01'
          }&zone_list='${finalZone}'&plate_id_list='${finalVechile}'&city_list='${finalCity}'${
            selectBinColorOptions?.includes('green_count')
              ? '&green_count='
              : ''
          }${
            selectBinColorOptions?.includes('blue_count') ? '&blue_count=1' : ''
          }${
            selectBinColorOptions?.includes('orange_count')
              ? '&orange_count=1'
              : ''
          }${
            selectBinColorOptions?.includes('unknown_count')
              ? '&unknown_count=1'
              : ''
          }${
            selectBinPosition?.includes('position_open')
              ? '&position_open=1'
              : ''
          }${
            selectBinPosition?.includes('position_close')
              ? '&position_close=1'
              : ''
          }`
      )
    ]);
    let binData = filterResponse?.data?.bin_unique ?? [];
    let positionData = filterResponse?.data?.position ?? [];
    let colorData = filterResponse?.data?.color ?? [];

    dispatch(
      fetchBinDataCountSuccess({
        positionData,
        colorData,
        binData
      })
    );
    dispatch(fetchMarker(mapResponse?.data));
  } catch (error) {
    console.log('error', error);
    dispatch(filterFail());
  }
};

export const fetchBinDataCountSuccess = (updatedDriver) => {
  return { type: FETCH_BIN_DATA_COUNT, payload: updatedDriver };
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
