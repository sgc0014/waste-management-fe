import { ADD_DRIVER, GET_ALL_DRIVER } from "../Action/types.js";

const initialState = {
    AddedDriver: {},
    allDrivers: {},
    singleDriver: {}
};

const driverReducer = (state = initialState, action) => {
    console.log(state)
    switch (action.type) {
        case ADD_DRIVER:
            return {
                ...state,
                AddedDriver: action.payload,
            };
            break;
        case GET_ALL_DRIVER:
            return {
                ...state,
                allDrivers: action.payload,
            };
            break;

        case GET_SINGLE_DRIVER:
            return { ...state, singleDriver: action.payload }
            break;
        default:
            return state;
    }
};
export default driverReducer;
