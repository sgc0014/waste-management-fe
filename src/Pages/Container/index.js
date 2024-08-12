import React, { useEffect, useState } from "react";
import { Button, Col, Container, Dropdown, Row } from "react-bootstrap";

import { CustomizedButton, Header } from "../../Components/index.js";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import CustomPagination from "../../CustomPagination.js";
import { CheckIsItAccessible } from "../../Helper.js";
import { ViewContainerDialog } from "./ViewContainerDialog.js";
import { EditContainerDialog } from "./EditContainerDialog.js";
import { AddContainerDialog } from "./AddContainerDialog.js";
import addIconColor from "../../assets/images/add-iconColor.svg";
import errorPng from "../../assets/images/error.png";
import csvUpload from "../../assets/images/csv-upload.svg";
import download from "../../assets/images/download.svg";
import {
  DeleteSelectedContainer,
  DeleteSingleContainer,
  getAllContainerUser,
  getAllContainers,
  getAllOerationalStatus,
  getAllWasteFractions,
  getContainerDetails,
  getContainerLocations,
  getContainerSiteIds,
  getSingleContainerDetail,
  handleDownloadContainerCsv,
  updateContainerLatLng,
} from "../../API/Container/Container.js";
import { useDispatch, useSelector } from "react-redux";
import {
  ALL_CONTAINER_LOCATION,
  ALL_CONTAINER_SITE_IDS,
  ALL_CONTAINER_TYPE,
  ALL_CONTAINER_USER,
  Add_CONTAINER,
  DELETE_SINGLE_CONTAINER_SUCCESS,
  GET_ALL_CONTAINER_COUNT_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS,
  GET_ALL_CONTAINER_TYPE_SUCCESS,
  GET_ALL_OPERATIONAL_STATUS_SUCCESS,
  GET_ALL_WASTE_FRACTIONS_SUCCESS,
  GET_ALL_WORK_PLAN_SUCCESS,
  REMOVE_CONTAINER,
  SET_CONTAINER_LIST_TYPE,
} from "../../Redux/Action/types.js";
import { ToastContainer, toast } from "react-toastify";
import {
  getAllContainer,
  getContainerTypeLimited,
} from "../../API/Container/ContainerType.js";
import { getAllCitiesWithLimitedData } from "../../Redux/Action/cityAction.js";
import { getAllZonesWithLimitedData } from "../../Redux/Action/zoneAction.js";
import { getAllLocationWithLimitedData } from "../../Redux/Action/locationAction.js";
import {
  allCustomersList,
  getAllCustomerNamesList,
} from "../../Redux/Action/userAction.js";
import {
  getAllVehicleLimited,
  getAllVehicles,
} from "../../Redux/Action/fleetAction.js";
import DeleteAllContainerModal from "./DeleteAllContainerModal.js";
import { CSVModule } from "../../Components/CSV/CSVModule.js";
import {
  getLanguageBasedAlignmentTable,

} from "../../helpers/common.js";
import { FilterContainerDialog } from "./FilterContainerDialog.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { isArray } from "lodash";
import Detail from "../../Components/ContainerDetail/index.js";
import moment from "moment-timezone";
import {
  Button as MuiButton,
  Box,
  FormControlLabel,
  Popover,
  Typography,
  styled,
} from "@mui/material";
import { FilterAlt } from "@mui/icons-material";
import { StyledCheckbox } from "@/Components/StyledCheckbox.js";
import { getAllRegionWithLimitedData } from "@/Redux/Action/regionAction.js";
import { getAllSitesWithLimitedData } from "@/Redux/Action/siteAction.js";
import ListTab from "@/Components/ListTab.js";
import useDocumentGeneration from "@/hooks/useDocumentGeneration.js";
import { useTranslation } from "react-i18next";

const Typography5 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: "#B5B5C3",
}));

const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));
const ContainerList = () => {
  const { generateDoc, pendingProcess } = useDocumentGeneration(`container/exportAllContainersCsv/`, `container/task_status/` ,`container/download_file/`);
  const {t:translate} = useTranslation()

  const isExpired = !!(localStorage.getItem("is_expired") === "true");
  const dispatch = useDispatch();
  const [addContainerDialogShow, setAddContainerDialogShow] = useState(false);
  const [editContainerDialogShow, setEditContainerDialogShow] = useState(false);
  const [viewContainerDialogShow, setViewContainerDialogShow] = useState(false);
  const [filterContainerDialogShow, setFilterContainerDialogShow] =
    useState(false);
  const [uploadCsvVisible, setUploadCsvVisible] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [selectedContainer, setSelectedContainer] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalLengthContainer, setTotalLengthContainer] = useState(0);

  const {
    allContainers,
    allContainerType,
    allContainerUser,
    allOperationalStatus,
    allWorkPlan,
    allWasteFractions,
    allContainerLocations,
    allContainerSiteIds,
    listType
  } = useSelector((state) => state.containerReducer);
  const [exporting, setExporting] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [containerDate, setContainerDate] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState([]);
  const [selectedSiteId, setSelectedSiteId] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState([]);
  const [selectedCity, setSelectedCity] = useState([]);
  const [selectedZone, setSelectedZone] = useState([]);

  const [selectedContainerType, setSelectedContainerType] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [searchString, setSearchString] = useState("");
  const [deleteSelectedId, setDeleteSelectedId] = useState(null);
  const [ScheduleDataId, setScheduleDataId] = useState("");
  const authState = useSelector((state) => state.authReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Locations } = useSelector((state) => state.locationReducer);
  const {
    AuthData: { user_id },
  } = useSelector((state) => state.authReducer);
  const debouncedSearch = useDebounce(searchString, 600);
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const [singleContainer, setSingleContainer] = useState({});
  const [active, setActive] = useState('all');


  const [initial, setInitial] = useState(false);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  const applyUpdateContainerLatLng = () => {
    updateContainerLatLng(selectedContainer)
      .then((res) => {
        toast.success("All container lat and lng updated!!");
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const getAllContainerList = (
    page,
    customerId,
    selectedContainerType,
    createdBy,
    debouncedSearch,
    locationId,
    siteId,
   
  ) => {
    const customerIds = selectedCustomer.map((item) => item.id);
    const locationIds = selectedLocation.map((item) => item?.id);
    const siteIds = selectedSiteId.map((item) => item?.id);
    const regionIds = selectedRegion.map((item) => item?.id);
    const cityIds = selectedCity.map((item) => item?.id);
    const zoneIds = selectedZone.map((item) => item?.id);
    getAllContainers(
      page ?? currentPage,
      10,
      customerIds.join(","),
      selectedContainerType,
      createdBy,
      debouncedSearch,
      locationIds.join(","),
      siteIds.join(","),
      regionIds.join(","),
      cityIds.join(","),
      zoneIds.join(","),
      null,
      active
    )
      .then((response) => {
        console.log("testContainer", response);
        setInitial(true);
        getContainerDetails(
          response?.data?.results,
          authState?.AuthData?.userDetails?.customer_id ?? undefined
        )
          .then((containerDetails) => {
            console.log("all container --> ", containerDetails);
            console.log("totalPage", response?.data);
            const newContainerData = response?.data?.results.map((el) => {
              const detailedContainerInfo = containerDetails?.data?.find(
                (data) => data?.CONTAINER_ID === el?.container_id
              );
              if (detailedContainerInfo) {
                return {
                  ...el,
                  ...detailedContainerInfo,
                };
              }
              return el;
            });
            console.log("all containers normal====>", response?.data?.results);
            console.log("all containers all normal====>", newContainerData);

            dispatch({
              type: GET_ALL_CONTAINER_SUCCESS,
              payload: isArray(newContainerData)
                ? newContainerData
                : response?.data?.results,
            });
            dispatch({
              type: GET_ALL_CONTAINER_COUNT_SUCCESS,
              payload: response?.data?.total,
            });
            setTotalLengthContainer(response?.data?.total);
          })
          .catch((error) => {
            dispatch({
              type: GET_ALL_CONTAINER_SUCCESS,
              payload: response?.data?.results,
            });
            dispatch({
              type: GET_ALL_CONTAINER_COUNT_SUCCESS,
              payload: 0,
            });
          });

        setTotalLengthContainer(response?.data?.total);
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };
  // useEffect(() => {
  //   getAllContainerList();
  // }, []);
  useEffect(() => {
    if (initial) {
      !Object.keys(AllCustomer)?.includes("results") &&
        dispatch(allCustomersList());
      !Object.keys(allContainerType)?.includes("results") &&
        getContainerTypeLimited()
          .then((response) => {
            dispatch({
              type: ALL_CONTAINER_TYPE,
              payload: response?.data,
            });
          })
          .catch((error) => {
            toast.error("Something went wrong. Please try again!!");
          });
      allContainerUser.length === 0 &&
        getAllContainerUser()
          .then((response) => {
            dispatch({
              type: ALL_CONTAINER_USER,
              payload: response?.data?.results,
            });
          })
          .catch((error) => {
            toast.error("Something went wrong. Please try again!!");
          });
      allContainerSiteIds.length === 0 &&
        getContainerSiteIds(user_id)
          .then((response) => {
            dispatch({
              type: ALL_CONTAINER_SITE_IDS,
              payload: response?.data?.results,
            });
          })
          .catch((error) => {
            toast.error("Something went wrong. Please try again!!");
          });
      allContainerLocations.length === 0 &&
        getContainerLocations()
          .then((response) => {
            dispatch({
              type: ALL_CONTAINER_LOCATION,
              payload: response?.data?.results,
            });
          })
          .catch((error) => {
            toast.error("Something went wrong. Please try again!!");
          });
      Cities.length === 0 && dispatch(getAllCitiesWithLimitedData());
      Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
      Locations.length === 0 && dispatch(getAllLocationWithLimitedData());
      dispatch(getAllRegionWithLimitedData());
      dispatch(getAllSitesWithLimitedData());
      allWasteFractions?.length === 0 &&
        getAllWasteFractions()
          .then((response) => {
            dispatch({
              type: GET_ALL_WASTE_FRACTIONS_SUCCESS,
              payload: response?.data?.results,
            });
          })
          .catch((error) => {
            toast.error("Something went wrong. Please try again!!");
          });
      allOperationalStatus?.length === 0 &&
        getAllOerationalStatus()
          .then((response) => {
            dispatch({
              type: GET_ALL_OPERATIONAL_STATUS_SUCCESS,
              payload: response?.data?.results,
            });
          })
          .catch((error) => {
            toast.error("Something went wrong. Please try again!!");
          });

      Vehicles?.length === 0 && dispatch(getAllVehicleLimited());
    }
  }, [initial]);

  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedContainer = [];
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedContainer.push(parseInt(key));
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedContainer(selectedContainer);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
        setSelectedContainer([]);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  useEffect(() => {
    const customerIds = selectedCustomer.map((item) => item.id);
    const locationIds = selectedLocation.map((item) => item?.id);
    const siteIds = selectedSiteId.map((item) => item?.id);
    const regionIds = selectedRegion.map((item) => item?.id);
    const cityIds = selectedCity.map((item) => item?.id);
    const zoneIds = selectedZone.map((item) => item?.id);
    getAllContainerList(
      1,
      customerIds.join(","),
      selectedContainerType,
      createdBy,
      debouncedSearch,
      locationIds.join(","),
      siteIds.join(","),
      regionIds.join(","),
      cityIds.join(","),
      zoneIds.join(",")
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch,active]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);

    console.log("all container search", value);
  };

  const singleDeleteData = () => {
    let id = deleteSelectedId;
    const deletedData = allContainers?.find((item) => item?.id === id);
    dispatch({ type: REMOVE_CONTAINER, payload: id });
    DeleteSingleContainer(id)
      .then((response) => {
        getAllContainerList();
        dispatch({
          type: DELETE_SINGLE_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });

        toast.success("Container delete successfully!!");
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER,
          payload: deletedData,
        });
        toast.error("Something went wrong. Please try again!!");
      });
    setDeleteSelectedId(null);
    setShowMultipleDeleteModal(false);
  };
  const onSingleDelete = (id) => {
    setShowMultipleDeleteModal(true);
    setDeleteSelectedId(id);
  };
  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };
  const handleAllChange = (e) => {
    let newDatas = [];
    allContainers?.forEach((data) => {
      if (data?.disable_action === false) {
        if (CheckboxList.length > 0) {
          newDatas = CheckboxList?.forEach((Checkbox) => {
            return { ...Checkbox, [data.id]: e.target.checked };
          });
        } else {
          newDatas = { ...newDatas, [data.id]: e.target.checked };
        }
      }
    });
    setCheckboxList(newDatas);
  };
  console.log("CheckboxList", selectedContainer);
  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      getAllContainerList(page);
    }
  };
  const handleMultipleLocationDelete = () => {
    if (deleteSelectedId != null) {
      singleDeleteData();
      return;
    }
    const Ids = selectedContainer.join(",");
    dispatch({ type: REMOVE_CONTAINER, payload: selectedContainer });
    setShowMultipleDeleteModal(false);
    setbuttonVisible(false);
    setCheckboxList([]);
    DeleteSelectedContainer(Ids)
      .then((response) => {
        getAllContainerList();
        dispatch({
          type: DELETE_SINGLE_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });

        toast.success("Container delete successfully!!");
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER,
          payload: allContainers?.filter((item) =>
            selectedContainer?.includes(item?.id)
          ),
        });
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const openEditContainerModal = (data) => {
    getSingleContainerDetail(data?.id).then((response) => {
      setSingleContainer(response?.data);
      setEditContainerDialogShow(true);
    });
  };

  const setScheduleData = (id) => {
    if (!ScheduleDataId) setScheduleDataId(id);
    else setScheduleDataId("");
  };

  const handleFilterModal = () => {
    if (!filterContainerDialogShow) {
      setFilterContainerDialogShow(true);
    } else {
      setFilterContainerDialogShow(false);
    }
  };

  const handleApply = () => {
    setFilterContainerDialogShow(false);
    const customerIds = selectedCustomer.map(
      (selectedWasteFractionsDetails) => selectedWasteFractionsDetails.id
    );
    const locationIds = selectedLocation.map((item) => item?.id);
    const siteIds = selectedSiteId.map((item) => item?.id);
    const regionIds = selectedRegion.map((item) => item?.id);
    const cityIds = selectedCity.map((item) => item?.id);
    const zoneIds = selectedZone.map((item) => item?.id);

    getAllContainers(
      currentPage,
      10,
      customerIds.join(","),
      selectedContainerType,
      createdBy,
      debouncedSearch,
      locationIds.join(","),
      siteIds.join(","),
      regionIds.join(","),
      cityIds.join(","),
      zoneIds.join(","),
      containerDate,
      active
    )
      .then((response) => {
        console.log("all containers====>", response?.data?.results);
        setTotalLengthContainer(response?.data?.total);
        getContainerDetails(
          response?.data?.results,
          authState?.AuthData?.userDetails?.customer_id ?? undefined
        )
          .then((containerDetails) => {
            console.log("all container --> ", containerDetails);
            const newContainerData = response?.data?.results.map((el) => {
              const detailedContainerInfo = containerDetails?.data?.find(
                (data) => data?.CONTAINER_ID === el?.container_id
              );
              if (detailedContainerInfo) {
                return {
                  ...el,
                  ...detailedContainerInfo,
                };
              }
              return el;
            });
            console.log(
              "all containers r normal====>",
              response?.data?.results,
              response?.data
            );
            console.log("all containers  r all normal====>", newContainerData);
            dispatch({
              type: GET_ALL_CONTAINER_SUCCESS,
              payload: isArray(newContainerData)
                ? newContainerData
                : response?.data?.results,
            });
            dispatch({
              type: GET_ALL_CONTAINER_COUNT_SUCCESS,
              payload: response?.data?.total,
            });
            setFilterContainerDialogShow(false);
            // setTotalLengthContainer(response?.data?.total);
            setCurrentPage(1);
          })
          .catch((error) => {
            dispatch({
              type: GET_ALL_CONTAINER_SUCCESS,
              payload: response?.data?.results,
            });
            dispatch({
              type: GET_ALL_CONTAINER_COUNT_SUCCESS,
              payload: response?.data?.total,
            });
          });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };

  const setContainerOnAction = () => {
    const customerIds = selectedCustomer.map((item) => item.id);
    const locationIds = selectedLocation.map((item) => item?.id);
    const siteIds = selectedSiteId.map((item) => item?.id);
    const regionIds = selectedRegion.map((item) => item?.id);
    const cityIds = selectedCity.map((item) => item?.id);
    const zoneIds = selectedZone.map((item) => item?.id);
    getAllContainerList(
      currentPage,
      customerIds.join(","),
      selectedContainerType,
      createdBy,
      debouncedSearch,
      locationIds.join(","),
      siteIds.join(","),
      regionIds.join(","),
      cityIds.join(","),
      zoneIds.join(",")
    );
  };

  const sensorError = (item) =>
    Number(item?.HEIGHT) === 99 || Number(item?.HEIGHT) === 9999 ? true : false;

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const [headCells, setHeadCells] = React.useState([
    {
      id: "container_name",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Container Name"),
      visible: true,
      sortKey: "container_name",
    },
    {
      id: "container_id",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("CONTAINER_ID"),
      visible: true,
      sortKey: "container_id",
    },
    {
      id: "container_type",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("TYPE"),
      visible: true,
      sortKey: "container_type",
    },
    {
      id: "address",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("ADDRESS"),
      visible: true,
      sortKey: "address",
    },
    {
      id: "sensor_id",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("SENSOR_ID"),
      visible: false,
      sortKey: "sensor_id",
    },
    {
      id: "sim_id",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Sim_ID"),
      visible: true,
      sortKey: "sim_id",
    },
    {
      id: "code_id",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Code ID"),
      visible: true,
      sortKey: "code_id",
    },
    {
      id: "city",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("City"),
      visible: true,
      sortKey: "city",
    },
    {
      id: "zone",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Zone"),
      visible: true,
      sortKey: "zone",
    },
    {
      id: "region",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Region"),
      visible: true,
      sortKey: "region",
    },
    {
      id: "site",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Site"),
      visible: true,
      sortKey: "site",
    },
    {
      id: "location",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Location"),
      visible: false,
      sortKey: "location",
    },
    // {
    //   id: 'empty_alarm',
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate("Empty_alarm"),
    //   visible: true,
    //   sortKey: 'empty_alarm'
    // },
    // {
    //   id: 'full_alarm',
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate("Full_alarm"),
    //   visible: true,
    //   sortKey: 'full_alarm'
    // },
    {
      id: "customer",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Customer"),
      visible: CheckIsItAccessible("assignCustomer", "customer") && true,
      sortKey: "customer",
    },
    {
      id: "LAST_COLLECTION",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("LAST_COLLECTION"),
      visible: true,
      sortKey: "LAST_COLLECTION",
    },
    {
      id: "status",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("status"),
      visible: true,
      sortKey: "status",
    },
    {
      id: "UPDATED_AT",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("LAST_UPDATE"),
      visible: true,
      sortKey: "UPDATED_AT",
    },
  ]);

  const handleSelect = () => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible: !isAllSelected ? false : true,
        };
      })
    );
  };
  const isAllSelected = headCells?.find((el) => !el?.visible);

  const hideHeader = (selected) => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible:
            head?.id === selected?.id ? !selected?.visible : head?.visible,
        };
      })
    );
  };

  return (
    <LayoutContainer>
      <div className="cls dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>

          <ToastContainer />
          <CSVModule
            visibility={uploadCsvVisible}
            setVisibility={setUploadCsvVisible}
            onSuccess={() => getAllContainerList(1)}
            uploadURL={"/container/uploadContainerCSV/"}
            downloadURL={"container/download_file/container_template.csv"}
          />
          <Row>
            <Col lg={12}>
              <Detail
                openDialog={ScheduleDataId}
                setOpenDialog={setScheduleDataId}
                noBtn={true}
              />
              <ListTab
                tabs={[
                  { title: "All Containers", value: "all" },
                  { title: "My Containers", value: "user" },
                  { title: "Shared Containers", value: "shared" },
                ]}
                active={active}
                setActive={setActive}
              
              />

              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <div className="search-box">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M10 18a7.952 7.952 0 0 0 4.897-1.688l4.396 4.396 1.414-1.414-4.396-4.396A7.952 7.952 0 0 0 18 10c0-4.411-3.589-8-8-8s-8 3.589-8 8 3.589 8 8 8zm0-14c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6z"></path>
                      </svg>
                      <input
                        placeholder={translate("Search")}
                        type="search"
                        className="form-control"
                        value={searchString}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </div>
                    <div className="filter-box">
                      <Button
                        type="button"
                        className="btn btn-filter btn"
                        onClick={handleFilterModal}
                      >
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 20 20"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                            clipRule="evenodd"
                          ></path>
                        </svg>{" "}
                        {translate("Filter")}
                      </Button>
                      {filterContainerDialogShow && (
                        <FilterContainerDialog
                          onHide={() => setFilterContainerDialogShow(false)}
                          containerDate={containerDate}
                          setContainerDate={setContainerDate}
                          selectedCustomer={selectedCustomer}
                          setSelectedCustomer={setSelectedCustomer}
                          selectedLocation={selectedLocation}
                          setSelectedLocation={setSelectedLocation}
                          selectedSiteId={selectedSiteId}
                          setSelectedSiteId={setSelectedSiteId}
                          selectedRegion={selectedRegion}
                          setSelectedZone={setSelectedZone}
                          selectedZone={selectedZone}
                          setSelectedCity={setSelectedCity}
                          selectedCity={selectedCity}
                          setSelectedRegion={setSelectedRegion}
                          selectxedContainerType={selectedContainerType}
                          setSelectedContainerType={setSelectedContainerType}
                          createdBy={createdBy}
                          setCreatedBy={setCreatedBy}
                          handleApply={handleApply}
                        />
                      )}
                    </div>
                    <div className="filter-box">
                      <Button
                        type="button"
                        className="btn btn-filter btn"
                        onClick={handleClick}
                      >
                        {translate("Headers")}
                      </Button>
                    </div>
                    <div className="filter-box">
                      <Button
                        type="button"
                        style={{ width: "162px" }}
                        className="btn btn-filter btn"
                        onClick={applyUpdateContainerLatLng}
                      >
                        {translate("Update Lat and lng")}
                      </Button>
                    </div>

                    <Popover
                      open={open}
                      anchorEl={anchorEl}
                      onClose={handleClose}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                      disableScrollLock={true}
                      PaperProps={{
                        sx: {
                          boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
                          borderRadius: "6px",
                          marginTop: "6px",
                          padding: "24px 2px 2px 19px",
                          width: "209px",
                        },
                      }}
                    >
                      <Box display={"flex"} flexDirection={"column"}>
                        <Box
                          display={"flex"}
                          gap={"10px"}
                          alignItems={"center"}
                          p={"5px 19px 10px 0"}
                        >
                          <MuiButton onClick={handleSelect} fullWidth>
                            <Typography5>
                              {isAllSelected
                                ? translate("Select")
                                : translate("Deselect")}{" "}
                              {translate("all")}
                            </Typography5>
                          </MuiButton>
                        </Box>
                        {headCells?.map((head) => (
                          <FormControlLabel
                            sx={{
                              flexDirection: "row-reverse",
                              marginRight: 0,
                              marginLeft: "0",
                              justifyContent: "space-between",
                            }}
                            control={
                              <StyledCheckbox
                                isActive={head?.visible}
                                checked={head?.visible}
                                onClick={() => hideHeader(head)}
                              />
                            }
                            label={<CheckboxLabel>{head?.label}</CheckboxLabel>}
                          />
                        ))}
                      </Box>
                    </Popover>
                  </div>
                  {buttonVisible ? (
                    <div className="delete-items">
                      <div>
                        <span>{CheckboxListCount}</span> {translate("Selected")}
                      </div>
                      {CheckIsItAccessible("delete", "container") && (
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => setShowMultipleDeleteModal(true)}
                        >
                          {translate("Delete_Selected")}
                        </Button>
                      )}
                    </div>
                  ) : (
                    <div className="table-top-right">
                       <CustomizedButton
                          variant=""
                          className="btn btn-opacity"
                          disabled={pendingProcess}
                          onClick={() => {
                           generateDoc()
                          }}
                          style={{ justifyContent: "center" }}
                          name={
                            pendingProcess
                              ? translate("Exporting")
                              : translate("Export List")
                          }
                        />
                      {!isExpired &&
                        CheckIsItAccessible("add", "container") && (
                          <>
                            <CustomizedButton
                              variant=""
                              className="btn btn-opacity"
                              onClick={() => {
                                setUploadCsvVisible(true);
                              }}
                              icon={csvUpload}
                              name={translate("Import_from_CSV")}
                            />
                            <CustomizedButton
                              variant=""
                              className="btn btn-opacity"
                              onClick={() => {
                                setAddContainerDialogShow(true);
                              }}
                              icon={addIconColor}
                              name={translate("Add_Container")}
                            />
                          </>
                        )}
                    </div>
                  )}
                </div>
                <div className="dashboard-table location-table">
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th style={getLanguageBasedAlignmentTable()}>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                                onChange={(e) => handleAllChange(e)}
                              />
                            </div>
                          </th>
                          {headCells
                            .filter((el) => el?.visible)
                            .map((el) => (
                              <th style={getLanguageBasedAlignmentTable()}>
                                {el?.label}
                              </th>
                            ))}
                        </tr>
                      </thead>
                      <tbody>
                        {console.log("allContainers", allContainers)}
                        {allContainers?.map((item, index) => (
                          <tr key={index}>
                            <td style={getLanguageBasedAlignmentTable()}>
                              <div className="table-check-box">
                                {item?.disable_action === false &&
                                 item?.is_shared === false && (
                                  <input
                                    aria-label="option 1"
                                    type="checkbox"
                                    className="form-check-input"
                                    onChange={(e) =>
                                      handleSingleChecked(e, item.id)
                                    }
                                    checked={CheckboxList[item.id]}
                                  />
                                )}
                              </div>
                            </td>
                            {headCells
                              .filter((el) => el?.visible)
                              .map((el) =>
                                el?.id === "city" ? (
                                  <td
                                    style={{
                                      ...getLanguageBasedAlignmentTable(),
                                      minWidth: "60px",
                                    }}
                                  >
                                    {item?.link_city
                                      ? item?.link_city?.name
                                      : "-"}
                                  </td>
                                ) : el?.id === "zone" ? (
                                  <td
                                    style={{
                                      ...getLanguageBasedAlignmentTable(),
                                      minWidth: "60px",
                                    }}
                                  >
                                    {item?.link_zone
                                      ? item?.link_zone?.name
                                      : "-"}
                                  </td>
                                ) : el?.id === "region" ? (
                                  <td
                                    style={{
                                      ...getLanguageBasedAlignmentTable(),
                                      minWidth: "60px",
                                    }}
                                  >
                                    {item?.link_region
                                      ? item?.link_region?.name
                                      : "-"}
                                  </td>
                                ) : el?.id === "site" ? (
                                  <td
                                    style={{
                                      ...getLanguageBasedAlignmentTable(),
                                      minWidth: "60px",
                                    }}
                                  >
                                    {item?.link_site
                                      ? item?.link_site?.name
                                      : "-"}
                                  </td>
                                ) : el?.id === "location" ? (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {item?.link_location
                                      ? item?.link_location?.name
                                      : "-"}
                                  </td>
                                ) : el?.id === "customer" ? (
                                  <td
                                    style={{
                                      ...getLanguageBasedAlignmentTable(),
                                      minWidth: "72px",
                                    }}
                                  >
                                    {item?.customer
                                      ? item?.customer
                                          ?.map((el) => el?.customer_name)
                                          .join(", ")
                                      : "-"}
                                  </td>
                                ) : el?.id === "UPDATED_AT" ? (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <p style={{ minWidth: "72px" }}>
                                      {moment
                                        .utc(item?.UPDATED_AT)
                                        .tz("Israel")
                                        .format("LT ddd, MMM DD") ?? "-"}
                                    </p>
                                  </td>
                                ) : el?.id === "status" ? (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <div className="progress">
                                      <div
                                        className={
                                          sensorError(item)
                                            ? ""
                                            : item?.FULL_ALARM === 1
                                            ? "bg-danger"
                                            : item?.ACTUAL_VOLUME <=
                                              item?.EMPTY_ALARM_THRESHOLD
                                            ? "bg-success"
                                            : "bg-warning"
                                        }
                                        style={{
                                          width: `${item?.ACTUAL_VOLUME ?? 0}%`,
                                          background: sensorError(item)
                                            ? "#d7d7d7"
                                            : "",
                                        }}
                                        role="progressbar"
                                        aria-valuenow={
                                          item?.ACTUAL_VOLUME ?? "100"
                                        }
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                      ></div>
                                    </div>
                                    <span className="tabel-zone">
                                      {item?.ACTUAL_VOLUME
                                        ? item?.ACTUAL_VOLUME + "%"
                                        : "0%"}
                                      {sensorError(item) ? (
                                        <img
                                          src={errorPng}
                                          style={{
                                            maxWidth: "24px",
                                            marginLeft: "5px",
                                          }}
                                        />
                                      ) : (
                                        ""
                                      )}
                                    </span>
                                  </td>
                                ) : el?.id === "LAST_COLLECTION" ? (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <div className="tableBadge">
                                      <span
                                        onClick={() => {
                                          setScheduleData(item);
                                        }}
                                        className="tableBadge-schedule badge"
                                      >
                                        {translate("See_update")}
                                      </span>
                                    </div>
                                    {/* {ScheduleDataId === item?.id &&
                                item?.last_collections?.[0] ? (
                                <div className="schedule-box">
                                  <ul>
                                    <li>
                                      <span className="text-dark fw-bold">
                                        {translate("Last_Collection")}
                                      </span>{" "}
                                      :{" "}
                                      {
                                        item?.last_collections?.[0]
                                          ?.collection_time
                                      }
                                    </li>
                                    <li>
                                      <span className="text-dark fw-bold">
                                        {" "}
                                        {translate("Vehicle")}
                                      </span>{" "}
                                      : {item?.last_collections?.[0]?.vehicle}
                                    </li>
                                    <li>
                                      <span className="text-dark fw-bold">
                                        {translate("Driver")}{" "}
                                      </span>
                                      : {item?.last_collections?.[0]?.driver}
                                    </li>
                                  </ul>
                                </div>
                              ) : null} */}
                                  </td>
                                ) : el?.id === "address" ? (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <p className="address-data">
                                      {item?.address}
                                    </p>
                                    <span className="tabel-zone">
                                      {item?.zone?.name}, {item?.city?.name}
                                    </span>
                                  </td>
                                ) : el?.id === "container_type" ? (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {item?.container_type?.name}
                                  </td>
                                ) : (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {item[el?.id]}
                                  </td>
                                )
                              )}

                            <td style={getLanguageBasedAlignmentTable()}>
                              <Dropdown className="action-dropdown">
                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                  {" "}
                                  {translate("Action")}{" "}
                                </Dropdown.Toggle>
                                <Dropdown.Menu
                                  style={{
                                    textAlign:
                                      localStorage.getItem("language") === "he"
                                        ? "right"
                                        : "left",
                                  }}
                                >
                                  {CheckIsItAccessible("view", "container") ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        getSingleContainerDetail(item?.id).then((response) => {
                                          setSingleContainer(response?.data);
                                          setViewContainerDialogShow(true);
                                        });
                                      }}
                                    >
                                      {translate("View")}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}

                                  {item?.disable_action === false &&
                                  item?.is_shared === false &&
                                  CheckIsItAccessible("change", "container") ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() =>
                                        openEditContainerModal(item)
                                      }
                                    >
                                      {translate("Edit")}{" "}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                  {item?.disable_action === false &&
                                   item?.is_shared === false &&
                                  CheckIsItAccessible("delete", "container") ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        onSingleDelete(item?.id);
                                        // getAllContainerTypeList();
                                      }}
                                    >
                                      {" "}
                                      {translate("Delete")}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                </Dropdown.Menu>
                              </Dropdown>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <Row style={{ display: "flex-end" }}>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={totalLengthContainer}
                        pageSize={10}
                        onPageChange={(page) => handlePageChange(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
              {/* =============================== */}
              {/* View Container start*/}
              {viewContainerDialogShow && (
                <ViewContainerDialog
                  onHide={() => setViewContainerDialogShow(false)}
                  data={singleContainer}
                  openEditContainer={() => setViewContainerDialogShow(true)}
                  setContainerOnAction={setContainerOnAction}
                />
              )}
              {/* View Container  end*/}
              {/* =================================================== */}
              {/* Edit Container start */}
              {editContainerDialogShow && (
                <EditContainerDialog
                  singleContainer={singleContainer}
                  onHide={() => setEditContainerDialogShow(false)}
                  setContainerOnAction={setContainerOnAction}
                />
              )}
              {/* Edit Container end */}
              {/* =================================================== */}
              {/* Add New Container  start */}
              {addContainerDialogShow && (
                <AddContainerDialog
                  onHide={() => setAddContainerDialogShow(false)}
                  setCurrentPage={setCurrentPage}
                  setContainerOnAction={setContainerOnAction}
                />
              )}
              {/* Add New Container end */}
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    {translate("Created_by")}{" "}
                    <button>{translate("Projaix")}</button>
                  </p>
                </div>
                {/* <div className="footer-right">
                  <Nav.Link>About</Nav.Link>
                  <Nav.Link>Support</Nav.Link>
                  <Nav.Link>Purchase</Nav.Link>
                </div> */}
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <DeleteAllContainerModal
        ShowMultipleDeleteModal={ShowMultipleDeleteModal}
        handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
        handleMultipleLocationDelete={handleMultipleLocationDelete}
      />
    </LayoutContainer>
  );
};

export default ContainerList;
