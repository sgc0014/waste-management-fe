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

export const fetchBinDataCountSuccess = (updatedDriver) => {
  return { type: FETCH_BIN_DATA_COUNT, payload: updatedDriver };
};