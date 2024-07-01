import axios from "../../axiosConfig.js";
import {
  GET_ALL_ZONE_TYPE_DETAIL,
  GET_ALL_ZONE_DETAIL,
  SUCCESS_ADD_ZONE,
  SUCCESS_DELETE_ZONE,
  GET_SINGLE_ZONE_DETAIL,
  UPDATE_SINGLE_ZONE_DETAIL,
  SUCCESS_DELETE_SELECTED_ZONE_TYPE,
  SUCCESS_DELETE_SELECTED_ZONE_GROUP,
  GET_ALL_ZONE_GROUP_DETAIL,
  SUCCESS_ADD_ZONE_GROUP,
  GET_SINGLE_ZONE_GROUP_DETAIL,
  SUCCESS_UPDATE_ZONE_GROUP,
  SUCCESS_DELETE_SINGLE_ZONE_GROUP,
  UPDATE_SINGLE_ZONE_DETAIL_REQUEST,
  UPDATE_SINGLE_ZONE_DETAIL_ERROR,
  GET_ALL_CREATEDBY_OF_ZONETYPE_SUCCESS,
  GET_ALL_CREATEDBY_OF_ZONETYPE_ERROR,
  GET_ALL_CREATEDBY_OF_ZONETYPE_START,
  GET_ALL_CREATEDBY_OF_ZONEGROUP_START,
  GET_ALL_CREATEDBY_OF_ZONEGROUP_ERROR,
  GET_ALL_CREATEDBY_OF_ZONEGROUP_SUCCESS,
  GET_ALL_CREATEDBY_OF_ZONE_START,
  GET_ALL_CREATEDBY_OF_ZONE_ERROR,
  GET_ALL_CREATEDBY_OF_ZONE_SUCCESS,
  GET_ALL_ZONE_TYPE_BY_CUSTOMER,
  ALL_ZONES,
  ADD_ALL_ZONES,
  REMOVE_ALL_ZONES,
  UPDATE_ALL_ZONES,
  GET_LINKED_ZONE,
  GET_LINKED_ZONE_FAIL,
} from "./types.js";

export const getZoneTypesListByCustomer =
  (customerIds = []) =>
  (dispatch) => {
    axios
      .get(`/zone/allZoneTypeByCustomer/${customerIds.join(",")}/`)
      .then((response) => {
        return dispatch({
          type: GET_ALL_ZONE_TYPE_BY_CUSTOMER,
          payload: response.data,
        });
      })
      .catch((error) => ({
        type: GET_ALL_ZONE_TYPE_BY_CUSTOMER,
        payload: error.response,
      }));
  };

// Get zone types
export const getZoneTypesList =
  (page, page_size, queryString = "", searchString = "",listType='all') =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    axios
      .get(
        "/zone/allZoneTypes/?" +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (listType ? `&listType=${listType}` : ``) +
          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
      )
      .then((response) => dispatch(getAllZoneTypes(response.data)));
  };

export const getAllZoneTypes = (allZoneTypes) => {
  return { type: GET_ALL_ZONE_TYPE_DETAIL, payload: allZoneTypes };
};

// Get zones
export const getZoneList =
  (page, page_size, queryString = "", searchString = "",filterData,listType='all') =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    let baseurl =
      `/zone/allZones/?` +
      queryString +
      (searchString ? `&q=${searchString}` : ``) +
      (listType ? `&listType=${listType}` : ``) +
      (filterData?.siteIds && filterData?.siteIds?.length > 0 ? `site_id=${filterData?.siteIds}&` : ``) +
      (filterData?.city && filterData?.city?.length > 0 ? `&city_id=${filterData?.city}` : ``) +
      (filterData?.zone && filterData?.zone?.length > 0 ? `&zone_id=${filterData?.zone}` : ``) +
      (filterData?.region && filterData?.region?.length > 0 ? `&region_id=${filterData?.region}` : ``) +
      (filterData?.site_type && filterData?.site_type?.length > 0 ? `&type=${filterData?.site_type}` : ``) +
      (filterData?.customer_id && filterData?.customer_id?.length > 0 ? `&customer=${filterData?.customer_id}` : ``) +
     
      (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);
    axios.get(baseurl).then((response) => dispatch(getAllZones(response.data)));
  };

export const getAllZonesWithLimitedData = (page, page_size, queryString = "", searchString = "",filterData) => (dispatch) => {
  const pageNo = (page - 1) * page_size;
  let baseurl =
    `/zone/allZonesLimited/?` +
    queryString +
    (searchString ? `&q=${searchString}` : ``) +
    (filterData?.siteIds && filterData?.siteIds?.length > 0 ? `site_id=${filterData?.siteIds}&` : ``) +
    (filterData?.city && filterData?.city?.length > 0 ? `&city_id=${filterData?.city}` : ``) +
    (filterData?.zone && filterData?.zone?.length > 0 ? `&zone_id=${filterData?.zone}` : ``) +
    (filterData?.region && filterData?.region?.length > 0 ? `&region_id=${filterData?.region}` : ``) +
    (filterData?.site_type && filterData?.site_type?.length > 0 ? `&type=${filterData?.site_type}` : ``) +
    (filterData?.customer_id && filterData?.customer_id?.length > 0 ? `&customer=${filterData?.customer_id}` : ``) +
   
    (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);
  axios.get(baseurl).then((response) => {
    return dispatch({ type: ALL_ZONES, payload: response?.data?.results });
  });
};

export const allZoneByCustomer =
  (customerIds = []) =>
  (dispatch) => {
    let baseurl = `/zone/allZoneByCustomer/${customerIds.join(",")}/`;
    axios.get(baseurl).then((response) => dispatch(getAllZones(response.data)));
  };

export const getAllZones = (allZones) => {
  return { type: GET_ALL_ZONE_DETAIL, payload: allZones };
};

// save zone
export const saveZone = (data) => (dispatch) =>
  axios
    .post("/zone/addZone/", data)
    .then((response) => {
      if (response?.status === 201) {
        dispatch({ type: ADD_ALL_ZONES, payload: response });
      }
      dispatch(getZoneCreatedSuccess(response));
    })
    .catch((error) => dispatch(getZoneCreatedSuccess(error.response)));

export const getZoneCreatedSuccess = (AddedZone) => {
  return { type: SUCCESS_ADD_ZONE, payload: AddedZone };
};

// delete zone
export const deleteZone = (id) => (dispatch) =>
  axios.delete("/zone/deleteSingleZone/" + id).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_ZONES, payload: id });
    }
    dispatch(getZonedeletedSuccess(response.status));
  });
export const deleteSelectedZone = (ids) => (dispatch) =>
  axios.delete("/zone/deleteSelectedZone/" + ids).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_ZONES, payload: ids });
    }
    dispatch(getZonedeletedSuccess(response.status));
  });

export const getZonedeletedSuccess = (AddedZone) => {
  return { type: SUCCESS_DELETE_ZONE, payload: AddedZone };
};

// get single zone details
export const getSingleZone = (id) => (dispatch) =>
  axios
    .get(`zone/accessSingleZone/${id}/`)
    .then((response) => dispatch(getSingleZoneResponse(response.data)));

export const getLinkedZone = ({cityIds,siteIds,regionIds, customerIds}) => (dispatch,getState) =>
 {
  const {AuthData} = getState().authReducer
  
   axios
    .get(`zone/allZoneByPlaces/`, {
      params: {
        city_id: cityIds && !!cityIds.length ? cityIds.join(","):null,
        site_id: siteIds ? siteIds.join(","):null,
        region_id: regionIds ? regionIds.join(","):null,
        customer_id: customerIds && !!customerIds.length ? customerIds.join(",") :
         AuthData?.userDetails?.customer_id? AuthData?.userDetails?.customer_id: undefined,

      },
    })
    .then((response) => dispatch(getLinkedZoneSuccess(response.data)))
    .catch((e) => {
      dispatch(getLinkedZoneFail(e.response));
    });
    ;}
  

export const getLinkedZoneFail = (singleZone) => {
  return { type: GET_LINKED_ZONE_FAIL, payload: singleZone };
};
export const getLinkedZoneSuccess = (singleZone) => {
  return { type: GET_LINKED_ZONE, payload: singleZone };
};
export const getSingleZoneResponse = (singleZone) => {
  return { type: GET_SINGLE_ZONE_DETAIL, payload: singleZone };
};

// update single zone details
const updateSingleZoneRequest = () => ({
  type: UPDATE_SINGLE_ZONE_DETAIL_REQUEST,
});

const updateSingleZoneError = (error) => ({
  type: UPDATE_SINGLE_ZONE_DETAIL_ERROR,
  updateSingleZoneError: error,
});

export const updateSingleZone = (id, data) => (dispatch) => {
  dispatch(updateSingleZoneRequest());
  axios
    .put(`zone/updateSingleZone/${id}/`, data)
    .then((response) => {
      if (response.status === 200) {
        let updatedData = data;
        updatedData["id"] = id;
        dispatch({ type: UPDATE_ALL_ZONES, payload: updatedData });
        dispatch(getUpdateSingleZoneResponse(response.status));
      } else {
        dispatch(updateSingleZoneError(response));
      }
    })
    .catch((error) => dispatch(updateSingleZoneError(error.response)));
};

export const getUpdateSingleZoneResponse = (updateSingleZone) => {
  return { type: UPDATE_SINGLE_ZONE_DETAIL, payload: updateSingleZone };
};

// delete all zone types
export const deleteSelectedZoneType = (id) => (dispatch) =>
  axios
    .delete(`zone/deleteSelectedZoneType/${id}/`)
    .then((response) => dispatch(getDeleteZoneTypeResponse(response.status)));

export const getDeleteZoneTypeResponse = (updateSingleZone) => {
  return { type: SUCCESS_DELETE_SELECTED_ZONE_TYPE, payload: updateSingleZone };
};

// delete all zone groups
export const deleteSelectedZoneGroup = (id) => (dispatch) =>
  axios
    .delete(`zone/deleteSelectedZoneGroup/${id}/`)
    .then((response) => dispatch(getDeleteZoneGroupResponse(response.status)));

export const getDeleteZoneGroupResponse = (updateSingleZone) => {
  return {
    type: SUCCESS_DELETE_SELECTED_ZONE_GROUP,
    payload: updateSingleZone,
  };
};

// get zone gorup list
export const getZoneGroupList =
  (page, page_size, queryString = "", searchString = "") =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    axios
      .get(
        "/zone/allZoneGroups/?" +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
      )
      .then((response) => dispatch(getAllZoneGroups(response.data)));
  };

export const getAllZoneGroups = (allZoneGroups) => {
  return { type: GET_ALL_ZONE_GROUP_DETAIL, payload: allZoneGroups };
};

// save zone group
export const saveZoneGroup = (data) => (dispatch) =>
  axios
    .post("/zone/addZoneGroup/", data)
    .then((response) => dispatch(getZoneGroupCreatedSuccess(response)))
    .catch((error) => dispatch(getZoneGroupCreatedSuccess(error.response)));

export const getZoneGroupCreatedSuccess = (AddedZoneGroup) => {
  return { type: SUCCESS_ADD_ZONE_GROUP, payload: AddedZoneGroup };
};

// update zone group
export const updateZoneGroup = (data, id) => (dispatch) =>
  axios
    .put(`/zone/updateSingleZoneGroup/${id}/`, data)
    .then((response) => dispatch(getZoneGroupUpdatedSuccess(response.status)));

export const getZoneGroupUpdatedSuccess = (UpdatedZoneGroup) => {
  return { type: SUCCESS_UPDATE_ZONE_GROUP, payload: UpdatedZoneGroup };
};

// get zone gorup list
export const getSingleZoneGroup = (id) => (dispatch) =>
  axios
    .get(`/zone/accessSingleZoneGroup/${id}/`)
    .then((response) => dispatch(getSingleZoneGroupReponse(response.data)));

export const getSingleZoneGroupReponse = (SingleZoneGroups) => {
  return { type: GET_SINGLE_ZONE_GROUP_DETAIL, payload: SingleZoneGroups };
};

// delete single zone groups
export const deleteSingleZoneGroup = (id) => (dispatch) =>
  axios
    .delete(`zone/deleteSingleZoneGroup/${id}/`)
    .then((response) =>
      dispatch(getDeleteSingleZoneGroupResponse(response.status))
    );

export const getDeleteSingleZoneGroupResponse = (updateSingleZone) => {
  return {
    type: SUCCESS_DELETE_SINGLE_ZONE_GROUP,
    payload: updateSingleZone,
  };
};

// GET ALL CREATED BY OF ZONE
const getAllCreatedByOfZoneStart = () => ({
  type: GET_ALL_CREATEDBY_OF_ZONE_START,
});

const getAllCreatedByOfZoneError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_ZONE_ERROR,
  allCreatedByOfZoneError: error,
});

const getAllCreatedByOfZoneSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_ZONE_SUCCESS,
  createdByOfZoneList: response,
});

export const getAllCreatedByZone = () => (dispatch) => {
  dispatch(getAllCreatedByOfZoneStart());
  axios
    .get(`zone/allUserOfZone/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfZoneSuccess(response?.data));
      } else dispatch(getAllCreatedByOfZoneError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfZoneError(error.response));
    });
};

// GET ALL CREATED BY OF ZONE TYPE
const getAllCreatedByOfZoneTypeStart = () => ({
  type: GET_ALL_CREATEDBY_OF_ZONETYPE_START,
});

const getAllCreatedByOfZoneTypeError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_ZONETYPE_ERROR,
  allCreatedByOfGroupTypeError: error,
});

const getAllCreatedByOfZoneTypeSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_ZONETYPE_SUCCESS,
  createdByOfZoneTypeList: response,
});

export const getAllCreatedByZoneType = () => (dispatch) => {
  dispatch(getAllCreatedByOfZoneTypeStart());
  axios
    .get(`zone/allUserOfZoneType/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfZoneTypeSuccess(response?.data));
      } else dispatch(getAllCreatedByOfZoneTypeError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfZoneTypeError(error.response));
    });
};

// GET ALL CREATED BY OF ZONE GROUP
const getAllCreatedByOfZoneGroupStart = () => ({
  type: GET_ALL_CREATEDBY_OF_ZONEGROUP_START,
});

const getAllCreatedByOfZoneGroupError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_ZONEGROUP_ERROR,
  allCreatedByOfZoneGroupError: error,
});

const getAllCreatedByOfZoneGroupSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_ZONEGROUP_SUCCESS,
  createdByOfZoneGroupList: response,
});

export const getAllCreatedByZoneGroup = () => (dispatch) => {
  dispatch(getAllCreatedByOfZoneGroupStart());
  axios
    .get(`zone/allUserOfZoneGroup/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfZoneGroupSuccess(response?.data));
      } else dispatch(getAllCreatedByOfZoneGroupError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfZoneGroupError(error.response));
    });
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: SUCCESS_ADD_ZONE, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_ZONE, payload: {} }),
    dispatch({ type: UPDATE_SINGLE_ZONE_DETAIL, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_SELECTED_ZONE_TYPE, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_SELECTED_ZONE_GROUP, payload: {} }),
    dispatch({ type: GET_ALL_ZONE_GROUP_DETAIL, payload: {} }),
    dispatch({ type: SUCCESS_ADD_ZONE_GROUP, payload: {} }),
    dispatch({ type: SUCCESS_UPDATE_ZONE_GROUP, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_SINGLE_ZONE_GROUP, payload: {} }),
  ]);
};
