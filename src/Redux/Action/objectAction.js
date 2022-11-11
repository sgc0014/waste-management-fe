import axios from "../../axiosConfig.js";
import {
  GET_ALL_OBJECTS,
} from "./types.js";

// Get all objects
export const getAllObjects = () => (dispatch) =>
  axios
    .get("/object/allObject/")
    .then((response) => dispatch(getAllObjectsResponse(response.data)));

export const getAllObjectsResponse = (allObjects) => {
  return { type: GET_ALL_OBJECTS, payload: allObjects };
};
