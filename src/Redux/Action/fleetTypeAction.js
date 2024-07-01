import { toast } from "react-toastify";
import axios from "../../axiosConfig.js";
import {
  GET_ALL_VEHICLES,
  GET_ALL_VEHICLE_TYPES,
  GET_ALL_VEHICLE_GROUPS,
  GET_SINGLE_VEHICLE,
  GET_SUCCESS_SINGLE_VEHICLE_UPDATE,
  DELETE_SINGLE_VEHICLES,
  DELETE_MULTIPLE_VEHICLES,
  GET_ADDED_VEHICLE_GROUP_SUCCESS,
  GET_SINGLE_VEHICLE_GROUP,
  GET_SUCCESS_SINGLE_VEHICLE_GROUP,
  DELETE_SINGLE_VEHICLE_GROUPS,
  DELETE_MULTIPLE_VEHICLE_GROUPS,
  ADD_NEW_VEHICLE_REQUEST,
  ADD_NEW_VEHICLE_ERROR,
  ADD_NEW_VEHICLE_SUCCESS,
  UPDATE_VEHICLE_REQUEST,
  UPDATE_VEHICLE_ERROR,
  GET_ALL_CREATEDBY_OF_VEHICLE_START,
  GET_ALL_CREATEDBY_OF_VEHICLE_ERROR,
  GET_ALL_CREATEDBY_OF_VEHICLE_SUCCESS,
  GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_START,
  GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_ERROR,
  GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_SUCCESS,
  GET_ALL_VEHICLE_GROUPS_REQUEST_FAIL,
  GET_ALL_VEHICLE_REQUEST_FAIL,
  GET_VEHICLE_SCHEDULE,
  ALL_VEHICLE,
  ADD_ALL_VEHICLE_TYPE,
  REMOVE_ALL_VEHICLE_TYPE,
  UPDATE_ALL_VEHICLE_TYPE,
  SET_DRIVER_PASSWORD,
  GET_ALL_VEHICLE_BY_CUSTOMER_SUCCESS,
  GET_ALL_VEHICLES_TYPES,
  ADD_NEW_VEHICLE_TYPE_SUCCESS,
  DELETE_MULTIPLE_VEHICLES_TYPE,
  GET_SUCCESS_SINGLE_VEHICLE_UPDATE_TYPE,
  GET_ALL_VEHICLE_MANUFACTURER,
  DELETE_SINGLE_VEHICLES_TYPE,
  ALL_DISPOSAL_TYPE,
  GET_SINGLE_VEHICLE_TYPE
} from "./types.js";

// Get all disposal type
export const getAllDisposalTypes =
  (page, page_size, queryString = "", searchString = "") =>
    (dispatch) => {
      const pageNo = (page - 1) * page_size;
      let baseurl =
        `/fleet/allVehicleDisposalType/`
      axios
        .get(baseurl)
        .then((response) => dispatch({ type: ALL_DISPOSAL_TYPE, payload: response.data?.results ?? [] }));
    };


// Get all vehicles
export const getAllVehiclesTypes =
  (page, page_size, queryString = "", searchString = "") =>
    (dispatch) => {
      const pageNo = (page - 1) * page_size;
      let baseurl =
        `/fleet/VehiclsType/?` +
        queryString +
        (searchString ? `&q=${searchString}` : ``) +
        (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);
      axios
        .get(baseurl)
        .then((response) => dispatch(getAllVehiclesTypeResponse(response.data)));
    };

export const getAllVehicleLimited = () => (dispatch) => {
  axios.get(`/fleet/allVehiclesLimited/`).then((response) => {
    return dispatch({ type: ALL_VEHICLE, payload: response.data });
  });
};


export const getAllVehicleByCustomer =
  (customerIds = []) =>
    (dispatch) => {
      let baseurl = `/fleet/allVehicleByCustomer/${customerIds.join(",")}/`;
      axios
        .get(baseurl)
        .then((response) => dispatch({ type: ALL_VEHICLE, payload: response.data }))
        .catch((error) => ({
          type: GET_ALL_VEHICLE_REQUEST_FAIL,
          payload: error.response,
        }));
    };

export const getAllVehiclesTypeResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLES_TYPES, payload: allVehicles };
};


// save vehicle groups

export const setDriverPassword = (data) => (dispatch) =>
  axios
    .post("/fleet/setDriverPassword/", data)
    .then((response) => { return dispatch({ type: SET_DRIVER_PASSWORD, payload: response.data }) })
    .catch((e) => {
      return dispatch({ type: SET_DRIVER_PASSWORD, payload: e.response });
    });

export const getAddedVehicleGroupsResponse = (AddedVehicle) => {
  return {
    type: GET_ADDED_VEHICLE_GROUP_SUCCESS,
    payload: { status: AddedVehicle.status, data: AddedVehicle.data },
  };
};

export const allVehicleByCustomer = (customerIds = []) => (dispatch) => {
  var baseurl = `/fleet/allVehicleByCustomer/${customerIds.join(',')}/`;
  axios.get(baseurl).then((response) => {
    return dispatch({
      type: GET_ALL_VEHICLE_BY_CUSTOMER_SUCCESS,
      payload: response?.data?.results,
    });
  });
};

export const getAddVehicleGroupErrorResponse = (AddedVehicle) => {
  return {
    type: GET_ADDED_VEHICLE_GROUP_SUCCESS,
    payload: { status: AddedVehicle.status, data: AddedVehicle.data?.detail },
  };
};

// Get single vehicle group
export const getSingleVehicleGroup = (id) => (dispatch) =>
  axios
    .get(`/fleet/accessSingleVehicleGroup/${id}`)
    .then((response) =>
      dispatch(getSingleVehicleGroupsResponse(response.data))
    );

export const getSingleVehicleGroupsResponse = (singleVehicleGroup) => {
  return { type: GET_SINGLE_VEHICLE_GROUP, payload: singleVehicleGroup };
};

// Update single vehicle group
export const updateSingleVehicleGroup = (data, id) => (dispatch) =>
  axios
    .put(`/fleet/updateSingleVehicleGroup/${id}`, data)
    .then((response) =>
      dispatch(getSingleUpdatedVehicleResponse(response.status))
    ).catch((e) => {
      toast.error(e?.response?.data?.detail ?? 'Something went wrong.')

      dispatch(addNewVehicleError(e.response))
    });

export const getSingleUpdatedVehicleResponse = (SingleVehicleGroup) => {
  return {
    type: GET_SUCCESS_SINGLE_VEHICLE_GROUP,
    payload: SingleVehicleGroup,
  };
};

//delete single vehicle group
export const deleteSingleVehicleGroup = (id) => (dispatch) =>
  axios
    .delete(`/fleet/deleteSingleVehicleGroup/${id}`)
    .then((response) => dispatch(deletedSingleVehicleGroupResponse(response)));

export const deletedSingleVehicleGroupResponse = (deletedVehicle) => {
  return { type: DELETE_SINGLE_VEHICLE_GROUPS, payload: deletedVehicle };
};

// DELETE MULTIPLE VEHICLE GROUPS
export const deleteSelectedVehicleGroups = (ids) => (dispatch) =>
  axios
    .delete(`/fleet/deleteSelectedVehicleGroup/${ids}/`)
    .then((response) =>
      dispatch(deletedSelectedVehicleGroups(response.status))
    );

export const deletedSelectedVehicleGroups = (deleteSelectedVehicles) => {
  return {
    type: DELETE_MULTIPLE_VEHICLE_GROUPS,
    payload: deleteSelectedVehicles,
  };
};

// Get single vehicle
export const getSingleVehicleType = (id) => (dispatch) =>
  axios
    .get(`/fleet/accessSingleVehicleType/${id}/`)
    .then((response) => dispatch(getSingleVehicleTypeResponse(response.data)));

export const getSingleVehicleTypeResponse = (SingleVehicle) => {
  return { type: GET_SINGLE_VEHICLE_TYPE, payload: SingleVehicle };
};
export const getSingleVehicleResponse = (SingleVehicle) => {
  return { type: GET_SINGLE_VEHICLE, payload: SingleVehicle };
};

// Update single vehicle
const updateVehicleRequest = () => ({
  type: UPDATE_VEHICLE_REQUEST,
});

const updateVehicleError = (error) => ({
  type: UPDATE_VEHICLE_ERROR,
  updateVehicleError: error,
});

export const updateVehicleType = (data, id) => (dispatch) => {
  dispatch(updateVehicleRequest());
  axios
    .put(`/fleet/updateSingleVehicleType/${id}/`, data)
    .then((response) => {
      if (response.status === 200) {
        let updatedData = data;
        updatedData["id"] = id;
        dispatch({ type: UPDATE_ALL_VEHICLE_TYPE, payload: updatedData });
        dispatch(getSingleVehicletYPEUpdateResponse(response.status));
      } else dispatch(updateVehicleError(response));
    })
    .catch((error) => dispatch(updateVehicleError(error.response)));
};

export const getSingleVehicletYPEUpdateResponse = (SingleVehicle) => {
  return { type: GET_SUCCESS_SINGLE_VEHICLE_UPDATE_TYPE, payload: SingleVehicle };
};

// Get all vehicle types
export const getAllVehicleTypes = (page, page_size, queryString = "", searchString = "",listType) => (dispatch) => {
  const pageNo = (page - 1) * page_size;
  let baseurl =
    `/fleet/allVehicleTypes/?` +
    queryString +
    (searchString ? `&q=${searchString}` : ``) +
    (listType ? `&listType=${listType}` : ``) +
    (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);
  axios
    .get(baseurl)
    .then((response) => dispatch(getAllVehicleTypesResponse(response.data)));
}
export const getAllVehicleManufacturer = () => (dispatch) =>
  axios
    .get("/fleet/allVehicleManufacturer/")
    .then((response) => dispatch(getAllVehicleManufacturerResponse(response.data)));

export const getAllVehicleTypesResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLE_TYPES, payload: allVehicles };
};
export const getAllVehicleManufacturerResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLE_MANUFACTURER, payload: allVehicles };
};

// Add vehcile

const addNewVehicleRequest = () => ({
  type: ADD_NEW_VEHICLE_REQUEST,
});

const addNewVehicleError = (error) => ({
  type: ADD_NEW_VEHICLE_ERROR,
  addNewVehicleError: error,
});

const addNewVehicleTypeSucess = (response) => ({
  type: ADD_NEW_VEHICLE_TYPE_SUCCESS,
  addNewVehicleTypeSucess: response,
});

export const AddVehicleType = (data) => (dispatch) => {
  dispatch(addNewVehicleRequest());
  axios
    .post("/fleet/addVehicleType/", data)
    .then((response) => {
      if (response.status === 201 || response.status === 200) {
        dispatch({ type: ADD_ALL_VEHICLE_TYPE, payload: response });
        dispatch(addNewVehicleTypeSucess(response));
      } else {
        dispatch(addNewVehicleError(response))
        toast.error('Something went wrong.')
      };
    })
    .catch((e) => {
      toast.error(e?.response?.data?.detail ?? 'Something went wrong.')


      dispatch(addNewVehicleError(e.response))
    });
};

//delete single vehicle
export const deleteSingleVehicleType = (id) => (dispatch) =>
  axios.delete(`/fleet/deleteSingleVehicleType/${id}`).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_VEHICLE_TYPE, payload: id });
    }
    dispatch(deletedSingleVehicleTypeSuccess(response));
  });

export const deletedSingleVehicleTypeSuccess = (deletedVehicle) => {
  return { type: DELETE_SINGLE_VEHICLES_TYPE, payload: deletedVehicle };
};

// DELETE MULTIPLE VEHICLES
export const deleteSelectedVehiclesType = (ids) => (dispatch) =>
  axios
    .delete(`/fleet/deleteSelectedVehicleType/${ids}/`)
    .then((response) => dispatch(deletedSelectedVehiclesType(response)));

export const deletedSelectedVehiclesType = (deleteSelectedVehicles) => {
  return { type: DELETE_MULTIPLE_VEHICLES_TYPE, payload: deleteSelectedVehicles };
};

// GET ALL CREATED BY OF VEHICLE
const getAllCreatedByOfVehiclesStart = () => ({
  type: GET_ALL_CREATEDBY_OF_VEHICLE_START,
});

const getAllCreatedByOfVehiclesError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_VEHICLE_ERROR,
  allCreatedByOfVehiclesError: error,
});

const getAllCreatedByOfVehiclesSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_VEHICLE_SUCCESS,
  createdByOfVehiclesList: response,
});

export const getAllCreatedByVehicles = () => (dispatch) => {
  dispatch(getAllCreatedByOfVehiclesStart());
  axios
    .get(`fleet/allUserOfVehicle/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfVehiclesSuccess(response?.data));
      } else dispatch(getAllCreatedByOfVehiclesError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfVehiclesError(error.response));
    });
};

// GET ALL CREATED BY OF VEHICLE GROUP
const getAllCreatedByOfVehiclesGroupsStart = () => ({
  type: GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_START,
});

const getAllCreatedByOfVehiclesGroupsError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_ERROR,
  allCreatedByOfVehiclesGroupsError: error,
});

const getAllCreatedByOfVehiclesGroupsSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_SUCCESS,
  createdByOfVehiclesGroupsList: response,
});

export const getAllCreatedByVehiclesGroups = () => (dispatch) => {
  dispatch(getAllCreatedByOfVehiclesGroupsStart());
  axios
    .get(`fleet/allUserOfVehicleGroup/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfVehiclesGroupsSuccess(response?.data));
      } else dispatch(getAllCreatedByOfVehiclesGroupsError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfVehiclesGroupsError(error.response));
    });
};
export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    // dispatch({ type: GET_SUCCESS_ADDED_VEHICLE, payload: {} }),
    dispatch({ type: GET_SUCCESS_SINGLE_VEHICLE_UPDATE, payload: {} }),
    dispatch({ type: DELETE_SINGLE_VEHICLES, payload: {} }),
    dispatch({ type: DELETE_MULTIPLE_VEHICLES, payload: {} }),
    dispatch({ type: GET_ADDED_VEHICLE_GROUP_SUCCESS, payload: {} }),
    dispatch({ type: GET_SUCCESS_SINGLE_VEHICLE_GROUP, payload: {} }),
    dispatch({ type: DELETE_SINGLE_VEHICLE_GROUPS, payload: {} }),
    dispatch({ type: DELETE_MULTIPLE_VEHICLE_GROUPS, payload: {} }),
  ]);
};

export const getVehicalSchedules = () => (dispatch) =>
  axios
    .get(`/fleet/getVehicleSchedules/`)
    .then((response) =>
      dispatch(getVehicalSchedulesResponse(response?.data?.results))
    );

export const getVehicalSchedulesResponse = (vehicleSchedule) => {
  return { type: GET_VEHICLE_SCHEDULE, payload: vehicleSchedule };
};
