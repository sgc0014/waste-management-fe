import { CREATE_RULE } from "./types";

export const createNewRule = (payload) =>{
    return {
        type: CREATE_RULE,
        payload: payload
    }
}