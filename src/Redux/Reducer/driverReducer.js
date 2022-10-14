import { ADD_DRIVER, GET_ALL_DRIVER, SUCCESS_ADD_DRIVER_DETAIL } from "../Action/types.js";

const initialState = {
    AddedDriver: {},
    allDrivers: {},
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

        // case SUCCESS_ADD_DRIVER_DETAIL:
        //     console.log("#### action.payload", action.payload)
        //     return {
        //         ...state,
        //         successAddDriver: action.payload,
        //     };
        //     break;
        default:
            return state;
    }
};
export default driverReducer;
