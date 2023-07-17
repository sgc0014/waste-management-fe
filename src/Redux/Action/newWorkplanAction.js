import { CREATE_RULE, SET_NEW_WORKPLAN_ALL_FILTER, SET_PREVIEW_EDIT_STATUS } from "./types";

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

export const setPreviewEditStatus=(data)=>{
   
    return {
        type: SET_PREVIEW_EDIT_STATUS,
        payload:data
    }
}