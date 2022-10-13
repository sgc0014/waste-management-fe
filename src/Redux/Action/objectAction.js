import axios from "../../axiosConfig.js";
import {
  GET_ALL_OBJECTS,
  GET_ADDED_CITIES_RESPONSE,
  GET_DELETED_CITY_RESPONSE,
} from "./types.js";

// Get all objects
export const getAllObjects = () => (dispatch) =>
  axios
    .get("/object/allObject/")
    .then((response) => dispatch(getAllObjectsResponse(response.data)));

export const getAllObjectsResponse = (allObjects) => {
  return { type: GET_ALL_OBJECTS, payload: allObjects };
};
