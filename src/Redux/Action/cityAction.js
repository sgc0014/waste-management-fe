import axios from "../../axiosConfig.js";
import {
  GET_ALL_CITIES,
  GET_ADDED_CITIES_RESPONSE,
  GET_DELETED_CITY_RESPONSE,
  GET_CITY_DETAILS,
  GET_CITY_CONTACTS,
  GET_CITY_VEHICLE,
  POST_ADD_CITY_CONTACT,
  PUT_UPDATE_CITY_CONTACT,
  DELETE_CITY_CONTACT,
  ADD_CUSTOMER_TO_CITY_REQUEST,
  ADD_CUSTOMER_TO_CITY_ERROR,
  ADD_CUSTOMER_TO_CITY_SUCCESS,
  ADD_VEHICLE_TO_CITY_REQUEST,
  ADD_VEHICLE_TO_CITY_SUCCESS,
  ADD_VEHICLE_TO_CITY_ERROR,
  GET_UPDATED_CITY_DETAILS,
  GET_CITY_DETAILS_REQUEST,
  GET_CITY_DETAILS_ERROR,
  GET_UPDATED_CITY_DETAILS_REQUEST,
  GET_UPDATED_CITY_DETAILS_ERROR,
  GET_ALL_CITIES_REQUEST,
  GET_ALL_CREATEDBY_OF_CITY_START,
  GET_ALL_CREATEDBY_OF_CITY_ERROR,
  GET_ALL_CREATEDBY_OF_CITY_SUCCESS,
  POST_ADD_CITY_CONTACT_REQUEST,
  DELETE_CITY_CONTACT_REQUEST,
  PUT_UPDATE_CITY_CONTACT_REQUEST,
  GET_ALL_CITY_REQUEST_FAIL,
  GET_ALL_CITY_OPERATORS,
  ADD_OPERATOR_TO_CITY_REQUEST,
  ADD_OPERATOR_TO_CITY_ERROR,
  ADD_OPERATOR_TO_CITY_SUCCESS,
  GET_VEHICLE_SCHEDULE,
  ALL_CITIES,
  ADD_ALL_CITIES,
  REMOVE_ALL_CITIES,
  UPDATE_ALL_CITIES,
  GET_LINKED_CITY,
} from "./types.js";

export const getAllCityOperators = () => (dispatch) => {
  axios
    .get(`city/getCityOperators/`)
    .then((response) => {
      dispatch({
        type: GET_ALL_CITY_OPERATORS,
        payload: response.data,
      });
    })
    .catch((error) => {
      dispatch({
        type: GET_ALL_CITY_OPERATORS,
        allCityOperators: error,
      });
    });
};

// Get one city details
const getCityDetailsRequest = () => ({ type: GET_CITY_DETAILS_REQUEST });

const getCityDetailsError = (error) => ({
  type: GET_CITY_DETAILS_ERROR,
  getCityDetailsError: error,
});

export const getCityDetailsResponse = (city) => {
  return { type: GET_CITY_DETAILS, payload: city };
};

export const getCityDetails = (id) => (dispatch) => {
  dispatch(getCityDetailsRequest());
  axios
    .get(`city/accessSingleCity/${id}`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getCityDetailsResponse(response.data));
      } else dispatch(getCityDetailsError(response));
    })
    .catch((e) => {
      dispatch(getCityDetailsError(e.response));
    });
};

export const getCityLinked = ({zoneIds,siteIds,regionIds, customerIds}) => (dispatch,getState) => {
  dispatch(getCityDetailsRequest());
  const {AuthData} = getState().authReducer
  console.log('zoneIds',zoneIds)
  axios
    .get(`city/allCityByPlaces/`,{
      params: {
        zone_id: zoneIds && !!zoneIds.length ? zoneIds.join(","):null,
        site_id: siteIds ? siteIds.join(","):null,
        region_id: regionIds ? regionIds.join(","):null,
        customer_id: customerIds && !!customerIds.length ? customerIds.join(",") :
         AuthData?.userDetails?.customer_id? AuthData?.userDetails?.customer_id: undefined,

      },
    })
    .then((response) => {
      if (response.status === 200) {
        dispatch(getLinkedCity(response.data));
      }
    })
    .catch((e) => {
    });
};

// Update city details
export const getLinkedCity = (payload) => ({
  type: GET_LINKED_CITY,
  payload:payload
});
// Update city details
export const updateCityDetailsRequest = () => ({
  type: GET_UPDATED_CITY_DETAILS_REQUEST,
});

export const updateCityDetailsError = (error) => ({
  type: GET_UPDATED_CITY_DETAILS_ERROR,
  updateCityDetailsError: error,
});

export const updateCityDetails = (id, data) => (dispatch) => {
  dispatch(updateCityDetailsRequest());
  axios
    .put(`city/updateSingleCity/${id}`, data)
    .then((response) => {
      if (response.status === 200) {
        let updatedData = data;
        updatedData["id"] = id;
        dispatch({ type: UPDATE_ALL_CITIES, payload: updatedData });
        dispatch(getUpdatedCityDetailsResponse(response.status));
      } else dispatch(updateCityDetailsError(response));
    })
    .catch((error) => dispatch(updateCityDetailsError(error.response)));
};

export const getUpdatedCityDetailsResponse = (city) => {
  return { type: GET_UPDATED_CITY_DETAILS, payload: city };
};

// Get one city contacts
export const getCityContacts = (id, page, page_size) => (dispatch) => {
  const pageNo = (page - 1) * page_size;
  axios
    .get(
      `city/allContacts/${id}/?` +
      (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
    )
    .then((response) => dispatch(getCityContactsResponse(response.data)));
};

export const getCityContactsResponse = (contacts) => {
  return { type: GET_CITY_CONTACTS, payload: contacts };
};

// Get one city customers
// export const getCityCustomers = (id) => dispatch =>
//   axios.get(`city/allCustomersByCity/${id}`)
//     .then((response) => dispatch(getCityCustomersResponse(response.data)))

// export const getCityCustomersResponse = (customers) => {
//   return { type: GET_CITY_CUSTOMERS, payload: customers };
// };

// Get one city Vehicle
export const getCityVehicles = (id) => (dispatch) =>
  axios
    .get(`city/allVehiclesByCity/${id}/`)
    .then((response) => dispatch(getCityVehiclesResponse(response.data)));

export const getCityVehiclesResponse = (Vehicles) => {
  return { type: GET_CITY_VEHICLE, payload: Vehicles };
};

// Get all cities
const getAllCitiesRequest = () => ({
  type: GET_ALL_CITIES_REQUEST,
});

export const getAllCities =
  (page, page_size, queryString = "", searchString = "",filterData,listType='all') =>
    (dispatch) => {
      dispatch(getAllCitiesRequest());
      const pageNo = (page - 1) * page_size;
      let baseurl =
        `/city/allCities/?` +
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
      axios
        .get(baseurl)
        .then((response) => dispatch(getAllCitiesResponse(response.data)));
    };

export const getAllCitiesWithLimitedData = (page, page_size, queryString = "", searchString = "",filterData) => (dispatch) => {
  const pageNo = (page - 1) * page_size;
  
  let baseurl =
  `/city/allCitiesLimited/?` +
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
    return dispatch({ type: ALL_CITIES, payload: response.data });
  });
};

export const getAllCitiesByCustomer =
  (customerIds = []) =>
    (dispatch) => {
      dispatch(getAllCitiesRequest());
      let baseurl = `/city/allCityByCustomer/${customerIds.join(",")}/`;
      axios
        .get(baseurl)
        .then((response) => {
          console.log("response", response)
          return dispatch({ type: GET_ALL_CITIES, payload: response.data })
        })
        .catch((error) => ({
          type: GET_ALL_CITY_REQUEST_FAIL,
          payload: error.response,
        }));
    };

export const getAllCitiesResponse = (allCities) => {
  return { type: GET_ALL_CITIES, payload: allCities };
};

// save cities
export const addCity = (data) => (dispatch) =>
  axios
    .post("/city/addCity/", data)
    .then((response) => {
      if (response?.status === 201) {
        dispatch({ type: ADD_ALL_CITIES, payload: response });
      }
      dispatch(getAddedCitiesResponse(response));
    })
    .catch((error) => dispatch(getAddedCitiesResponse(error.response)));

export const getAddedCitiesResponse = (addedCities) => {
  return { type: GET_ADDED_CITIES_RESPONSE, payload: addedCities };
};

// delete city
export const deleteCity = (id) => (dispatch) =>
  axios.delete(`/city/deleteSelectedCity/${id}/`).then((response) => {
    if (response?.status === 204) {
      dispatch({ type: REMOVE_ALL_CITIES, payload: id });
    }
    dispatch(getDeletedCityResponse(response.status));
  });

export const getDeletedCityResponse = (deletedCities) => {
  return { type: GET_DELETED_CITY_RESPONSE, payload: deletedCities };
};

// Add City Contact
export const postAddCityContact = (data) => (dispatch) => {
  dispatch({ type: POST_ADD_CITY_CONTACT_REQUEST });
  axios
    .post(`city/addContact/`, data)
    .then((response) => dispatch(postAddCityContactResponse(response)));
};

const postAddCityContactResponse = (addedContactRes) => {
  return { type: POST_ADD_CITY_CONTACT, payload: addedContactRes };
};

// Update City Contact
export const putUpdateCityContact = (id, data) => (dispatch) => {
  dispatch({ type: PUT_UPDATE_CITY_CONTACT_REQUEST });
  axios
    .put(`/city/updateSingleContact/${id}`, data)
    .then((response) => dispatch(putUpdateCityContactResponse(response)));
};

const putUpdateCityContactResponse = (updatedContactRes) => {
  return { type: PUT_UPDATE_CITY_CONTACT, payload: updatedContactRes };
};

// Delete City Contact
export const deleteCityContact = (id) => (dispatch) => {
  dispatch({ type: DELETE_CITY_CONTACT_REQUEST });
  axios
    .delete(`/city/deleteSingleContact/${id}`)
    .then((response) => dispatch(deleteCityContactResponse(response)));
};

const deleteCityContactResponse = (deletedContactRes) => {
  return { type: DELETE_CITY_CONTACT, payload: deletedContactRes };
};

// ADD Customer to city
const addCustomerToCityRequest = () => ({
  type: ADD_CUSTOMER_TO_CITY_REQUEST,
});

const addCustomerToCityError = (error) => ({
  type: ADD_CUSTOMER_TO_CITY_ERROR,
  addCustomerToCityError: error,
});

const addCustomerToCitySuccess = (response) => ({
  type: ADD_CUSTOMER_TO_CITY_SUCCESS,
  addCustomerToCityResponse: response,
});

// ADD Customer to city
const addOperatorToCityRequest = () => ({
  type: ADD_OPERATOR_TO_CITY_REQUEST,
});

const addOperatorToCityError = (error) => ({
  type: ADD_OPERATOR_TO_CITY_ERROR,
  addOperatorToCityError: error,
});

const addOperatorToCitySuccess = (response) => ({
  type: ADD_OPERATOR_TO_CITY_SUCCESS,
  addOperatorToCityResponse: response,
});

export const postAddCustomerToCity = (data) => (dispatch) => {
  dispatch(addCustomerToCityRequest());
  axios
    .post(`city/AddCustomerToCity/`, data)
    .then((response) => {
      if (response.status === 200) {
        dispatch(addCustomerToCitySuccess(response?.data));
      } else dispatch(addCustomerToCityError(response));
    })
    .catch((error) => {
      dispatch(addCustomerToCityError(error.response));
    });
};

export const postAddOperatorToCity = (data) => (dispatch) => {
  dispatch(addCustomerToCityRequest());
  axios
    .post(`/city/AddCityOperatorToCity/`, data)
    .then((response) => {
      if (response.status === 200) {
        dispatch(addOperatorToCitySuccess(response?.data));
      } else dispatch(addOperatorToCityError(response));
    })
    .catch((error) => {
      dispatch(addOperatorToCityError(error.response));
    });
};

// ADD Vehicle to city
const addVehicleToCityRequest = () => ({
  type: ADD_VEHICLE_TO_CITY_REQUEST,
});

const addVehicleToCityError = (error) => ({
  type: ADD_VEHICLE_TO_CITY_ERROR,
  addVehicleToCityError: error,
});

const addVehicleToCitySuccess = (response) => ({
  type: ADD_VEHICLE_TO_CITY_SUCCESS,
  addVehicleToCityResponse: response,
});

export const postAddVehicleToCity = (data) => (dispatch) => {
  dispatch(addVehicleToCityRequest());
  axios
    .post(`city/AddVehicleToCity/`, data)
    .then((response) => {
      if (response.status === 200) {
        dispatch(addVehicleToCitySuccess(response?.data));
      } else dispatch(addVehicleToCityError(response));
    })
    .catch((error) => {
      dispatch(addVehicleToCityError(error.response));
    });
};

// GET ALL CREATED BY OF CITY
const getAllCreatedByOfCityStart = () => ({
  type: GET_ALL_CREATEDBY_OF_CITY_START,
});

const getAllCreatedByOfCityError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_CITY_ERROR,
  allCreatedByOfCityError: error,
});

const getAllCreatedByOfCitySuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_CITY_SUCCESS,
  createdByOfCityList: response,
});

export const getAllCreatedByCity = () => (dispatch) => {
  dispatch(getAllCreatedByOfCityStart());
  axios
    .get(`city/allUserOfCity/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfCitySuccess(response?.data));
      } else dispatch(getAllCreatedByOfCityError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfCityError(error.response));
    });
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_ADDED_CITIES_RESPONSE, payload: {} }),
    dispatch({ type: GET_DELETED_CITY_RESPONSE, payload: {} }),
  ]);
};
