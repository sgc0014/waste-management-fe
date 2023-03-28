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
  POST_CHANGE_PASSWORD,
  GET_EVENT_LOGS,
  GET_COMPANY_DETAILS,
  SUCCESS_UPDATE_COMPANY_SETTING,
  POST_ADD_COMPANY_DETAILS,
  GET_SUCCESS_VERIFY_PASSWORD,
  GET_SUCCESS_FORGOT_PASSWORD,
  GET_SUCCESS_RESET_PASSWORD,
  GET_ALL_SERVICE_PROVIDER_ADMINS,
  GET_ALL_SERVICE_PROVIDER_OWNERS,
  GET_ALL_CUSTOMER_OWNERS,
  GET_ALL_CUSTOMER_ADMINS,
  GET_ALL_CREATEDBY_OF_CUSTOMER_START,
  GET_ALL_CREATEDBY_OF_CUSTOMER_ERROR,
  GET_ALL_CREATEDBY_OF_CUSTOMER_SUCCESS,
  GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_START,
  GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_ERROR,
  GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_SUCCESS,
  GET_ALL_CUSTOMER_NAME_LIST_START,
  GET_ALL_CUSTOMER_NAME_LIST_ERROR,
  GET_ALL_CUSTOMER_NAME_LIST_SUCCESS,
  GET_ALL_CREATED_BY_USER_LIST_SUCCESS,
  GET_PERMITEED_ROLE_TO_ADD,
  GET_CUSTOMER_BY_CONTRACT_SUCCESS,
  ALL_CUSTOMER,
} from "./types.js";

// Get all customers
export const getAllCustomers =
  (page, page_size, queryString = "", searchString = "") =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    axios
      .get(
        `/contract/listCustomers/?` +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
      )
      .then((response) => dispatch(getAllCustomersResponse(response.data)));
  };

export const getAllCustomersResponse = (allCustomers) => {
  return { type: GET_ALL_CUSTOMERS, payload: allCustomers };
};

// GET ALL CUSTOMER NAMES LIST
const getAllCustomerNamesStart = () => ({
  type: GET_ALL_CUSTOMER_NAME_LIST_START,
});

const getAllCustomerNamesError = (error) => ({
  type: GET_ALL_CUSTOMER_NAME_LIST_ERROR,
  allCustomerNamesError: error,
});

const getAllCustomerNamesSuccess = (response) => ({
  type: GET_ALL_CUSTOMER_NAME_LIST_SUCCESS,
  allCustomerNamesList: response,
});

export const getAllCustomerNamesList = () => (dispatch) => {
  dispatch(getAllCustomerNamesStart());
  axios
    .get(`contract/FilterCustomer/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCustomerNamesSuccess(response?.data));
      } else dispatch(getAllCustomerNamesError(response));
    })
    .catch((error) => {
      dispatch(getAllCustomerNamesError(error.response));
    });
};

export const allCustomersList = () => (dispatch) => {
  axios
    .get(`contract/getCustomersForFilter/`)
    .then((response) => {
      if (response.status === 200) {
        return dispatch({ type: ALL_CUSTOMER, payload: response?.data });
      } else dispatch(getAllCustomerNamesError(response));
    })
    .catch((error) => {
      dispatch(getAllCustomerNamesError(error.response));
    });
};

// Get all customer Users
export const getAllCustomerUsers =
  (page, pageSize, queryString) => (dispatch) => {
    const pageNo = (page - 1) * pageSize;
    axios
      .get(
        (page || pageSize) && queryString
          ? `/contract/listContractUsers/?page=${pageNo}&page_size=${pageSize}${queryString}`
          : page || pageSize
          ? `/contract/listContractUsers/?page=${pageNo}&page_size=${pageSize}`
          : `/contract/listContractUsers/`
      )
      .then((response) => dispatch(getAllCustomerUsersResponse(response.data)));
  };

export const getAllCustomerUsersResponse = (allCustomerUsers) => {
  return { type: GET_ALL_CUSTOMER_USERS, payload: allCustomerUsers };
};

// Get all created by users
export const getAllCreatedByUsers = () => (dispatch) => {
  axios
    .get(`/contract/allUserofContractuser`)
    .then((response) => dispatch(getAllCreatedByUserList(response.data)));
};

export const getAllCreatedByUserList = (allUser) => {
  return {
    type: GET_ALL_CREATED_BY_USER_LIST_SUCCESS,
    payload: allUser,
  };
};

// Get all service provider admins
export const getAllServiceProviderAdmins = () => (dispatch) =>
  axios
    .get("/contract/get_service_provider_admins/")
    .then((response) =>
      dispatch(getAllServiceProviderAdminsResponse(response.data))
    );

export const getAllServiceProviderAdminsResponse = (
  allServiceProviderAdmins
) => {
  return {
    type: GET_ALL_SERVICE_PROVIDER_ADMINS,
    payload: allServiceProviderAdmins,
  };
};

// Get all service provider owners
export const getAllServiceProviderOwners = () => (dispatch) =>
  axios
    .get("/contract/get_service_provider_owners/")
    .then((response) =>
      dispatch(getAllServiceProviderOwnersResponse(response.data))
    );

export const getAllServiceProviderOwnersResponse = (
  allServiceProviderOwners
) => {
  return {
    type: GET_ALL_SERVICE_PROVIDER_OWNERS,
    payload: allServiceProviderOwners,
  };
};

// Get all customer owners
export const getAllCustomerOwners = () => (dispatch) =>
  axios
    .get("/contract/get_customer_owners/")
    .then((response) => dispatch(getAllCustomerOwnersResponse(response.data)));

export const getAllCustomerOwnersResponse = (allServiceProviderOwners) => {
  return { type: GET_ALL_CUSTOMER_OWNERS, payload: allServiceProviderOwners };
};

// Get all customer admins
export const getAllCustomerAdmins = () => (dispatch) =>
  axios
    .get("/contract/get_customer_admins/")
    .then((response) => dispatch(getAllCustomerAdminsResponse(response.data)));

export const getAllCustomerAdminsResponse = (allServiceProviderAdmins) => {
  return { type: GET_ALL_CUSTOMER_ADMINS, payload: allServiceProviderAdmins };
};

// Add customer
export const AddCustomer = (data) => (dispatch) =>
  axios
    .post("/contract/addContractUser/", data)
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

// Add customer
export const VerifyUserPassword = (data, UrlCheck) => (dispatch) =>
  axios1
    .post(
      process.env.REACT_APP_BASE_API_URL +
        (UrlCheck ? "contract/VerifyUser/" : "contract/verify_password/"),
      data
    )
    .then((response) => dispatch(getVerifyUserResponse(response)))
    .catch((e) => dispatch(getVerifyUserResponse(e.response)));

export const getVerifyUserResponse = (AddedCustomer) => {
  return {
    type: GET_SUCCESS_VERIFY_PASSWORD,
    payload: AddedCustomer,
  };
};

// Contract reset password
export const handleResetPassword = (data) => (dispatch) =>
  axios
    .post(`/contract/reset_password/`, data)
    .then((response) => dispatch(getResetPasswordResponse(response)))
    .catch((error) => dispatch(getResetPasswordResponse(error.response)));

export const getResetPasswordResponse = (ResetPasswordResponse) => {
  return {
    type: GET_SUCCESS_RESET_PASSWORD,
    payload: ResetPasswordResponse,
  };
};

// Contract reset password
export const handleForgotPassword = (data) => (dispatch) =>
  axios
    .post(`/contract/forgot_password/`, data)
    .then((response) => dispatch(getForgotPasswordResponse(response)))
    .catch((error) => dispatch(getForgotPasswordResponse(error.response)));

export const getForgotPasswordResponse = (ForgotPasswordResponse) => {
  return {
    type: GET_SUCCESS_FORGOT_PASSWORD,
    payload: ForgotPasswordResponse,
  };
};

// Get single user
export const getSingleUser = (id) => (dispatch) =>
  axios
    .get(`/contract/operateSingleContractUser/${id}/`)
    .then((response) => dispatch(getSingleUserResponse(response.data)));

export const getSingleUserResponse = (AddedCustomer) => {
  return {
    type: GET_SINGLE_USER,
    payload: AddedCustomer,
  };
};

export const getCustomerByContract = (id) => (dispatch) =>
  axios
    .get(`/contract/getCustomersByContract/${id}/`)
    .then((response) => dispatch(getCustomerByContractResponse(response.data)));

export const getCustomerByContractResponse = (GerCustomer) => {
  return {
    type: GET_CUSTOMER_BY_CONTRACT_SUCCESS,
    payload: GerCustomer,
  };
};

// Update single user
export const updateSingleUser = (id, data) => (dispatch) =>
  axios
    .put(`/contract/operateSingleContractUser/${id}/`, data)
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
    .delete(`/contract/operateSingleContractUser/${id}/`)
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
    .delete(`/contract/deleteSelectedContractUser/${ids}/`)
    .then((response) =>
      dispatch(getSelectedUserDeleteResponse(response.status))
    );

export const getSelectedUserDeleteResponse = (AddedCustomer) => {
  return {
    type: GET_SUCCESS_DELETE_SELECTED_USER,
    payload: AddedCustomer,
  };
};

// Get all customer types
export const getAllCustomerTypes =
  (page, page_size, queryString = "", searchString = "") =>
  (dispatch) => {
    const pageNo = (page - 1) * page_size;
    axios
      .get(
        "/contract/allCustomerType/?" +
          queryString +
          (searchString ? `&q=${searchString}` : ``) +
          (page || page_size ? `&page=${pageNo}&page_size=${page_size}` : ``)
      )
      .then((response) => dispatch(getAllCustomerTypesResponse(response.data)));
  };

export const getAllCustomerTypesResponse = (allCustomerTypes) => {
  return { type: GET_ALL_CUSTOMER_TYPES, payload: allCustomerTypes };
};

// Save customer types
export const AddCustomerType = (data) => (dispatch) =>
  axios
    .post("/contract/AddCustomerType/", data)
    .then((response) => dispatch(getAddCustomerTypesResponse(response)))
    .catch((error) => dispatch(getAddCustomerTypesResponse(error.response)));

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
    .patch(`/contract/operateSingleCustomer/${id}/`, data)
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

// Get all roles
export const getPermittedRolestoAdd = (customerSelected) => (dispatch) => {
  axios
    .get(
      customerSelected
        ? `/contract/permittedRolestoAdd/?customer=true`
        : `/contract/permittedRolestoAdd/`
    )
    .then((response) =>
      dispatch(getPermittedRolestoAddResponse(response.data))
    );
};

export const getPermittedRolestoAddResponse = (data) => {
  return { type: GET_PERMITEED_ROLE_TO_ADD, payload: data };
};

export const getAllRolesResponse = (allCustomers) => {
  return { type: GET_ALL_ROLES, payload: allCustomers };
};
export const getAllRoles = () => (dispatch) =>
  axios
    .get("/contract/allRoles/")
    .then((response) => dispatch(getAllRolesResponse(response.data)));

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
    .then((response) =>
      dispatch(getSingleRoleUpdatedResponse(response.status))
    );

export const getSingleRoleUpdatedResponse = (singleCustomers) => {
  return { type: SUCCESS_SINGLE_ROLE_UPDATE, payload: singleCustomers };
};

// Add customer user
export const AddCustomerUser = (data) => (dispatch) =>
  axios
    .post("/contract/addContractUser/", data)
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
    .catch((error) => dispatch(getInvitedCustomerResponse(error.response)));

export const getInvitedCustomerResponse = (allCustomerUser) => {
  return { type: GET_SUCCESS_INVITED_CUSTOMER_USER, payload: allCustomerUser };
};

// Post change password
export const postChangePasswordeDetails = (data) => (dispatch) =>
  axios
    .post(`user/changepassword/`, data)
    .then((response) => dispatch(postChangePasswordeDetailsResponse(response)))
    .catch((error) =>
      dispatch(postChangePasswordeDetailsResponse(error.response))
    );

export const postChangePasswordeDetailsResponse = (response) => {
  return {
    type: POST_CHANGE_PASSWORD,
    payload: { status: response?.status, message: response?.data?.msg },
  };
};

// Get event logs
export const getEventLogs = (id) => (dispatch) =>
  axios
    .get(`user/eventlogs/${id}`)
    .then((response) => dispatch(getEventLogsResponse(response?.data)));

export const getEventLogsResponse = (response) => {
  return { type: GET_EVENT_LOGS, payload: response };
};

// Get company details
export const getCompanyDetail = (id) => (dispatch) =>
  axios
    .get(`user/getCompanyDetail/${id}/`)
    .then((response) => dispatch(CompanyDetailsResponse(response.data)));

export const CompanyDetailsResponse = (response) => {
  return { type: GET_COMPANY_DETAILS, payload: response };
};

// add company details
export const addCompanyDetails = (data) => (dispatch) =>
  axios
    .post(`user/addCompanyDetail/`, data)
    .then((response) => dispatch(addCompanyDetailsResponse(response)));

export const addCompanyDetailsResponse = (addCompanyRes) => {
  return { type: POST_ADD_COMPANY_DETAILS, payload: addCompanyRes };
};

// update company details
export const UpdateCompanyDetails = (data) => (dispatch) =>
  axios
    .patch(`user/updateCompanyDetail/`, data)
    .then((response) => dispatch(UpdateCompanyDetailsResponse(response)));

export const UpdateCompanyDetailsResponse = (updatCompanyRes) => {
  return { type: SUCCESS_UPDATE_COMPANY_SETTING, payload: updatCompanyRes };
};

// GET ALL CREATED BY OF CUSTOMER
const getAllCreatedByOfCustomerStart = () => ({
  type: GET_ALL_CREATEDBY_OF_CUSTOMER_START,
});

const getAllCreatedByOfCustomerError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_CUSTOMER_ERROR,
  allCreatedByOfCustomerError: error,
});

const getAllCreatedByOfCustomerSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_CUSTOMER_SUCCESS,
  createdByCustomerList: response,
});

export const getAllCreatedByCustomer = () => (dispatch) => {
  dispatch(getAllCreatedByOfCustomerStart());
  axios
    .get(`contract/allUserOfCustomer/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfCustomerSuccess(response?.data));
      } else dispatch(getAllCreatedByOfCustomerError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfCustomerError(error.response));
    });
};

// GET ALL CREATED BY OF CUSTOMER TYPE
const getAllCreatedByOfCustomerTypeStart = () => ({
  type: GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_START,
});

const getAllCreatedByOfCustomerTypeError = (error) => ({
  type: GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_ERROR,
  allCreatedByOfCustomerTypeError: error,
});

const getAllCreatedByOfCustomerTypeSuccess = (response) => ({
  type: GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_SUCCESS,
  createdByCustomerTypeList: response,
});

export const getAllCreatedByCustomerType = () => (dispatch) => {
  dispatch(getAllCreatedByOfCustomerTypeStart());
  axios
    .get(`contract/allUserOfCustomerType/`)
    .then((response) => {
      if (response.status === 200) {
        dispatch(getAllCreatedByOfCustomerTypeSuccess(response?.data));
      } else dispatch(getAllCreatedByOfCustomerTypeError(response));
    })
    .catch((error) => {
      dispatch(getAllCreatedByOfCustomerTypeError(error.response));
    });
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
    dispatch({ type: GET_SUCCESS_ADD_CUSTOMER_USER, payload: {} }),
    dispatch({ type: GET_SUCCESS_INVITED_CUSTOMER_USER, payload: {} }),
    dispatch({ type: SUCCESS_SINGLE_ROLE_UPDATE, payload: {} }),
    dispatch({ type: GET_SUCCESS_UPDATE_SINGLE_USER, payload: {} }),
    dispatch({ type: GET_SUCCESS_DELETE_SINGLE_USER, payload: {} }),
    dispatch({ type: GET_SUCCESS_DELETE_SELECTED_USER, payload: {} }),
    dispatch({ type: SUCCESS_UPDATE_COMPANY_SETTING, payload: {} }),
    dispatch({ type: GET_SUCCESS_VERIFY_PASSWORD, payload: {} }),
    dispatch({ type: GET_SUCCESS_FORGOT_PASSWORD, payload: {} }),
  ]);
};
