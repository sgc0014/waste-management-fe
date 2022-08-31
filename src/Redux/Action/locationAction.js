
import axios from '../../axiosConfig.js';
import { GET_ALL_LOCATION_DETAIL } from './types.js';
export const getLocationDetail = () => (dispatch) =>
  axios
    .get('/location/allLocations/')
    .then((response) => dispatch(getAllLocation(response.data)));

export const getAllLocation = (allLocation) => {
  return { type: GET_ALL_LOCATION_DETAIL, payload: allLocation };
};

