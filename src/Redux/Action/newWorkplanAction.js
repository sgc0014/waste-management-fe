import {
  CREATE_RULE,
  FETCH_WORKPLAN_FAIL,
  FETCH_WORKPLAN_START,
  FETCH_WORKPLAN_SUCCESS,
  SET_NEW_WORKPLAN_ALL_FILTER,
  SET_PREVIEW_EDIT_STATUS,
  EXPAND_STATUS,
  SET_WHERE,
} from "./types";
import axios from "../../axiosConfig1";



export const setWhere = (payload) => {
  return {
    type: SET_WHERE,
    payload: payload
  }
}

export const createNewRule = (payload) => {
  return {
    type: CREATE_RULE,
    payload: payload,
  };
};
export const setExpandStatus = (payload) => {
  return {
    type: EXPAND_STATUS,
    payload: payload,
  };
};

export const setNewWorkplanAllFilter = (data) => {
  return (dispatch, getState) => {
    dispatch({
      type: SET_NEW_WORKPLAN_ALL_FILTER,
      payload: data,
    });
  };
};

export const fetchWorkplan = () => async (dispatch, getState) => {
  try {
    const authState = getState().authReducer;
    const { city, page, search, type, dateFrom, dateTo } = getState().workplanReducer;


    dispatch(fetchWorkplanStart());


    const { data } = await axios.get(
      `api/work_plan/work_plan_with_filter_v2`,
      {
        params: {
          city_list: city,
          page: page ?? 1,
          max: 10 ?? 0,
          cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id,
          name: !!search.length ? search : undefined,
          status: type && !!type.length && type !== "All" ? type : undefined,
          occurence_from: dateFrom,
          occurence_to: dateTo,
        },
      }
    );

    dispatch(fetchWorkplanSuccess(data));
  } catch (error) {
    console.log('workplan err', error)
    dispatch(fetchWorkplanFail(error));
  }
};

export const fetchWorkplanStart = (value) => {
  return {
    type: FETCH_WORKPLAN_START,
  };
};

export const fetchWorkplanSuccess = (value) => {
  return {
    type: FETCH_WORKPLAN_SUCCESS,
    payload: value,
  };
};

export const fetchWorkplanFail = (value) => {
  return {
    type: FETCH_WORKPLAN_FAIL,
    payload: value,
  };
};
export const setPreviewEditStatus = (data) => {
  return {
    type: SET_PREVIEW_EDIT_STATUS,
    payload: data,
  };
};
