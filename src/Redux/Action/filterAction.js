import axios from "axios";
import { FETCH_BIN_DATA_COUNT, SET_FILTER } from "./types";

export const API = "https://e27d-2400-1a00-b050-6a45-9842-e6db-ce02-74e0.in.ngrok.io/"
export const setFilter = (data) => ({
  type: SET_FILTER,
  payload: data,
});

export const fetchBinDataCount = () => async (dispatch, getState) => {
  const filterState = getState().filterReducer
  console.log('here', filterState)
  try {


    const [liftResponse, binResponse] = await Promise.all([
      axios
        .get(API + `api/lift_count`, {
          headers: {
            "User-Agent": 's@gmail.com'
          }
        })
      ,
      axios
        .get(API + `api/bin_count`)
    ]);
    // dispatch(fetchBinDataCountSuccess({
    //   liftData: liftResponse?.data,
    //   binData: binResponse?.data
    // }))
  } catch (error) {
    console.log("error", error)
  }
};
export const filterStart = () => async (dispatch, getState) => {
  const filterState = getState().filterReducer
  console.log('here', filterState)
  const { selectedDate } = filterState
  console.log('here', selectedDate)

  try {
    const response = await axios
      .get(API + `/api/filter?bin_type=Waste_Bin_Lift&green_count=2&blue_count=4&orange_count=6&unknown_count=8&position_open=10&position_close=12&occurence_from=${selectedDate?.dateFrom ?? '2022-01-01'}&occurence_to=${selectedDate?.dateTo ?? '2022-12-30'}`)
    // dispatch(fetchBinDataCountSuccess({
    //   liftData: liftResponse?.data,
    //   binData: binResponse?.data
    // }))
  } catch (error) {
    console.log("error", error)
  }
};

export const fetchBinDataCountSuccess = (updatedDriver) => {
  return { type: FETCH_BIN_DATA_COUNT, payload: updatedDriver };
};