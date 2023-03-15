import axios from "../../axiosConfig";

export const getAllContainer = async (page) => {
  const response = await axios.get(
    `container/allContainerType/?page=${page}&page_size=10`
  );
  return response;
};

export const DeleteSingleContainerType = async (id) => {
  const response = axios.delete(`container/deleteSingleContainerType/${id}/`);
  return response;
};

export const DeleteSelectedContainerType = async (ids) => {
  const response = await axios.delete(
    `container/deleteSelectedContainerType/${ids}/`
  );
  return response;
};

export const AddContainerType = async (data) => {
  const response = await axios.post(`container/addContainerType/`, data);
  return response;
};

export const getAllContainerPostion = async () => {
  return await axios.get(`container/getContainerPositions/`);
};


export const updateSingleContainerType = async (id,data) => {
  return await axios.patch(`container/updateSingleContainerType/${id}/`,data)
}