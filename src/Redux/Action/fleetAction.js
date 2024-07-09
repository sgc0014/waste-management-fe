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
  ADD_ALL_VEHICLE,
  REMOVE_ALL_VEHICLE,
  UPDATE_ALL_VEHICLE,
  SET_DRIVER_PASSWORD,
  GET_ALL_VEHICLE_BY_CUSTOMER_SUCCESS,
  ALL_VEHICLE_GROUP_LIMITED,
  GET_LINKED_VEHICLE,
} from "./types.js";
import {  toast } from "react-toastify";

export const handleDownloadCsv = async (setExporting) => {
  try {
    if(setExporting){
      setExporting(true)
    }
    const {data} = await axios.post(`fleet/exportAllVehiclesCsv/ 
    `);
    const response = await axios.get(`fleet/download_file/${data?.file_name}`);
 

    // Create a blob from the CSV data
    const blob = new Blob([response?.data], { type: 'text/csv' });

    // Create a temporary URL to the blob
    const url = window.URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'all_vehicles.csv');

    // Simulate a click on the link to initiate the download
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    if(setExporting){
      setExporting(false)
    }
    toast.success('File downloaded')

  } catch (error) {
    console.error('Error downloading CSV:', error);
    toast.error('Something went wrong.')
    if(setExporting){
      setExporting(false)
    }
  }
};

// Get all vehicles
export const getAllVehicles =
  (page, page_size, queryString = "", searchString = "",filterData,listType) =>
    (dispatch) => {
      const pageNo = (page - 1) * page_size;
      let baseurl =
        `/fleet/allVehicles/?` +
        queryString +
        (searchString ? `&q=${searchString}` : ``) +
        (listType ? `&listType=${listType}` : ``) +
        (filterData?.siteIds && filterData?.siteIds?.length > 0
          ? `&site_id=${filterData?.siteIds}`
          : ``) +
        (filterData?.city && filterData?.city?.length > 0
          ? `&city_id=${filterData?.city}`
          : ``) +
        (filterData?.zone && filterData?.zone?.length > 0
          ? `&zone_id=${filterData?.zone}`
          : ``) +
        (filterData?.region && filterData?.region?.length > 0
          ? `&region_id=${filterData?.region}`
          : ``) +
        (filterData?.location && filterData?.location?.length > 0
          ? `&location_id=${filterData?.location}`
          : ``) +
        (filterData?.customer_id && filterData?.customer_id?.length > 0
          ? `&customer=${filterData?.customer_id}`
          : ``) +
        (filterData?.region_type && filterData?.region_type?.length > 0
          ? `&region_type=${filterData?.region_type}`
          : ``) +
        (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);
      axios
        .get(baseurl)
        .then((response) => dispatch(getAllVehiclesResponse(response.data)));
    };

export const getAllVehicleLimited =
(page, page_size, queryString = "", searchString = "",filterData) =>
(dispatch) => {
  const pageNo = (page - 1) * page_size;
      let baseurl =
        `/fleet/allVehiclesLimited/?` +
        queryString +
        (searchString ? `&q=${searchString}` : ``) +
        (filterData?.siteIds && filterData?.siteIds?.length > 0
          ? `&site_id=${filterData?.siteIds}`
          : ``) +
        (filterData?.city && filterData?.city?.length > 0
          ? `&city_id=${filterData?.city}`
          : ``) +
        (filterData?.zone && filterData?.zone?.length > 0
          ? `&zone_id=${filterData?.zone}`
          : ``) +
        (filterData?.region && filterData?.region?.length > 0
          ? `&region_id=${filterData?.region}`
          : ``) +
        (filterData?.location && filterData?.location?.length > 0
          ? `&location_id=${filterData?.location}`
          : ``) +
        (filterData?.customer_id && filterData?.customer_id?.length > 0
          ? `&customer=${filterData?.customer_id}`
          : ``) +
        (filterData?.region_type && filterData?.region_type?.length > 0
          ? `&region_type=${filterData?.region_type}`
          : ``) +
        (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);

  axios.get(baseurl).then((response) => {
    return dispatch({ type: ALL_VEHICLE, payload: response.data });
  });
};
export const getAllVehicleGroupLimited = () => (dispatch) => {
  axios.get(`/fleet/allVehicleGroupLimited/`).then((response) => {
    return dispatch({ type: ALL_VEHICLE_GROUP_LIMITED, payload: response.data });
  });
};


export const getAllVehicleByCustomer =
  (customerIds = []) =>
    (dispatch) => {
      let baseurl = `/fleet/allVehicleByCustomer/${customerIds.join(",")}/`;
      axios
        .get(baseurl)
        .then((response) => dispatch(getAllVehiclesResponse(response.data)))
        .catch((error) => ({
          type: GET_ALL_VEHICLE_REQUEST_FAIL,
          payload: error.response,
        }));
    };

export const getAllVehiclesResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLES, payload: allVehicles };
};

// Get all vehicle groups by customer
export const getAllVehicleGroupByCustomer =
  (customerIds = []) =>
    (dispatch) =>
      axios
        .get(`/fleet/allVehicleGroupByCustomer/${customerIds.join(",")}/`)
        .then((response) => {
          dispatch(getAllVehicleGroupsResponse(response.data));
        })
        .catch((error) => ({
          type: GET_ALL_VEHICLE_GROUPS_REQUEST_FAIL,
          payload: error.response,
        }));

// Get all vehicle groups
export const getAllVehicleGroups =
  (page, page_size, queryString = "", searchString = "",listType='all') =>
    (dispatch) => {
      const pageNo = (page - 1) * page_size;
      axios
        .get(
          `/fleet/allVehicleGroup/?` +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (listType ? `&listType=${listType}` : ``) +
          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
        )
        .then((response) => dispatch(getAllVehicleGroupsResponse(response.data)));
    };

export const getAllVehicleGroupsResponse = (allVehicleGroups) => {
  return { type: GET_ALL_VEHICLE_GROUPS, payload: allVehicleGroups };
};

// save vehicle groups
export const AddVehicleGroup = (data) => (dispatch) =>
  axios
    .post("/fleet/addVehicleGroup/", data)
    .then((response) => dispatch(getAddedVehicleGroupsResponse(response)))
    .catch((e) => dispatch(getAddVehicleGroupErrorResponse(e.response)));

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
    );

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
export const getSingleVehicle = (id) => (dispatch) =>
  axios
    .get(`/fleet/accessSingleVehicle/${id}`)
    .then((response) => dispatch(getSingleVehicleResponse(response.data)));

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

export const updateVehicle = (data, id) => (dispatch) => {
  dispatch(updateVehicleRequest());
  axios
    .put(`/fleet/updateSingleVehicle/${id}`, data)
    .then((response) => {
      if (response.status === 200) {
        let updatedData = data;
        updatedData["id"] = id;
        dispatch({ type: UPDATE_ALL_VEHICLE, payload: updatedData });
        dispatch(getSingleVehicleUpdateResponse(response.status));
      } else dispatch(updateVehicleError(response));
    })
    .catch((error) => dispatch(updateVehicleError(error.response)));
};

export const getSingleVehicleUpdateResponse = (SingleVehicle) => {
  return { type: GET_SUCCESS_SINGLE_VEHICLE_UPDATE, payload: SingleVehicle };
};

// Get all vehicle types
export const getAllVehicleTypes = () => (dispatch) =>
  axios
    .get("/fleet/allVehicleTypes/")
    .then((response) => dispatch(getAllVehicleTypesResponse(response.data)));

export const getAllVehicleTypesResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLE_TYPES, payload: allVehicles };
};

// Add vehcile

const addNewVehicleRequest = () => ({
  type: ADD_NEW_VEHICLE_REQUEST,
});

const addNewVehicleError = (error) => ({
  type: ADD_NEW_VEHICLE_ERROR,
  addNewVehicleError: error,
});

const addNewVehicleSucess = (response) => ({
  type: ADD_NEW_VEHICLE_SUCCESS,
  addNewVehicleSucess: response,
});

export const AddVehicle = (data) => (dispatch) => {
  dispatch(addNewVehicleRequest());
  axios
    .post("/fleet/addVehicle/", data)
    .then((response) => {
      if (response.status === 201 || response.status === 200) {
        dispatch({ type: ADD_ALL_VEHICLE, payload: response });
        dispatch(addNewVehicleSucess(response));
      } else dispatch(addNewVehicleError(response));
    })
    .catch((e) => dispatch(addNewVehicleError(e.response)));
};

//delete single vehicle
export const deleteSingleVehicle = (id) => (dispatch) =>
  axios.delete(`/fleet/deleteSingleVehicle/${id}`).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_VEHICLE, payload: id });
    }
    dispatch(deletedSingleVehicle(response));
  });

export const deletedSingleVehicle = (deletedVehicle) => {
  return { type: DELETE_SINGLE_VEHICLES, payload: deletedVehicle };
};

// DELETE MULTIPLE VEHICLES
export const deleteSelectedVehicles = (ids) => (dispatch) =>
  axios
    .delete(`/fleet/deleteSelectedVehicle/${ids}/`)
    .then((response) => dispatch(deletedSelectedVehicles(response)));

export const deletedSelectedVehicles = (deleteSelectedVehicles) => {
  return { type: DELETE_MULTIPLE_VEHICLES, payload: deleteSelectedVehicles };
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

export const getLinkedVehicle = ({cityIds,zoneIds,siteIds,regionIds, customerIds}) => (dispatch,getState) =>{
  const {AuthData} = getState().authReducer

  axios
  .get(`/fleet/allVehicleByPlaces/`,{
    params: {
      zone_id: zoneIds && !!zoneIds.length ? zoneIds.join(","):null,
      city_id: cityIds ? cityIds.join(","):null,
      site_id: siteIds ? siteIds.join(","):null,
      region_id: regionIds ? regionIds.join(","):null,
      customer_id: customerIds && !!customerIds.length ? customerIds.join(",") :
       AuthData?.userDetails?.customer_id? AuthData?.userDetails?.customer_id: undefined,

    },
  })
  .then((response) =>
    dispatch(getLinkedVehicleSuccess(response?.data?.results))
  );
}
 

    export const getLinkedVehicleSuccess = (vehicleSchedule) => {
      return { type: GET_LINKED_VEHICLE, payload: vehicleSchedule };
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
