import axios from "../../axiosConfig.js";
import axios1 from "axios";
import {
  GET_ALL_CUSTOMERS,
  GET_DELETE_CUSTOMER_RESPONSE,
  GET_DELETE_SELECTED_CUSTOMER_RESPONSE,
  GET_ALL_CUSTOMER_TYPES,
  GET_SUCCESS_ADDED_CUSTOMER,
  GET_SINGLE_CUSTOMER,
  GET_UPDATED_SELECTED_CUSTOMER_RESPONSE,
  LOGIN,
  LOGIN_FAIL,
  LOGOUT,
  GET_ALL_CUSTOMER_USERS,
  GET_SUCCESS_ADD_CUSTOMER_TYPE,
  GET_DELETE_SELECTED_CUSTOMER_TYPE_RESPONSE,
  GET_DELETE_CUSTOMER_TYPE_RESPONSE,
  GET_SINGLE_CUSTOMER_TYPE,
  GET_UPDATED_SINGLE_CUSTOMER_TYPE,
  GET_POWERBI_DATA,
  GET_ALL_ROLES,
  GET_SUCCESS_ADD_CUSTOMER_USER,
  GET_SUCCESS_INVITED_CUSTOMER_USER,
  GET_SINGLE_ROLE,
  SUCCESS_SINGLE_ROLE_UPDATE,
  GET_SINGLE_USER,
  GET_SUCCESS_UPDATE_SINGLE_USER,
  GET_SUCCESS_DELETE_SINGLE_USER,
  GET_SUCCESS_DELETE_SELECTED_USER,
  GET_PROFILE_DETAILS,
  POST_UPDATE_PROFILE_DETAILS,
  POST_CHANGE_PASSWORD,
  GET_EVENT_LOGS,
  UPDATE_PROFILE_PICTURE,
  GET_COMPANY_DETAILS,
  SUCCESS_UPDATE_COMPANY_SETTING,
  POST_ADD_COMPANY_DETAILS
} from "./types.js";

// Get all customers
export const getAllCustomers = () => (dispatch) =>
  axios
    .get("/contract/listCustomers/")
    .then((response) => dispatch(getAllCustomersResponse(response.data)));

export const getAllCustomersResponse = (allCustomers) => {
  return { type: GET_ALL_CUSTOMERS, payload: allCustomers };
};

// Get all customer Users
export const getAllCustomerUsers = () => (dispatch) =>
  axios
    .get("/contract/listCustomerUsers/")
    .then((response) => dispatch(getAllCustomerUsersResponse(response.data)));

export const getAllCustomerUsersResponse = (allCustomerUsers) => {
  return { type: GET_ALL_CUSTOMER_USERS, payload: allCustomerUsers };
};

// Add customer
export const AddCustomer = (data) => (dispatch) =>
  axios
    .post("/contract/addCustomer/", data)
    .then((response) => dispatch(getAddCustomerResponse(response)))
    .catch((e) => dispatch(getAddCustomerErrorResponse(e.response)));

export const getAddCustomerResponse = (AddedCustomer) => {
  return {
    type: GET_SUCCESS_ADDED_CUSTOMER,
    payload: { status: AddedCustomer.status, data: AddedCustomer.data },
  };
};

export const getAddCustomerErrorResponse = (AddedCustomer) => {
  return {
    type: GET_SUCCESS_ADDED_CUSTOMER,
    payload: { status: AddedCustomer.status, data: AddedCustomer.data?.detail },
  };
};

// Get single user
export const getSingleUser = (id) => (dispatch) =>
  axios
    .get(`/contract/operateSingleCustomerUser/${id}/`)
    .then((response) => dispatch(getSingleUserResponse(response.data)));

export const getSingleUserResponse = (AddedCustomer) => {
  return {
    type: GET_SINGLE_USER,
    payload: AddedCustomer,
  };
};

// Update single user
export const updateSingleUser = (id, data) => (dispatch) =>
  axios
    .put(`/contract/operateSingleCustomerUser/${id}/`, data)
    .then((response) => dispatch(getSingleUserUpdateResponse(response.status)));

export const getSingleUserUpdateResponse = (AddedCustomer) => {
  return {
    type: GET_SUCCESS_UPDATE_SINGLE_USER,
    payload: AddedCustomer,
  };
};

// Delete single user
export const deleteSingleUser = (id) => (dispatch) =>
  axios
    .delete(`/contract/operateSingleCustomerUser/${id}/`)
    .then((response) => dispatch(getSingleUserDeleteResponse(response.status)));

export const getSingleUserDeleteResponse = (AddedCustomer) => {
  return {
    type: GET_SUCCESS_DELETE_SINGLE_USER,
    payload: AddedCustomer,
  };
};

// Delete selected user
export const deleteSelectedUsers = (ids) => (dispatch) =>
  axios
    .delete(`/contract/deleteSelectedCustomerUser/${ids}/`)
    .then((response) => dispatch(getSelectedUserDeleteResponse(response.status)));

export const getSelectedUserDeleteResponse = (AddedCustomer) => {
  return {
    type: GET_SUCCESS_DELETE_SELECTED_USER,
    payload: AddedCustomer,
  };
};

// Get all customer types
export const getAllCustomerTypes = () => (dispatch) =>
  axios
    .get("/contract/allCustomerType/")
    .then((response) => dispatch(getAllCustomerTypesResponse(response.data)));

export const getAllCustomerTypesResponse = (allCustomerTypes) => {
  return { type: GET_ALL_CUSTOMER_TYPES, payload: allCustomerTypes };
};

// Save customer types
export const AddCustomerType = (data) => (dispatch) =>
  axios
    .post("/contract/AddCustomerType/", data)
    .then((response) => dispatch(getAddCustomerTypesResponse(response.status)));

export const getAddCustomerTypesResponse = (allCustomerTypes) => {
  return { type: GET_SUCCESS_ADD_CUSTOMER_TYPE, payload: allCustomerTypes };
};

// Get single customers
export const getSingleCustomer = (id) => (dispatch) =>
  axios
    .get(`/contract/operateSingleCustomer/${id}/`)
    .then((response) => dispatch(getSingleCustomersResponse(response.data)));

export const getSingleCustomersResponse = (SingleCustomers) => {
  return { type: GET_SINGLE_CUSTOMER, payload: SingleCustomers };
};

// Delete single customer
export const deleteSingleCustomer = (id) => (dispatch) =>
  axios
    .delete(`/contract/operateSingleCustomer/${id}/`)
    .then((response) => dispatch(getDeleteCustomerResponse(response.status)));

export const getDeleteCustomerResponse = (SingleCustomer) => {
  return { type: GET_DELETE_CUSTOMER_RESPONSE, payload: SingleCustomer };
};

// Delete all customer
export const deleteSelectedCustomers = (id) => (dispatch) =>
  axios
    .delete(`/contract/deleteSelectedCustomer/${id}/`)
    .then((response) => dispatch(getDeletedCustomerResponse(response.status)));

export const getDeletedCustomerResponse = (SingleCustomer) => {
  return {
    type: GET_DELETE_SELECTED_CUSTOMER_RESPONSE,
    payload: SingleCustomer,
  };
};

// Update Single customer
export const updateSelectedCustomer = (id, data) => (dispatch) =>
  axios
    .put(`/contract/operateSingleCustomer/${id}/`, data)
    .then((response) => dispatch(getUpdatedCustomerResponse(response.status)));

export const getUpdatedCustomerResponse = (SingleCustomer) => {
  return {
    type: GET_UPDATED_SELECTED_CUSTOMER_RESPONSE,
    payload: SingleCustomer,
  };
};

// Get single customer type
export const getSingleCustomerType = (id) => (dispatch) =>
  axios
    .get(`/contract/accessSingleCustomerType/${id}/`)
    .then((response) => dispatch(getSingleCustomerTypeResponse(response.data)));

export const getSingleCustomerTypeResponse = (SingleCustomers) => {
  return { type: GET_SINGLE_CUSTOMER_TYPE, payload: SingleCustomers };
};

// Update single customer type
export const updateSingleCustomerType = (id, data) => (dispatch) =>
  axios
    .put(`/contract/accessSingleCustomerType/${id}/`, data)
    .then((response) =>
      dispatch(getupdatedCustomerTypeResponse(response.status))
    );

export const getupdatedCustomerTypeResponse = (SingleCustomers) => {
  return { type: GET_UPDATED_SINGLE_CUSTOMER_TYPE, payload: SingleCustomers };
};

// Delete selected customer types
export const deleteSelectedCustomerTypes = (id) => (dispatch) =>
  axios
    .delete(`/contract/deleteSelectedCustomerType/${id}/`)
    .then((response) =>
      dispatch(getSelectedDeletedCustomerTypeResponse(response.status))
    );

export const getSelectedDeletedCustomerTypeResponse = (DeletedCustomerType) => {
  return {
    type: GET_DELETE_SELECTED_CUSTOMER_TYPE_RESPONSE,
    payload: DeletedCustomerType,
  };
};

// Delete Single customer types
export const deleteCustomerTypes = (id) => (dispatch) =>
  axios
    .delete(`/contract/accessSingleCustomerType/${id}/`)
    .then((response) =>
      dispatch(getDeletedCustomerTypeResponse(response.status))
    );

export const getDeletedCustomerTypeResponse = (DeletedCustomerType) => {
  return {
    type: GET_DELETE_CUSTOMER_TYPE_RESPONSE,
    payload: DeletedCustomerType,
  };
};

// login action
export const getPowerAPIToken = () => (dispatch) =>
  axios
    .get(`/user/PowerBIToken/`)
    .then((response) => dispatch(getPowerAPITokenResponse(response)));

export const getPowerAPITokenResponse = (PowerBIData) => {
  return {
    type: GET_POWERBI_DATA,
    payload: PowerBIData,
  };
};

// login action 
export const login = (data) => (dispatch) => {
  axios1
    .post(`https://api.genio.co.il/api/user/login/`, data)
    .then((response) => dispatch(getLoginResponse(response)))
    .catch((e) => dispatch(getLoginErrorResponse(e.response)));
};

export const getLoginResponse = (res) => {
  if (res.status === 200) {
    localStorage.setItem("first_name", res.data.first_name)
    localStorage.setItem("last_name", res.data.last_name)
    localStorage.setItem("email", res.data.email)
    localStorage.setItem("token", res.data.token.access);
    localStorage.setItem("profileImage", res.data.profile_image);
    localStorage.setItem("licence_plate", JSON.stringify(res.data.liscense_plate));
    var role = "customer";
    if (res.data.is_admin) {
      role = "admin";
    } else if (res.data.is_customer_admin) {
      role = "customerAdmin";
    } else if (res.data.is_service_provider) {
      role = "serviceProvider";
    }
    localStorage.setItem("role", role);
    localStorage.setItem("userrole", res.data.role);
    localStorage.setItem("permissions", JSON.stringify(res.data.permissions));
    return {
      type: LOGIN,
      payload: res.data,
    };
  } else {
    return {
      type: LOGIN,
      payload: res.data,
    };
  }
};

export const getLoginErrorResponse = (res) => {
  return {
    type: LOGIN_FAIL,
    payload: res?.data,
  };
};

export const logout = () => {
  localStorage.clear();
  return { type: LOGOUT, payload: 200 };
};

// Get all roles
export const getAllRoles = () => (dispatch) =>
  axios
    .get("/contract/allRoles/")
    .then((response) => dispatch(getAllRolesResponse(response.data)));

export const getAllRolesResponse = (allCustomers) => {
  return { type: GET_ALL_ROLES, payload: allCustomers };
};

// Get single role
export const getSingleRole = (id) => (dispatch) =>
  axios
    .get(`/contract/operateRole/${id}`)
    .then((response) => dispatch(getSingleRoleResponse(response.data)));

export const getSingleRoleResponse = (singleCustomers) => {
  return { type: GET_SINGLE_ROLE, payload: singleCustomers };
};

// Update single role
export const updateSingleRole = (id, data) => (dispatch) =>
  axios
    .put(`/contract/operateRole/${id}/`, data)
    .then((response) => dispatch(getSingleRoleUpdatedResponse(response.status)));

export const getSingleRoleUpdatedResponse = (singleCustomers) => {
  return { type: SUCCESS_SINGLE_ROLE_UPDATE, payload: singleCustomers };
};

// Add customer user
export const AddCustomerUser = (data) => (dispatch) =>
  axios
    .post("/contract/addCustomerUser/", data)
    .then((response) => dispatch(getAddCustomerAddedResponse(response)))
    .catch((error) => dispatch(getAddCustomerAddedResponse(error.response)));

export const getAddCustomerAddedResponse = (allCustomerUser) => {
  return { type: GET_SUCCESS_ADD_CUSTOMER_USER, payload: allCustomerUser };
};

// Invite customer user
export const InviteCustomerUser = (data) => (dispatch) =>
  axios
    .post("/contract/addUserInvitation/", data)
    .then((response) => dispatch(getInvitedCustomerResponse(response)))
    .catch((error) => dispatch(getInvitedCustomerResponse(error.response)))

export const getInvitedCustomerResponse = (allCustomerUser) => {
  return { type: GET_SUCCESS_INVITED_CUSTOMER_USER, payload: allCustomerUser };
};



// Get profile detials
export const getProfileDetails = (id) => (dispatch) =>
  axios
    .get(`user/getProfile/${id}/`)
    .then((response) => dispatch(getProfileDetailsResponse(response.data)));

export const getProfileDetailsResponse = (profile) => {
  return { type: GET_PROFILE_DETAILS, payload: profile };
};


// Post update profile detials
export const postUpdateProfileDetails = (data) => (dispatch) =>
  axios
    .post(`user/updateProfile/`, data)
    .then((response) => dispatch(postUpdateProfileDetailsResponse(response)));

export const postUpdateProfileDetailsResponse = (profile) => {
  return { type: POST_UPDATE_PROFILE_DETAILS, payload: { profile: profile?.data, status: profile?.status } };
};

// Post change password
export const postChangePasswordeDetails = (data) => (dispatch) =>
  axios
    .post(`user/changepassword/`, data)
    .then((response) => dispatch(postChangePasswordeDetailsResponse(response)))
    .catch((error) => dispatch(postChangePasswordeDetailsResponse(error.response)));

export const postChangePasswordeDetailsResponse = (response) => {
  return { type: POST_CHANGE_PASSWORD, payload: { status: response?.status, message: response?.data?.msg } };
};

// Get event logs 
export const getEventLogs = (id) => (dispatch) =>
  axios
    .get(`user/eventlogs/${id}`)
    .then((response) => dispatch(getEventLogsResponse(response?.data)))

export const getEventLogsResponse = (response) => {
  return { type: GET_EVENT_LOGS, payload: response };
};

// Get event logs 
export const postUpdateProfilePicture = (data) => (dispatch) =>
  axios
    .post(`user/updateProfileImage/`, data)
    .then((response) => dispatch(postUpdateProfilePictureResponse(response)))

export const postUpdateProfilePictureResponse = (response) => {
  console.log("response", response)
  return { type: UPDATE_PROFILE_PICTURE, payload: response };
};

// Get company details 
export const getCompanyDetail = (id) => (dispatch) =>
  axios
    .get(`user/getCompanyDetail/${id}/`)
    .then((response) => dispatch(CompanyDetailsResponse(response.data)))

export const CompanyDetailsResponse = (response) => {
  return { type: GET_COMPANY_DETAILS, payload: response };
};

// add company details
export const addCompanyDetails = (data) => (dispatch) =>
  axios
    .post(`user/addCompanyDetail/`, data)
    .then((response) => dispatch(addCompanyDetailsResponse(response)))

export const addCompanyDetailsResponse = (addCompanyRes) => {
  return { type: POST_ADD_COMPANY_DETAILS, payload: addCompanyRes };
};

// update company details
export const UpdateCompanyDetails = (data) => (dispatch) =>
  axios
    .patch(`user/updateCompanyDetail/`, data)
    .then((response) => dispatch(UpdateCompanyDetailsResponse(response)))

export const UpdateCompanyDetailsResponse = (updatCompanyRes) => {
  return { type: SUCCESS_UPDATE_COMPANY_SETTING, payload: updatCompanyRes };
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_DELETE_CUSTOMER_RESPONSE, payload: {} }),
    dispatch({ type: GET_DELETE_SELECTED_CUSTOMER_RESPONSE, payload: {} }),
    dispatch({ type: GET_SUCCESS_ADDED_CUSTOMER, payload: {} }),
    dispatch({ type: GET_UPDATED_SELECTED_CUSTOMER_RESPONSE, payload: {} }),
    dispatch({ type: GET_SUCCESS_ADD_CUSTOMER_TYPE, payload: {} }),
    dispatch({ type: GET_DELETE_SELECTED_CUSTOMER_TYPE_RESPONSE, payload: {} }),
    dispatch({ type: GET_DELETE_CUSTOMER_TYPE_RESPONSE, payload: {} }),
    dispatch({ type: GET_UPDATED_SINGLE_CUSTOMER_TYPE, payload: {} }),
    dispatch({ type: LOGIN_FAIL, payload: {} }),
    dispatch({ type: GET_SUCCESS_ADD_CUSTOMER_USER, payload: {} }),
    dispatch({ type: GET_SUCCESS_INVITED_CUSTOMER_USER, payload: {} }),
    dispatch({ type: SUCCESS_SINGLE_ROLE_UPDATE, payload: {} }),
    dispatch({ type: GET_SUCCESS_UPDATE_SINGLE_USER, payload: {} }),
    dispatch({ type: GET_SUCCESS_DELETE_SINGLE_USER, payload: {} }),
    dispatch({ type: GET_SUCCESS_DELETE_SELECTED_USER, payload: {} }),
    dispatch({ type: SUCCESS_UPDATE_COMPANY_SETTING, payload: {} })
  ]);
};
