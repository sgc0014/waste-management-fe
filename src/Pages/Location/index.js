import React, { useState, useMemo, useEffect } from 'react';
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  // Pagination,
  Dropdown,
} from 'react-bootstrap';

import Select from 'react-select';
import 'bootstrap/dist/css/bootstrap.min.css';
import { CustomizedButton } from '../../Components';
// import fontawesome from "@fortawesome/fontawesome";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import AddressGoogleMap from '../../Components/Map/AddressGoogleMap';
import axios from 'axios';
import LocationHereMap from '../../Components/Map/LocationHereMap';
import GoogleCustomMap from '../../Components/Map/GoogleCustomMap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { DataTable } from '../../Components';
import { DisplayMapFC } from '../../Components/Map/DisplayMapFC';
import Header from '../../Components/Header';
import { BiSearch } from 'react-icons/bi';
import { MdOutlineAdd } from 'react-icons/md';
import { HiFilter } from 'react-icons/hi';
import addIcon from '../../assets/images/add-icon.svg';
import addIconColor from '../../assets/images/add-iconColor.svg';
import autoLocation from '../../assets/images/autoLocation.svg';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import locationicon from '../../assets/images/locationicon.svg';
import '../../Css/LocationTable.css';
import http from '../../http-common';
import CustomPagination from '../../CustomPagination';
import { Multiselect } from 'multiselect-react-dropdown';
import { useDispatch, useSelector } from 'react-redux';
import LocationClose from '../../assets/images/close.svg';
import { getLocationDetail } from '../../Redux/Action/locationAction.js';


// const baseURL = "http://127.0.0.1:8000/api/location";
const locationUrl = `http://132.145.149.69:8000/api/location/addLocation/`;
const alllocationUrl = `http://132.145.149.69:8000/api/location/allLocations/`;
let id = 10;
const deleteSingleLocation = `http://132.145.149.69:8000/api/location/accessSingleLocation/{${id}}`;

let PageSize = 10;
const data = [

  { Country: 'India', id: 1 },
  { Country: 'America', id: 2 },
  { Country: 'France', id: 3 },

];

function Location(props) {
  // Group Model
  const handleGroupModalClose = () => setshowGroupModal(false);

  const { allLocation } = useSelector((state) => state.locationReducer);
  console.log("allLocation==> ", allLocation.results);
  const [showGroupModal, setshowGroupModal] = useState(false);
  const dispatch = useDispatch()

  // End Group Model

  // Location Type Model States
  const [showDeleteModalLT, setshowDeleteModalLT] = useState(false);
  const handleDeleteModalCloseLT = () => setshowDeleteModalLT(false);
  const [cancelValue, setCancelValue] = useState('');
  // Location Type Group Model States
  const [showLocationGroupModalLG, setshowLocationGroupModalLG] = useState(false);
  const handleLocationGroupModalCloseLG = () =>
    setshowLocationGroupModalLG(false);

  const [addType, setaddType] = useState(false);

  //Start Select All Location
  const [selectAllLocation, setSelectAllLocation] = useState(false);
  //End Select All Location

  // Location Type Model States
  const { show, handleClose, handleShow } = props;
  const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [AutocompleteList, setAutocompleteList] = useState([]);
  const [Address, setAddress] = useState('');
  const [Name, setName] = useState('');
  const [locationType, setlocationType] = useState('');
  const [geofenceRadius, setgeofenceRadius] = useState(500);
  const [Description, setDescription] = useState('');
  const [coords, setcoords] = useState({ lat: '', lng: '' });
  const [LocationData, setLocationData] = useState([]);
  const [getAccessToken, setAccessToken] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [post, setPost] = React.useState(null);
  const [location, setLocation] = useState(null);


  const [allLocationType, setallLocationType] = useState([]);

  const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  const [viewAction, setviewAction] = useState(false);
  const [editAction, seteditAction] = useState(false);

  //Start  States For Edit Model
  const [addressEdit, setAddressEdit] = useState('');
  const [nameEdit, setNameEdit] = useState('');
  const [locationTypeEdit, setLocationTypeEdit] = useState('');
  const [geofenceRadiusEdit, setgeofenceRadiusEdit] = useState(500);
  const [descriptionEdit, setDescriptionEdit] = useState('');
  const [coordsEdit, setCoordsEdit] = useState({ lat: '', lng: '' });
  const [locationDataEdit, setLocationDataEdit] = useState([]);
  const [AutocompleteListEdit, setAutocompleteListEdit] = useState([]);
  const [latitudeEdit, setlatitudeEdit] = useState('');
  const [longtitudeEdit, setlongtitudeEdit] = useState('');
  //End   States For Edit Model

  const [deleteId, setDeleteId] = useState('');
  const [editId, setEditId] = useState('');
  var Token = '';
  const APIkey = 'Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4';
  const baseURL = `http://132.145.149.69:8000/api/user/login/`;

  // const [open, setOpen] = React.useState(false);

  let config = {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${getAccessToken}`,
    },
  };

  // ======================Start Add Location Type Handle==================================
  const baseLocationTypeurl = `http://132.145.149.69:8000/api/location/addLocationType/`;

  const [descriptionLocationType, setdescriptionLoationType] = useState('');
  const [nameLocationType, setnameLocationType] = useState('');
  const [locationTypeAttribute, setlocationTypeAttribute] = useState('');
  const [errors, setErrors] = useState({});

  const locationtypeData = {
    name: nameLocationType,
    attribute: locationTypeAttribute,
    description: descriptionLocationType,
  };
  const [emailError, setemailError] = useState('');

  function createLocationTypes(buttontype) {
    // if (nameLocationType === "") {
    //   // formIsValid = false;
    //   setemailError("Email Not Valid");
    //   return false;
    // } else {
    //   setemailError("");
    //   // formIsValid = true;
    // }
    if (nameLocationType === '') {
      toast.error('Please Enter Name.');
    }
    if (descriptionLocationType === '') {
      toast.error('Please Enter Description.');
    }
    if (locationTypeAttribute === '') {
      toast.error('Please Enter Attribute.');
    }

    if (
      nameLocationType === '' ||
      descriptionLocationType === '' ||
      locationTypeAttribute === ''
    ) {
      // toast.error("Enter All Require Value.");
      setErrors({ ...errors, nameLocationType: 'Enter Name' });
    } else {
      axios
        .post(baseLocationTypeurl, locationtypeData, config)
        .then((response) => {
          console.log('Response : ', response.data);

          // setLocationType(response);
          toast.success('Location Type Added Successfully.');
          if (buttontype === 'save&add') {
            setnameLocationType('');
            setlocationTypeAttribute('');
            setdescriptionLoationType('');
          } else {
            handleDeleteModalCloseLT();
            handleAddLocation();
          }

          //
        })
        .catch((error) => {
          toast.error('Please Add Correct Value.');
        });
    }
  }

  // ======================End Add Location Type Handle====================================

  // ===========================Start Location Type Group====================================
  let tempLocation = [];
  const locationTypeGroupUrl = `http://132.145.149.69:8000/api/location/addLocationGroup/`;
  const [locationTypeGroupName, setLocationTypeGroupName] = useState('');
  const [locationTypeGroupDescription, setLocationTypeGroupDescription] =
    useState('');
  const [locationTypeGroupLocation, setLocationTypeGroupLocation] =

    useState('');
  function createLocationTypeGroup(e) {
    if (locationTypeGroupName === '') {
      toast.error('Please Enter Name');
    }
    if (locationTypeGroupDescription === '') {
      toast.error('Please Enter Description.');
    }
    if (tempLocation === []) {
      toast.error('Please Select Lcoation.');
    }

    console.log('createLocationTypeGroup', e.target.name);

    locationTypeGroupLocation?.map((data) => tempLocation.push(data.id));


    axios
      .post(
        locationTypeGroupUrl,
        {
          name: locationTypeGroupName,
          description: locationTypeGroupDescription,
          location: tempLocation,
        },
        config
      )
      .then((response) => {
        // setPost(response.data);
        // setLocationTypeGroup(response.data);
        toast.success('Location Group Added Sucessfully.');


        if (e.target.name === 'save') {
          handleLocationGroupModalCloseLG();
        } else {
          setLocationTypeGroupName('');
          setLocationTypeGroupLocation([]);
          setLocationTypeGroupDescription('');
        }

      })
      .catch((error) => {
        toast.error('Please Add Correct Value.');
      });
  }
  // ===========================End Location Type Group====================================
  const alllocationTypeGroupUrl = `http://132.145.149.69:8000/api/location/allLocationGroups/`;
  const [groups, setGroups] = useState([]);
  useEffect(() => {
    axios
      .post(baseURL, {
        email: 'admin@gmail.com',
        password: 'admin@123',
      })
      .then((response) => {
        Token = response.data.token.access;

        localStorage.setItem('token', Token);
        setAccessToken(Token);
        console.log('Token --> ', Token);
        dispatch(getLocationDetail());

        getLocation();
      });
  }, [post]);

  // getallLocations();
  // currentTableData
  // allLocation

  console.log('Location Data Test :', LocationData);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allLocation?.results?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, allLocation?.results]);

  const deletehandleClick = (event, param) => {
    console.log(event);
    console.log(param);
  };

  //Start Delete Function Location

  function deleteLocation() {
    console.log('Access ID : ', deleteId);
    axios
      .delete(
        `http://132.145.149.69:8000/api/location/accessSingleLocation/${deleteId}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setPost(response.data);
        handleDeleteModalClose();
        // handleClickEvent();
        toast.error('Location Sucessfully Deleted');
      });
  }
  //End  Delete Function Location

  // Start Add Location function

  function clearValue() {
    setName('');
    setAddress('');
    setlocationType('');
    setDescription('');
    setgeofenceRadius(500);
    getLocationType();
  }

  function handleAddLocation() {
    setName('');
    setAddress('');
    setlocationType('');
    setDescription('');
    setgeofenceRadius(500);
    getLocationType();

    // if (buttonclick === "save&add") {
    //   setName("");
    //   setAddress("");
    //   setlocationType("");
    //   setDescription("");
    //   setgeofenceRadius(500);
    //   createLocation(buttonclick);
    // } else {
    //   createLocation(buttonclick);
    //   handleClose();
    // }

    handleShow();
  }

  // const handleAddLocation = () => {
  //   myMethod1();
  //   myMethod2();
  //   myMethod3();
  // };

  function saveLocation(type) {
    console.log('Type :');
    // createLocation();
  }
  // Start Add Location function

  function createLocation(buttontype) {
    if (Name === '') {
      toast.error('Please Enter Name');
    }
    if (Description === '') {
      toast.error('Please Enter Description');
    }
    if (Address === '') {
      toast.error('Please Enter Address');
    }
    axios
      .post(
        locationUrl,
        {
          name: Name,
          description: Description,
          address: Address,
          latitude: coords.lat,
          longitude: coords.lng,
          geofence_radius: geofenceRadius,
          type: locationType,
          customers: [1],
        },
        // {
        //   Accept: "application/json",
        //   Authorization: `Bearer ${getAccessToken}`,
        // }
        config
      )
      .then((response) => {
        setPost(response.data);
        toast.success('Location Added Sucessfully.');

        // handleClose();
        // setName("");
        // setAddress("");
        // setlocationType("");
        // setDescription("");
        // setgeofenceRadius(500);
        if (buttontype === 'save&add') {
          // handleClose();
          setName('');
          setAddress('');
          setlocationType('');
          setDescription('');
          setgeofenceRadius(500);
          // handleShow();
        } else {
          handleClose();
        }
        // handleShow();
      })
      .catch((error) => {
        toast.error('Please Add Correct Value.');
        // notifyError();
      });
  }
  // End Add Location function

  const allLocationTypesUrl = `http://132.145.149.69:8000/api/location/allLocationTypes/`;
  function getLocationType() {
    axios
      .get(`${allLocationTypesUrl}`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${getAccessToken}`,
        },
      })
      .then((response) => {
        setallLocationType([...response.data.results]);

        return response;
      });
  }

  // Start Handle Location Edit
  function handleLocationEdit(id, name) {
    seteditAction(false);
    setviewAction(false);
    console.log('Handle Location Edit : ', id);
    if (name === 'Edit') {
      seteditAction(true);
      console.log('You Are Clicked Edit Button  : ', name);
    } else {
      setviewAction(true);

      console.log('You Are Clicked View Button Button  : ', name);
    }
    getLocationType();
    // console.log("Display Location Type Display : ", getLocationType());
    setEditId(id);
    setshowEditModal(true);
    axios
      .get(
        `http://132.145.149.69:8000/api/location/accessSingleLocation/${id}/`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        // setPost(response.data);
        console.log('Data  : ', response.data.geofence_radius);
        setNameEdit(response.data.name);
        setLocationTypeEdit(response.data.type.name);
        setDescriptionEdit(response.data.description);
        setAddressEdit(response.data.address);
        setgeofenceRadiusEdit(response.data.geofence_radius);
        setlatitudeEdit(response.data.latitude);
        setlongtitudeEdit(response.data.longitude);

        // let updatedValue = {};
        // updatedValue = {
        //   lat: response.data.latitude,
        //   lng: response.data.longitude,
        // };
        // setcoords((coords) => ({
        //   ...coords,
        //   ...updatedValue,
        // }));
        addMarkerToMap(
          response.data.latitude,
          response.data.longitude,
          `${response.data.address}`
        )
        // handleEditModalClose();
      });
  }
  // End Handle Location Edit

  // Start Edit Location function
  function editLocation() {
    console.log('Edit Access ID : ', editId);
    console.log(
      'Edit Model Value : ',
      addressEdit,
      nameEdit,
      locationTypeEdit,
      descriptionEdit,
      Address,
      geofenceRadiusEdit
    );
    console.log('Lat Long From Edit  Model  : ', coords.lng, coords.lat);

    axios
      .put(
        `http://132.145.149.69:8000/api/location/accessSingleLocation/${editId}/`,
        {
          name: nameEdit,
          description: descriptionEdit,
          address: Address,
          latitude: coords.lat,
          longitude: coords.lng,
          geofence_radius: geofenceRadiusEdit,
          type: locationTypeEdit,
          customers: [1],
        },
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setPost(response.data);
        // setName();
        toast.success('Location Updated Sucessfully.');
        console.log('Edit Data Put Requests : ', response.data);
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
    setAddress(searchString);
    if (searchString != '') {
      fetch(
        `https://autosuggest.search.hereapi.com/v1/autosuggest?apiKey=${APIkey}&at=33.738045,73.084488&limit=5&resultType=city&q=${searchString}&lang=en-US`
      )
        .then((res) => res.json())
        .then((json) => {
          console.log('marker list ==> ', json);
          var innerHTML = [];
          var innerHTMLEdit = [];
          if (json.length != 0) {
            let dropData = json.items.map((item) => {
              if ((item.position != undefined) & (item.position != ''))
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

  console.log("address-->", Address);

  const addMarkerToMap = (lat, lng, title) => {
    setAddress(title);
    setAutocompleteList([]);
    setAutocompleteListEdit([]);

    let updatedValue = {};
    updatedValue = { lat: lat, lng: lng };
    setCoordsEdit((coords) => ({
      ...coords,
      ...updatedValue,
    }));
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
      alert('Geolocation is not supported by this browser.');
    }
  };

  const showPosition = (position) => {
    // const coordsdata1 = {
    //   lat: latitudeEdit,
    //   lng: longtitudeEdit,
    // };
    console.log("check lat lng ==> ", position.coords.latitude, position.coords.longitude);
    const coordsdata1 = {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    };
    setCoordsEdit((coordsData) => ({
      ...coordsData,
      ...coordsdata1,
    }));
    setcoords((coordsData) => ({
      ...coordsData,
      ...coordsdata1,
    }));
  };

  useEffect(() => {
    getLocation();
  }, []);

  // function updateLocation({ coords }) {
  //   setFilterState({
  //     ...filterState,
  //     currentLocation: {
  //       lat: coords.latitude,
  //       lng: coords.longitude,
  //     },
  //   });
  // }

  function requestLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(showPosition);
    }
  }

  const [lat, setLat] = useState(null);
  const [lng, setLng] = useState(null);
  const [status, setStatus] = useState(null);

  const getLocation2 = () => {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not supported by your browser');
    } else {
      setStatus('Locating...');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setStatus(null);
          setLat(position.coords.latitude);
          setLng(position.coords.longitude);
        },
        () => {
          setStatus('Unable to retrieve your location');
        }
      );
    }
  };

  const handleAllChange = () => {
    console.log('Access Value : ', selectAllLocation);
    if (selectAllLocation) {
      console.log('Access Value 2: ', selectAllLocation);
      setSelectAllLocation(false);
    } else {
      setSelectAllLocation(true);
    }
  };

  function cancelButtonLT(value) {
    setCancelValue(value);
    handleNewLocationType();
    console.log('Clicked Button Value:', value);
    if (selectAllLocation) {
      console.log('Access Value 2: ', selectAllLocation);
      setSelectAllLocation(false);
    } else {
      setSelectAllLocation(true);
    }
  }

  function cancel() {
    if (cancelValue === 'createnewtype') {
      handleAddLocation();
    } else {
      handleDeleteModalCloseLT();
    }
  }
  function cancelLocation() {
    handleClose();
    handleDeleteModalCloseLT();
  }

  function openLocationGroupModal() {
    setshowLocationGroupModalLG(true);
    let temp = [];
    allLocation.results.map((data) => {
      temp.push({ id: data.id, name: data.name });
    });
    setLocation(temp);

  }
  return (
    <>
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
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Name <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            // defaultValue={Name}
                            value={Name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            // defaultValue={locationType}
                            value={locationType}
                            onChange={(e) => setlocationType(e.target.value)}
                          >
                            <option>Select Type</option>
                            {allLocationType.map((data, index) => {
                              return (
                                <>
                                  <option value={data.id}>{data.name}</option>
                                  <br />
                                </>
                              );
                            })}

                            {/* <option value="One">One</option>
                            <option value="Two">Two</option>
                            <option value="Three">Three</option> */}
                          </Form.Select>
                        </Form.Group>
                        <Form.Text
                          onClick={showEditModal}
                          className="text-muted my-2 d-block"
                        >
                          <Nav.Link
                            onClick={() => {
                              cancelButtonLT('createnewtype');
                            }}
                          >
                            + Create New Type
                          </Nav.Link>
                        </Form.Text>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: '150px' }}
                              // defaultValue={Description}
                              value={Description}
                              onChange={(e) => setDescription(e.target.value)}
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Label>
                          Address <span className="require-star">*</span>{' '}
                        </Form.Label>
                        <Form.Control
                          type="name"
                          placeholder=""
                          // defaultValue={Address}
                          value={Address}
                          onChange={(e) => autosuggest(e)}
                        />
                        {/* <FontAwesomeIcon icon="fad fa-location" /> */}

                        <Button
                          text="Allow access"
                          tone=""
                          onClick={requestLocation}
                          className="locationicon"
                        >
                          <img src={locationicon} alt="" />
                        </Button>

                        <p className="location-sub-text">
                          Drag the map marker to point location. Address field
                          given above can be used to search location.
                        </p>
                        {AutocompleteList.length > 0 ? (
                          <div class="dropdowndiv">
                            <ul className="dropdowndivul">
                              {AutocompleteList.map((todo) => {
                                return (
                                  <li
                                    onClick={() =>
                                      addMarkerToMap(
                                        todo.lat,
                                        todo.lng,
                                        `${todo.title}`
                                      )
                                    }
                                  >
                                    {todo.title}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ) : (
                          ''
                        )}
                      </Col>

                      {/* <Col lg={12}>
                        <LocationMap />
                      </Col> */}
                      <Col lg={6} className="my-3">
                        <Form.Label>
                          Geofence radius
                          <span className="require-star">*</span>
                        </Form.Label>
                        <Form.Select
                          // defaultValue={geofenceRadius}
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

                      <Col lg={12}>
                        {/* Here  Map Component */}
                        <div className="map-control">
                          <GoogleCustomMap
                            coords={coords}
                            address={Address}
                            geofenceRadius={geofenceRadius}
                          />
                        </div>
                        {/* <DisplayMapFC /> */}
                      </Col>
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={cancelLocation}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      onClick={() => createLocation('save&add')}
                      //     clearValue(); //   (() => { // {() =>
                      //     console.log("Clear Console Clocked");
                      //   })()(() => {
                      //     console.log("After Clear Console Clocked");
                      //     createLocation("save&add");
                      //   })()
                      // }
                      // {createLocation("save&add")}
                      variant=""
                    >
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={() => createLocation('save')}
                    //   (() => { // {() =>
                    //     clearValue();
                    //   })()(() => {
                    //     createLocation("save");
                    //   })()
                    // }
                    // {() => createLocation("save")}
                    >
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
                  {editAction && (
                    <>
                      <Modal.Title>Edit {nameEdit}</Modal.Title>
                    </>
                    //
                  )}
                  {viewAction && (
                    <>
                      <Modal.Title>View {nameEdit}</Modal.Title>
                      <Button
                        variant=""
                        className="btn-add-group"
                        onClick={setshowGroupModal}
                      >
                        + Add to Group
                      </Button>
                    </>
                    //
                  )}
                  {/* <Button variant="outline-primary">+ Add to Group</Button>{" "} */}
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>

                      {/* location-add-group-model */}
                      {showGroupModal ? <div className='location-add-group-model'>
                        <div className='modal-header-add-group'>
                          <div className='modal-title'>
                            <h4>Add to Group</h4>
                          </div>
                          <div className='add-group-model-body'>
                            <Form.Group className="mb-3">
                            <Form.Label>Location Groups</Form.Label>
                              <Form.Select aria-label="Default select example">
                                <option>Select  Group</option>
                                <option value="1">One</option>
                                <option value="2">Two</option>
                                <option value="3">Three</option>
                              </Form.Select>
                            </Form.Group>
                          </div>
                          <div className='add-group-model-footer'>
                            <Button variant='' className='add-group-cancel' onClick={handleGroupModalClose}>Cancel</Button>
                            <Button variant='' className='add-group-add'>Add</Button>
                          </div>
                        </div>
                      </div> : ''}
                      {/* --- */}

                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Name <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            defaultValue={nameEdit}
                            value={nameEdit}
                            onChange={(e) => setNameEdit(e.target.value)}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            defaultValue={locationTypeEdit}
                            value={locationTypeEdit}
                            onChange={(e) =>
                              setLocationTypeEdit(e.target.value)
                            }
                          >
                            <option>Select Type</option>
                            {allLocationType.map((locationtypedata, index) => {
                              return (
                                <>
                                  <option value={locationtypedata.id}>
                                    {locationtypedata.name}
                                  </option>
                                  <br />
                                </>
                              );
                            })}

                            {/* <option value="1">One</option>
                            <option value="2">Two</option>
                            <option value="3">Three</option> */}
                          </Form.Select>
                        </Form.Group>
                        <Form.Text className="text-muted my-2 d-block">
                          <Nav.Link>+ Create New Type</Nav.Link>
                        </Form.Text>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: '150px' }}
                              defaultValue={descriptionEdit}
                              value={descriptionEdit}
                              onChange={(e) =>
                                setDescriptionEdit(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <div className="add-location mb-4">
                          <Form.Label>
                            Address <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder={addressEdit}
                            defaultValue={Address}
                            value={Address}
                            onChange={(e) => autosuggest(e)}
                          />
                          {/* <FontAwesomeIcon icon="fad fa-location" /> */}

                          {/* <Button
                          text="Allow access"
                          tone=""
                          onClick={requestLocation}
                          className="locationicon"
                        >
                          <img src={locationicon} alt="" />
                        </Button>
                         */}
                          <img
                            className="auto-location"
                            onClick={requestLocation}
                            src={autoLocation}
                            alt=""
                          />
                          {/* <Form.Control type="name" placeholder="" /> */}
                        </div>
                        {AutocompleteListEdit.length > 0 ? (
                          <div class="dropdowndiv">
                            <ul className="dropdowndivul">
                              {AutocompleteListEdit.map((todo) => {
                                return (
                                  <li
                                    onClick={() =>
                                      addMarkerToMap(
                                        todo.lat,
                                        todo.lng,
                                        `${todo.title}`
                                      )
                                    }
                                  >
                                    {todo.title}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ) : (
                          ''
                        )}
                      </Col>

                      {/* <Col lg={12}>
                        
                        <LocationMap />
                      </Col> */}
                      <Col lg={12}>
                        {/* Here  Map Component */}
                        {/* <LocationSearch /> */}
                        <div className="map-control">
                          <GoogleCustomMap
                            coords={coords}
                            address={addressEdit}
                            geofenceRadius={geofenceRadiusEdit}
                          />
                          {/* <LocationHereMap />
                          Google Map
                          <AddressGoogleMap /> */}
                        </div>
                        {/* <DisplayMapFC /> */}
                      </Col>
                      <Col lg={6} className="my-3">
                        <Form.Label>
                          Geofence radius{' '}
                          <span className="require-star">*</span>{' '}
                        </Form.Label>
                        <Form.Select
                          defaultValue={geofenceRadiusEdit}
                          value={geofenceRadiusEdit}
                          onChange={(e) =>
                            setgeofenceRadiusEdit(parseInt(e.target.value))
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
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Supervisor 13-02-2021"
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Customer(s)</Form.Label>
                          <div className="model-customer-box">
                            <ul>
                              <li>
                                <span class="customer-list mb-1">
                                  Customer 1
                                </span>
                              </li>
                              <li>
                                <span class="customer-list mb-1">
                                  Customer 1
                                </span>
                              </li>
                            </ul>
                          </div>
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
                        <Button className="btn-outline" variant="">
                          Delete
                        </Button>
                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={editLocation}
                        >
                          Save
                        </Button>
                      </div>
                    </>
                    //
                  )}
                  {viewAction && (
                    <>
                      <div className="model-footer-right">
                        <Button className="btn-outline" variant="">
                          Delete
                        </Button>
                        <Button
                          className="btn-fill"
                          variant=""
                          disabled
                        // onClick={editLocation}
                        >
                          Edit
                        </Button>
                      </div>
                    </>
                    //
                  )}

                  {/* <div className="model-footer-right">
                    <Button className="btn-outline" variant="">
                      Delete
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={editLocation}
                    >
                      Save
                    </Button>
                  </div> */}
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control type="search" placeholder="Search" />
                    </Form.Group>
                    <Button
                      variant=""
                      className="btn btn-filter"
                      onClick={() => setshowFilterModal(true)}
                    >
                      <HiFilter /> Filter
                    </Button>
                    <Modal
                      show={showFilterModal}
                      className="new-wastemgmt-model filter"
                      onHide={handleFilterModalClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Filter Options</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={12}>
                              <Form.Group className=" " controlId="">
                                <Form.Label>Location Type</Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option>Select Type</option>
                                  <option value="1">One</option>
                                  <option value="2">Two</option>
                                  <option value="3">Three</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>

                            <Col lg={12} className="my-3">
                              <Form.Label>Created By</Form.Label>
                              <Form.Select>
                                <option>Select</option>
                                <option>1</option>
                              </Form.Select>
                            </Col>
                          </Row>
                        </Form>
                      </Modal.Body>
                      <Modal.Footer>
                        <div className="model-footer-right">
                          <Button
                            className="btn-null"
                            variant=""
                            onClick={handleFilterModalClose}
                          >
                            Reset
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            onClick={handleClose}
                          >
                            Apply
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>
                  </div>
                  <div className="table-top-right">
                    {/* <LocationGroupModal />
                    <LocationTypeModal /> */}
                    {/* <Button
                      variant=""
                      className="btn btn-opacity"

                      onClick={() => openLocationGroupModal()}

                    >
                      <img src={addIconColor} alt="" /> Add Group
                    </Button> */}
                    <CustomizedButton
                      onClick={() => openLocationGroupModal()}
                      icon={addIconColor}
                      name="Add Group"
                    />
                    <CustomizedButton
                      variant=""
                      className="btn btn-opacity"
                      onClick={() => cancelButtonLT('addtype')}
                      icon={addIconColor}
                      name="Add Type"
                    // onClick={setshowDeleteModalLT}
                    />
                    <CustomizedButton
                      variant=""
                      className="btn btn-fill"
                      onClick={() => handleAddLocation(true)}
                      icon={addIconColor}
                      name="Add Location"
                    // onClick={setshowDeleteModalLT}
                    />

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
                <div className="dashboard-table">
                  <Table>
                    <thead>
                      <tr>
                        <th>
                          {' '}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            // defaultChecked={selectAllLocation}
                            onChange={handleAllChange}
                          />
                        </th>
                        <th>location Name</th>
                        <th>TYPE</th>
                        <th>ADDRESS</th>
                        <th>customer(s)</th>
                        <th>DESCRIPTION (OPTIONAL)</th>
                        <th>CREATED BY</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTableData?.map((data, index) => {

                        console.log('data', data);

                        return (
                          <>
                            <tr>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                  defaultChecked={selectAllLocation}
                                />
                              </td>

                              <td>{data.name}</td>
                              <td>{data.type['name']}</td>
                              <td>{data.address}</td>
                              <td>
                                <div className="customer-box">
                                  <span
                                    className="customer-list mb-1"
                                    onClick={() => visiblePopup(index)}
                                  >
                                    {data.customers}
                                  </span>
                                  {showPopup === index ? (
                                    <div>
                                      <ul className="customer-list-box">
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{' '}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{' '}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{' '}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{' '}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{' '}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{' '}
                                        </li>
                                      </ul>
                                    </div>
                                  ) : (
                                    ''
                                  )}
                                </div>
                              </td>
                              <td>
                                <p>{data.description}</p>
                              </td>
                              <td>{data.created_by.username}</td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        handleLocationEdit(data.id, 'View');
                                      }}
                                    >
                                      View
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        handleLocationEdit(data.id, 'Edit');
                                      }}
                                    // onClick={() => setshowEditModal(true)}
                                    >
                                      Edit
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      // onClick={event => deletehandleClick(event, {data.id})}
                                      onClick={() => {
                                        setDeleteId(data.id);
                                        // setDeleteId({data:{data.id}})
                                        setshowDeleteModal(true);
                                        // showDeleteModal(true);
                                      }}
                                    >
                                      Delete
                                    </Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          </>
                        );
                      })}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={LocationData.length}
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
                    Created by <a href="">Projaix</a>{' '}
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
      </div>

      <div className="table-models">
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={handleDeleteModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Location</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this Location?
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={handleDeleteModalClose}
            >
              Cancel
            </Button>

            <Button variant="" className="delete" onClick={deleteLocation}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
      {/* <Snackbar
        anchorOrigin={{
          horizontal: "left",
          vertical: "bottom",
        }}
        open={open}
        autoHideDuration={5000}
        message="Sample Warning"
        onClose={handleToClose}
        action={
          <React.Fragment>
            <IconButton
              size="small"
              aria-label="close"
              color="inherit"
              onClick={handleToClose}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </React.Fragment>
        }
      /> */}
      <Col lg={12}>
        <Modal
          className="new-wastemgmt-model"
          show={showDeleteModalLT}
          onHide={handleDeleteModalCloseLT}
        >
          <Modal.Header closeButton>
            <Modal.Title>Add First LocationType</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Location Type Name <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="Name Here"
                      onChange={(e) => setnameLocationType(e.target.value)}
                      value={nameLocationType}
                    />
                    {/* <small id="emailHelp" className="text-danger form-text">
                      {emailError}
                    </small> */}

                    {/* <Form.Control.Feedback type="invalid">
                      {errors.nameLocationType}
                    </Form.Control.Feedback> */}
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className=" " controlId="">
                    <Form.Label>
                      Location Type Attribute{' '}
                      <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      onChange={(e) => setlocationTypeAttribute(e.target.value)}
                      value={locationTypeAttribute}
                    >
                      <option>Select Attribute </option>
                      <option value="STARTING POINT">STARTING POINT</option>
                      <option value="ENDING POINT">ENDING POINT</option>
                      <option value="DUMPING STATION">DUMPING STATION</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Description <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <FloatingLabel controlId="floatingTextarea2">
                      <Form.Control
                        as="textarea"
                        placeholder="Short Description Here (50 words)"
                        style={{ height: '150px' }}
                        onChange={(e) =>
                          setdescriptionLoationType(e.target.value)
                        }
                        value={descriptionLocationType}
                      />
                    </FloatingLabel>
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left">
              <Button className="btn-null" variant="" onClick={cancel}>
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">
              <Button
                className="btn-outline"
                variant=""
                onClick={() => createLocationTypes('save&add')}
              >
                Save & Add Another
              </Button>
              <Button
                className="btn-fill"
                variant=""
                onClick={() => createLocationTypes('save')}
              // onClick={createLocationTypes}
              >
                {/* Same as */}
                Save Place
              </Button>
            </div>
          </Modal.Footer>
        </Modal>
      </Col>
      <Col lg={12}>
        <Modal
          className="new-wastemgmt-model"
          show={showLocationGroupModalLG}
          onHide={handleLocationGroupModalCloseLG}
        >
          <Modal.Header closeButton>
            <Modal.Title>Add New Location Type Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group className="zone-type-name" controlId="">
                    <Form.Label>
                      Location Group Name{' '}
                      <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <Form.Control
                      type="name"
                      value={locationTypeGroupName}
                      placeholder="Name Here"
                      onChange={(e) => setLocationTypeGroupName(e.target.value)}
                    />
                  </Form.Group>
                </Col>

                <Col lg={12}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Description <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <FloatingLabel controlId="floatingTextarea2">
                      <Form.Control
                        as="textarea"
                        placeholder="Short Description Here (50 words)"
                        value={locationTypeGroupDescription}

                        style={{ height: '100px' }}

                        onChange={(e) =>
                          setLocationTypeGroupDescription(e.target.value)
                        }
                      />
                    </FloatingLabel>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  {/* <Form.Group as={Col} controlId="my_multiselect_field">
                    <Form.Label>My multiselect</Form.Label>

                    <Form.Select aria-label="Default select example">
                      <option value="field1">Field 1</option>
                      <option value="field2">Field 2</option>
                      <option value="field3">Field 3</option>
                    </Form.Select>
                  </Form.Group> */}

                  {console.log(
                    'setLocationTypeGroupLocation',
                    locationTypeGroupLocation
                  )}
                  <Form.Label>Add Location(s)</Form.Label>
                  <Multiselect
                    options={location}
                    displayValue="name"
                    selectedValues={locationTypeGroupLocation}
                    onSelect={(data) => setLocationTypeGroupLocation(data)}
                    onRemove={(data) => setLocationTypeGroupLocation(data)}
                  />


                  {/* <Form.Group
                    className="mb-3 zone-type-created"
                    controlId=""
                    value={location}
                    onChange={(e) =>
                      setLocation(
                        [].slice
                          .call(e.target.selectedOptions)
                          .map((item) => item.value)
                      )
                    } */}
                  {/* > */}

                  {/* <Form.Label>Add Locations's</Form.Label>

                    <Form.Control
                      type="text"
                      placeholder="Admin 24-08-2022"
                      onChange={(e) =>
                        setLocationTypeGroupLocation(e.target.value)
                      }
                    />
                  </Form.Group> */}

                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3 zone-type-created" controlId="">
                    <Form.Label>Grouped Locations</Form.Label>
                    <div className="grouped-locations-box">
                      {/* allLocation.results.map */}
                      {/* {allLocation.results.map((data) => {
                        return (
                          <>
                            <div className="grouped-locations-list">
                              <h3>{data.name}</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>

                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>

                            <br />
                          </>
                        );
                      })} */}

                      <div className="grouped-locations-list">
                        <h3>Location 1</h3>
                        <div className="grouped-address-cite">
                          <p>Adress name</p>
                          <span>Suburb City</span>
                        </div>
                        <a href="#" className="location-list-close-icon">
                          <img src={LocationClose} alt="" />
                        </a>
                      </div>
                      <div className="grouped-locations-list">
                        <h3>Location 1</h3>
                        <div className="grouped-address-cite">
                          <p>Adress name</p>
                          <span>Suburb City</span>
                        </div>
                        <a href="#" className="location-list-close-icon">
                          <img src={LocationClose} alt="" />
                        </a>
                      </div>
                      <div className="grouped-locations-list">
                        <h3>Location 1</h3>
                        <div className="grouped-address-cite">
                          <p>Adress name</p>
                          <span>Suburb City</span>
                        </div>
                        <a href="#" className="location-list-close-icon">
                          <img src={LocationClose} alt="" />
                        </a>
                      </div>
                    </div>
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
                onClick={handleLocationGroupModalCloseLG}
              >
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">

              <Button
                name="saveAdd"
                className="btn-outline"
                variant=""
                onClick={(e) => createLocationTypeGroup(e)}
              >
                Save & Add Another
              </Button>
              <Button
                name="save"
                className="btn-fill"
                variant=""
                onClick={(e) => createLocationTypeGroup(e)}

              >
                Save
              </Button>
            </div>
          </Modal.Footer>
        </Modal>
      </Col>
      {/* Add Group Model */}

      {/* <div className="table-models">
        <Modal
          className="delete-location"
          show={showGroupModal}
          onHide={handleGroupModalClose}
        > 
          <Modal.Header closeButton>
            <Modal.Title>Add To Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Location Groups
            <Select options={groups} />
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="cancel btn-null"
              onClick={handleGroupModalClose}
            >
              Cancel
            </Button>

            <Button
              variant=""
              className="btn-fill"
            // onClick={deleteLocation}
            >
              Add
            </Button>
          </Modal.Footer>
        </Modal>
      </div> */}

      <ToastContainer />
    </>
  );
}

export default Location;
