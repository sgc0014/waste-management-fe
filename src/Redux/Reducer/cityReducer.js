import {
  ADD_OPERATOR_TO_CITY_ERROR,
  ADD_OPERATOR_TO_CITY_REQUEST,
  ADD_OPERATOR_TO_CITY_SUCCESS,
  GET_ALL_CITIES,
  GET_ADDED_CITIES_RESPONSE,
  GET_DELETED_CITY_RESPONSE,
  GET_CITY_DETAILS,
  GET_CITY_CONTACTS,
  GET_CITY_VEHICLE,
  POST_ADD_CITY_CONTACT,
  PUT_UPDATE_CITY_CONTACT,
  DELETE_CITY_CONTACT,
  ADD_CUSTOMER_TO_CITY_SUCCESS,
  ADD_CUSTOMER_TO_CITY_REQUEST,
  ADD_CUSTOMER_TO_CITY_ERROR,
  ADD_VEHICLE_TO_CITY_REQUEST,
  ADD_VEHICLE_TO_CITY_ERROR,
  ADD_VEHICLE_TO_CITY_SUCCESS,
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
  GET_ALL_CITY_OPERATORS,
  ALL_CITIES,
  ADD_ALL_CITIES,
  REMOVE_ALL_CITIES,
  UPDATE_ALL_CITIES,
  GET_LINKED_CITY,
} from "../Action/types.js";

const initialState = {
  allCity: {},
  successAddedCities: {},
  successDeletedCity: {},
  successUpdatedCity: {},
  allCityOperators: [],
  Cities: [],
};

const cityReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CITY_OPERATORS:
      return {
        ...state,
        allCityOperators: action.payload,
        currentAction: action.type,
      };
    case GET_ALL_CITIES_REQUEST:
      return {
        ...state,
        allCityLoading: true,
        currentAction: action.type,
      };
    case GET_ALL_CITIES:
      return {
        ...state,
        allCityLoading: false,
        allCity: action.payload,
        currentAction: action.type,
      };

    case GET_ADDED_CITIES_RESPONSE:
      return {
        ...state,
        successAddedCities: action.payload,
        currentAction: action.type,
      };

    case GET_DELETED_CITY_RESPONSE:
      return {
        ...state,
        successDeletedCity: action.payload,
        currentAction: action.type,
      };
    // let updatedCityData = [];
    // if (action.payload.response.status === 204) {
    //   updatedCityData = state.getAllContainerType?.filter((item) => {
    //     return item?.id !== action?.payload?.data?.id;
    //   });
    // }
    // return action.payload.response.status === 204
    //   ? {
    //       ...state,
    //       successDeletedCity: action.payload,
    //       currentAction: action.type,
    //       Cities: updatedCityData,
    //     }
    //   : {
    //       ...state,
    //       successDeletedCity: action.payload,
    //       currentAction: action.type,
    //     };

    case GET_LINKED_CITY:
    return{
       ...state,
      linkedCity: action.payload,
      currentAction: action.type,
    };

    case GET_CITY_DETAILS_REQUEST:
      return {
        ...state,
        loading: true,
        singleCityLoading: true,
        selectedCityDetails: null,
        currentAction: action.type,
      };

    case GET_CITY_DETAILS_ERROR:
      return {
        ...state,
        loading: false,
        singleCityLoading: false,
        getCityDetailsError: action.getCityDetailsError,
        currentAction: action.type,
      };

    case GET_CITY_DETAILS:
      return {
        ...state,
        loading: false,
        singleCityLoading: false,
        getCityDetailsError: null,
        selectedCityDetails: action.payload,
        currentAction: action.type,
        
      };

    case GET_CITY_CONTACTS:
      return {
        ...state,
        selectedCityContacts: action.payload,
        currentAction: action.type,
      };
    // case GET_CITY_CUSTOMERS:
    //   return {
    //     ...state,
    //     selectedCityCustomers: action.payload
    //   }
    case GET_CITY_VEHICLE:
      return {
        ...state,
        selectedCityVehicles: action.payload,
        currentAction: action.type,
      };

    case POST_ADD_CITY_CONTACT_REQUEST:
      return {
        ...state,
        addCityContactLoading: true,
        currentAction: action.type,
      };

    case POST_ADD_CITY_CONTACT:
      return {
        ...state,
        addCityContactLoading: false,
        addedContactResponse: action.payload,
        currentAction: action.type,
      };

    case PUT_UPDATE_CITY_CONTACT_REQUEST:
      return {
        ...state,
        updateContactLoading: true,
        currentAction: action.type,
      };

    case PUT_UPDATE_CITY_CONTACT:
      return {
        ...state,
        updateContactLoading: false,
        updatedContactResponse: action.payload,
        currentAction: action.type,
      };

    case DELETE_CITY_CONTACT_REQUEST:
      return {
        ...state,
        deletedContactLoading: true,
        currentAction: action.type,
      };

    case DELETE_CITY_CONTACT:
      return {
        ...state,
        deletedContactLoading: false,
        deletedContactResponse: action.payload,
        currentAction: action.type,
      };

    case ADD_CUSTOMER_TO_CITY_REQUEST:
      return {
        ...state,
        addCustomerToCityLoading: true,
        currentAction: action.type,
      };

    case ADD_CUSTOMER_TO_CITY_ERROR:
      return {
        ...state,
        addCustomerToCityLoading: false,
        addCustomerToCityError: action.addCustomerToCityError,
        currentAction: action.type,
      };

    case ADD_CUSTOMER_TO_CITY_SUCCESS:
      return {
        ...state,
        addCustomerToCityLoading: false,
        addCustomerToCityError: null,
        addCustomerToCityResponse: action.addCustomerToCityResponse,
        currentAction: action.type,
      };

    case ADD_OPERATOR_TO_CITY_REQUEST:
      return {
        ...state,
        addOperatorToCityLoading: true,
        currentAction: action.type,
      };

    case ADD_OPERATOR_TO_CITY_ERROR:
      return {
        ...state,
        addOperatorToCityLoading: false,
        addOperatorToCityError: action.addOperatorToCityError,
        currentAction: action.type,
      };

    case ADD_OPERATOR_TO_CITY_SUCCESS:
      return {
        ...state,
        addOperatorToCityLoading: false,
        addOperatorToCityError: null,
        addOperatorToCityResponse: action.addOperatorToCityResponse,
        currentAction: action.type,
      };

    case ADD_VEHICLE_TO_CITY_REQUEST:
      return {
        ...state,
        addVehicleToCityLoading: true,
        currentAction: action.type,
      };

    case ADD_VEHICLE_TO_CITY_ERROR:
      return {
        ...state,
        addVehicleToCityLoading: false,
        addVehicleToCityError: action.addVehicleToCityError,
        currentAction: action.type,
      };

    case ADD_VEHICLE_TO_CITY_SUCCESS:
      return {
        ...state,
        addVehicleToCityLoading: false,
        addVehicleToCityError: null,
        addVehicleToCityResponse: action.addVehicleToCityResponse,
        currentAction: action.type,
      };

    case GET_UPDATED_CITY_DETAILS_REQUEST:
      return {
        ...state,
        updatingCityDetails: true,
        currentAction: action.type,
      };

    case GET_UPDATED_CITY_DETAILS_ERROR: {
      return {
        ...state,
        updatingCityDetails: false,
        updateCityDetailsError: action.updateCityDetailsError,
        currentAction: action.type,
      };
    }

    case GET_UPDATED_CITY_DETAILS:
      return {
        ...state,
        updatingCityDetails: false,
        successUpdatedCity: action.payload,
        updateCityDetailsError: null,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CITY_START:
      return {
        ...state,
        createdByOfCityLoading: true,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CITY_ERROR:
      return {
        ...state,
        createdByOfCityLoading: false,
        allCreatedByOfCityError: action.allCreatedByOfCityError,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CITY_SUCCESS:
      return {
        ...state,
        createdByOfCityLoading: false,
        allCreatedByOfCityError: null,
        currentAction: action.type,
        createdByOfCityList: action.createdByOfCityList,
      };

    case ALL_CITIES:
      return {
        ...state,
        Cities: action?.payload?.results,
      };

    case ADD_ALL_CITIES:
      return {
        ...state,
        Cities: [
          ...state.Cities,
          ...[
            {
              id: action?.payload?.data?.id,
              name: action?.payload?.data?.name,
            },
          ],
        ],
      };

    case REMOVE_ALL_CITIES:
      let updatedCityData = [];
      updatedCityData = state.Cities?.filter((item) => {
        return item?.id !== action?.payload;
      });
      return {
        ...state,
        Cities: updatedCityData,
      };

    case UPDATE_ALL_CITIES:
      const newCityValue = action.payload;
      const newData = state.Cities?.map((item) => {
        if (item.id === newCityValue.id)
          return { id: newCityValue?.id, name: newCityValue?.name };
        else {
          return item;
        }
      });
      return {
        ...state,
        Cities: newData,
      };

    default:
      return state;
  }
};
export default cityReducer;
