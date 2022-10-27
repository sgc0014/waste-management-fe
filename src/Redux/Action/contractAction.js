import axios from "../../axiosConfig.js";
import {
    GET_ALL_CONTRACTS,
} from "./types.js";

// Get zone types
export const getAllContracts = () => (dispatch) =>
  axios
    .get("/contract/allContracts/")
    .then((response) => dispatch(getAllContractsResponse(response.data)));

export const getAllContractsResponse = (allZoneTypes) => {
  return { type: GET_ALL_CONTRACTS, payload: allZoneTypes };
};
