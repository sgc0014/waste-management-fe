import { useSelector } from "react-redux";
import axios from "../../axiosConfig";
import dashboardAxios from "../../axiosConfig1";
import {  toast } from "react-toastify";


export const getLinkedContainers = async (
  customerIds,
  siteIds,
  region,
  city,
  zone,
  AuthData
) => {
 
  const response = await axios.get(
    `container/allContainerByPlaces/`,{
      params:{
        city_id: city && !!city.length ? city.join(","):null,
        zone_id: zone && !!zone.length ? zone.join(","):null,
        site_id: siteIds ? siteIds.join(","):null,
        region_id: region ? region.join(","):null,
        customer_id: customerIds && !!customerIds.length ? customerIds.join(",") :
         AuthData?.userDetails?.customer_id? AuthData?.userDetails?.customer_id: undefined,

      }
    }
  );
  return response;
};
export const getAllContainers = async (
  page,
  pageSize,
  customerIds,
  selectedContainerType,
  createdBy,
  search,
  locationIds,
  siteIds,
  region,
  city,
  zone,
date,
listType='all'
) => {
  const pageNo = (page - 1) * pageSize;
  let url = `container/allContainers/?page=${pageNo}&page_size=${pageSize}`;
  if (customerIds) url += `&customer_id=${customerIds}`;
  if (locationIds) url += `&location=${locationIds}`;

  if (siteIds && siteIds?.length > 0) url += `&site_id=${siteIds}`;
  if (city && city?.length > 0) url += `&city_id=${city}`;
  if (zone && zone?.length > 0) url += `&zone_id=${zone}`;
  if (region && region?.length > 0) url += `&region_id=${region}`;

  if (selectedContainerType) url += `&container_type_id=${selectedContainerType}`;
  if (createdBy) url += `&created_by=${createdBy}`;
  if (search) url += `&search=${search}`;
  if (date) url += `&date=${date}`;
  if (listType) url += `&listType=${listType}`;
  const response = await axios.get(
    page && pageSize ? url : `container/allContainers/`
  );
  return response;
};
export const getAllContainersLimited = async (
  page,
  pageSize,
  customerIds,
  selectedContainerType,
  createdBy,
  search,
  locationIds,
  siteIds,
  region,
  city,
  zone,

) => {
  let url = `container/allContainersLimited/?`;
  if (customerIds) url += `&customer_id=${customerIds}`;
  if (locationIds) url += `&location=${locationIds}`;

  if (siteIds && siteIds?.length > 0) url += `&site_id=${siteIds}`;
  if (city && city?.length > 0) url += `&city_id=${city}`;
  if (zone && zone?.length > 0) url += `&zone_id=${zone}`;
  if (region && region?.length > 0) url += `&region_id=${region}`;

  if (selectedContainerType) url += `&container_type_id=${selectedContainerType}`;
  if (createdBy) url += `&created_by=${createdBy}`;
  if (search) url += `&name=${search}`;
  const response = await axios.get(
    page && pageSize ? url : `container/allContainersLimited/`
  );
  return response;
};
export const getAllContainersCount = async (
  { city,zone,site, region, group, container,customerId }
) => {
  let url = `/container/total_container_count/?`;

  if (customerId) url += `&customer_id=${customerId}`;
  if (city && city?.length > 0) url += `&city=${city}`;
  if (zone && zone?.length > 0) url += `&zone=${zone}`;
  if (site && site?.length > 0) url += `&site=${site}`;
  if (region && region?.length > 0) url += `&region=${region}`;
  if (container && container?.length > 0) url += `&container=${container}`;
  if (group) url += `&container_group=${group}`;
  const response = await axios.get(
    url
  );
  return response;
};
export const getLinkedContainersCount = async (
  { containerId }
) => {
  let url = `/container/allPlacesByContainers/?`;

  if (containerId) url += `&container_id=${containerId}`;

  const response = await axios.get(
    url
  );
  return response;
};
export const getContainerDetails = async (containerList,cid) => {
  const finalContainer =
    containerList.map(elem => elem?.container_id).reduce((f, s) => `${f}','${s}`)
  const finalContainerIds =
    containerList.map(elem => elem?.id).reduce((f, s) => `${f}','${s}`)
  return dashboardAxios.post(`/api/container/latest_container_details`, {
    imei: finalContainer ? "'" + finalContainer + "'" : undefined,
    container_ids: finalContainerIds ? "'" + finalContainerIds + "'" : undefined,
    cid:cid


  })

}


export const getAllWasteFractions = async () => {
  const response = await axios.get(`container/getWasteFractions/`);
  return response;
};

export const getAllOerationalStatus = async () => {
  const response = await axios.get(`container/getOperationalStatus/`);
  return response;
};


export const addContainer = async (data) => {
  const response = await axios.post(`container/addContainer/`, data);
  return response;
};

export const DeleteSingleContainer = async (id) => {
  const response = axios.delete(`container/deleteSingleContainer/${id}/`);
  return response;
};

export const DeleteSelectedContainer = async (ids) => {
  const response = await axios.delete(
    `container/deleteSelectedContainer/${ids}/`
  );
  return response;
};

export const getSingleContainerDetail = async (id) => {
  return await axios.get(`container/accessSingleContainer/${id}/`);
};
export const updateSingleContainer = async (id, data) => {
  return await axios.patch(`container/updateSingleContainer/${id}/`, data);
};
export const updateContainerLatLng = async (containerIds) => {
  return await axios.post(`container/updateAllContainerLatLon/`,{
    container_id:containerIds.length ? containerIds : []
  });
};

export const getCustomer = async () => {
  return await axios.get(`contract/getCustomersForFilter`);
};

export const getAllContainerUser = async () => {
  return await axios.get(`container/allUserOfContainer`);
};

export const getContainerLimited = async () => {
  return await axios.get(`container/allContainers/`);
};

export const getContainerSiteIds = async (id) => {
  return await axios.get(`site_area/allSitesByUser/${id}/`);
}

export const getContainerLocations = async (page, pageSize) => {
  return await axios.get(`location/allLocationsLimited/`);
}


export const handleDownloadContainerCsv = async (setExporting) => {
  try {
    if(setExporting){
      setExporting(true)
    }
    const {data} = await axios.post(`container/exportAllContainersCsv/`);

    const response = await axios.get(`container/download_file/${data?.file_name}`);
    

    // Create a blob from the CSV data
    const blob = new Blob([response?.data], { type: 'text/csv' });

    // Create a temporary URL to the blob
    const url = window.URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'all_containers.csv');

    // Simulate a click on the link to initiate the download
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    if(setExporting){
      setExporting(false)
    }
    toast.success('File downloaded')

  } catch (error) {
    console.error('Error downloading CSV:', error);
    toast.error('Something went wrong.')
    if(setExporting){
      setExporting(false)
    }
  }
};
