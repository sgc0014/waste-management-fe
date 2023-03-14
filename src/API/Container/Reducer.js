import {
  Add_CONTAINER_TYPE,
  GET_ALL_CONTAINER_POSITION,
  GET_ALL_CONTAINER_SUCCESS,
  REMOVE_CONTAINER_TYPE,
} from "../../Redux/Action/types";

const initialState = {
  getAllContainer: [],
  getAllContainerPosition: []
};

const containerReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CONTAINER_SUCCESS:
      return {
        ...state,
        getAllContainer: action.payload,
      };

    case Add_CONTAINER_TYPE:
      const isMultiple = Array.isArray(action.payload);
      const data = isMultiple ? [...action.payload] : [action.payload];
      return {
        ...state,
        getAllContainer: [...state.getAllContainer, ...data],
      };

    case REMOVE_CONTAINER_TYPE:
      const removeIsMultiple = Array.isArray(action.payload);
      let updatedValue = [];
      if (removeIsMultiple) {
        state.getAllContainer?.map((item) => {
          if (!action.payload.includes(item?.id)) {
            updatedValue.push(item);
          }
        });
      } else {
        updatedValue = state.getAllContainer?.filter((item) => {
          return item?.id !== action.payload;
        });
      }
      return {
        ...state,
        getAllContainer: updatedValue,
      };

    case GET_ALL_CONTAINER_POSITION: 
        return {
            ...state,
            getAllContainerPosition: action.payload
        }

    default:
      return state;
  }
};
export default containerReducer;
