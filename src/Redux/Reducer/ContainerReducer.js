import {
  Add_CONTAINER,
  Add_CONTAINER_TYPE,
  GET_ALL_CONTAINER_POSITION,
  GET_ALL_CONTAINER_SUCCESS,
  GET_ALL_CONTAINER_TYPE_SUCCESS,
  GET_ALL_OPERATIONAL_STATUS_SUCCESS,
  GET_ALL_WASTE_FRACTIONS_SUCCESS,
  GET_ALL_WORK_PLAN_SUCCESS,
  REMOVE_CONTAINER,
  REMOVE_CONTAINER_TYPE,
  UPDATE_CONATINER,
  UPDATE_CONATINER_TYPE,
  GET_CONTAINER_MANUFACTURE,
  GET_CONTAINER_SHAPE,
  ALL_CONTAINER_TYPE,
  ALL_CONTAINER_USER,
  ALL_CONTAINER_TYPE_USER,
  ALL_CONTAINER_GROUP,
  Add_CONTAINER_GROUP,
  REMOVE_CONTAINER_GROUP,
  UPDATE_CONATINER_GROUP,
  ALL_CONTAINER_GROUP_USER,
  ALL_CONTAINER,
  GET_ALL_CONTAINER_BY_CUSTOMER_SUCCESS,
  ALL_CONTAINER_SITE_IDS,
  ALL_CONTAINER_LOCATION,
  GET_ALL_CONTAINER_COUNT_SUCCESS,
  GET_ALL_CONTAINER_LIMITED_SUCCESS,
  GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS,
  GET_LINKED_CONTAINER,
  GET_ALL_CONTAINER_CATEGORY_SUCCESS,
  SET_CONTAINER_LIST_TYPE
} from '../Action/types';

const initialState = {

  getAllContainerType: [],
  getAllContainerTypePosition: [],
  allContainers: [],
  allContainersLimited: [],
  allContainerByCustomer: [],
  allWasteFractions: [],
  allOperationalStatus: [],
  allWorkPlan: [],
  addContainer: [],
  conatinerManufacture: [],
  containerShape: [],
  customers: [],
  allContainerType: {},
  allContainerUser: [],
  allContainerTypeUser: [],
  allContainerGroup: [],
  allContainerGroupUser: [],
  allContainerLocations: [],
  allContainerSiteIds: [],
  totalCount: 0,
  allContainersGroupLimited:[],
  linkedContainer:null,
  allContainerCategory:[],
  listType:'all'
};

const containerReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_LINKED_CONTAINER:
    return{
      ...state,
      linkedContainer:action.payload
    }
    case GET_ALL_CONTAINER_TYPE_SUCCESS:
      return {
        ...state,
        getAllContainerType: action.payload
      };

    case GET_ALL_CONTAINER_BY_CUSTOMER_SUCCESS:
      return {
        ...state,
        allContainerByCustomer: action.payload,
        loading: false
      };

    case Add_CONTAINER_TYPE:
      const isMultiple = Array.isArray(action.payload);
      const data = isMultiple ? [...action.payload] : [action.payload];
      return {
        ...state,
        getAllContainerType: [...state.getAllContainerType, ...data]
      };

    case REMOVE_CONTAINER_TYPE:
      const removeIsMultiple = Array.isArray(action.payload);
      let updatedValue = [];
      if (removeIsMultiple) {
        state.getAllContainerType?.map((item) => {
          if (!action.payload.includes(item?.id)) {
            updatedValue.push(item);
          }
        });
      } else {
        updatedValue = state.getAllContainerType?.filter((item) => {
          return item?.id !== action.payload;
        });
      }
      return {
        ...state,
        getAllContainerType: updatedValue
      };

    case UPDATE_CONATINER_TYPE:
      const newValue = action.payload;
      const newData = state.getAllContainerType?.map((item) => {
        if (item.id === newValue.id) return newValue;
        else {
          return item;
        }
      });
      return {
        ...state,
        getAllContainerType: newData
      };

    case GET_ALL_CONTAINER_POSITION:
      return {
        ...state,
        getAllContainerPosition: action.payload
      };

    case GET_ALL_CONTAINER_SUCCESS:
      return {
        ...state,
        allContainers: action.payload
      };
    case GET_ALL_CONTAINER_LIMITED_SUCCESS:
      return {
        ...state,
        allContainersLimited: action.payload
      };
    case GET_ALL_CONTAINER_GROUP_LIMITED_SUCCESS:
      return {
        ...state,
        allContainersGroupLimited: action.payload
      };
    case GET_ALL_CONTAINER_COUNT_SUCCESS:
      return {
        ...state,
        totalCount: action.payload
      };

    case GET_ALL_WASTE_FRACTIONS_SUCCESS:
      return {
        ...state,
        allWasteFractions: action.payload
      };

    case GET_ALL_OPERATIONAL_STATUS_SUCCESS:
      return {
        ...state,
        allOperationalStatus: action.payload
      };

    case GET_ALL_WORK_PLAN_SUCCESS:
      return {
        ...state,
        allWorkPlan: action.payload
      };

    case Add_CONTAINER:
      const isMultipleContainer = Array.isArray(action.payload);
      const containerData = isMultipleContainer
        ? [...action.payload]
        : [action.payload];
      return {
        ...state,
        allContainers: [...state.allContainers, ...containerData]
      };

    case REMOVE_CONTAINER:
      const removeIsMultipleContainer = Array.isArray(action.payload);
      let updatedContainerValue = [];
      if (removeIsMultipleContainer) {
        state.allContainers?.map((item) => {
          if (!action.payload.includes(item?.id)) {
            updatedContainerValue.push(item);
          }
        });
      } else {
        updatedContainerValue = state.allContainers?.filter((item) => {
          return item?.id !== action.payload;
        });
      }
      return {
        ...state,
        allContainers: updatedContainerValue
      };

    case UPDATE_CONATINER:
      const newValueContainer = action.payload;
      const newDataContainer = state.allContainers?.map((item) => {
        if (item.id === newValueContainer.id) return newValueContainer;
        else {
          return item;
        }
      });
      return {
        ...state,
        allContainers: newDataContainer
      };

    case GET_CONTAINER_MANUFACTURE:
      return {
        ...state,
        conatinerManufacture: action.payload
      };

    case GET_CONTAINER_SHAPE:
      return {
        ...state,
        containerShape: action.payload
      };

    case ALL_CONTAINER_TYPE:
      return {
        ...state,
        allContainerType: action.payload
      };

    case ALL_CONTAINER_USER:
      return {
        ...state,
        allContainerUser: action.payload
      };
    case ALL_CONTAINER_SITE_IDS:
      return {
        ...state,
        allContainerSiteIds: action.payload
      };
    case ALL_CONTAINER_LOCATION:
      return {
        ...state,
        allContainerLocations: action.payload
      };

    case ALL_CONTAINER_TYPE_USER:
      return {
        ...state,
        allContainerTypeUser: action.payload
      };

    case ALL_CONTAINER_GROUP:
      return {
        ...state,
        allContainerGroup: action.payload
      };

    case Add_CONTAINER_GROUP:
      const isMultipleContainerGroup = Array.isArray(action.payload);
      const containerGroupData = isMultipleContainerGroup
        ? [...action.payload]
        : [action.payload];
      return {
        ...state,
        allContainerGroup: [...state.allContainerGroup, ...containerGroupData]
      };

    case REMOVE_CONTAINER_GROUP:
      const removeIsMultipleContainerGroup = Array.isArray(action.payload);
      let updatedContainerGroupValue = [];
      if (removeIsMultipleContainerGroup) {
        state.allContainerGroup?.map((item) => {
          if (!action.payload.includes(item?.id)) {
            updatedContainerGroupValue.push(item);
          }
        });
      } else {
        updatedContainerGroupValue = state.allContainerGroup?.filter((item) => {
          return item?.id !== action.payload;
        });
      }
      return {
        ...state,
        allContainerGroup: updatedContainerGroupValue
      };

    case UPDATE_CONATINER_GROUP:
      const newValueContainerGroup = action.payload;
      const newDataContainerGroup = state.allContainerGroup?.map((item) => {
        if (item.id === newValueContainerGroup.id)
          return newValueContainerGroup;
        else {
          return item;
        }
      });
      return {
        ...state,
        allContainerGroup: newDataContainerGroup
      };

    case ALL_CONTAINER_GROUP_USER:
      return {
        ...state,
        allContainerGroupUser: action.payload
      };

    case ALL_CONTAINER:
      return {
        ...state,
        allContainersLimited: action.payload
      };
    case GET_ALL_CONTAINER_CATEGORY_SUCCESS:
      return {
        ...state,
        allContainerCategory: action.payload
      };

      case SET_CONTAINER_LIST_TYPE:
      return{
        ...state,
        listType:action.payload
      }

    default:
      return state;
  }
};
export default containerReducer;
