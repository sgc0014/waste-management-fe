import React, { useState, useMemo, useEffect } from "react";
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
import addLocation from "../../assets/images/add_location.svg";
import "../../Css/LocationTable.css";
import CustomPagination from "../../CustomPagination";
import { Multiselect } from "multiselect-react-dropdown";
import { useDispatch, useSelector } from "react-redux";
import {
  getLocationTypesList,
  getLocationDetail,
  getLocationGroupsList,
  saveLocationToGroup,
  setInitialVal,
  deleteLocationByModelId,
  deleteSelectedLocations,
  saveLocation,
} from "../../Redux/Action/locationAction.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";

// const baseURL = "http://127.0.0.1:8000/api/location";
// const locationUrl =
//   process.env.REACT_APP_BASE_API_URL + `location/addLocation/`;
// let id = 10;

let PageSize = 10;
// const data = [
//   { Country: "India", id: 1 },
//   { Country: "America", id: 2 },
//   { Country: "France", id: 3 },
// ];

function Location() {
  const addAssignCustomerRef = React.createRef(null);
  const editAssignCustomerRef = React.createRef(null);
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
  } = useSelector((state) => state.locationReducer);
  const { allCustomer } = useSelector((state) => state.userReducer);
  // const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  const handleLocationGroupModalCloseLG = () =>
    setshowLocationGroupModalLG(false);
  const handleGroupModalClose = () => setshowGroupModal(false);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const [showGroupModal, setshowGroupModal] = useState(false);
  const [showDeleteModalLT, setshowDeleteModalLT] = useState(false);
  // const [cancelValue, setCancelValue] = useState("");
  const [showLocationGroupModalLG, setshowLocationGroupModalLG] =
    useState(false);

  const [selectAllLocation, setSelectAllLocation] = useState(false);
  const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  // const [showFilterModal, setshowFilterModal] = useState(false);
  const [AutocompleteList, setAutocompleteList] = useState([]);
  const [Address, setAddress] = useState("");
  const [Name, setName] = useState("");
  const [locationType, setlocationType] = useState("");
  const [geofenceRadius, setgeofenceRadius] = useState(500);
  const [Description, setDescription] = useState("");
  const [coords, setcoords] = useState({ lat: "", lng: "" });
  // const [LocationData, setLocationData] = useState([]);
  const [getAccessToken, setAccessToken] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  // const [post, setPost] = React.useState(null);
  // const [location, setLocation] = useState(null);
  const [viewAction, setviewAction] = useState(false);
  const [editAction, seteditAction] = useState(false);
  const [addressEdit, setAddressEdit] = useState("");
  const [nameEdit, setNameEdit] = useState("");
  const [locationTypeEdit, setLocationTypeEdit] = useState("");
  const [locationTypeEditName, setlocationTypeEditName] = useState("");
  const [geofenceRadiusEdit, setgeofenceRadiusEdit] = useState(500);
  const [descriptionEdit, setDescriptionEdit] = useState("");
  const [createdbyEdit, setCreatedbyEdit] = useState("");
  const [CustomersEdit, setCustomersEdit] = useState("");
  // const [coordsEdit, setCoordsEdit] = useState({ lat: "", lng: "" });
  // const [locationDataEdit, setLocationDataEdit] = useState([]);
  const [AutocompleteListEdit, setAutocompleteListEdit] = useState([]);
  // const [latitudeEdit, setlatitudeEdit] = useState("");
  // const [longtitudeEdit, setlongtitudeEdit] = useState("");
  const [deleteIdByModel, setDeleteIdByModel] = useState("");
  const [editId, setEditId] = useState("");
  // const [descriptionLocationType, setdescriptionLoationType] = useState("");
  // const [nameLocationType, setnameLocationType] = useState("");
  // const [locationTypeAttribute, setlocationTypeAttribute] = useState("");
  const [LocationGroup, setLocationGroup] = useState("");
  const [currentFormType, setcurrentFormType] = useState("");
  const [CheckboxList, setCheckboxList] = useState([]);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedLocation, setSelectedLocation] = useState([]);
  const [CustomerGroups, setCustomerGroups] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [AddLocationBtnType, setAddLocationBtnType] = useState("");
  const [EditCustomerGroups, setEditCustomerGroups] = useState([]);
  const [LocationTypeFilter, setLocationTypeFilter] = useState("");
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [FilterModal, setFilterModal] = useState(false);
  const [LocationTypeAndCreatedByFilter, setLocationTypeAndCreatedByFilter] = useState([]);
  const [LocationCreatedByFilter, setLocationCreatedByFilter] = useState([]);
  const [SearchFilter, setSearchFilter] = useState("");
  const [FilteredLocations, setFilteredLocations] = useState([]);
  // const [showFilterModal1, setShowFilterModal1] = useState(false);
  // let customerIDs = [];

  const applyFilter = (event) => {
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let queryString = "";
    if (LocationTypeFilter !== "") {
      queryString += (queryString === "" ? "?" : "&") + 'location_type=' + LocationTypeFilter;
    }
    if (CreatedByFilter !== "") {
      queryString += (queryString === "" ? "?" : "&") + 'created_by=' + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += (queryString === "" ? "?" : "&") + 'customer=' + tempCustomers.join(",");
    }
    // setFilterModal(true);
    dispatch(getLocationDetail(queryString));
    setFilterModal(false);
  };

  // useEffect(() => {
  //   let queryString = "";
  //   if (SearchFilter != "") {
  //     queryString = '?q=' + SearchFilter;
  //     dispatch(getLocationDetail(queryString));
  //   }
  //   else {
  //     dispatch(getLocationDetail());
  //   }
  //   // dispatch(getLocationDetail({}, SearchFilter));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [SearchFilter]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    let result = [];
    result = allLocation?.results?.filter((data) => {
      return data.name.toLowerCase().indexOf(value) !== -1;
    });
    setFilteredLocations(result);
  }

  useEffect(() => {
    if (
      LocationTypeAndCreatedByFilter.length === 0 &&
      Object.keys(allLocation).length !== 0
    ) {
      setLocationTypeAndCreatedByFilter(allLocation);
    }
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    setFilteredLocations(allLocation?.results);
    allLocation?.results?.map((data) => {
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
    dispatch(getLocationDetail());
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
    if (LocationGroup !== "") {
      const requestData = { locationId: editId, groupId: LocationGroup };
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

  // var Token = "";
  const APIkey = "Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4";
  // const baseURL = process.env.REACT_APP_BASE_API_URL + `user/login/`;

  // let config = {
  //   headers: {
  //     Accept: "application/json",
  //     Authorization: `Bearer ${getAccessToken}`,
  //   },
  // };

  // ======================Start Add Location Type Handle==================================
  // const baseLocationTypeurl =
  //   process.env.REACT_APP_BASE_API_URL + `location/addLocationType/`;

  // const locationtypeData = {
  //   name: nameLocationType,
  //   attribute: locationTypeAttribute,
  //   description: descriptionLocationType,
  // };

  // ======================End Add Location Type Handle====================================

  // ===========================Start Location Type Group====================================
  // let tempLocation = [];
  // const locationTypeGroupUrl =
  //   process.env.REACT_APP_BASE_API_URL + `location/addLocationGroup/`;

  // ===========================End Location Type Group====================================
  useEffect(() => {
    setAccessToken(localStorage.getItem("token"));
    dispatch(getLocationDetail());
    getLocation();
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

  // getallLocations();
  // currentTableData
  // allLocation

  // <!---- start add group in view location --->
  const handleAddToGroup = () => {
    setshowGroupModal(true);
  };

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return FilteredLocations?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, FilteredLocations]);

  //Start Delete Function Location
  function deleteLocation() {
    dispatch(deleteLocationByModelId(deleteIdByModel));
  }
  //End  Delete Function Location

  // Start Add Location function
  // function clearValue() {
  //   setName("");
  //   setAddress("");
  //   setlocationType("");
  //   setDescription("");
  //   setgeofenceRadius(500);
  //   dispatch(getLocationTypesList());
  // }

  function handleAddLocation() {
    setName("");
    setAddress("");
    setlocationType("");
    setDescription("");
    setgeofenceRadius(500);
    setCustomerGroups([]);
    addAssignCustomerRef?.current?.resetSelectedValues();
    dispatch(getLocationTypesList());
    dispatch(getLocationGroupsList());
    dispatch(getAllCustomers());
    seteditAction(false);
    handleShow();
  }

  function createLocation(buttontype) {
    let requiredCheck = false;
    if (Name === "") {
      toast.error("Please enter name");
      requiredCheck = true;
    }
    if (locationType === "") {
      toast.error("Please select location type");
      requiredCheck = true;
    }
    if (Address === "") {
      toast.error("Please enter address");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    setAddLocationBtnType(buttontype);
    let tempCustomers = [];
    CustomerGroups &&
      CustomerGroups?.map((data) => tempCustomers.push(data.id));
    dispatch(
      saveLocation({
        name: Name,
        description: Description,
        address: Address,
        latitude: coords.lat,
        longitude: coords.lng,
        geofence_radius: geofenceRadius,
        type: locationType,
        customers: tempCustomers,
      })
    );
  }

  useEffect(() => {
    if (successAddLocation.status === 201) {
      toast.success("Location Added Sucessfully.");
      if (AddLocationBtnType === "save&add") {
        setName("");
        setAddress("");
        setlocationType("");
        setDescription("");
        setgeofenceRadius(500);
        setCustomerGroups([]);
        addAssignCustomerRef?.current?.resetSelectedValues();
      } else {
        handleClose();
      }
      dispatch(setInitialVal());
      dispatch(getLocationTypesList());
      dispatch(getAllCustomers());
      dispatch(getLocationDetail());
    } else if (successAddLocation.status === 409 || successAddLocation.status === 404 || successAddLocation.status === 400 || successAddLocation.status === 500) {
      toast.error(successAddLocation.data.detail);
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocation]);
  // End Add Location function

  // Start Handle Location Edit
  function handleLocationEdit(id, name) {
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
        // setPost(response.data);
        dispatch(getAllCustomers());
        setNameEdit(response.data.name);
        setCreatedbyEdit(response?.data?.created_by?.username + " " + moment(response?.data?.createdAt).format("DD-MM-YYYY"));
        setLocationTypeEdit(response.data.type.id);
        setDescriptionEdit(response.data.description);
        setAddressEdit(response.data.address);
        setgeofenceRadiusEdit(response.data.geofence_radius);
        // setlatitudeEdit(response.data.latitude);
        // setlongtitudeEdit(response.data.longitude);
        setCustomersEdit(response.data.customers);
        let temp = [];
        response.data.customers &&
          response.data.customers.forEach((custdata) => {
            allCustomer?.results?.forEach((data) => {
              if (data.id === custdata.id) {
                temp.push({
                  id: data.id,
                  name: data.customer_name,
                });
              }
            });
          });
        setEditCustomerGroups(temp);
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

  // Start Edit Location function

  function editLocation() {
    let requiredCheck = false;
    if (nameEdit === "") {
      toast.error("Please enter name");
      requiredCheck = true;
    }
    if (locationTypeEdit === "") {
      toast.error("Please select location type");
      requiredCheck = true;
    }
    if (Address === "") {
      toast.error("Please enter address");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    EditCustomerGroups &&
      EditCustomerGroups?.map((data) => tempCustomers.push(data.id));
    axios
      .put(
        process.env.REACT_APP_BASE_API_URL +
        `location/accessSingleLocation/${editId}/`,
        {
          name: nameEdit,
          description: descriptionEdit,
          address: addressEdit,
          latitude: coords.lat,
          longitude: coords.lng,
          geofence_radius: geofenceRadiusEdit,
          type: locationTypeEdit,
          customers: tempCustomers,
        },
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        // setPost(response.data);
        // setName();
        toast.success("Location Updated Sucessfully.");
        dispatch(getLocationDetail());
        handleEditModalClose();
      });
  }
  // End Edit Location function

  //End Post Request
  const visiblePopup = (val) => {
    setshowPopup(val);
  };

  const autosuggest = (e) => {
    let searchString = e.target.value;
    if (editAction) {
      setAddressEdit(searchString);
    } else {
      setAddress(searchString);
    }
    if (searchString !== "") {
      fetch(
        `https://autosuggest.search.hereapi.com/v1/autosuggest?apiKey=${APIkey}&at=33.738045,73.084488&limit=5&resultType=city&q=${searchString}&lang=en-US`
      )
        .then((res) => res.json())
        .then((json) => {
          var innerHTML = [];
          var innerHTMLEdit = [];
          if (json.length !== 0) {
            json.items.forEach((item) => {
              if ((item.position !== undefined) & (item.position !== ""))
                innerHTML.push({
                  lat: item.position.lat,
                  lng: item.position.lng,
                  title: item.title,
                });
              innerHTMLEdit.push({
                lat: item.position.lat,
                lng: item.position.lng,
                title: item.title,
              });
            });
          }
          setAutocompleteList([...innerHTML]);
          setAutocompleteListEdit([...innerHTMLEdit]);
        });
    }
  };

  const addMarkerToMap = (lat, lng, title) => {
    if (editAction) {
      setAddressEdit(title);
    } else {
      setAddress(title);
    }
    setAutocompleteList([]);
    setAutocompleteListEdit([]);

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

  // useEffect(() => {
  // getLocation();
  // dispatch(getLocationGroupsList());
  // dispatch(getLocationTypesList());
  // dispatch(getAllCustomers());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  useEffect(() => {
    if (deleteLocationById === 204) {
      dispatch(getLocationDetail());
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
    currentTableData?.forEach((data) => {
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
      dispatch(getLocationDetail());
      handleMultipleDeleteModalClose();
      clearAllCheckbox();
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successSelectedDeleteLocation]);

  useEffect(() => {
    let temp = [];
    // let tempCreatedBy = [];
    // let repeatedTempCreatedBy = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        label: data.customer_name,
        name: data.customer_name,
      });
      // if (repeatedTempCreatedBy.indexOf(data?.created_by?.email) === -1) {
      //   repeatedTempCreatedBy.push(data?.created_by?.email);
      //   tempCreatedBy.push({
      //     id: data?.created_by?.id,
      //     name: data?.created_by?.email,
      //   });
      // }
    });
    setCustomersOptions(temp);
    // setLocationCreatedByFilter(tempCreatedBy);
  }, [allCustomer]);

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

  const handleAssignCustomer = (data) => {
    setCustomerGroups(data);
    let tempCustomers = [];
    data &&
      data?.map((singleData) => tempCustomers.push(singleData.id));
    let queryString = "";
    if (tempCustomers.length > 0) {
      queryString += (queryString === "" ? "?" : "&") + 'customer=' + tempCustomers.join(",");
    }
    dispatch(getLocationTypesList(queryString));
  }

  const handleEditAssignCustomer = (data) => {
    setEditCustomerGroups(data);
    let tempCustomers = [];
    data &&
      data?.map((singleData) => tempCustomers.push(singleData.id));
    let queryString = "";
    if (tempCustomers.length > 0) {
      queryString += (queryString === "" ? "?" : "&") + 'customer=' + tempCustomers.join(",");
    }
    dispatch(getLocationTypesList(queryString));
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
                            value={Name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </Form.Group>
                      </Col>

                      {CheckIsItAccessible("assignCustomer", "location") && (
                        <Col lg={12} className="my-3">
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <Multiselect
                            options={CustomersOptions}
                            displayValue="name"
                            ref={addAssignCustomerRef}
                            selectedValues={CustomerGroups}
                            onSelect={(data) => handleAssignCustomer(data)}
                            onRemove={(data) => handleAssignCustomer(data)}
                          />
                          <div className="position-relative">
                            {" "}
                            <button className="add-location-icon">
                              {" "}
                              <img src={addLocation} className alt="" />{" "}
                            </button>{" "}
                          </div>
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
                        {CheckIsItAccessible("add", "location_type") && (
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
                              value={Description}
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
                          {/* <Form.Control
                            type="name"
                            placeholder=""
                            value={Address}
                            onChange={(e) => autosuggest(e)}
                          /> */}
                          <GoogleSearchBox handleAddressCoords={handleAddressCoords} address={Address} setAddress={setAddress} />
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
                              address={Address}
                              geofenceRadius={geofenceRadius}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col lg={12}>
                        <CustomMultiSelect />
                      </Col>
                      {CheckIsItAccessible("assignCustomer", "location") && (
                        <Col lg={12} className="my-3">
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <Multiselect
                            options={CustomersOptions}
                            displayValue="name"
                            ref={addAssignCustomerRef}
                            selectedValues={CustomerGroups}
                            onSelect={(data) => setCustomerGroups(data)}
                            onRemove={(data) => setCustomerGroups(data)}
                          />
                          <div className="position-relative">
                            {" "}
                            <button className="add-location-icon">
                              {" "}
                              <img src={addLocation} className alt="" />{" "}
                            </button>{" "}
                          </div>
                        </Col>
                      )}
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

                      {CheckIsItAccessible("assignCustomer", "location") && (
                        <Col lg={12}>
                          <Form.Group className="mb-3">
                            <Form.Label>Assign Customer(s)</Form.Label>
                            {viewAction ? (
                              <div className="model-customer-box">
                                <ul>
                                  {CustomersEdit.length > 0 &&
                                    CustomersEdit?.map((row, key) => (
                                      <li key={key}>
                                        <span class="customer-list mb-1">
                                          {row.name}
                                        </span>
                                      </li>
                                    ))}
                                </ul>
                              </div>
                            ) : (
                              <Multiselect
                                options={CustomersOptions}
                                displayValue="name"
                                ref={editAssignCustomerRef}
                                selectedValues={EditCustomerGroups}
                                onSelect={(data) => handleEditAssignCustomer(data)}
                                onRemove={(data) => handleEditAssignCustomer(data)}
                              />
                            )}
                            <div className="position-relative">
                              <button className="add-location-icon">
                                <img src={addLocation} className alt="" />
                              </button>
                            </div>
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
                        onClick={() => setFilterModal(!FilterModal)}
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
                                <Multiselect
                                  options={CustomersOptions}
                                  displayValue="name"
                                  selectedValues={CustomersFilter}
                                  onSelect={(data) => setCustomersFilter(data)}
                                  onRemove={(data) => setCustomersFilter(data)}
                                />
                                <div className="position-relative">
                                  {" "}
                                  <button className="add-location-icon">
                                    {" "}
                                    <img
                                      src={addLocation}
                                      className
                                      alt=""
                                    />{" "}
                                  </button>{" "}
                                </div>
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
                                  {LocationCreatedByFilter?.map((data, key) => (
                                    <option
                                      key={key}
                                      value={data?.id}
                                    >
                                      {data?.name}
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
                      {currentTableData?.length > 0 ?
                        currentTableData?.map((data, index) => {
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
                                          handleLocationEdit(data.id, "View");
                                        }}
                                      >
                                        {" "}
                                        View
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible("edit", "location") ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          handleLocationEdit(data.id, "Edit");
                                          // setEditCustomerGroups([]);
                                          editAssignCustomerRef?.current?.resetSelectedValues();
                                          setCustomersOptions([]);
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
                        totalCount={FilteredLocations?.length}
                        pageSize={PageSize}
                        onPageChange={(page) => setCurrentPage(page)}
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
