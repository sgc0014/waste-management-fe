import axios from "../../axiosConfig.js";
import { GET_ALL_CUSTOMERS } from "./types.js";

// Get all customers
export const getAllCustomers = () => (dispatch) =>
  axios
    .get("/user/listCustomers/")
    .then((response) => dispatch(getAllCustomersResponse(response.data)));

export const getAllCustomersResponse = (allCustomers) => {
  return { type: GET_ALL_CUSTOMERS, payload: allCustomers };
};
