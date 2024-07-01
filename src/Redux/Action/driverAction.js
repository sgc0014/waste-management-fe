import axios from "../../axiosConfig.js";

import {
  UPDATE_DRIVER,
  DELETE_DRIVER,
  GET_ALL_DRIVER,
  GET_SINGLE_DRIVER,
  DELETE_SELECTED_DRIVER,
  ADD_DRIVER_REQUEST,
  ADD_DRIVER_ERROR,
  ADD_DRIVER_SUCCESS,
  GET_ALL_CREATEDBY_OF_DRIVER_START,
  GET_ALL_CREATEDBY_OF_DRIVER_ERROR,
  GET_ALL_CREATEDBY_OF_DRIVER_SUCCESS,
  GET_ALL_DRIVER_REQUEST_FAIL,
  ALL_DRIVER,
  UPDATE_ALL_DRIVER,
  REMOVE_ALL_DRIVER,
  ADD_ALL_DRIVER,
  RESET_CURRUNT_ACTION_DRIVER,
  INVITE_DRIVER,
  GET_LINKED_DRIVER
} from "../Action/types";
import {  toast } from "react-toastify";


export const getLinkedDriver = ({ customerIds,vehicleIds}) => (dispatch,getState) =>{
  const {AuthData} = getState().authReducer

  axios
  .get(`/fleet/allDriverByVehicle/`,{
    params: {
      vehicle_id: vehicleIds ? vehicleIds.join(","):null,
      customer_id: customerIds && !!customerIds.length ? customerIds.join(",") :
       AuthData?.userDetails?.customer_id? AuthData?.userDetails?.customer_id: undefined,

    },
  })
  .then((response) =>
    dispatch(getLinkedDriverSuccess(response?.data?.results))
  );
}
 

    export const getLinkedDriverSuccess = (vehicleSchedule) => {
      return { type: GET_LINKED_DRIVER, payload: vehicleSchedule };
    };

export const handleDownloadCsv = async (setExporting) => {
  try {
    if(setExporting){
      setExporting(true)
    }
    const {data} = await axios.post(`/api/fleet/exportAllDriversCsv/`);
    const response = await axios.get(`fleet/download_file/${data?.file_name}`);
 
   
    // Create a blob from the CSV data
    const blob = new Blob([response?.data], { type: 'text/csv' });

    // Create a temporary URL to the blob
    const url = window.URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'all_drivers.csv');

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

export const getAllDriverByCustomer =
  (customerIds = []) =>
  (dispatch) => {
    axios
      .get(`/fleet/allDriverByCustomer/${customerIds.join(",")}`)
      .then((response) => dispatch(getAllDrivers(response.data)))
      .catch((error) => ({
        type: GET_ALL_DRIVER_REQUEST_FAIL,
        payload: error.response,
      }));
  };

//ADD NEW DRIVER
const addNewDriverRequest = () => ({
  type: ADD_DRIVER_REQUEST,
});

const addNewDriverError = (error) => ({
  type: ADD_DRIVER_ERROR,
  addNewDriverError: error,
});

const addNewVehicleSucess = (response) => ({
  type: ADD_DRIVER_SUCCESS,
  addNewVehicleSucess: response,
});

export const saveDriver = (data,type) => (dispatch) => {
  dispatch(addNewDriverRequest());
  const url = type === "createAndInvite" ? '/fleet/AddDriver/?invited=1' : '/fleet/AddDriver/'
  axios
    .post(url, data)
    .then((response) => {
      if (response.status === 200 || response.status === 201) {
        dispatch({ type: ADD_ALL_DRIVER, payload: response });
        dispatch(addNewVehicleSucess(response));
      } else dispatch(addNewDriverError(response));
    })
    .catch((error) => dispatch(addNewDriverError(error.response)));
};

export const inviteDriver = (id) => (dispatch)=>{
  axios
    .post(`/fleet/sendDriverPasswordUpdateLink/${id}/`)
    .then((response) => {
      dispatch({ type: INVITE_DRIVER, payload: response });
    })
    .catch((error) => dispatch({ type: INVITE_DRIVER, payload: error.response }));
} 

//GET ALL DRIVERS
export const getDrivers =
  (page, page_size, queryString = "", searchString = "",listType="all") =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    axios
      .get(
        `/fleet/allDriver/?` +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (listType ? `&listType=${listType}` : ``) +
          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
      )
      .then((response) => dispatch(getAllDrivers(response.data)));
  };

export const getLimitedDriver = () => (dispatch) => {
  axios.get(`/fleet/driversNameListing/`).then((response) => {
    return dispatch({ type: ALL_DRIVER, payload: response?.data });
  });
};

export const getAllDrivers = (allDrivers) => {
  return { type: GET_ALL_DRIVER, payload: allDrivers };
};

// GET SINGLE DRIVER

export const getSingleDriver = (id) => (dispatch) => {
  axios
    .get("/fleet/accessSingleDriver/" + id)
    .then((response) => dispatch(getSingleDriverDetails(response.data)));
};

export const getSingleDriverDetails = (singleDriverDetails) => {
  return { type: GET_SINGLE_DRIVER, payload: singleDriverDetails };
};

// Delete Driver by id
export const deleteSingleDriver = (id) => (dispatch) =>
  axios.delete(`fleet/deleteSingleDriver/${id}`).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_DRIVER, payload: id });
    }
    dispatch(getDeletedSingleDriver(response.status));
  });

export const getDeletedSingleDriver = (deletedDriver) => {
  return { type: DELETE_DRIVER, payload: deletedDriver };
};

// Delete Driver by id
export const deleteMultipleDriver = (id) => (dispatch) =>
  axios
    .delete(`fleet/deleteSelectedDriver/${id}`)
    .then((response) => dispatch(getDeletedSelectedDriver(response.status)));

export const getDeletedSelectedDriver = (deletedDriver) => {
  return { type: DELETE_SELECTED_DRIVER, payload: deletedDriver };
};

//Update Driver by id

export const updateSingleDriver = (id, data) => (dispatch) =>
  axios.put(`fleet/updateSingleDriver/${id}`, data).then((response) => {
    if (response.status === 200) {
      let updatedData = data;
      updatedData["id"] = id;
      dispatch({ type: UPDATE_ALL_DRIVER, payload: updatedData });
    }
    dispatch(updateSingleDriverData(response.status));
  });

export const updateSingleDriverData = (updatedDriver) => {
  return { type: UPDATE_DRIVER, payload: updatedDriver };
};

// GET ALL CREATED BY OF Driver
const getAllCreatedByOfDriverStart = () => ({
  type: GET_ALL_CREATEDBY_OF_DRIVER_START,
});

const getAllCreatedByOfDriverError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_DRIVER_ERROR,
  allCreatedByOfDriverError: error,
});

const getAllCreatedByOfDriverSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_DRIVER_SUCCESS,
  createdByOfDriverList: response,
});

export const getAllCreatedByOfDriver = () => (dispatch) => {
  dispatch(getAllCreatedByOfDriverStart());
  axios
    .get(`fleet/allUserOfDriver/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfDriverSuccess(response?.data));
      } else dispatch(getAllCreatedByOfDriverError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfDriverError(error.response));
    });
};

//Initial Values
export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_ALL_DRIVER, payload: {} }),
    dispatch({ type: GET_SINGLE_DRIVER, payload: {} }),
    dispatch({ type: UPDATE_DRIVER, payload: {} }),
    dispatch({ type: DELETE_SELECTED_DRIVER, payload: {} }),
  ]);
};

export const resetCurruntAction = () => (dispatch) => {
  dispatch({type: RESET_CURRUNT_ACTION_DRIVER , payload: {}})
}