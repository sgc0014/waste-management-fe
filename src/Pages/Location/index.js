import React, { useState, useEffect } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Table,
  Dropdown,
} from "react-bootstrap";
import moment from "moment";
import { CheckIsItAccessible, convertFileToBase64 } from "../../Helper.js";
import "bootstrap/dist/css/bootstrap.min.css";
import { AddLocation, CustomizedButton } from "../../Components";
import { AddGroup, AddType } from "../../Components";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import csvUpload from "../../assets/images/csv-upload.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../Css/LocationTable.css";
import CustomPagination from "../../CustomPagination";
import { useDispatch, useSelector } from "react-redux";
import {
  getLocationTypesList,
  getLocationDetail,
  getLocationGroupsList,
  saveLocationToGroup,
  setInitialVal,
  deleteLocationByModelId,
  deleteSelectedLocations,
  getAllCreatedByLocation,
} from "../../Redux/Action/locationAction";
import { getAllCustomerNamesList } from "../../Redux/Action/userAction";
import LayoutContainer from "../../Containers/LayoutContainer";
import useDebounce from "../../Components/useDebounce/useDebounce";
import { updateLocationDetail } from "./../../Redux/Action/locationAction";
import { validateLocationDetails } from "../../helpers/Validation";
import AddLocationModal from "./AddLocationModal";
import DeleteAllLocationModal from "./DeleteAllLocationModal";
import DeleteLocationModal from "./DeleteLocationModal";
import EditLocationModal from "./EditLocationModal";
import FilterLocationModal from "./FilterLocationModal";
import ViewLocationModal from "./ViewLocationModal";
import {
  EDIT_LOCATION_FAILED,
  EDIT_LOCATION_SUCCESS,
} from "../../Redux/Action/types.js";
import AddLocationTypeModal from "./../LocationTypes/AddLocationTypeModal";
import UploadCSV from "../../Components/CSV/UploadCSV.js";
import { ImportCSV } from "../../Components/CSV/ImportCSV.js";
import axios from "axios";
import axios1 from "../../axiosConfig.js";
import { SuccessCSV } from "../../Components/CSV/SuccessCSV.js";
import { ErrorCSV } from "../../Components/CSV/ErrorCSV.js";

let PageSize = 10;

function Location() {
  const dispatch = useDispatch();

  const {
    allLocation,
    successAddLocationToGroup,
    allLocationType,
    deleteLocationById,
    successSelectedDeleteLocation,
    successAddLocation,
    createdByLocationList,
    allLocationGroup,
  } = useSelector((state) => state.locationReducer);

  const [typeModalStatus, setTypeModalStatus] = useState(false);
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

  const { total = 0, page = 1 } = allLocation;
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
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
  const [importCsvVisible, setImportCsvVisible] = useState(false);
  const [CSVName, setCSVName] = useState("");
  const [CSVSize, setCSVSize] = useState("");
  const [progress, setProgress] = useState(0);
  const [csvFile, setcsvFile] = useState();
  const [successCsvVisible, setSuccessCsvVisible] = useState(false);
  const [errorCsvVisible, setErrorCsvVisible] = useState(false);
  const debouncedSearch = useDebounce(searchString, 600);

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
    dispatch(deleteLocationByModelId(locationDetailsForDelete?.id));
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
      location_type: LocationTypeFilter,
      created_by: CreatedByFilter,
      customer: customerIds.join(","),
    };
    let queryString = generateQueryString(queryObject);

    setQueryString(queryString);
    dispatch(getLocationDetail(1, PageSize, queryString, debouncedSearch));
    setFilterModal(false);
  };

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  useEffect(() => {
    dispatch(getLocationDetail(1, PageSize, queryString, debouncedSearch));
    setPaginationMode("search");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  useEffect(() => {
    // setCurrentPage(page);

    if (
      LocationTypeAndCreatedByFilter.length === 0 &&
      Object.keys(allLocation).length !== 0
    ) {
      setLocationTypeAndCreatedByFilter(allLocation);
    }

    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];

    allLocation?.results?.forEach((data) => {
      if (repeatedTempCreatedBy.indexOf(data?.created_by?.username) === -1) {
        repeatedTempCreatedBy.push(data?.created_by?.username);
        tempCreatedBy.push({
          id: data?.created_by?.id,
          name: data?.created_by?.username,
        });
      }
    });

    if (LocationCreatedByFilter.length === 0) {
      setLocationCreatedByFilter(tempCreatedBy);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allLocation]);

  const resetFilter = () => {
    setCreatedByFilter("");
    setLocationTypeFilter("");
    setFilterModal(false);
    dispatch(getLocationDetail(1, PageSize, "", ""));
  };

  useEffect(() => {
    if (successUpdateLocation) {
      toast.success("Location Updated Sucessfully.");
      dispatch(getLocationDetail(1, PageSize, "", ""));
      setVisibilityEditLocationModel(false);
      // it's for reseting object.
      dispatch({ type: EDIT_LOCATION_FAILED, payload: {} });
    }
  }, [successUpdateLocation]);

  useEffect(() => {
    if (successAddLocationToGroup?.id) {
      toast.success("Location added to group Successfully.");
      setLocationGroup("");
      setshowGroupModal(false);
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocationToGroup]);

  useEffect(() => {
    getLocation();
    CheckIsItAccessible("assignCustomer", "customer") &&
      dispatch(getAllCustomerNamesList());
    dispatch(getLocationTypesList());
    dispatch(getAllCreatedByLocation());
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    if (successAddLocation.status === 201) {
      toast.success("Location Added Sucessfully.");
      setCurrentPage(1);
      if (!(AddLocationBtnType === "save&add")) {
        setVisibilityAddLocationModel(false);
      }
      // dispatch(setInitialVal());
      if (!CheckIsItAccessible("assignCustomer", "customer")) {
        dispatch(getLocationTypesList());
      }
      CheckIsItAccessible("assignCustomer", "customer") &&
        dispatch(getAllCustomerNamesList());
      dispatch(getLocationDetail(1, PageSize, "", ""));
    } else if (
      successAddLocation.status === 409 ||
      successAddLocation.status === 404 ||
      successAddLocation.status === 400 ||
      successAddLocation.status === 500
    ) {
      toast.error(successAddLocation.data.detail || "Something went wrong!");
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocation]);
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
      //   toast.success("Location Updated Sucessfully.");
      //   setVisibilityEditLocationModel(false);
      //   dispatch(getLocationDetail(1, PageSize, "", ""));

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
      alert("Geolocation is not supported by this browser.");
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

  useEffect(() => {
    if (deleteLocationById === 204) {
      dispatch(getLocationDetail(1, PageSize, "", ""));
      // dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Location Successfully Deleted");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deleteLocationById]);

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allLocation?.results?.forEach((data) => {
      if (CheckboxList.length > 0) {
        newDatas = CheckboxList?.forEach((Checkbox) => {
          return { ...Checkbox, [data.id]: e.target.checked };
        });
      } else {
        newDatas = { ...newDatas, [data.id]: e.target.checked };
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
    dispatch(deleteSelectedLocations(Ids));
  };

  useEffect(() => {
    if (successSelectedDeleteLocation === 204) {
      toast.success("Location deleted successfully");
      dispatch(getLocationDetail(1, PageSize, "", ""));
      handleMultipleDeleteModalClose();
      clearAllCheckbox();
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successSelectedDeleteLocation]);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      dispatch(getLocationDetail(page, PageSize, queryString, searchString));
    }
  };

  const handleFilterModal = () => {
    if (!FilterModal) {
      setFilterModal(true);
    } else {
      setFilterModal(false);
    }
  };

  const onHandleImport = () => {
    convertFileToBase64(csvFile, (base64) => {
      const formData = new FormData();
      formData.append("csv_file", csvFile);
      axios1
        .post("/location/uploadLocationCSV/", formData, {
          onUploadProgress: (data) => {
            //Set the progress value to show the progress bar
            setProgress(Math.round((100 * data.loaded) / data.total));
          },
        })
        .then((data) => {
          setImportCsvVisible(false);
          setSuccessCsvVisible(true);
          dispatch(getLocationDetail(1, PageSize));
          setProgress(0);
        })
        .catch((error) => {
          setImportCsvVisible(false);
          setErrorCsvVisible(true);
        });
    });
  };

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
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
                  onHide={() => setVisibilityEditLocationModel(false)}
                  createNewType={handleCreateNewLocationTypeShow}
                  onCancel={() => setVisibilityEditLocationModel(false)}
                  onDelete={(data) => {
                    setLocationDetailsForDelete(data);
                    setVisibilityDeleteLocationModel(true);
                    setVisibilityEditLocationModel(false);
                    setDeleteLocationTypeModelBase("EDIT");
                  }}
                  locationDetails={locationDetailsForEdit}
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
                  locationDetails={locationDetailsForView}
                  setLocationGroup={setLocationGroup}
                  allLocationGroup={allLocationGroup}
                  handleGroupModalClose={handleGroupModalClose}
                  handleSaveLocationGroup={handleSaveLocationGroup}
                />
              )}
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left" id>
                    <Form.Group className="search-box">
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder="Search"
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
                        <HiFilter /> Filter
                      </Button>
                      {FilterModal && (
                        <FilterLocationModal
                          allCustomerNamesList={allCustomerNamesList}
                          CustomersFilter={CustomersFilter}
                          setCustomersFilter={setCustomersFilter}
                          LocationTypeFilter={LocationTypeFilter}
                          setLocationTypeFilter={setLocationTypeFilter}
                          allLocationType={allLocationType}
                          CreatedByFilter={CreatedByFilter}
                          setCreatedByFilter={setCreatedByFilter}
                          createdByLocationList={createdByLocationList}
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
                          <span>{CheckboxListCount}</span> Selected
                        </div>
                        {CheckIsItAccessible("delete", "location") && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            Delete Selected
                          </Button>
                        )}
                      </div>
                    ) : (
                      <>
                        <CustomizedButton
                          variant=""
                          className="btn btn-opacity"
                          onClick={() => {
                            setUploadCsvVisible(true);
                          }}
                          icon={csvUpload}
                          name="Import from CSV"
                        />
                        {CheckIsItAccessible("add", "locationgroup") && (
                          <CustomizedButton
                            onClick={() => {
                              openLocationGroupModal();
                              setFilterModal(false);
                            }}
                            icon={addIconColor}
                            name="Add Location Group"
                          />
                        )}
                        {CheckIsItAccessible("add", "locationtype") && (
                          <CustomizedButton
                            variant=""
                            className="btn btn-opacity"
                            onClick={() => {
                              cancelButtonLT("addtype");
                              setTypeModalStatus(true);
                              setFilterModal(false);
                            }}
                            icon={addIconColor}
                            name="Add Location Type"
                            // onClick={setshowDeleteModalLT}
                          />
                        )}
                        {CheckIsItAccessible("add", "location") && (
                          <>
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
                              name="Add Location"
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
                        <th>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th>location Name</th>
                        <th>TYPE</th>
                        <th>ADDRESS</th>
                        {CheckIsItAccessible("menu", "customer") && (
                          <th>customer(s)</th>
                        )}
                        <th>DESCRIPTION (OPTIONAL)</th>
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allLocation?.results?.length > 0 ? (
                        allLocation?.results?.map((data, index) => {
                          return (
                            <tr key={index}>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                  onChange={(e) =>
                                    handleSingleChecked(e, data.id)
                                  }
                                  checked={CheckboxList[data.id]}
                                />
                              </td>
                              <td>{data.name}</td>
                              <td>{data?.type?.["name"]}</td>
                              <td>
                                <p className="address-data">{data.address}</p>
                              </td>
                              {CheckIsItAccessible("menu", "customer") && (
                                <td>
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
                                      data.customers.length > 4 && (
                                        <div>
                                          <ul className="customer-list-box">
                                            {data.customers.map((cust, key) => {
                                              return (
                                                <li key={key}>
                                                  <span className="customer-list mb-1">
                                                    {cust.name}
                                                  </span>
                                                </li>
                                              );
                                            })}
                                          </ul>
                                        </div>
                                      )}
                                  </div>
                                </td>
                              )}
                              <td>
                                <p className="description-data">
                                  {data.description}
                                </p>
                              </td>
                              <td>{data?.created_by?.username}</td>
                              <td>
                                <p className="date-data">
                                  {moment(data.updated_at).format(
                                    "DD-MM-YYYY hh:mm:ss"
                                  )}
                                </p>
                              </td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    {" "}
                                    Action{" "}
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible("view", "location") ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          handleLocationView(data);
                                          setEditId(data?.id);
                                          setVisibilityViewLocationModel(true);
                                          setshowGroupModal(false);
                                        }}
                                      >
                                        View
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible(
                                      "change",
                                      "location"
                                    ) ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setVisibilityEditLocationModel(true);
                                          handleLocationEdit(data);
                                          setTypeModalStatus(false);
                                        }}
                                      >
                                        Edit{" "}
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible(
                                      "delete",
                                      "location"
                                    ) ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setLocationDetailsForDelete(data);
                                          setVisibilityDeleteLocationModel(
                                            true
                                          );
                                        }}
                                      >
                                        {" "}
                                        Delete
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
                              <p>no record found</p>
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
                        currentPage={currentPage}
                        totalCount={total}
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
                    Created by <button>Projaix</button>
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>About</Nav.Link>
                  <Nav.Link>Support</Nav.Link>
                  <Nav.Link>Purchase</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <UploadCSV
          visibility={uploadCsvVisible}
          onHide={() => setUploadCsvVisible(false)}
          setNext={(name, size, file) => {
            setCSVName(name);
            setCSVSize(size);
            setUploadCsvVisible(false);
            setImportCsvVisible(true);
            setcsvFile(file);
          }}
        />
        <ImportCSV
          visibility={importCsvVisible}
          name={CSVName}
          size={CSVSize}
          progress={progress}
          onHide={() => setImportCsvVisible(false)}
          onHandleImport={onHandleImport}
        />
        <SuccessCSV
          visibility={successCsvVisible}
          onHide={() => {
            setSuccessCsvVisible(false);
          }}
          openUploadmodal={() => {
            setSuccessCsvVisible(false);
            setUploadCsvVisible(true);
          }}
        />
        <ErrorCSV
          visibility={errorCsvVisible}
          onHide={() => {
            setErrorCsvVisible(false);
          }}
          openUploadmodal={() => {
            setErrorCsvVisible(false);
            setUploadCsvVisible(true);
          }}
        />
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
