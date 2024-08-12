import "bootstrap/dist/css/bootstrap.min.css";
import moment from "moment";
import { useEffect, useState } from "react";
import {
  Button,
  Col,
  Container,
  Dropdown,
  Form,
  Nav,
  Row,
  Table,
} from "react-bootstrap";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Arrow } from "../../Components/Arrow.js";
import { CSVModule } from "../../Components/CSV/CSVModule.js";
import Header from "../../Components/Header/index.js";
import { AddGroup, CustomizedButton } from "../../Components/index.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import "../../Css/LocationTable.css";
import CustomPagination from "../../CustomPagination.js";
import { CheckIsItAccessible } from "../../Helper.js";
import {
  deleteLocationByModelId,
  deleteSelectedLocations,
  getAllCreatedByLocation,
  getAllLocationWithLimitedData,
  getLocationDetail,
  getLocationGroupsList,
  getLocationTypesList,
  saveLocationToGroup,
  setInitialVal,
  updateLocationDetail,
} from "../../Redux/Action/locationAction.js";
import { EDIT_LOCATION_FAILED } from "../../Redux/Action/types.js";
import { getAllCustomerNamesList } from "../../Redux/Action/userAction.js";
import addIconColor from "../../assets/images/add-iconColor.svg";
import csvUpload from "../../assets/images/csv-upload.svg";
import { validateLocationDetails } from "../../helpers/Validation.js";
import {
  getLanguageBasedAlignmentTable,
} from "../../helpers/common.js";
import AddLocation from "./AddLocation.js";
import AddLocationTypeModal from "./AddLocationModal.js";
import DeleteAllLocationModal from "./DeleteAllLocationModal.js";
import DeleteLocationModal from "./DeleteLocationModal.js";
import EditLocationModal from "./EditLocation.js";
import FilterLocationModal from "./FilterLocationModal.js";
import ViewLocationModal from "./ViewLocationModal.js";
import { getAllCitiesWithLimitedData } from "@/Redux/Action/cityAction.js";
import { getAllZonesWithLimitedData } from "@/Redux/Action/zoneAction.js";
import { getAllSitesWithLimitedData } from "@/Redux/Action/siteAction.js";
import {
  deleteSelectedRegion,
  deleteSingleRegion,
  getRegionList,
  getRegionTypesList,
  handleDownloadCsv,
} from "@/Redux/Action/regionAction.js";
import ListTab from "@/Components/ListTab.js";
import useDocumentGeneration from "@/hooks/useDocumentGeneration.js";
import { useTranslation } from "react-i18next";
let PageSize = 10;

function Location() {
  const dispatch = useDispatch();
  const { generateDoc, pendingProcess } = useDocumentGeneration(`region/exportAllRegionsCsv/`, `region/task_status/` ,`region/download_file/`);
  const {t:translate} = useTranslation()


  const { allLocationType, deleteLocationById } = useSelector(
    (state) => state.locationReducer
  );
  const {
    allRegion,
    SuccessAddRegion,
    allRegionType,
    SuccessDeleteRegion,
    SuccessUpdateRegion,
  } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { Cities } = useSelector((state) => state.cityReducer);

  const [typeModalStatus, setTypeModalStatus] = useState(false);
  const [orderByAsc, setOrderByAsc] = useState(false);
  const [exporting, setExporting] = useState(false);

  const [visibilityAddLocationModel, setVisibilityAddLocationModel] =
    useState(false);

  const [visibilityEditLocationModel, setVisibilityEditLocationModel] =
    useState(false);
  const [locationDetailsForEdit, setLocationDetailsForEdit] = useState({});

  const [visibilityViewLocationModel, setVisibilityViewLocationModel] =
    useState(false);
  const [locationDetailsForView, setLocationDetailsForView] = useState({});

  const [deleteLocationTypeModelBase, setDeleteLocationTypeModelBase] =
    useState(false);
  const [visibilityDeleteLocationModel, setVisibilityDeleteLocationModel] =
    useState(false);
  const [locationDetailsForDelete, setLocationDetailsForDelete] = useState({});

  const [addLocationTypeModelBase, setAddLocationTypeModelBase] =
    useState(false);
  const [visibilityAddLocationTypeModel, setVisibilityAddLocationTypeModel] =
    useState(false);

  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { AuthData, userProfile } = useSelector((state) => state.authReducer);

  const { successUpdateLocation } = useSelector(
    (state) => state.locationReducer
  );
  const handleLocationGroupModalCloseLG = () =>
    setshowLocationGroupModalLG(false);
  const handleGroupModalClose = () => setshowGroupModal(false);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const [showGroupModal, setshowGroupModal] = useState(false);
  const [showLocationGroupModalLG, setshowLocationGroupModalLG] =
    useState(false);
  const [selectAllLocation, setSelectAllLocation] = useState(false);
  const [showPopup, setshowPopup] = useState(false);
  const [coords, setcoords] = useState({ lat: "", lng: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const [editId, setEditId] = useState("");
  const [locationGroup, setLocationGroup] = useState("");
  const [CheckboxList, setCheckboxList] = useState([]);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedLocation, setSelectedLocation] = useState([]);
  const [selectedFilterSites, setSelectedFilterSites] = useState([]);
  const [selectedFilterCity, setSelectedFilterCity] = useState([]);
  const [selectedFilterLocation, setSelectedFilterLocation] = useState([]);

  const [AddLocationBtnType, setAddLocationBtnType] = useState("");
  const [LocationTypeFilter, setLocationTypeFilter] = useState("");
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [FilterModal, setFilterModal] = useState(false);
  const [LocationTypeAndCreatedByFilter, setLocationTypeAndCreatedByFilter] =
    useState([]);
  const [LocationCreatedByFilter, setLocationCreatedByFilter] = useState([]);
  const [queryString, setQueryString] = useState("");
  const [searchString, setSearchString] = useState("");
  const [paginationMode, setPaginationMode] = useState("");
  const [uploadCsvVisible, setUploadCsvVisible] = useState(false);
  const debouncedSearch = useDebounce(searchString, 600);
  const isExpired = !!(localStorage.getItem("is_expired") === "true");
  const [initial, setInitial] = useState(false);
  const [active, setActive] = useState('all');

  const handleSaveLocationGroup = () => {
    if (locationGroup !== "") {
      const requestData = { locationId: editId, groupId: locationGroup };
      dispatch(saveLocationToGroup(requestData));
    } else {
      toast.error("Please select location group");
    }
  };

  const onDeleteLocationModalHide = () => {
    setVisibilityDeleteLocationModel(false);
    if (deleteLocationTypeModelBase === "EDIT") {
      setVisibilityEditLocationModel(true);
    } else if (deleteLocationTypeModelBase === "VIEW") {
      setVisibilityViewLocationModel(true);
    }
  };

  const onDeleteLocationModalCancel = () => {
    setVisibilityDeleteLocationModel(false);
    if (deleteLocationTypeModelBase === "EDIT") {
      setVisibilityEditLocationModel(true);
    } else if (deleteLocationTypeModelBase === "VIEW") {
      setVisibilityViewLocationModel(true);
    }
  };

  const onDeleteLocationModalDelete = () => {
    dispatch(
      deleteSingleRegion(locationDetailsForDelete?.id, () => {
        const customerIds = CustomersFilter.map((data) => data.id);
        dispatch(
          getRegionList(currentPage, PageSize, "", "", {
            siteIds: selectedFilterSites.map((el) => el?.id),
            city: selectedFilterCity.map((el) => el?.id),
            location: selectedFilterLocation.map((el) => el?.id),
            customer_id: customerIds,
          },active)
        );
        dispatch(setInitialVal());
        clearAllCheckbox();
        handleMultipleDeleteModalClose();

        toast.success(translate("Region Successfully Deleted"));
      })
    );
    setVisibilityDeleteLocationModel(false);
  };

  const generateQueryString = (queryObject = {}) => {
    let queryString = "";

    for (const key in queryObject) {
      const value = queryObject[key];
      if (value) queryString += `&${key}=${value}`;
    }
    return queryString;
  };

  const applyFilter = () => {
    setPaginationMode("filter");
    const customerIds = CustomersFilter.map((data) => data.id);

    const queryObject = {
      region_type: LocationTypeFilter,
      created_by: CreatedByFilter,
      customer: customerIds.join(","),
    };
    let queryString = generateQueryString(queryObject);

    setQueryString(queryString);
    dispatch(
      getRegionList(currentPage, PageSize, queryString, debouncedSearch, {
        siteIds: selectedFilterSites.map((el) => el?.id),
        city: selectedFilterCity.map((el) => el?.id),
        location: selectedFilterLocation.map((el) => el?.id),
        region_type: LocationTypeFilter,
        customer_id: customerIds,
      },active)
    );
    setFilterModal(false);
  };

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  useEffect(() => {
    const customerIds = CustomersFilter.map((data) => data.id);

    dispatch(
      getRegionList(currentPage, PageSize, queryString, debouncedSearch, {
        siteIds: selectedFilterSites.map((el) => el?.id),
        city: selectedFilterCity.map((el) => el?.id),
        location: selectedFilterLocation.map((el) => el?.id),
        customer_id: customerIds,
      },active)
    );
    setPaginationMode("search");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch,active]);

  const resetFilter = () => {
    setCreatedByFilter("");
    setLocationTypeFilter("");
    setFilterModal(false);
    dispatch(getRegionList(currentPage, PageSize, "", "",null,active));
  };

  useEffect(() => {
    if (successUpdateLocation) {
      const customerIds = CustomersFilter.map((data) => data.id);

      toast.success(translate("Region_Updated_Sucessfully."));
      dispatch(
        getRegionList(currentPage, PageSize, "", "", {
          siteIds: selectedFilterSites.map((el) => el?.id),
          city: selectedFilterCity.map((el) => el?.id),
          location: selectedFilterLocation.map((el) => el?.id),
          customer_id: customerIds,
        },active)
      );
      setVisibilityEditLocationModel(false);
      // it's for reseting object.
      dispatch({ type: EDIT_LOCATION_FAILED, payload: {} });
    }
  }, [successUpdateLocation]);

  useEffect(() => {
   if(!visibilityEditLocationModel){
    setLocationDetailsForEdit({});

   }
  }, [visibilityEditLocationModel])
  

  useEffect(() => {
    if (SuccessDeleteRegion?.id) {
      toast.success(translate("Region_added_to_group_Successfully."));
      setLocationGroup("");
      setshowGroupModal(false);
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteRegion]);

  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") &&
      dispatch(getAllCustomerNamesList());

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const generateLocationDetailsJson = (locationDetailsProps = {}) => {
    const {
      locationName,
      description,
      address,
      coords = {},
      geofenceRadius,
      locationType,
      customerIds,
    } = locationDetailsProps;
    const { lat, lng } = coords;

    return {
      name: locationName,
      description,
      address,
      latitude: lat,
      longitude: lng,
      geofence_radius: geofenceRadius,
      type: locationType,
      customer: customerIds,
    };
  };

  useEffect(() => {
    if (SuccessAddRegion.status === 201) {
      const customerIds = CustomersFilter.map((data) => data.id);

      toast.success(translate("Region_Added_Sucessfully."));
      setCurrentPage(1);
      if (!(AddLocationBtnType === "save&add")) {
        setVisibilityAddLocationModel(false);
      }
      // dispatch(setInitialVal());
      if (!CheckIsItAccessible("assignCustomer", "customer")) {
      }
      CheckIsItAccessible("assignCustomer", "customer") &&
        dispatch(getAllCustomerNamesList());
      dispatch(
        getRegionList(currentPage, PageSize, "", "", {
          siteIds: selectedFilterSites.map((el) => el?.id),
          city: selectedFilterCity.map((el) => el?.id),
          location: selectedFilterLocation.map((el) => el?.id),
          customer_id: customerIds,
        },active)
      );
    } else if (
      SuccessAddRegion.status === 409 ||
      SuccessAddRegion.status === 404 ||
      SuccessAddRegion.status === 400 ||
      SuccessAddRegion.status === 500
    ) {
      toast.error(
        SuccessAddRegion.data.detail || translate("Something_went_wrong!")
      );
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessAddRegion]);
  useEffect(() => {
    if (SuccessUpdateRegion.status === 200) {
      const customerIds = CustomersFilter.map((data) => data.id);

      toast.success(translate("Region_Updated_Sucessfully."));
      setCurrentPage(1);
      setVisibilityEditLocationModel(false);
      // dispatch(setInitialVal());
      if (!CheckIsItAccessible("assignCustomer", "customer")) {
      }
      CheckIsItAccessible("assignCustomer", "customer") &&
        dispatch(getAllCustomerNamesList());
      dispatch(
        getRegionList(currentPage, PageSize, "", "", {
          siteIds: selectedFilterSites.map((el) => el?.id),
          city: selectedFilterCity.map((el) => el?.id),
          location: selectedFilterLocation.map((el) => el?.id),
          customer_id: customerIds,
        },active)
      );
    } else if (
      SuccessUpdateRegion.status === 409 ||
      SuccessUpdateRegion.status === 404 ||
      SuccessUpdateRegion.status === 400 ||
      SuccessUpdateRegion.status === 500
    ) {
      toast.error(
        SuccessUpdateRegion.data.detail || translate("Something_went_wrong!")
      );
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessUpdateRegion]);
  // End Add Location function

  // Start Handle Location Edit
  function handleLocationEdit(locationDetails) {
    setLocationDetailsForEdit(locationDetails);
  }
  // End Handle Location Edit

  function handleLocationView(locationDetails) {
    setLocationDetailsForView(locationDetails);
  }

  // Start Edit Location function
  function editLocation(locationDetails) {
    const isValidLocationDetails = validateLocationDetails(locationDetails);
    if (isValidLocationDetails) {
      const locationDetailsJson = generateLocationDetailsJson(locationDetails);
      dispatch(
        updateLocationDetail(locationDetailsForEdit?.id, locationDetailsJson)
      );
      // if (successUpdateLocation) {
      //   toast.success("Location_Updated_Sucessfully.");
      //   setVisibilityEditLocationModel(false);
      //   dispatch(getRegionList(currentPage, PageSize, "", ""));

      // }
    }
  }
  // End Edit Location function

  //End Post Request
  const visiblePopup = (val) => {
    setshowPopup(val);
  };

  // End Edit Data Model Location

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition);
    } else {
      alert(translate("Geolocation_is_not_supported_by_this_browser."));
    }
  };

  const showPosition = (position) => {
    const coordsdata1 = {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    };
    setcoords((coordsData) => ({
      ...coordsData,
      ...coordsdata1,
    }));
  };

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allRegion?.results?.forEach((data) => {
      if (data.disable_action === false) {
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

  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };

  const clearAllCheckbox = () => {
    setCheckboxList([]);
    setbuttonVisible(false);
  };
  /* end checkbox */

  function cancelButtonLT(type = "") {
    if (type === "addtype") {
      setVisibilityAddLocationTypeModel(true);
    }
    if (selectAllLocation) {
      setSelectAllLocation(false);
    } else {
      setSelectAllLocation(true);
    }
  }

  function handleCreateNewLocationTypeShow(type) {
    setAddLocationTypeModelBase(type);
    if (type === "EDIT_LOCATION") {
      setVisibilityEditLocationModel(false);
    }
    if (type === "ADD_LOCATION") {
      setVisibilityAddLocationModel(false);
    }
    setVisibilityAddLocationTypeModel(true);
  }

  function openLocationGroupModal() {
    setshowLocationGroupModalLG(true);
  }

  const handleMultipleLocationDelete = () => {
    const Ids = SelectedLocation.join(",");
    dispatch(
      deleteSelectedRegion(Ids, () => {
        const customerIds = CustomersFilter.map((data) => data.id);

        dispatch(
          getRegionList(currentPage, PageSize, "", "", {
            siteIds: selectedFilterSites.map((el) => el?.id),
            city: selectedFilterCity.map((el) => el?.id),
            location: selectedFilterLocation.map((el) => el?.id),
            customer_id: customerIds,
          },active)
        );
        handleMultipleDeleteModalClose();
        dispatch(setInitialVal());
        clearAllCheckbox();
        toast.success(translate("Region Successfully Deleted"));
      })
    );
    setSelectedLocation([]);
  };

  // useEffect(() => {
  //   if (SuccessDeleteRegion === 204) {
  //     const customerIds = CustomersFilter.map((data) => data.id);

  //     toast.success(translate('Region_deleted_successfully'));
  //     dispatch(getRegionList(currentPage, PageSize, '', '', {
  //       siteIds: selectedFilterSites.map(el => el?.id),
  //       city: selectedFilterCity.map(el => el?.id),
  //       location: selectedFilterLocation.map(el => el?.id),
  //       customer_id: customerIds

  //     }));
  //     handleMultipleDeleteModalClose();
  //     clearAllCheckbox();
  //     dispatch(setInitialVal());
  //   } // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [SuccessDeleteRegion]);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      const customerIds = CustomersFilter.map((data) => data.id);

      setCurrentPage(page);
      dispatch(
        getRegionList(page, PageSize, queryString, searchString, {
          siteIds: selectedFilterSites.map((el) => el?.id),
          city: selectedFilterCity.map((el) => el?.id),
          location: selectedFilterLocation.map((el) => el?.id),
          customer_id: customerIds,
        },active)
      );
    }
  };

  const handleFilterModal = () => {
    if (!FilterModal) {
      setFilterModal(true);
    } else {
      setFilterModal(false);
    }
  };

  const onSortByClick = () => {
    setOrderByAsc(!orderByAsc);
    const customerIds = CustomersFilter.map((data) => data.id);

    dispatch(
      getRegionList(currentPage, PageSize, queryString, debouncedSearch, {
        siteIds: selectedFilterSites.map((el) => el?.id),
        city: selectedFilterCity.map((el) => el?.id),
        location: selectedFilterLocation.map((el) => el?.id),
        customer_id: customerIds,
      },active)
    );
  };

  const roles = ["admin", "serviceProvider", "serviceProviderAdmin"];

  useEffect(() => {
    dispatch(getAllCitiesWithLimitedData());
    dispatch(getAllZonesWithLimitedData());
    dispatch(getAllSitesWithLimitedData());
    dispatch(getAllLocationWithLimitedData());
    dispatch(getRegionTypesList());
  }, []);

  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedLocation = [];
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedLocation.push(key);
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedLocation(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);




  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            {/* {translate("hello")} */}
            <Col lg={12}>
              {visibilityAddLocationModel && (
                <AddLocation
                  visibility={visibilityAddLocationModel}
                  onHide={() => setVisibilityAddLocationModel(false)}
                  createNewType={handleCreateNewLocationTypeShow}
                  onCancel={() => setVisibilityAddLocationModel(false)}
                  setAddLocationBtnType={setAddLocationBtnType}
                />
              )}

              {visibilityEditLocationModel && (
                <EditLocationModal
                  visibility={visibilityEditLocationModel}
                  onSave={(locationDetails) => editLocation(locationDetails)}
                  onHide={() => {
                    setVisibilityEditLocationModel(false);
                    setLocationDetailsForEdit({});
                  }}
                  createNewType={handleCreateNewLocationTypeShow}
                  onCancel={() => {
                    setVisibilityEditLocationModel(false);
                    setLocationDetailsForEdit({});
                  }}
                  onDelete={(data) => {
                    setLocationDetailsForDelete(data);
                    setVisibilityDeleteLocationModel(true);
                    setVisibilityEditLocationModel(false);
                    setDeleteLocationTypeModelBase("EDIT");
                    setLocationDetailsForEdit({});

                  }}
                  regionDetails={locationDetailsForEdit}
                />
              )}
              {visibilityViewLocationModel && (
                <ViewLocationModal
                  visibility={visibilityViewLocationModel}
                  onHide={() => setVisibilityViewLocationModel(false)}
                  onCancel={() => setVisibilityViewLocationModel(false)}
                  onEdit={() => {
                    setVisibilityViewLocationModel(false);
                    handleLocationEdit(locationDetailsForView);
                    setVisibilityEditLocationModel(true);
                    setLocationDetailsForView({});
                  }}
                  onDelete={(data) => {
                    setLocationDetailsForDelete(data);
                    setVisibilityDeleteLocationModel(true);
                    setVisibilityViewLocationModel(false);
                    setDeleteLocationTypeModelBase("VIEW");
                  }}
                  showGroupModal={showGroupModal}
                  setshowGroupModal={setshowGroupModal}
                  regionDetails={locationDetailsForView}
                  setLocationGroup={setLocationGroup}
                  allLocationGroup={[]}
                  handleGroupModalClose={handleGroupModalClose}
                  handleSaveLocationGroup={handleSaveLocationGroup}
                />
              )}
            </Col>
          </Row>
          <CSVModule
            visibility={uploadCsvVisible}
            setVisibility={setUploadCsvVisible}
            onSuccess={() => dispatch(getRegionList(currentPage, PageSize, "", "",null,active))}
            uploadURL={"/region/uploadRegionCSV/"}
            downloadURL={"region/download_file/region_template.csv"}
          />
          <Row>
            <Col lg={12}>
            <ListTab
                tabs={[
                  { title: "All Regions", value: "all" },
                  { title: "My Regions", value: "user" },
                  { title: "Shared Regions", value: "shared" },
                ]}
                active={active}
                setActive={setActive}
              />
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left" id>
                    <Form.Group className="search-box">
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder={translate("Search")}
                        value={searchString}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </Form.Group>
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={handleFilterModal}
                      >
                        <HiFilter /> {translate("Filter")}
                      </Button>
                      {FilterModal && (
                        <FilterLocationModal
                          selectedFilterSites={selectedFilterSites}
                          setSelectedFilterSites={setSelectedFilterSites}
                          selectedFilterCity={selectedFilterCity}
                          setSelectedFilterCity={setSelectedFilterCity}
                          selectedFilterLocation={selectedFilterLocation}
                          setSelectedFilterLocation={setSelectedFilterLocation}
                          allCustomerNamesList={allCustomerNamesList}
                          CustomersFilter={CustomersFilter}
                          setCustomersFilter={setCustomersFilter}
                          LocationTypeFilter={LocationTypeFilter}
                          setLocationTypeFilter={setLocationTypeFilter}
                          allLocationType={allRegionType}
                          CreatedByFilter={CreatedByFilter}
                          setCreatedByFilter={setCreatedByFilter}
                          createdByLocationList={allRegion}
                          resetFilter={resetFilter}
                          applyFilter={applyFilter}
                        />
                      )}
                    </div>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span>
                          {translate("Selected")}
                        </div>
                        {CheckIsItAccessible("delete", "region") && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            {translate("delete_selected")}
                          </Button>
                        )}
                      </div>
                    ) : (
                      <>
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
                        {!isExpired && CheckIsItAccessible("add", "region") && (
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
                              className="btn btn-fill"
                              onClick={() => {
                                setVisibilityAddLocationModel(true);
                                if (
                                  !CheckIsItAccessible(
                                    "assignCustomer",
                                    "customer"
                                  )
                                ) {
                                  dispatch(getLocationTypesList());
                                }
                                dispatch(getLocationGroupsList());
                                CheckIsItAccessible(
                                  "assignCustomer",
                                  "customer"
                                ) && dispatch(getAllCustomerNamesList());
                                setFilterModal(false);
                                setTypeModalStatus(false);
                              }}
                              icon={addIconColor}
                              name={translate("Add_Region")}
                            />
                          </>
                        )}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table location-table">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={getLanguageBasedAlignmentTable()}>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Region_name")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("TYPE")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Linked City")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Linked Site")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Linked Location")}
                        </th>
                        {CheckIsItAccessible("menu", "customer") && (
                          <th style={getLanguageBasedAlignmentTable()}>
                            {translate("customer(s)")}
                          </th>
                        )}
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("DESCRIPTION_(OPTIONAL)")}
                        </th>
                        <th
                          style={{
                            ...getLanguageBasedAlignmentTable(),
                            minWidth: "72px",
                          }}
                        >
                          {translate("CREATED_BY")}
                        </th>
                        <th
                          style={{
                            ...getLanguageBasedAlignmentTable(),
                            minWidth: "72px",
                          }}
                        >
                          <span
                            style={{ display: "flex" }}
                            className="cursor-pointer"
                            onClick={onSortByClick}
                          >
                            {translate("CREATED_AT")}
                            <Arrow rotate={orderByAsc} />
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {allRegion?.results?.length > 0 ? (
                        allRegion?.results?.map((data, index) => {
                          return (
                            <tr key={index}>
                              <td style={getLanguageBasedAlignmentTable()}>
                                { data?.disable_action === false &&
                                  <Form.Check
                                    className="table-check-box"
                                    aria-label="option 1"
                                    onChange={(e) =>
                                      handleSingleChecked(e, data.id)
                                    }
                                    checked={CheckboxList[data.id]}
                                  />
                                }
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data.name}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data?.type?.["name"]}
                              </td>

                              <td style={getLanguageBasedAlignmentTable()}>
                                <p className="address-data">
                                  {data.link_city ? data.link_city?.name : "-"}
                                </p>
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <p className="address-data">
                                  {data.linked_sites &&
                                    data.linked_sites
                                      .map((el) => el?.name)
                                      .join(", ")}
                                </p>
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <p className="address-data">
                                  {data.linked_locations &&
                                    data.linked_locations
                                      .map((el) => el?.name)
                                      .join(", ")}
                                </p>
                              </td>
                              {CheckIsItAccessible("menu", "customer") && (
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <div className="customer-box">
                                    <span
                                      className="customer-list mb-1"
                                      onClick={() => visiblePopup(index)}
                                    >
                                      {data?.customer.map((cust, index) => {
                                        if (index < 4) {
                                          return (
                                            <>
                                              <span key={index}>
                                                {cust?.customer_name}
                                              </span>
                                              <br />
                                            </>
                                          );
                                        } else return null;
                                      })}
                                    </span>
                                    {showPopup === index &&
                                      data?.customer?.length > 4 && (
                                        <div>
                                          <ul className="customer-list-box">
                                            {data?.customer?.map(
                                              (cust, key) => {
                                                return (
                                                  <li key={key}>
                                                    <span className="customer-list mb-1">
                                                      {cust.customer_name}
                                                    </span>
                                                  </li>
                                                );
                                              }
                                            )}
                                          </ul>
                                        </div>
                                      )}
                                  </div>
                                </td>
                              )}
                              <td style={getLanguageBasedAlignmentTable()}>
                                <p className="description-data">
                                  {data.description}
                                </p>
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data?.created_by?.username}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <p className="date-data">
                                  {moment(data.created_at).format(
                                    "DD-MM-YYYY hh:mm:ss"
                                  )}
                                </p>
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    {translate("Action")}
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible("view", "region") ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          handleLocationView(data);
                                          setEditId(data?.id);
                                          setVisibilityViewLocationModel(true);
                                          setshowGroupModal(false);
                                        }}
                                      >
                                        {translate("View")}
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible("change", "region") && data?.disable_action === false? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setVisibilityEditLocationModel(true);
                                          handleLocationEdit(data);
                                          setTypeModalStatus(false);
                                        }}
                                      >
                                        {translate("Edit")}
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}

                                    {CheckIsItAccessible("delete", "region") && data?.disable_action === false ? (
                                      <Dropdown.Item
                                        onClick={() => {
                                          setLocationDetailsForDelete(data);
                                          setVisibilityDeleteLocationModel(
                                            true
                                          );
                                        }}
                                      >
                                        {translate("Delete")}
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan="9">
                            <div className="no-record-found">
                              <p>{translate("no_record_found")}</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={allRegion?.currentPage ?? 1}
                        totalCount={allRegion?.total ?? 0}
                        pageSize={PageSize}
                        onPageChange={(page) => handlePageChange(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    {translate("Created_by")}
                    <button>{translate("Projaix")}</button>
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>{translate("About")}</Nav.Link>
                  <Nav.Link>{translate("Support")}</Nav.Link>
                  <Nav.Link>{translate("Purchase")}</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>

        <Col lg={12}>
          {visibilityAddLocationTypeModel && (
            <AddLocationTypeModal
              visibility={visibilityAddLocationTypeModel}
              onHide={() => {
                if (addLocationTypeModelBase === "ADD_LOCATION") {
                  setVisibilityAddLocationModel(true);
                }
                setVisibilityAddLocationTypeModel(false);
                setAddLocationTypeModelBase("");
              }}
              onCancel={() => {
                if (addLocationTypeModelBase === "ADD_LOCATION") {
                  setVisibilityAddLocationModel(true);
                }
                setVisibilityAddLocationTypeModel(false);
                setAddLocationTypeModelBase("");
              }}
              onSave={() => {
                setVisibilityAddLocationTypeModel(false);
                setAddLocationTypeModelBase("");
              }}
            />
          )}
        </Col>
        <Col lg={12}>
          {showLocationGroupModalLG && (
            <AddGroup
              show={showLocationGroupModalLG}
              handleClose={handleLocationGroupModalCloseLG}
            />
          )}
        </Col>
      </div>

      {/* START DELETE MODAL */}
      <DeleteLocationModal
        visibility={visibilityDeleteLocationModel}
        onHide={onDeleteLocationModalHide}
        onCancel={onDeleteLocationModalCancel}
        onDelete={onDeleteLocationModalDelete}
      />
      <DeleteAllLocationModal
        ShowMultipleDeleteModal={ShowMultipleDeleteModal}
        handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
        handleMultipleLocationDelete={handleMultipleLocationDelete}
      />
      <ToastContainer />
    </LayoutContainer>
  );
}

export default Location;
