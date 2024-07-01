import axios from "../../axiosConfig.js";
import axios3 from "../../axiosConfig3.js";
import {  toast } from "react-toastify";

import {
  ADD_ALL_SITES,
  ALL_SITES,
  FETCH_SITE_DEFAULT_FAIL,
  FETCH_SITE_DEFAULT_START,
  FETCH_SITE_DEFAULT_SUCCESS,
  GET_ALL_CREATEDBY_OF_SITETYPE_ERROR,
  GET_ALL_CREATEDBY_OF_SITETYPE_START,
  GET_ALL_CREATEDBY_OF_SITETYPE_SUCCESS,
  GET_ALL_CREATEDBY_OF_SITE_ERROR,
  GET_ALL_CREATEDBY_OF_SITE_START,
  GET_ALL_CREATEDBY_OF_SITE_SUCCESS,
  GET_ALL_SITE_DETAIL,
  GET_ALL_SITE_TYPE_BY_CUSTOMER,
  GET_ALL_SITE_TYPE_DETAIL,
  GET_SINGLE_SITE_DETAIL,
  GET_SITE_DETAILS,
  REMOVE_ALL_SITES,
  SUCCESS_ADD_SITE,
  SUCCESS_DELETE_SELECTED_SITE_TYPE,
  SUCCESS_DELETE_SITE,
  UPDATE_ALL_ZONES,
  UPDATE_SINGLE_SITE_DETAIL,
  UPDATE_SINGLE_SITE_DETAIL_ERROR,
  UPDATE_SINGLE_SITE_DETAIL_REQUEST,
} from "./types.js";

export const handleDownloadCsv = async (setExporting) => {
  try {
    if(setExporting){
      setExporting(true)
    }
    const {data} = await axios.post(`site_area/exportAllSitesCsv/`);
   
    const response = await axios.get(`site_area/download_file/${data?.file_name}`);
    

    // Create a blob from the CSV data
    const blob = new Blob([response?.data], { type: 'text/csv' });

    // Create a temporary URL to the blob
    const url = window.URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'all_sites.csv');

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

export const getSiteTypesListByCustomer =
  (customerIds = []) =>
    (dispatch) => {
      axios
        .get(`/site_area/allSiteTypeByCustomer/${customerIds.join(",")}/`)
        .then((response) => {
          return dispatch({ type: GET_ALL_SITE_TYPE_BY_CUSTOMER, payload: response.data });
        })
        .catch((error) => ({
          type: GET_ALL_SITE_TYPE_BY_CUSTOMER,
          payload: error.response,
        }));
    };


// Get zone types
export const getSiteTypesList =
  (page, page_size, queryString = "", searchString = "",listType='all') =>
    (dispatch) => {
      const pageNo = (page - 1) * page_size;

      axios
        .get(
          "/site_area/allSiteTypes/?" +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (listType ? `&listType=${listType}` : ``) +

          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
        )
        .then((response) => dispatch(getAllSiteTypes(response.data)));
    };

export const getAllSiteTypes = (allZoneTypes) => {
  return { type: GET_ALL_SITE_TYPE_DETAIL, payload: allZoneTypes };
};

// Get zones
export const getSiteList =
  (page, page_size, queryString = "", searchString = "", filterData,listType='all') =>
    (dispatch) => {
      console.log("filterData", filterData)
      const pageNo = (page - 1) * page_size;
      let baseurl =
        `/site_area/allSites/?` +
        (searchString ? `&q=${searchString}` : ``) +
        (listType ? `&listType=${listType}` : ``) +
        (filterData?.siteIds && filterData?.siteIds?.length > 0 ? `site_id=${filterData?.siteIds}&` : ``) +
        (filterData?.city && filterData?.city?.length > 0 ? `&city_id=${filterData?.city}` : ``) +
        (filterData?.zone && filterData?.zone?.length > 0 ? `&zone_id=${filterData?.zone}` : ``) +
        (filterData?.region && filterData?.region?.length > 0 ? `&region_id=${filterData?.region}` : ``) +
        (filterData?.site_type && filterData?.site_type?.length > 0 ? `&type=${filterData?.site_type}` : ``) +
        (filterData?.customer_id && filterData?.customer_id?.length > 0 ? `&customer=${filterData?.customer_id}` : ``) +
        (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);
      axios.get(baseurl).then((response) => dispatch(getAllSites(response.data)));
    };

export const getSiteLinked = ({zoneIds,regionIds,cityIds, customerIds}) => (dispatch,getState) => {
  const {AuthData} = getState().authReducer

  axios
    .get(`/site_area/allSiteByPlaces/`, {
      params: {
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
        dispatch(getSiteDetailsResponse(response.data));
      }
    })
    .catch((e) => {});
};

export const getSiteDetailsResponse = (city) => {
  return { type: GET_SITE_DETAILS, payload: city };
};

export const getAllSitesWithLimitedData = (page, page_size, queryString = "", searchString = "", filterData) => (dispatch) => {
  const pageNo = (page - 1) * page_size;
  let baseurl =
    `/site_area/allSitesLimited/?` +
    (searchString ? `&q=${searchString}` : ``) +
    (filterData?.siteIds && filterData?.siteIds?.length > 0 ? `site_id=${filterData?.siteIds}&` : ``) +
    (filterData?.city && filterData?.city?.length > 0 ? `&city_id=${filterData?.city}` : ``) +
    (filterData?.zone && filterData?.zone?.length > 0 ? `&zone_id=${filterData?.zone}` : ``) +
    (filterData?.region && filterData?.region?.length > 0 ? `&region_id=${filterData?.region}` : ``) +
    (filterData?.site_type && filterData?.site_type?.length > 0 ? `&type=${filterData?.site_type}` : ``) +
    (filterData?.customer_id && filterData?.customer_id?.length > 0 ? `&customer=${filterData?.customer_id}` : ``) +
    (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);
  axios.get(baseurl).then((response) => {
    return dispatch({ type: ALL_SITES, payload: response?.data?.results });
  });
};

export const allSiteByCustomer =
  (customerIds = []) =>
    (dispatch) => {
      let baseurl = `/site_area/allSiteByCustomer/${customerIds.join(",")}/`;
      axios.get(baseurl).then((response) => dispatch(getAllSites(response.data)));
    };

export const getAllSites = (allZones) => {
  return { type: GET_ALL_SITE_DETAIL, payload: allZones };
};

// save zone
export const saveSite = (data) => (dispatch) =>
  axios
    .post("/site_area/addSite/", data)
    .then((response) => {
      if (response?.status === 201) {
        dispatch({ type: ADD_ALL_SITES, payload: response });
      }
      dispatch(getSiteCreatedSuccess(response));
    })
    .catch((error) => dispatch(getSiteCreatedSuccess(error.response)));

export const getSiteCreatedSuccess = (AddedSite) => {
  return { type: SUCCESS_ADD_SITE, payload: AddedSite };
};

// delete zone
export const deleteSingleSite = (id, cb) => (dispatch) =>
  axios.delete("/site_area/deleteSingleSite/" + id).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_SITES, payload: id });
      if (cb) {
        cb()
      }
    }
    dispatch(getSitedeletedSuccess(response.status));
  });
export const deleteSelectedSite = (ids, cb) => (dispatch) =>
  axios.delete("/site_area/deleteSelectedSite/" + ids).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_SITES, payload: ids });
      if (cb) {
        cb()
      }
    }
    dispatch(getSitedeletedSuccess(response.status));
  });

export const getSitedeletedSuccess = (AddedZone) => {
  return { type: SUCCESS_DELETE_SITE, payload: AddedZone };
};

// get single zone details
export const getSingleSite = (id) => (dispatch) =>
  axios
    .get(`site_area/accessSingleSite/${id}/`)
    .then((response) => dispatch(getSingleSiteResponse(response.data)));

export const getSingleSiteResponse = (singleZone) => {
  return { type: GET_SINGLE_SITE_DETAIL, payload: singleZone };
};

// update single zone details
const updateSingleSiteRequest = () => ({
  type: UPDATE_SINGLE_SITE_DETAIL_REQUEST,
});

const updateSingleSiteError = (error) => ({
  type: UPDATE_SINGLE_SITE_DETAIL_ERROR,
  updateSingleSiteError: error,
});

export const updateSingleSite = (id, data) => (dispatch) => {
  dispatch(updateSingleSiteRequest());
  axios
    .put(`site_area/updateSingleSite/${id}/`, data)
    .then((response) => {
      if (response.status === 200) {
        let updatedData = data;
        updatedData["id"] = id;
        dispatch({ type: UPDATE_ALL_ZONES, payload: updatedData });
        dispatch(getUpdateSingleSiteResponse(response));
      } else {
        dispatch(updateSingleSiteError(response));
      }
    })
    .catch((error) => dispatch(updateSingleSiteError(error.response)));
};

export const getUpdateSingleSiteResponse = (updateSingleZone) => {
  return { type: UPDATE_SINGLE_SITE_DETAIL, payload: updateSingleZone };
};

// delete all zone types
export const deleteSelectedSiteType = (id) => (dispatch) =>
id &&  axios
    .delete(`site_area/deleteSelectedSiteType/${id}/`)
    .then((response) => dispatch(getDeleteSiteTypeResponse(response.status)));

export const getDeleteSiteTypeResponse = (updateSingleZone) => {
  return { type: SUCCESS_DELETE_SELECTED_SITE_TYPE, payload: updateSingleZone };
};

// GET ALL CREATED BY OF ZONE
const getAllCreatedByOfSiteStart = () => ({
  type: GET_ALL_CREATEDBY_OF_SITE_START,
});

const getAllCreatedByOfSiteError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_SITE_ERROR,
  allCreatedByOfSiteError: error,
});

const getAllCreatedByOfSiteSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_SITE_SUCCESS,
  createdByOfSiteList: response,
});

export const getAllCreatedBySite = () => (dispatch) => {
  dispatch(getAllCreatedByOfSiteStart());
  axios
    .get(`site_area/allSites/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfSiteSuccess(response?.data));
      } else dispatch(getAllCreatedByOfSiteError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfSiteError(error.response));
    });
};

// GET ALL CREATED BY OF ZONE TYPE
const getAllCreatedByOfSiteTypeStart = () => ({
  type: GET_ALL_CREATEDBY_OF_SITETYPE_START,
});

const getAllCreatedByOfSiteTypeError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_SITETYPE_ERROR,
  allCreatedByOfGroupTypeError: error,
});

const getAllCreatedByOfSiteTypeSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_SITETYPE_SUCCESS,
  createdByOfZoneTypeList: response,
});

export const getAllCreatedBySiteType = () => (dispatch) => {
  dispatch(getAllCreatedByOfSiteTypeStart());
  axios
    .get(`site_area/allUserOfSiteType/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfSiteTypeSuccess(response?.data));
      } else dispatch(getAllCreatedByOfSiteTypeError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfSiteTypeError(error.response));
    });
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: SUCCESS_ADD_SITE, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_SITE, payload: {} }),
    dispatch({ type: UPDATE_SINGLE_SITE_DETAIL, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_SELECTED_SITE_TYPE, payload: {} }),
  ]);
};

export const fetchSiteDefaultStart = () => {
  return {
    type: FETCH_SITE_DEFAULT_START,
  };
};
export const fetchSiteDefault = () => async (dispatch, getState) => {
  dispatch(fetchSiteDefaultStart());
  dispatch(getSiteList());
  const authState = getState().authReducer;

  try {
    const userDetails = authState?.AuthData?.userDetails;

    const allSiteResponse = await axios3.get(`site_area/allSitesByUser/${authState?.AuthData?.user_id}/`);

    let siteIdOptions = [];

    if (allSiteResponse?.data) {
      console.log('sitesite', allSiteResponse?.data);
      siteIdOptions = allSiteResponse?.data?.results?.map((el) => ({
        id: el.id,
        name: el.id,
      }));

      const payload = {
        siteIdOptions: siteIdOptions,
      };
      dispatch(fetchDefaultSiteSuccess(payload));
    }
  } catch (error) {
    dispatch(fetchDefaultSiteFail());
  }
};

export const fetchDefaultSiteSuccess = (data) => {
  return {
    type: FETCH_SITE_DEFAULT_SUCCESS,
    payload: data,
  };
};
export const fetchDefaultSiteFail = () => {
  return {
    type: FETCH_SITE_DEFAULT_FAIL,
  };
};
