import { CREATE_RULE, SET_NEW_WORKPLAN_ALL_FILTER } from "./types";

export const createNewRule = (payload) => {
    return {
        type: CREATE_RULE,
        payload: payload
    }
}

export const setNewWorkplanAllFilter = (data) => {
    return (dispatch, getState) => {
        dispatch({
            type: SET_NEW_WORKPLAN_ALL_FILTER,
            payload: data,
        });

    };
};