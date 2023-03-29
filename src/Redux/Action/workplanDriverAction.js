
import {
  FETCH_DRIVER_CONTAINER, FETCH_DRIVER_CONTAINER_FAIL, FETCH_DRIVER_CONTAINER_SUCCESS, UPDATE_DRIVER_FILTER
} from './types';

import axios from '../../axiosConfig1';


export const onFetchDriverContainer = () => async (dispatch, getState) => {
  try {
    dispatch(fetchDriverContainerStart());

    const { data } = await axios.get(`api/container/list/${150}`)
    dispatch(fetchDriverContainerSuccess(data));

  } catch (error) {
    dispatch(fetchDriverContainerFail(error))
  }
}
export const fetchDriverContainerStart = (data) => ({
  type: FETCH_DRIVER_CONTAINER,
});
export const updateDriverContainerStart = (data) => ({
  type: UPDATE_DRIVER_FILTER,
  payload: data

});
export const fetchDriverContainerFail = (data) => ({
  type: FETCH_DRIVER_CONTAINER_FAIL,
  payload: data
});
export const fetchDriverContainerSuccess = (data) => ({
  type: FETCH_DRIVER_CONTAINER_SUCCESS,
  payload: data
});
