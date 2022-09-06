import axios from "../../axiosConfig.js";
import { GET_ALL_ZONE_TYPE_DETAIL } from "./types.js";

// Get zone types
export const getZoneTypesList = () => (dispatch) =>
  axios
    .get("/zone/allZoneTypes/")
    .then((response) => dispatch(getAllZoneTypes(response.data)));

export const getAllZoneTypes = (allZoneTypes) => {
  return { type: GET_ALL_ZONE_TYPE_DETAIL, payload: allZoneTypes };
};
