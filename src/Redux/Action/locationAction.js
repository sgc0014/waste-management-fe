
import axios from '../../axiosConfig.js';
import { GET_ALL_LOCATION_DETAIL, GET_ALL_LOCATION_GROUP_DETAIL, SUCCESS_ADD_LOCATION_GROUP } from './types.js';

export const getLocationDetail = () => (dispatch) =>
  axios
    .get('/location/allLocations/')
    .then((response) => dispatch(getAllLocation(response.data)));

export const getAllLocation = (allLocation) => {
  return { type: GET_ALL_LOCATION_DETAIL, payload: allLocation };
};

// Get location group lists
export const getLocationGroupsList = () => (dispatch) =>
  axios
    .get('/location/allLocationGroups/')
    .then((response) => dispatch(getAllLocationGroups(response.data)));

export const getAllLocationGroups = (allLocationGroups) => {
  return { type: GET_ALL_LOCATION_GROUP_DETAIL, payload: allLocationGroups };
};

// Add location group
export const saveLocationToGroup = (data) => (dispatch) =>
  axios
    .post('/location/addLocationToGroup/'+data.locationId+'/'+data.groupId+'/')
    .then((response) => dispatch(getSavedLocationGroup(response.data)));

export const getSavedLocationGroup = (AddedGroup) => {
  return { type: SUCCESS_ADD_LOCATION_GROUP, payload: AddedGroup };
};

