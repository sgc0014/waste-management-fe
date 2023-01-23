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
import axios from "axios";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { AddGroup, AddType } from "../../Components";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import autoLocation from "../../assets/images/autoLocation.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import locationicon from "../../assets/images/locationicon.svg";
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

let PageSize = 10;

function Location() {
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const {
    allLocation,
    allLocationGroup,
    successAddLocationToGroup,
    allLocationType,
    deleteLocationById,
    successSelectedDeleteLocation,
    successAddLocation,
    createdByLocationList,
  } = useSelector((state) => state.locationReducer);


  const { total = 0, page = 1 } = allLocation
  const { allCustomer, allCustomerNamesList } = useSelector((state) => state.userReducer);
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
  const [queryString, setQueryString] = useState("")
  const [searchString, setSearchString] = useState("")
  const [paginationMode, setPaginationMode] = useState("")
  const debouncedSearch = useDebounce(searchString, 600)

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

  const handleDeleteModalCloseLT = () => {
    setshowDeleteModalLT(false);
    if (currentFormType === "edit") {
      handleLocationEdit(editId, "Edit");
    } else if (currentFormType === "add") {
      handleShow();
    }
  };

  const handleSaveLocationGroup = () => {
    if (locationGroup !== "") {
      const requestData = { locationId: editId, groupId: locationGroup };
      dispatch(saveLocationToGroup(requestData));
    } else {
      toast.error("Please select location group");
    }
  };

  useEffect(() => {
    if (successAddLocationToGroup?.id) {
      toast.success("Location added to group Successfully.");
      setLocationGroup("");
      setshowGroupModal(false);
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocationToGroup]);

  useEffect(() => {
    setAccessToken(localStorage.getItem("token"));
    getLocation();
    dispatch(getAllCustomerNamesList());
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

  // <!---- start add group in view location --->
  const handleAddToGroup = () => {
    setshowGroupModal(true);
  };

  //Start Delete Function Location
  function deleteLocation() {
    dispatch(deleteLocationByModelId(deleteIdByModel));
  }
  //End  Delete Function Location

  function handleAddLocation() {
    setLocationName("");
    setAddress("");
    setlocationType("");
    setDescription("");
    setgeofenceRadius(500);
    setCustomerGroups([]);
    if (!CheckIsItAccessible("assignCustomer", "location")) {
      dispatch(getLocationTypesList());
    }
    dispatch(getLocationGroupsList());
    dispatch(getAllCustomerNamesList());
    seteditAction(false);
    handleShow();
  }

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
      customer: customerIds,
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
        handleClose();
      }
      dispatch(setInitialVal());
      if (!CheckIsItAccessible("assignCustomer", "customer")) {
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
  function handleLocationEdit(id, name) {
    dispatch(getAllCustomerNamesList());
    seteditAction(false);
    setviewAction(false);
    setDeleteIdByModel(id);
    if (name === "Edit") {
      seteditAction(true);
      setviewAction(false);
    } else {
      setviewAction(true);
      seteditAction(false);
    }
    // dispatch(getLocationTypesList());
    setEditId(id);
    setshowEditModal(true);
    axios
      .get(
        process.env.REACT_APP_BASE_API_URL +
        `location/accessSingleLocation/${id}/`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setNameEdit(response.data.name);
        setCreatedbyEdit(response?.data?.created_by?.username + " " + moment(response?.data?.createdAt).format("DD-MM-YYYY"));
        setLocationTypeEdit(response.data.type.id);
        setDescriptionEdit(response.data.description);
        setAddressEdit(response.data.address);
        setgeofenceRadiusEdit(response.data.geofence_radius);
        setCustomersEdit(response.data.customer);
        let temp = [];
        let tempCustomers = [];
        response?.data?.customer &&
          response?.data?.customer?.forEach((custData) => {
            allCustomerNamesList?.forEach((data) => {
              if (data.id === custData?.id) {
                tempCustomers.push(custData?.id)
                temp.push({
                  id: data.id,
                  customer_name: data.customer_name,
                });
              }
            });
          });
        setEditCustomerGroups(temp);
        let selectedCustomers = "";
        if (tempCustomers.length > 0) {
          selectedCustomers = tempCustomers.join(",");
          dispatch(getLocationTypesListByCustomer(selectedCustomers));
        }
        allLocationType?.results?.forEach((locationtypedata) => {
          if (response.data.type.id === locationtypedata.id) {
            setlocationTypeEditName(locationtypedata.name);
          }
        });

        addMarkerToMap(
          response.data.latitude,
          response.data.longitude,
          `${response.data.address}`
        );
        // handleEditModalClose();
      });
  }
  // End Handle Location Edit

  // Start delete location button in model
  function deleteLocationByModel() {
    setshowDeleteModal(true);
  }
  // End delete location button in model

  function createLocation(buttontype) {
    setAddLocationBtnType(buttontype);
    const isValidLocationDetails = validateLocationDetails({ locationName, address, locationType });
    if (isValidLocationDetails) {
      let customerIds = customerGroups.map((data) => data.id);
      const locationDetailsJson = generateLocationDetailsJson({ locationName, description, address, coords, geofenceRadius, locationType, customerIds });
      dispatch(saveLocation(locationDetailsJson))
    }
  }

  // Start Edit Location function
  function editLocation() {
    const isValidLocationDetails = validateLocationDetails({
      locationName: nameEdit,
      address: addressEdit,
      locationType: locationTypeEdit
    });
    if (isValidLocationDetails) {
      let customerIds = EditCustomerGroups.map((data) => data.id);
      const locationDetailsJson = generateLocationDetailsJson(
        {
          locationName: nameEdit,
          description: descriptionEdit,
          address: addressEdit,
          coords,
          geofenceRadius: geofenceRadiusEdit,
          locationType: locationTypeEdit,
          customerIds
        }
      );
      axios
        .put(
          process.env.REACT_APP_BASE_API_URL +
          `location/updateSingleLocation/${editId}/`,
          locationDetailsJson,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${getAccessToken}`,
            },
          }
        )
        .then((response) => {
          // setPost(response.data);
          // setLocationName();
          toast.success("Location Updated Sucessfully.");
          dispatch(getLocationDetail(1, PageSize, "", ""));
          handleEditModalClose();
        });
    }
  }
  // End Edit Location function

  //End Post Request
  const visiblePopup = (val) => {
    setshowPopup(val);
  };

  const addMarkerToMap = (lat, lng, title) => {
    if (editAction) {
      setAddressEdit(title);
    } else {
      setAddress(title);
    }

    let updatedValue = {};
    updatedValue = { lat: lat, lng: lng };
    // setCoordsEdit((coords) => ({
    //   ...coords,
    //   ...updatedValue,
    // }));
    setcoords((coords) => ({
      ...coords,
      ...updatedValue,
    }));
  };
  // Get Edit Model Lcoation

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
    // setCoordsEdit((coordsData) => ({
    //   ...coordsData,
    //   ...coordsdata1,
    // }));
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

  function requestLocation() {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(showPosition);
    }
  }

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
      setshowEditModal(false);
    }
    // setCancelValue(value);
    handleNewLocationType();
    if (selectAllLocation) {
      setSelectAllLocation(false);
    } else {
      setSelectAllLocation(true);
    }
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

  const handleAddressCoords = (data) => {
    if (editAction) {
      setAddressEdit(data.address);
    } else {
      setAddress(data.address);
    }
    let updatedValue = {};
    updatedValue = { lat: data.lat, lng: data.lng };
    setcoords((coords) => ({
      ...coords,
      ...updatedValue,
    }));
  }

  const handleAssignCustomer = (selectedCustomerList = [], mode = 'ADD') => {
    switch (mode) {
      case 'ADD':
        setCustomerGroups(selectedCustomerList);
        break;
      case 'EDIT':
        setEditCustomerGroups(selectedCustomerList);
        break;
    }

    const customerIds = selectedCustomerList.map((selectedCustomerDetails) => selectedCustomerDetails.id);
    if (customerIds.length > 0 && CheckIsItAccessible("assignCustomer", "customer")) {
      dispatch(getLocationTypesListByCustomer(customerIds.join(",")));
    }
  }

  // const handleAssignCustomer = (selectedCustomerList = []) => {
  //   setCustomerGroups(selectedCustomerList);

  //   const customerIds = selectedCustomerList.map((selectedCustomerDetails) => selectedCustomerDetails.id);

  //   if (customerIds.length > 0 && CheckIsItAccessible("assignCustomer", "location")) {
  //     dispatch(getLocationTypesListByCustomer(customerIds.join(",")));
  //   }
  // }

  // const handleEditAssignCustomer = (newSelectedCustomerList = []) => {
  //   setEditCustomerGroups(newSelectedCustomerList);

  //   const customerIds = newSelectedCustomerList.map((selectedCustomerDetails) => selectedCustomerDetails.id);

  //   if (customerIds.length > 0 && CheckIsItAccessible("assignCustomer", "location")) {
  //     dispatch(getLocationTypesListByCustomer(customerIds.join(",")));
  //   }
  // }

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
      // dispatch(getAllCustomerNamesList());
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
              <Modal
                className="new-wastemgmt-model"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Add First Location</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={12}>
                        <Form.Group className="mb-3">
                          <Form.Label>
                            Name <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={locationName}
                            onChange={(e) => setLocationName(e.target.value)}
                          />
                        </Form.Group>
                      </Col>

                      {CheckIsItAccessible("assignCustomer", "customer") && (
                        <Col lg={12} className="my-3">
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <CustomMultiSelect
                            options={allCustomerNamesList}
                            displayValue="customer_name"
                            selectedValues={customerGroups}
                            onSelect={(data) => handleAssignCustomer(data)}
                            onRemove={(data) => handleAssignCustomer(data)}
                          />
                        </Col>
                      )}

                      <Col lg={12}>
                        <Form.Group className=" ">
                          <Form.Label>
                            {" "}
                            Location Type{" "}
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            value={locationType}
                            onChange={(e) => setlocationType(e.target.value)}
                          >
                            <option>Select Type</option>
                            {allLocationType?.results?.map((data, index) => {
                              return (
                                <option key={index} value={data.id}>
                                  {data.name}
                                </option>
                              );
                            })}
                          </Form.Select>
                        </Form.Group>
                        {CheckIsItAccessible("add", "locationtype") && (
                          <Form.Text className="text-muted my-2 d-block">
                            <Nav.Link
                              onClick={() => {
                                cancelButtonLT("createnewtype", "add");
                              }}
                            >
                              + Create New Type
                            </Nav.Link>
                          </Form.Text>
                        )}
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "150px" }}
                              // defaultValue={Description}
                              value={description}
                              onChange={(e) => setDescription(e.target.value)}
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <div className="address-field">
                          <Form.Label>
                            Address <span className="require-star">*</span>
                          </Form.Label>
                          <GoogleSearchBox handleAddressCoords={handleAddressCoords} address={address} setAddress={setAddress} />
                          <Button
                            text="Allow access"
                            tone=""
                            onClick={requestLocation}
                            className="locationicon"
                          >
                            {" "}
                            <img src={locationicon} alt="" />
                          </Button>
                        </div>
                        <p className="location-sub-text">
                          Drag the map marker to point location. Address field
                          given above can be used to search location.
                        </p>
                      </Col>

                      <Col lg={6} className="my-3">
                        <Form.Label>Geofence radius</Form.Label>
                        <Form.Select
                          value={geofenceRadius}
                          onChange={(e) =>
                            setgeofenceRadius(parseInt(e.target.value))
                          }
                        >
                          <option value={500}>500 meters</option>
                          <option value={1000}>1000 meters</option>
                          <option value={1500}>1500 meters</option>
                        </Form.Select>
                      </Col>
                      <Col lg={6} className="my-3">
                        <p className="model-text-details">
                          The geofence radius is used to determine the location
                          entries that are associated to this place.
                        </p>
                      </Col>

                      <Col lg={12} className="mb-3">
                        {/* Here  Map Component */}
                        <div className="map-view">
                          <div className="map-control">
                            <GoogleCustomMap
                              type="location"
                              coords={coords}
                              address={address}
                              geofenceRadius={geofenceRadius}
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={handleClose}
                    >
                      {" "}
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      onClick={() => createLocation("save&add")}
                      variant=""
                    >
                      {" "}
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={() => createLocation("save")}
                    >
                      {" "}
                      Save Place
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showEditModal}
                className="new-wastemgmt-model"
                onHide={handleEditModalClose}
              >
                <Modal.Header closeButton>
                  {editAction && <Modal.Title>Edit {nameEdit}</Modal.Title>}
                  {viewAction && (
                    <>
                      <Modal.Title>View {nameEdit}</Modal.Title>
                      <Button
                        variant=""
                        className="btn-add-group"
                        onClick={handleAddToGroup}
                      >
                        + Add to Group
                      </Button>
                    </>
                  )}
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      {/* location-add-group-model */}
                      {showGroupModal ? (
                        <div className="location-add-group-model">
                          <div className="modal-header-add-group">
                            <div className="modal-title">
                              <h4>Add to Group</h4>
                            </div>
                            <div className="add-group-model-body">
                              <Form.Group className="mb-3">
                                <Form.Label>Location Groups</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  onChange={(e) =>
                                    setLocationGroup(e.target.value)
                                  }
                                >
                                  <option value="">Select Group</option>
                                  {allLocationGroup?.results?.map(
                                    (data, key) => (
                                      <option key={key} value={data.id}>
                                        {data.name}
                                      </option>
                                    )
                                  )}
                                </Form.Select>
                              </Form.Group>
                            </div>
                            <div className="add-group-model-footer">
                              <Button
                                variant=""
                                className="add-group-cancel"
                                onClick={handleGroupModalClose}
                              >
                                Cancel
                              </Button>
                              <Button
                                variant=""
                                className="add-group-add"
                                onClick={handleSaveLocationGroup}
                              >
                                Add
                              </Button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        ""
                      )}
                      <Col lg={12}>
                        <Form.Group className="mb-3">
                          <Form.Label>
                            {" "}
                            Name <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            defaultValue={nameEdit}
                            value={nameEdit}
                            onChange={(e) => setNameEdit(e.target.value)}
                            readOnly={viewAction}
                          />
                        </Form.Group>
                      </Col>

                      {CheckIsItAccessible("assignCustomer", "customer") && (
                        <Col lg={12}>
                          <Form.Group className="mb-3">
                            <Form.Label>Assign Customer(s)</Form.Label>
                            {viewAction ? (
                              <div className="model-customer-box">
                                <ul>
                                  {customerEdit?.length > 0 &&
                                    customerEdit?.map((row, key) => (
                                      <li key={key}>
                                        <span class="customer-list mb-1">
                                          {row.customer_name}
                                        </span>
                                      </li>
                                    ))}
                                </ul>
                              </div>
                            ) : (
                              < CustomMultiSelect
                                options={allCustomerNamesList}
                                displayValue="customer_name"
                                selectedValues={EditCustomerGroups}
                                onSelect={(data) => handleAssignCustomer(data, 'EDIT')}
                                onRemove={(data) => handleAssignCustomer(data, 'EDIT')}
                              />
                            )}
                          </Form.Group>
                        </Col>
                      )}

                      <Col lg={12}>
                        <Form.Group className=" ">
                          <Form.Label>
                            Location Type{" "}
                            <span className="require-star">*</span>
                          </Form.Label>
                          {viewAction ? (
                            <Form.Control
                              type="name"
                              placeholder="Location type"
                              value={locationTypeEditName}
                              readOnly={viewAction}
                            />
                          ) : (
                            <Form.Select
                              aria-label="Default select example"
                              defaultValue={locationTypeEdit}
                              value={locationTypeEdit}
                              onChange={(e) =>
                                setLocationTypeEdit(e.target.value)
                              }
                            >
                              <option>Select Type</option>
                              {allLocationType?.results?.map(
                                (locationtypedata, index) => {
                                  return (
                                    <option
                                      key={index}
                                      value={locationtypedata.id}
                                      selected={
                                        locationTypeEdit === locationtypedata.id
                                      }
                                    >
                                      {locationtypedata.name}{" "}
                                    </option>
                                  );
                                }
                              )}
                            </Form.Select>
                          )}
                        </Form.Group>
                        {!viewAction ? (
                          <Form.Text className="text-muted my-2 d-block">
                            <Nav.Link
                              onClick={() => {
                                cancelButtonLT("createnewtype", "edit");
                              }}
                            >
                              {" "}
                              + Create New Type{" "}
                            </Nav.Link>
                          </Form.Text>
                        ) : (
                          ""
                        )}
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "150px" }}
                              defaultValue={descriptionEdit}
                              value={descriptionEdit}
                              onChange={(e) =>
                                setDescriptionEdit(e.target.value)
                              }
                              readOnly={viewAction}
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <div className="add-location mb-4">
                          <Form.Label>
                            Address <span className="require-star">*</span>
                          </Form.Label>
                          {!viewAction ?
                            <GoogleSearchBox handleAddressCoords={handleAddressCoords} address={addressEdit} setAddress={setAddressEdit} /> :
                            <Form.Control
                              type="name"
                              placeholder={addressEdit}
                              defaultValue={addressEdit}
                              value={addressEdit}
                              readOnly={viewAction}
                            />}
                          {!viewAction ? (
                            <img
                              className="auto-location"
                              onClick={requestLocation}
                              src={autoLocation}
                              alt=""
                            />
                          ) : (
                            ""
                          )}
                        </div>
                      </Col>

                      <Col lg={12}>
                        {/* Here  Map Component */}
                        <div className="map-control">
                          <GoogleCustomMap
                            type="location"
                            coords={coords}
                            address={addressEdit}
                            geofenceRadius={geofenceRadiusEdit}
                          />
                        </div>
                      </Col>
                      <Col lg={6} className="my-3">
                        <Form.Label>Geofence radius </Form.Label>
                        <Form.Select
                          defaultValue={geofenceRadiusEdit}
                          value={geofenceRadiusEdit}
                          onChange={(e) =>
                            setgeofenceRadiusEdit(parseInt(e.target.value))
                          }
                          disabled={viewAction}
                        >
                          <option value={500}>500 meters</option>
                          <option value={1000}>1000 meters</option>
                          <option value={1500}>1500 meters</option>
                        </Form.Select>
                      </Col>
                      <Col lg={6} className="my-3">
                        <p className="model-text-details">
                          The geofence radius is used to determine the location
                          entries that are associated to this place.
                        </p>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Created by asd</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder=""
                            value={createdbyEdit}
                            disabled
                          />
                        </Form.Group>
                      </Col>

                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={handleEditModalClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  {editAction && (
                    <>
                      <div className="model-footer-right">
                        {CheckIsItAccessible("delete", "location") && (
                          <Button
                            className="btn-outline"
                            variant=""
                            onClick={deleteLocationByModel}
                          >
                            {" "}
                            Delete
                          </Button>
                        )}
                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={editLocation}
                        >
                          {" "}
                          Save
                        </Button>
                      </div>
                    </>
                  )}
                  {viewAction && (
                    <>
                      <div className="model-footer-right">
                        {CheckIsItAccessible("delete", "location") && (
                          <Button
                            className="btn-outline"
                            variant=""
                            onClick={deleteLocationByModel}
                          >
                            {" "}
                            Delete
                          </Button>
                        )}
                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={() => handleLocationEdit(editId, "Edit")}
                        >
                          Edit
                        </Button>
                      </div>
                    </>
                  )}
                </Modal.Footer>
              </Modal>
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
                        {CheckIsItAccessible("add", "locationgroup") ? (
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
                        {CheckIsItAccessible("add", "locationtype") ? (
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
                              handleAddLocation();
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

                    {/* <img src={addIconColor} alt="" /> Add Type
                    </Button> */}

                    {/* <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleAddLocation}
                    >
                      <img src={addIconColor} alt="" /> Add Location
                    </Button> */}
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
                                    {data?.customer?.map((cust, index) => {
                                      if (index < 4) {
                                        return <><span key={index}>{cust.customer_name}</span><br /></>;
                                      } else return null;
                                    })}
                                  </span>
                                  {showPopup === index &&
                                    data.customer.length > 4 ? (
                                    <div>
                                      <ul className="customer-list-box">
                                        {data.customer.map((cust, key) => {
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
                                          handleLocationEdit(data.id, "View");
                                        }}
                                      >
                                        {" "}
                                        View
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible("change", "location") ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          handleLocationEdit(data.id, "Edit");
                                          // setEditCustomerGroups([]);
                                          // setCustomersOptions([]);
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
                                          setDeleteIdByModel(data.id);
                                          setshowDeleteModal(true);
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
                          <td colspan="9">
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
          {showDeleteModalLT ? (
            <AddType
              show={showDeleteModalLT}
              handleClose={handleDeleteModalCloseLT}
              handleAddLocation={handleClose}
            />
          ) : (
            ""
          )}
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
      <Modal
        className="delete-location"
        show={showDeleteModal}
        onHide={handleDeleteModalClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>Delete Location</Modal.Title>{" "}
        </Modal.Header>
        <Modal.Body>
          {" "}
          <h6>Are you sure you want to delete this Location?</h6>{" "}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={handleDeleteModalClose}
          >
            {" "}
            Cancel{" "}
          </Button>
          <Button variant="" className="delete" onClick={deleteLocation}>
            {" "}
            Delete{" "}
          </Button>
        </Modal.Footer>
      </Modal>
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
            {" "}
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
