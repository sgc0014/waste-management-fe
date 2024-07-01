import axios from "../../axiosConfig.js";
import {
  GET_ALL_LOCATION_DETAIL,
  GET_ALL_LOCATION_GROUP_DETAIL,
  SUCCESS_ADD_LOCATION_GROUP,
  GET_ALL_LOCATION_TYPE_DETAIL,
  SUCCESS_ADD_LOCATION_TYPE,
  SUCCESS_ADD_LOCATION_TO_GROUP,
  DELETE_LOCATION_BY_ID,
  DELETE_LOCATION_TYPE,
  DELETE_LOCATION_GROUP,
  GET_SINGLE_LOCATION_GROUP_DETAIL,
  UPDATE_SINGLE_LOCATION_GROUP,
  DELETE_SELECTED_LOCATION,
  DELETE_SELECTED_LOCATION_TYPE,
  DELETE_SELECTED_LOCATION_GROUP,
  SUCCESS_ADD_LOCATION_DETAIL,
  GET_ALL_CREATEDBY_OF_LOCATION_START,
  GET_ALL_CREATEDBY_OF_LOCATION_ERROR,
  GET_ALL_CREATEDBY_OF_LOCATION_SUCCESS,
  GET_ALL_CREATEDBY_OF_LOCATION_TYPE_START,
  GET_ALL_CREATEDBY_OF_LOCATION_TYPE_ERROR,
  GET_ALL_CREATEDBY_OF_LOCATION_TYPE_SUCCESS,
  GET_ALL_CREATEDBY_OF_LOCATION_GROUP_SUCCESS,
  GET_ALL_CREATEDBY_OF_LOCATION_GROUP_ERROR,
  GET_ALL_CREATEDBY_OF_LOCATION_GROUP_START,
  EDIT_LOCATION_REQUEST,
  EDIT_LOCATION_SUCCESS,
  EDIT_LOCATION_FAILED,
  EDIT_LOCATION_TYPE_REQUEST,
  EDIT_LOCATION_TYPE_SUCCESS,
  EDIT_LOCATION_TYPE_FAILED,
  GET_ALL_LOCATION_BY_CUSTOMER_REQUEST,
  GET_ALL_LOCATION_BY_CUSTOMER_SUCCESS,
  ALL_LOCATIONS,
  ADD_ALL_LOCATIONS,
  REMOVE_ALL_LOCATIONS,
  UPDATE_ALL_LOCATIONS,
  GET_SINGLE_LOCATION_DETAIL,
  GET_LINKED_LOCATION,
} from "./types.js";
import {  toast } from "react-toastify";


export const handleDownloadCsv = async (setExporting) => {
  try {
    if(setExporting){
      setExporting(true)
    }
    const {data} = await axios.post(`location/exportAllLocationsCsv/
    `);
    const response = await axios.get(`location/download_file/${data?.file_name}
    `);
   

    // Create a blob from the CSV data
    const blob = new Blob([response?.data], { type: 'text/csv' });

    // Create a temporary URL to the blob
    const url = window.URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'all_locations.csv');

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

export const getLocationLinked = ({zoneIds,regionIds,cityIds,siteIds, customerIds}) => (dispatch,getState) => {
  const {AuthData} = getState().authReducer

  axios
    .get(`/location/allLocationByPlaces/`, {
      params: {
        site_id: siteIds ? siteIds.join(","):null,
        zone_id: zoneIds ? zoneIds.join(","):null,
        region_id: regionIds ? regionIds.join(","):null,
        city_id: cityIds && !!cityIds.length ? cityIds.join(","):null,
        customer_id:
          customerIds && !!customerIds.length
            ? customerIds.join(",")
            :AuthData?.userDetails?.customer_id? AuthData?.userDetails?.customer_id : undefined,
      },
    })
    .then((response) => {
      if (response.status === 200) {
        dispatch(getLocationDetailsResponse(response.data));
      }
    })
    .catch((e) => {});
};

export const getLocationDetailsResponse = (city) => {
  return { type: GET_LINKED_LOCATION, payload: city };
};

//=====================================> GET LOCATION DETAILS - FILTERS - SEARCH <=====================================
export const getLocationDetail =
  (page, page_size, queryString = "", searchString = "", orderBy = false,listType='all') =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    var baseurl =
      `/location/allLocations/?` +
      queryString +
      (searchString ? `&q=${searchString}` : ``) +
      (listType ? `&listType=${listType}` : ``) +
      (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
      + `&order_by=${orderBy ? 1 : -1}`;
    axios
      .get(baseurl)
      .then((response) => dispatch(getAllLocation(response.data)));
  };

export const getAllLocation = (allLocation) => {
  return { type: GET_ALL_LOCATION_DETAIL, payload: allLocation };
};

export const getAllLocationWithLimitedData = () => (dispatch) => {
  axios.get(`location/allLocationsLimited/`).then((response) => {
    return dispatch({ type: ALL_LOCATIONS, payload: response.data });
  });
};

export const getLocationByCustomer = (customer_id) => (dispatch) => {
  var baseurl = `/location/allLocationsByCustomer/${customer_id}/`;
  axios.get(baseurl).then((response) => {
    return dispatch({
      type: GET_ALL_LOCATION_BY_CUSTOMER_SUCCESS,
      payload: response?.data?.results,
    });
  });
};

export const updateLocationDetail = (id, locationDetailsJson) => (dispatch) => {
  try {
    axios
      .put(`location/updateSingleLocation/${id}/`, locationDetailsJson)
      .then((response) => {
        if (response.status === 200) {
          let updatedData = locationDetailsJson;
          updatedData["id"] = id;
          dispatch({ type: UPDATE_ALL_LOCATIONS, payload: updatedData });
        }
        return dispatch({ type: EDIT_LOCATION_SUCCESS, payload: response });
      });
  } catch (err) {
    return dispatch({ type: EDIT_LOCATION_FAILED, payload: err });
  }
};

// Get location group lists
export const getLocationGroupsList =
  (page, page_size, queryString = "", searchString = "",listType='all') =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    axios
      .get(
        `/location/allLocationGroups/?` +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (listType ? `&listType=${listType}` : ``) +
          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
      )
      .then((response) => dispatch(getAllLocationGroups(response.data)));
  };

export const getAllLocationGroups = (allLocationGroups) => {
  return { type: GET_ALL_LOCATION_GROUP_DETAIL, payload: allLocationGroups };
};

// Get location types
export const getLocationTypesList =
  (page, page_size, queryString = "", searchString = "",listType='all') =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    axios
      .get(
        page || page_size || queryString || searchString
          ? "/location/allLocationTypes/?" +
              queryString +
              (searchString ? `&q=${searchString}` : ``) +
              (listType ? `&listType=${listType}` : ``) +
              (page || page_size
                ? `&page=${pageNo}&page_size=${page_size}`
                : ``)
          : "/location/allLocationTypes/"
      )
      .then((response) => dispatch(getAllLocationTypes(response.data)));
  };

export const getAllLocationTypes = (allLocationTypes) => {
  return { type: GET_ALL_LOCATION_TYPE_DETAIL, payload: allLocationTypes };
};

// Get location types customers wise
export const getLocationTypesListByCustomer = (ids) => (dispatch) =>
  axios
    .get("/location/allLocationTypesByCustomer/" + ids+'/')
    .then((response) => dispatch(getAllcustomersLocationTypes(response.data)));

export const getAllcustomersLocationTypes = (allLocationTypes) => {
  return { type: GET_ALL_LOCATION_TYPE_DETAIL, payload: allLocationTypes };
};

// Get single location group
export const getSingleLocation = (id) => (dispatch) =>
  axios
    .get("/location/accessSingleLocation/" + id + "/")
    .then((response) => dispatch(getSingleLocationDetail(response.data)));

export const getSingleLocationDetail = (SingleLocationGroup) => {
  return {
    type: GET_SINGLE_LOCATION_DETAIL,
    payload: SingleLocationGroup,
  };
};
// Get single location group
export const getSingleLocationGroup = (id) => (dispatch) =>
  axios
    .get("/location/accessSingleLocationGroup/" + id + "/")
    .then((response) => dispatch(getSingleLocationGroupDetail(response.data)));

export const getSingleLocationGroupDetail = (SingleLocationGroup) => {
  return {
    type: GET_SINGLE_LOCATION_GROUP_DETAIL,
    payload: SingleLocationGroup,
  };
};

// update single location group
export const updateSingleLocationGroup = (id, data) => (dispatch) =>
  axios
    .put("/location/updateSingleLocationGroup/" + id + "/", data)
    .then((response) => dispatch(successUpdateLocationGroup(response.status)))
    .catch((error) =>
      dispatch(successUpdateLocationGroup(error.response.status))
    );

export const successUpdateLocationGroup = (updateSingleLocationGroup) => {
  return {
    type: UPDATE_SINGLE_LOCATION_GROUP,
    payload: updateSingleLocationGroup,
  };
};

// Save location
export const saveLocation = (data) => (dispatch) =>
  axios
    .post("/location/addLocation/", data)
    .then((response) => {
      if (response?.status === 201) {
        dispatch({ type: ADD_ALL_LOCATIONS, payload: response });
      }
      dispatch(getStoredLocation(response));
    })
    .catch((error) => dispatch(getStoredLocation(error.response)));

export const getStoredLocation = (AddedLocation) => {
  return { type: SUCCESS_ADD_LOCATION_DETAIL, payload: AddedLocation };
};

// save location to group
export const saveLocationToGroup = (data) => (dispatch) =>
  axios
    .post(
      "/location/addLocationToGroup/" +
        data.locationId +
        "/" +
        data.groupId +
        "/"
    )
    .then((response) => dispatch(getSavedLocationToGroup(response.data)));

export const getSavedLocationToGroup = (AddedGroup) => {
  return { type: SUCCESS_ADD_LOCATION_TO_GROUP, payload: AddedGroup };
};

// save location type
export const saveLocationType = (data) => (dispatch) =>
  axios
    .post("/location/addLocationType/", data)
    .then((response) => {
      dispatch(getSavedLocationType(response));
    })
    .catch((error) => {
      dispatch(getSavedLocationType(error.response));
    });

export const getSavedLocationType = (AddedGroup) => {
  return { type: SUCCESS_ADD_LOCATION_TYPE, payload: AddedGroup };
};

// save group
export const saveLocationGroup = (data) => (dispatch) =>
  axios
    .post("/location/addLocationGroup/", data)
    .then((response) => dispatch(getSavedLocationGroup(response)))
    .catch((error) => {
      dispatch(getSavedLocationGroup(error.response));
    });

export const getSavedLocationGroup = (AddedLocationGroup) => {
  return { type: SUCCESS_ADD_LOCATION_GROUP, payload: AddedLocationGroup };
};

// Delete location by id
export const deleteLocationByModelId = (id) => (dispatch) =>
  axios.delete(`location/deleteSingleLocation/${id}/`).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_LOCATIONS, payload: id });
    }
    dispatch(getdeleteLocationByModelId(response.status));
  });

export const getdeleteLocationByModelId = (deleteLocationById) => {
  return { type: DELETE_LOCATION_BY_ID, payload: deleteLocationById };
};

// Delete location type
export const deleteLocationType = (id) => (dispatch) =>
  axios
    .delete(`location/deleteSingleLocationType/${id}/`)
    .then((response) => dispatch(getdeleteLocationType(response.status)));

export const getdeleteLocationType = (deleteLocationType) => {
  return { type: DELETE_LOCATION_TYPE, payload: deleteLocationType };
};

// Delete location group
export const deleteLocationGroup = (id) => (dispatch) =>
  axios
    .delete(`location/deleteSingleLocationGroup/${id}/`)
    .then((response) => dispatch(getdeleteLocationGroup(response.status)))
    .catch((error) => dispatch(getdeleteLocationGroup(error.response.status)));

export const getdeleteLocationGroup = (deleteLocationGroup) => {
  return { type: DELETE_LOCATION_GROUP, payload: deleteLocationGroup };
};

// Delete all locations
export const deleteSelectedLocations = (ids) => (dispatch) =>
  axios
    .delete(`location/deleteSelectedLocations/${ids}/`)
    .then((response) =>
      dispatch(getSelectedDeletedLocationResponse(response.status))
    );

export const getSelectedDeletedLocationResponse = (deleteSelectedLocation) => {
  return { type: DELETE_SELECTED_LOCATION, payload: deleteSelectedLocation };
};

// Delete all location Types
export const deleteSelectedLocationTypes = (ids) => (dispatch) =>
  axios
    .delete(`location/deleteSelectedLocationType/${ids}/`)
    .then((response) =>
      dispatch(getSelectedDeletedLocationTypeResponse(response.status))
    );

export const getSelectedDeletedLocationTypeResponse = (
  deleteSelectedLocationType
) => {
  return {
    type: DELETE_SELECTED_LOCATION_TYPE,
    payload: deleteSelectedLocationType,
  };
};

// Delete all location Groups
export const deleteSelectedLocationGroups = (ids) => (dispatch) =>
  axios
    .delete(`location/deleteSelectedLocationGroups/${ids}/`)
    .then((response) =>
      dispatch(getSelectedDeletedLocationGroupResponse(response.status))
    )
    .catch((error) =>
      dispatch(getSelectedDeletedLocationGroupResponse(error.response.status))
    );

export const getSelectedDeletedLocationGroupResponse = (
  deleteSelectedLocationGroup
) => {
  return {
    type: DELETE_SELECTED_LOCATION_GROUP,
    payload: deleteSelectedLocationGroup,
  };
};

// GET ALL CREATED BY OF LOCATION
const getAllCreatedByOfLocationStart = () => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_START,
});

const getAllCreatedByOfLocationError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_ERROR,
  allCreatedByOfLocationError: error,
});

const getAllCreatedByOfLocationSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_SUCCESS,
  createdByLocationList: response,
});

export const getAllCreatedByLocation = () => (dispatch) => {
  dispatch(getAllCreatedByOfLocationStart());
  axios
    .get(`location/allUserOfLocation/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfLocationSuccess(response?.data));
      } else dispatch(getAllCreatedByOfLocationError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfLocationError(error.response));
    });
};

// GET ALL CREATED BY OF LOCATION TYPE
const getAllCreatedByOfLocationTypeStart = () => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_TYPE_START,
});

const getAllCreatedByOfLocationTypeError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_TYPE_ERROR,
  allCreatedByOfLocationTypeError: error,
});

const getAllCreatedByOfLocationTypeSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_TYPE_SUCCESS,
  createdByLocationTypeList: response,
});

export const getAllCreatedByLocationTypes = () => (dispatch) => {
  dispatch(getAllCreatedByOfLocationTypeStart());
  axios
    .get(`location/allUserOfLocationType/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfLocationTypeSuccess(response?.data));
      } else dispatch(getAllCreatedByOfLocationTypeError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfLocationTypeError(error.response));
    });
};

// GET ALL CREATED BY OF LOCATION GROUP
const getAllCreatedByOfLocationGroupStart = () => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_GROUP_START,
});

const getAllCreatedByOfLocationGroupError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_GROUP_ERROR,
  allCreatedByOfLocationGroupError: error,
});

const getAllCreatedByOfLocationGroupSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_LOCATION_GROUP_SUCCESS,
  createdByLocationGroupList: response,
});

export const getAllCreatedByLocationGroup = () => (dispatch) => {
  dispatch(getAllCreatedByOfLocationGroupStart());
  axios
    .get(`location/allUserOfLocationGroup/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfLocationGroupSuccess(response?.data));
      } else dispatch(getAllCreatedByOfLocationGroupError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfLocationGroupError(error.response));
    });
};

// update single location group
export const updateSingleLocationTypeDetails = (id, data) => (dispatch) => {
  axios.put(`location/updateSingleLocationType/${id}/`, data).then((response) =>
    dispatch({
      type: EDIT_LOCATION_TYPE_SUCCESS,
      payload: response,
    })
  );
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: SUCCESS_ADD_LOCATION_TYPE, payload: {} }),
    dispatch({ type: SUCCESS_ADD_LOCATION_TO_GROUP, payload: {} }),
    dispatch({ type: SUCCESS_ADD_LOCATION_GROUP, payload: {} }),
    dispatch({ type: DELETE_LOCATION_BY_ID, payload: {} }),
    dispatch({ type: DELETE_LOCATION_TYPE, payload: {} }),
    dispatch({ type: DELETE_LOCATION_GROUP, payload: {} }),
    dispatch({ type: UPDATE_SINGLE_LOCATION_GROUP, payload: {} }),
    dispatch({ type: DELETE_SELECTED_LOCATION, payload: {} }),
    dispatch({ type: DELETE_SELECTED_LOCATION_TYPE, payload: {} }),
    dispatch({ type: DELETE_SELECTED_LOCATION_GROUP, payload: {} }),
    dispatch({ type: SUCCESS_ADD_LOCATION_DETAIL, payload: {} }),
    dispatch({ type: EDIT_LOCATION_REQUEST, payload: {} }),
    dispatch({ type: EDIT_LOCATION_SUCCESS, payload: {} }),
    dispatch({ type: EDIT_LOCATION_FAILED, payload: {} }),
    dispatch({ type: EDIT_LOCATION_TYPE_REQUEST, payload: {} }),
    dispatch({ type: EDIT_LOCATION_TYPE_SUCCESS, payload: {} }),
    dispatch({ type: EDIT_LOCATION_TYPE_FAILED, payload: {} }),
  ]);
};
