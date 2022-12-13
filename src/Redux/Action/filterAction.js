import axios from 'axios';
import { FETCH_BIN_DATA_COUNT, SET_FILTER } from './types';

export const API =
  'https://e27d-2400-1a00-b050-6a45-9842-e6db-ce02-74e0.in.ngrok.io/';
export const setFilter = (data) => ({
  type: SET_FILTER,
  payload: data
});

export const fetchBinDataCount = () => async (dispatch, getState) => {
  const filterState = getState().filterReducer;
  console.log('here', filterState);
  try {
    const [
      liftResponse,
      binResponse,
      cityResponse,
      zoneResponse,
      vechileResponse,
      binFilterResponse,
      averageResponse
    ] = await Promise.all([
      axios.get(API + `api/lift_count`),
      axios.get(API + `api/bin_count`),
      axios.get(API + `api/city_list`),
      axios.get(API + `api/zone_list`),
      axios.get(API + `api/plate_id_list`),
      axios.get(API + `api/waste_bin_sum_count`),
      axios.get(API + `api/avg_bin_lift`)
    ]);
    dispatch(
      fetchBinDataCountSuccess({
        liftData: liftResponse?.data,
        binData: binResponse?.data,
        destinations: cityResponse?.data,
        zones: zoneResponse?.data,
        vechiles: vechileResponse?.data,
        binFilterData: binFilterResponse?.data,
        averageData:averageResponse?.data
      })
    );
  } catch (error) {
    console.log('error', error);
  }
};
export const filterStart = () => async (dispatch, getState) => {
  const filterState = getState().filterReducer;
  const {
    zones,
    destinations,
    vechiles,
    selectedDate,
    selectedCity,
    selectedZone,
    selectedVechile
  } = filterState;

  try {
    const finalZone = !!selectedZone.length
      ? selectedZone.join(',')
      : zones.join(',');
    const finalCity = !!selectedCity.length
      ? selectedCity.join(',')
      : destinations.join(',');
    const finalVechile = !!selectedVechile.length
      ? selectedVechile.join(',')
      : vechiles.join(',');
    const [filterResponse, mapResponse] = await Promise.all([
      axios.get(
        API +
          `/api/filter?bin_type=Waste_Bin_Lift&occurence_from=${
            selectedDate?.dateFrom ?? '2022-01-01'
          }&occurence_to=${
            selectedDate?.dateFrom ?? '2022-01-01'
          }&zone_list=${finalZone}&plate_id_list=${finalVechile}&city_list=${finalCity}`
      ),
      axios.get(
        API +
          `/api/waste_bin_lists?bin_type=Waste_Bin_Lift&occurence_from=${
            selectedDate?.dateFrom ?? '2022-01-01'
          }&occurence_to=${
            selectedDate?.dateFrom ?? '2022-01-01'
          }&zone_list=${finalZone}&plate_id_list=${finalVechile}&city_list=${finalCity}`
      )
    ]);

    // dispatch(fetchBinDataCountSuccess({
    //   liftData: liftResponse?.data,
    //   binData: binResponse?.data
    // }))
  } catch (error) {
    console.log('error', error);
  }
};

export const fetchBinDataCountSuccess = (updatedDriver) => {
  return { type: FETCH_BIN_DATA_COUNT, payload: updatedDriver };
};
