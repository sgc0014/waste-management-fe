import axios from "../../axiosConfig";

export const getAllContainer = async (page,pageSize) => {
  const pageNo = (page - 1) * pageSize;
  const response = await axios.get(
    page && pageSize ?
       `container/allContainerType/?page=${pageNo}&page_size=${pageSize}`
      : `container/allContainerType/`
  );
  return response;
};

export const getContainerTypeLimited= async (page, pageSize) =>{
  return await axios.get(`container/allContainerTypeLimited`);
}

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

export const getContainerManufacture = () => {
  return axios.get(`/container/getContainerManufacturer/`);
}

export const getContainerShape = () => {
  return axios.get(`/container/getContainerShape/`);
}
