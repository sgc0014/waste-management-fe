import axios from "../../axiosConfig";

export const getAllContainer = async (
  page,
  pageSize,
  customerIds,
  position,
  shape,
  manufacture,
  createdBy,
  search,
  listType='all'
) => {
  const pageNo = (page - 1) * pageSize;
  let url = `container/allContainerType/?page=${pageNo}&page_size=${pageSize}`;
  if (customerIds) url += `&customer_id=${customerIds}`;
  if (position) url += `&position=${position}`;
  if (shape) url += `&shape=${shape}`;
  if (manufacture) url += `&manufacture=${manufacture}`;
  if (createdBy) url += `&created_by=${createdBy}`;
  if (search) url += `&search=${search}`;
  if (listType) url += `&listType=${listType}`;
  const response = await axios.get(
    page && pageSize ? url : `container/allContainerType/`
  );
  return response;
};

export const getContainerTypeLimited = async (customerIds) => {
  let url = `container/allContainerTypeLimited/?`;
console.log('customerIds',customerIds)
  if (customerIds) url += `customer=${customerIds}&`;
console.log('url',url)


  return await axios.get(url);
}
export const getContainerCategory = async () => {
  let url = `container/allContainerCategory/`;
  return await axios.get(url);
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


export const updateSingleContainerType = async (id, data) => {
  return await axios.patch(`container/updateSingleContainerType/${id}/`, data)
}
export const getSingleContainerTypeDetail = async (id) => {
  return await axios.get(`container/accessSingleContainerType/${id}/`);
};
export const getContainerManufacture = () => {
  return axios.get(`/container/getContainerManufacturer/`);
}

export const getContainerShape = () => {
  return axios.get(`/container/getContainerShape/`);
}

export const getAllContainerTypeUser = async () => {
  return await axios.get(`container/allUserOfContainerType/`);
};

