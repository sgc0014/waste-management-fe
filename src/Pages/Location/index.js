import React, { useState, useEffect } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Dropdown,
} from "react-bootstrap";
import moment from "moment";
import { CheckIsItAccessible } from "../../Helper.js";
import "bootstrap/dist/css/bootstrap.min.css";
import { CustomizedButton } from "../../Components";
import { AddGroup, AddType } from "../../Components";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../Css/LocationTable.css";
import CustomPagination from "../../CustomPagination";
import { useDispatch, useSelector } from "react-redux";
import {
  getLocationTypesList,
  getLocationTypesListByCustomer,
  getLocationDetail,
  getLocationGroupsList,
  saveLocationToGroup,
  setInitialVal,
  deleteLocationByModelId,
  deleteSelectedLocations,
  saveLocation,
  getAllCreatedByLocation,
} from "../../Redux/Action/locationAction.js";
import { getAllCustomerNamesList } from "../../Redux/Action/userAction.js";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import AddLocationModel from './AddLocationModel';
import EditLocationModel from './EditLocationModel';
import { updateLocationDetail } from './../../Redux/Action/locationAction';
import ViewLocationModel from "./ViewLocationModel.js";
import DeleteLocationModel from "./DeleteLocationModel.js";

let PageSize = 10;

function Location() {
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const {
    allLocation,
    successAddLocationToGroup,
    allLocationType,
    deleteLocationById,
    successSelectedDeleteLocation,
    successAddLocation,
    createdByLocationList,
  } = useSelector((state) => state.locationReducer);



  const [visibilityAddLocationModel, setVisibilityAddLocationModel] = useState(false);

  const [visibilityEditLocationModel, setVisibilityEditLocationModel] = useState(false);
  const [locationDetailsForEdit, setLocationDetailsForEdit] = useState({});


  const [addLocationTypeModelBase, setAddLocationTypeModelBase] = useState(false);
  const [visibilityViewLocationModel, setVisibilityViewLocationModel] = useState(false);
  const [locationDetailsForView, setLocationDetailsForView] = useState({});

  const [visibilityDeleteLocationModel, setVisibilityDeleteLocationModel] = useState(false);
  const [locationDetailsForDelete, setLocationDetailsForDelete] = useState({});

  const [visibilityAddLocationTypeModel, setVisibilityAddLocationTypeModel] = useState(false);

  const { total = 0, page = 1 } = allLocation
  const { allCustomer, allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { successUpdateLocation } = useSelector((state) => state.locationReducer);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  const handleLocationGroupModalCloseLG = () =>
    setshowLocationGroupModalLG(false);
  const handleGroupModalClose = () => setshowGroupModal(false);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const [showGroupModal, setshowGroupModal] = useState(false);
  const [showDeleteModalLT, setshowDeleteModalLT] = useState(false);
  const [showLocationGroupModalLG, setshowLocationGroupModalLG] = useState(false);
  const [selectAllLocation, setSelectAllLocation] = useState(false);
  const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [address, setAddress] = useState("");
  const [locationName, setLocationName] = useState("");
  const [locationType, setlocationType] = useState("");
  const [geofenceRadius, setgeofenceRadius] = useState(500);
  const [description, setDescription] = useState("");
  const [coords, setcoords] = useState({ lat: "", lng: "" });
  const [getAccessToken, setAccessToken] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewAction, setviewAction] = useState(false);
  const [editAction, seteditAction] = useState(false);
  const [addressEdit, setAddressEdit] = useState("");
  const [nameEdit, setNameEdit] = useState("");
  const [locationTypeEdit, setLocationTypeEdit] = useState("");
  const [locationTypeEditName, setlocationTypeEditName] = useState("");
  const [geofenceRadiusEdit, setgeofenceRadiusEdit] = useState(500);
  const [descriptionEdit, setDescriptionEdit] = useState("");
  const [createdbyEdit, setCreatedbyEdit] = useState("");
  const [customerEdit, setCustomersEdit] = useState("");
  const [deleteIdByModel, setDeleteIdByModel] = useState("");
  const [editId, setEditId] = useState("");
  const [locationGroup, setLocationGroup] = useState("");
  const [currentFormType, setcurrentFormType] = useState("");
  const [CheckboxList, setCheckboxList] = useState([]);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedLocation, setSelectedLocation] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [AddLocationBtnType, setAddLocationBtnType] = useState("");
  const [EditCustomerGroups, setEditCustomerGroups] = useState([]);
  const [LocationTypeFilter, setLocationTypeFilter] = useState("");
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [FilterModal, setFilterModal] = useState(false);
  const [LocationTypeAndCreatedByFilter, setLocationTypeAndCreatedByFilter] = useState([]);
  const [LocationCreatedByFilter, setLocationCreatedByFilter] = useState([]);
  const [queryString, setQueryString] = useState("");
  const [searchString, setSearchString] = useState("");
  const [paginationMode, setPaginationMode] = useState("");
  const debouncedSearch = useDebounce(searchString, 600);

  const generateQueryString = (queryObject = {}) => {
    let queryString = '';

    for (const key in queryObject) {
      const value = queryObject[key];
      queryString += `&${key} = ${value}`;
    }
    return queryString;
  }

  const applyFilter = () => {
    setPaginationMode("filter")
    const customerIds = CustomersFilter.map((data) => data.id);

    const queryObject = {
      location_type: LocationTypeFilter,
      created_by: CreatedByFilter,
      customer: customerIds.join(",")
    };
    let queryString = generateQueryString(queryObject);

    setQueryString(queryString)
    dispatch(getLocationDetail(1, PageSize, queryString));
    setFilterModal(false);
  };

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value)
  }

  useEffect(() => {
    dispatch(getLocationDetail(1, PageSize, "", debouncedSearch));
    setPaginationMode("search")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch])

  useEffect(() => {
    setCurrentPage(page)

    if (
      LocationTypeAndCreatedByFilter.length === 0
      && Object.keys(allLocation).length !== 0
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

  const handleAddLocationTypeHide = (type) => {
    setVisibilityAddLocationTypeModel(false);
    if (type === "EDIT") {
      setVisibilityEditLocationModel(true)
    }
    if (type === "ADD") {
      setVisibilityAddLocationModel(true)
    }
  };

  useEffect(() => {
    if (successUpdateLocation) {
      toast.success("Location Updated Sucessfully.");
      dispatch(getLocationDetail(1, PageSize, "", ""));
      setVisibilityEditLocationModel(false);
    }
  }, [successUpdateLocation]);

  useEffect(() => {
    if (successAddLocationToGroup?.id) {
      toast.success("Location added to group Successfully.");
      setLocationGroup("");
      setshowGroupModal(false);
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocationToGroup]);

  useEffect(() => {
    getLocation();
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

  // <!---- start add group in view location --->
  const handleAddToGroup = () => {
    setshowGroupModal(true);
  };


  const validateLocationDetails = (locationDetailsProps = {}) => {
    const { locationName, address, locationType } = locationDetailsProps;

    if (locationName === "") {
      toast.error("Please enter name");
      return false;
    }
    if (locationType === "") {
      toast.error("Please select location type");
      return false;
    }
    if (address === "") {
      toast.error("Please enter address");
      return false;
    }
    return true;
  }

  const generateLocationDetailsJson = (locationDetailsProps = {}) => {
    const { locationName, description, address, coords = {}, geofenceRadius, locationType, customerIds } = locationDetailsProps;
    const { lat, lng } = coords;

    return {
      name: locationName,
      description,
      address,
      latitude: lat,
      longitude: lng,
      geofence_radius: geofenceRadius,
      type: locationType,
      customers: customerIds,
    }
  };

  useEffect(() => {
    if (successAddLocation.status === 201) {
      toast.success("Location Added Sucessfully.");
      if (AddLocationBtnType === "save&add") {
        setLocationName("");
        setAddress("");
        setlocationType("");
        setDescription("");
        setgeofenceRadius(500);
        setCustomerGroups([]);
      } else {
        setVisibilityAddLocationModel(false);
      }
      dispatch(setInitialVal());
      if (!CheckIsItAccessible("assignCustomer", "location")) {
        dispatch(getLocationTypesList());
      }
      dispatch(getAllCustomerNamesList());
      dispatch(getLocationDetail(1, PageSize, "", ""));

    } else if (successAddLocation.status === 409 || successAddLocation.status === 404 || successAddLocation.status === 400 || successAddLocation.status === 500) {
      toast.error(successAddLocation.data.detail);
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocation]);
  // End Add Location function

  // Start Handle Location Edit
  function handleLocationEdit(locationDetails) {
    setLocationDetailsForEdit(locationDetails)
  }
  // End Handle Location Edit

  function handleLocationView(locationDetails) {
    setLocationDetailsForView(locationDetails)
  }

  // Start Edit Location function
  function editLocation(locationDetails) {
    const isValidLocationDetails = validateLocationDetails(locationDetails);
    if (isValidLocationDetails) {
      const locationDetailsJson = generateLocationDetailsJson(locationDetails);
      dispatch(updateLocationDetail(locationDetailsForEdit?.id, locationDetailsJson));
      if (successUpdateLocation) {
        toast.success("Location Updated Sucessfully.");
        dispatch(getLocationDetail(1, PageSize, "", ""));
        setVisibilityEditLocationModel(false);
      }

    }
  }
  // End Edit Location function

  //End Post Request
  const visiblePopup = (val) => {
    setshowPopup(val);
  };

  function handleNewLocationType() {
    // handleShow();
    handleClose();
    setshowDeleteModalLT(true);
  }
  // End Edit Data Model Location

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition);
    } else {
      // x.innerHTML = "Geolocation is not supported by this browser.";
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
      handleDeleteModalClose();
      handleEditModalClose();
      dispatch(setInitialVal());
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

  function cancelButtonLT(value, type = "") {
    setcurrentFormType(type);
    if (type === "edit") {
      setVisibilityEditLocationModel(false);
    }
    if (type === "add") {
      setVisibilityAddLocationModel(false);
    }
    // setCancelValue(value);
    handleNewLocationType();
    if (selectAllLocation) {
      setSelectAllLocation(false);
    } else {
      setSelectAllLocation(true);
    }
  }

  function handleCreateNewLocationTypeShow(type) {
    setAddLocationTypeModelBase(type)
    if (type === "EDIT") {
      setVisibilityEditLocationModel(false);
    }
    if (type === "ADD") {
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
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successSelectedDeleteLocation]);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      switch (paginationMode) {
        case 'search':
          dispatch(getLocationDetail(page, PageSize, "", searchString));
          break;
        case 'filter':
          dispatch(getLocationDetail(page, PageSize, queryString, ""));
          break;
        default:
          dispatch(getLocationDetail(page, PageSize));
          break;
      }
    }
  }

  const handleFilterModal = () => {
    if (!FilterModal) {
      setFilterModal(true)
      dispatch(getAllCustomerNamesList());
      dispatch(getLocationTypesList());
      dispatch(getAllCreatedByLocation());
    } else setFilterModal(false)
  }

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <AddLocationModel
                visibility={visibilityAddLocationModel}
                onHide={() => setVisibilityAddLocationModel(false)}
                createNewType={() => handleCreateNewLocationTypeShow('ADD')}
                onCancel={() => setVisibilityAddLocationModel(false)}
              />
              <EditLocationModel
                visibility={visibilityEditLocationModel}
                onSave={(locationDetails) => editLocation(locationDetails)}
                onHide={() => setVisibilityEditLocationModel(false)}
                createNewType={() => handleCreateNewLocationTypeShow("EDIT")}
                onCancel={() => setVisibilityEditLocationModel(false)}
                onDelete={() => setVisibilityEditLocationModel(false)}
                locationDetails={locationDetailsForEdit}
              />
              <ViewLocationModel
                visibility={visibilityViewLocationModel}
                onHide={() => setVisibilityViewLocationModel(false)}
                onCancel={() => setVisibilityViewLocationModel(false)}
                onEdit={() => {
                  setVisibilityViewLocationModel(false);
                  handleLocationEdit(locationDetailsForView)
                  setVisibilityEditLocationModel(true);
                  setLocationDetailsForView({});
                }}
                locationDetails={locationDetailsForView}
              />
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                {/* <div className="loader"></div> */}
                <div className="table-top">
                  <div className="table-top-left" id>
                    <Form.Group className="search-box">
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder="Search"
                        value={searchString}
                        onChange={(e) => handleSearch(e.target.value)}
                      // onKeyUp={(e) => setSearchFilter(e.target.value)}
                      />
                    </Form.Group>
                    {/* <Button variant="" className="btn btn-filter" onClick={() => setFilterModal(true)}>
                      <HiFilter /> Filter
                    </Button> */}
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={handleFilterModal}
                      >
                        <HiFilter /> Filter
                      </Button>
                      {FilterModal ? (
                        <div className="filter-model filter-model-detail">
                          <div className="filter-header">
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body">
                            <Row>
                              <Col lg={12}>
                                <Form.Label>Customer(s)</Form.Label>
                                <CustomMultiSelect
                                  options={allCustomerNamesList}
                                  displayValue="customer_name"
                                  selectedValues={CustomersFilter}
                                  onSelect={(data) => setCustomersFilter(data)}
                                  onRemove={(data) => setCustomersFilter(data)}
                                />
                              </Col>
                              <Col lg={12}>
                                <Form.Label>Location Type</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={LocationTypeFilter}
                                  onChange={(e) =>
                                    setLocationTypeFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Type</option>
                                  {allLocationType?.results?.map((data, index) => {
                                    return (
                                      <option key={index} value={data.id}>
                                        {data.name}
                                      </option>
                                    );
                                  })}
                                </Form.Select>
                              </Col>
                              <Col lg={12}>
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {createdByLocationList?.map((data, key) => (
                                    <option
                                      key={key}
                                      value={data?.id}
                                    >
                                      {data?.username}
                                    </option>
                                  ))}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div className="model-footer-left"></div>
                            <div className="model-footer-right">
                              <button
                                type="button"
                                class="btn-null btn"
                                onClick={() => resetFilter()}
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                class="btn-fill btn"
                                onClick={() => applyFilter()}
                              >
                                Apply
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span> Selected
                        </div>
                        {CheckIsItAccessible("delete", "location") ? (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            Delete Selected
                          </Button>
                        ) : (
                          ""
                        )}
                      </div>
                    ) : (
                      <>
                        {CheckIsItAccessible("add", "location_group") ? (
                          <CustomizedButton
                            onClick={() => {
                              openLocationGroupModal();
                              setFilterModal(false);
                            }}
                            icon={addIconColor}
                            name="Add Group"
                          />
                        ) : (
                          ""
                        )}
                        {CheckIsItAccessible("add", "location_type") ? (
                          <CustomizedButton
                            variant=""
                            className="btn btn-opacity"
                            onClick={() => {
                              cancelButtonLT("addtype");
                              setFilterModal(false);
                            }}
                            icon={addIconColor}
                            name="Add Type"
                          // onClick={setshowDeleteModalLT}
                          />
                        ) : (
                          ""
                        )}
                        {CheckIsItAccessible("add", "location") ? (
                          <CustomizedButton
                            variant=""
                            className="btn btn-fill"
                            onClick={() => {
                              setVisibilityAddLocationModel(true);
                              if (!CheckIsItAccessible("assignCustomer", "location")) {
                                dispatch(getLocationTypesList());
                              }
                              dispatch(getLocationGroupsList());
                              dispatch(getAllCustomerNamesList());
                              setFilterModal(false);
                            }}
                            icon={addIconColor}
                            name="Add Location"
                          />
                        ) : (
                          ""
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
                        {CheckIsItAccessible("menu", "customer") && <th>customer(s)</th>}
                        <th>DESCRIPTION (OPTIONAL)</th>
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allLocation?.results?.length > 0 ?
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
                              {CheckIsItAccessible("menu", "customer") && <td>
                                <div className="customer-box">
                                  <span
                                    className="customer-list mb-1"
                                    onClick={() => visiblePopup(index)}
                                  >
                                    {data.customers.map((cust, index) => {
                                      if (index < 4) {
                                        return <><span key={index}>{cust.name}</span><br /></>;
                                      } else return null;
                                    })}
                                  </span>
                                  {showPopup === index &&
                                    data.customers.length > 4 ? (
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
                                  ) : (
                                    ""
                                  )}
                                </div>
                              </td>}
                              <td>
                                <p className="description-data">
                                  {data.description}
                                </p>
                              </td>
                              <td>{data?.created_by?.username}</td>
                              <td>
                                <p className="date-data">
                                  {moment(data.updatedAt).format(
                                    "DD-MM-YYYY hh:mm:ss"
                                  )}
                                </p>
                              </td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle variant="" id="dropdown-basic">
                                    {" "}
                                    Action{" "}
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible("view", "location") ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          handleLocationView(data);
                                          setVisibilityViewLocationModel(true);
                                        }}
                                      >
                                        View
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible("edit", "location") ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setVisibilityEditLocationModel(true);
                                          handleLocationEdit(data);
                                        }}
                                      >
                                        Edit{" "}
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible("delete", "location") ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setLocationDetailsForDelete(data)
                                          setVisibilityDeleteLocationModel(true)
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
                        }) :
                        <tr>
                          <td colSpan="9">
                            <div className="no-record-found">
                              <p>no record found</p>
                            </div>
                          </td>
                        </tr>}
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
        <Col lg={12}>
          <AddType
            show={visibilityAddLocationTypeModel}
            handleClose={() => {
              handleAddLocationTypeHide(addLocationTypeModelBase);
            }}
            handleAddLocation={() => setVisibilityAddLocationTypeModel(false)}
          />
        </Col>
        <Col lg={12}>
          {showLocationGroupModalLG ? (
            <AddGroup
              show={showLocationGroupModalLG}
              handleClose={handleLocationGroupModalCloseLG}
            />
          ) : (
            ""
          )}
        </Col>
      </div>

      {/* START DELETE MODAL */}
      <DeleteLocationModel
        visibility={visibilityDeleteLocationModel}
        onHide={() => setVisibilityDeleteLocationModel(false)}
        onCancel={() => setVisibilityDeleteLocationModel(false)}
        onDelete={() => {
          dispatch(deleteLocationByModelId(locationDetailsForDelete?.id));
          setVisibilityDeleteLocationModel(false);
        }}
      />
      {/* END DELETE MODAL */}
      {/* START EDIT MODAL */}
      <Modal
        className="delete-location"
        show={ShowMultipleDeleteModal}
        onHide={handleMultipleDeleteModalClose}
      >
        <Modal.Header closeButton>
          {" "}
          <Modal.Title>Delete Location</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {" "}
          Are you sure you want to delete all selected Location?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={handleMultipleDeleteModalClose}
          >
            {" "}
            Cancel
          </Button>
          <Button
            variant=""
            className="delete"
            onClick={handleMultipleLocationDelete}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
      {/* END EDIT MODAL */}
      <ToastContainer />
    </LayoutContainer>
  );
}

export default Location;
