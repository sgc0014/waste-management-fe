import axios from "../../axiosConfig.js";
import {
  ADD_ALL_REGION,
  ALL_REGION,
  GET_ALL_CREATEDBY_OF_REGIONTYPE_ERROR,
  GET_ALL_CREATEDBY_OF_REGIONTYPE_START,
  GET_ALL_CREATEDBY_OF_REGIONTYPE_SUCCESS,
  GET_ALL_CREATEDBY_OF_REGION_ERROR,
  GET_ALL_CREATEDBY_OF_REGION_START,
  GET_ALL_CREATEDBY_OF_REGION_SUCCESS,
  GET_ALL_REGION_DETAIL,
  GET_ALL_REGION_TYPE_BY_CUSTOMER,
  GET_ALL_REGION_TYPE_DETAIL,
  GET_SINGLE_REGION_DETAIL,
  REMOVE_ALL_REGION,
  SUCCESS_ADD_REGION,
  SUCCESS_DELETE_SELECTED_REGION_TYPE,
  SUCCESS_DELETE_REGION,
  UPDATE_ALL_ZONES,
  UPDATE_SINGLE_REGION_DETAIL,
  UPDATE_SINGLE_REGION_DETAIL_ERROR,
  UPDATE_SINGLE_REGION_DETAIL_REQUEST,
  GET_REGION_DETAILS,
} from "./types.js";
import { toast } from "react-toastify";

export const handleDownloadCsv = async (setExporting) => {
  try {
    if (setExporting) {
      setExporting(true);
    }
    const {data} = await axios.post(`region/exportAllRegionsCsv/
    `);
    const response = await axios.get(`/region/download_file/${data?.file_name}
    `);

    // const csvData = await response.text();

    // Create a blob from the CSV data
    const blob = new Blob([response?.data], { type: "text/csv" });

    // Create a temporary URL to the blob
    const url = window.URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "all_regions.csv");

    // Simulate a click on the link to initiate the download
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    if (setExporting) {
      setExporting(false);
    }
    toast.success("File downloaded");
  } catch (error) {
    console.error("Error downloading CSV:", error);
    toast.error("Something went wrong.");
    if (setExporting) {
      setExporting(false);
    }
  }
};

export const getRegionTypesListByCustomer =
  (customerIds = []) =>
  (dispatch) => {
    axios
      .get(`/region/allRegionTypeByCustomer/${customerIds.join(",")}/`)
      .then((response) =>
        dispatch({
          type: GET_ALL_REGION_TYPE_BY_CUSTOMER,
          payload: response.data,
        })
      )
      .catch((error) => ({
        type: GET_ALL_REGION_TYPE_BY_CUSTOMER,
        payload: error.response,
      }));
  };

// Get zone types
export const getRegionTypesList =
  (page, page_size, queryString = "", searchString = "",listType='all') =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    axios
      .get(
        "/region/allRegionTypes/?" +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (listType ? `&listType=${listType}` : ``) +
          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
      )
      .then((response) => dispatch(getAllRegionTypes(response.data)));
  };

export const getAllRegionTypes = (allZoneTypes) => {
  return { type: GET_ALL_REGION_TYPE_DETAIL, payload: allZoneTypes };
};

// Get zones
export const getRegionList =
  (page, page_size, queryString = "", searchString = "", filterData,listType) =>
  (dispatch) => {
    console.log("filterData", filterData);

    const pageNo = (page - 1) * page_size;
    let baseurl =
      `/region/allRegions/?` +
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
      .then((response) => dispatch(getAllRegion(response.data)));
  };

export const getRegionLinked = ({zoneId,siteIds,cityIds, customerIds}) => (dispatch,getState) => {
  const {AuthData} = getState().authReducer

  axios
    .get(`/region/allRegionByPlaces/`, {
      params: {
        zone_id: zoneId ? zoneId.join(","):null,
        site_id: siteIds ? siteIds.join(","):null,
        city_id: cityIds && !!cityIds.length ? cityIds.join(","):null,
        customer_id:
          customerIds && !!customerIds.length
            ? customerIds.join(",")
            :AuthData?.userDetails?.customer_id? AuthData?.userDetails?.customer_id : undefined,
      },
    })
    .then((response) => {
      if (response.status === 200) {
        dispatch(getRegionDetailsResponse(response.data));
      }
    })
    .catch((e) => {});
};
export const getRegionDetailsResponse = (city) => {
  return { type: GET_REGION_DETAILS, payload: city };
};

export const getAllRegionWithLimitedData = (page, page_size, queryString = "", searchString = "",filterData) =>
 (dispatch) => {
  const pageNo = (page - 1) * page_size;
  let baseurl =
    `/region/allRegionsLimited/?` +
    (searchString ? `&q=${searchString}` : ``) +
    (filterData?.siteIds && filterData?.siteIds?.length > 0 ? `site_id=${filterData?.siteIds}&` : ``) +
    (filterData?.city && filterData?.city?.length > 0 ? `&city_id=${filterData?.city}` : ``) +
    (filterData?.zone && filterData?.zone?.length > 0 ? `&zone_id=${filterData?.zone}` : ``) +
    (filterData?.region && filterData?.region?.length > 0 ? `&region_id=${filterData?.region}` : ``) +
    (filterData?.site_type && filterData?.site_type?.length > 0 ? `&type=${filterData?.site_type}` : ``) +
    (filterData?.customer_id && filterData?.customer_id?.length > 0 ? `&customer=${filterData?.customer_id}` : ``) +
    (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``);

  axios.get(baseurl).then((response) => {
    return dispatch({ type: ALL_REGION, payload: response?.data?.results });
  });
};

export const allRegionByCustomer =
  (customerIds = []) =>
  (dispatch) => {
    let baseurl = `/region/allRegionByCustomer/${customerIds.join(",")}/`;
    axios
      .get(baseurl)
      .then((response) => dispatch(getAllRegion(response.data)));
  };

export const getAllRegion = (allZones) => {
  return { type: GET_ALL_REGION_DETAIL, payload: allZones };
};

// save zone
export const saveRegion = (data) => (dispatch) =>
  axios
    .post("/region/addRegion/", data)
    .then((response) => {
      if (response?.status === 201) {
        dispatch({ type: ADD_ALL_REGION, payload: response });
      }
      dispatch(getSiteCreatedSuccess(response));
    })
    .catch((error) => dispatch(getSiteCreatedSuccess(error.response)));

export const getSiteCreatedSuccess = (AddedSite) => {
  return { type: SUCCESS_ADD_REGION, payload: AddedSite };
};

// delete zone
export const deleteSingleRegion = (id, cb) => (dispatch) =>
  axios.delete("/region/deleteSingleRegion/" + id).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_REGION, payload: id });
      if (cb) {
        cb();
      }
    }
    dispatch(getSitedeletedSuccess(response.status));
  });
export const deleteSelectedRegion = (ids, cb) => (dispatch) =>
  axios.delete("/region/deleteSelectedRegion/" + ids).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_REGION, payload: ids });
      if (cb) {
        cb();
      }
    }
    dispatch(getSitedeletedSuccess(response.status));
  });

export const getSitedeletedSuccess = (AddedZone) => {
  return { type: SUCCESS_DELETE_REGION, payload: AddedZone };
};

// get single zone details
export const getSingleRegion = (id) => (dispatch) =>
  axios
    .get(`region/accessSingleRegion/${id}/`)
    .then((response) => dispatch(getSingleSiteResponse(response.data)));

export const getSingleSiteResponse = (singleZone) => {
  return { type: GET_SINGLE_REGION_DETAIL, payload: singleZone };
};

// update single zone details
const updateSingleRegionRequest = () => ({
  type: UPDATE_SINGLE_REGION_DETAIL_REQUEST,
});

const updateSingleSiteError = (error) => ({
  type: UPDATE_SINGLE_REGION_DETAIL_ERROR,
  updateSingleSiteError: error,
});

export const updateSingleRegion = (id, data) => (dispatch) => {
  dispatch(updateSingleRegionRequest());
  axios
    .put(`region/updateSingleRegion/${id}/`, data)
    .then((response) => {
      if (response.status === 200) {
        let updatedData = data;
        updatedData["id"] = id;
        dispatch({ type: UPDATE_ALL_ZONES, payload: updatedData });
        dispatch(getUpdateSingleSiteResponse(response));
        dispatch(getSingleSiteResponse(response?.data));
      } else {
        dispatch(updateSingleSiteError(response));
      }
    })
    .catch((error) => dispatch(updateSingleSiteError(error.response)));
};

export const getUpdateSingleSiteResponse = (updateSingleZone) => {
  return { type: UPDATE_SINGLE_REGION_DETAIL, payload: updateSingleZone };
};

// delete all zone types
export const deleteSelectedRegionType = (id, cb) => (dispatch) =>
id && axios.delete(`region/deleteSelectedRegionType/${id}/`).then((response) => {
    dispatch(getDeleteRegionTypeResponse(response.status));
  });

export const getDeleteRegionTypeResponse = (updateSingleZone) => {
  return {
    type: SUCCESS_DELETE_SELECTED_REGION_TYPE,
    payload: updateSingleZone,
  };
};

// GET ALL CREATED BY OF ZONE
const getAllCreatedByOfSiteStart = () => ({
  type: GET_ALL_CREATEDBY_OF_REGION_START,
});

const getAllCreatedByOfSiteError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_REGION_ERROR,
  allCreatedByOfSiteError: error,
});

const getAllCreatedByOfSiteSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_REGION_SUCCESS,
  createdByOfSiteList: response,
});

export const getAllCreatedBySite = () => (dispatch) => {
  dispatch(getAllCreatedByOfSiteStart());
  axios
    .get(`region/allRegions/`)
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
const getAllCreatedByOfRegionTypeStart = () => ({
  type: GET_ALL_CREATEDBY_OF_REGIONTYPE_START,
});

const getAllCreatedByOfRegionTypeError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_REGIONTYPE_ERROR,
  allCreatedByOfGroupTypeError: error,
});

const getAllCreatedByOfRegionTypeSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_REGIONTYPE_SUCCESS,
  createdByOfZoneTypeList: response,
});

export const getAllCreatedByRegionType = () => (dispatch) => {
  dispatch(getAllCreatedByOfRegionTypeStart());
  axios
    .get(`region/allUserOfRegionsType/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfRegionTypeSuccess(response?.data));
      } else dispatch(getAllCreatedByOfRegionTypeError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfRegionTypeError(error.response));
    });
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: SUCCESS_ADD_REGION, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_REGION, payload: {} }),
    dispatch({ type: UPDATE_SINGLE_REGION_DETAIL, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_SELECTED_REGION_TYPE, payload: {} }),
  ]);
};
