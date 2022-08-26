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
  // Pagination,
  Dropdown,
} from "react-bootstrap";
// import fontawesome from "@fortawesome/fontawesome";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AddressGoogleMap from "../../Components/Map/AddressGoogleMap";
import axios from "axios";
import LocationHereMap from "../../Components/Map/LocationHereMap";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import { DisplayMapFC } from "../../Components/Map/DisplayMapFC";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { MdOutlineAdd } from "react-icons/md";
import { HiFilter } from "react-icons/hi";
import addIcon from "../../assets/images/add-icon.svg";
import addIconColor from "../../assets/images/add-iconColor.svg";
import autoLocation from "../../assets/images/autoLocation.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import locationicon from "../../assets/images/locationicon.svg";
import "../../Css/LocationTable.css";
import http from "../../http-common";
import CustomPagination from "../../CustomPagination";

// const baseURL = "http://127.0.0.1:8000/api/location";
const locationUrl = `http://132.145.149.69:8000/api/location/addLocation/`;
const alllocationUrl = `http://132.145.149.69:8000/api/location/allLocations/`;
let id = 10;
const deleteSingleLocation = `http://132.145.149.69:8000/api/location/accessSingleLocation/{${id}}`;

let PageSize = 10;

function Location(props) {
  const { show, handleClose, handleShow } = props;
  const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [AutocompleteList, setAutocompleteList] = useState([]);
  const [Address, setAddress] = useState("");
  const [Name, setName] = useState("");
  const [locationType, setlocationType] = useState("");
  const [geofenceRadius, setgeofenceRadius] = useState(500);
  const [Description, setDescription] = useState("");
  const [coords, setcoords] = useState({ lat: "", lng: "" });
  const [LocationData, setLocationData] = useState([]);
  const [getAccessToken, setAccessToken] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [post, setPost] = React.useState(null);

  //Start  States For Edit Model
  const [addressEdit, setAddressEdit] = useState("");
  const [nameEdit, setNameEdit] = useState("");
  const [locationTypeEdit, setLocationTypeEdit] = useState("");
  const [geofenceRadiusEdit, setgeofenceRadiusEdit] = useState(500);
  const [descriptionEdit, setDescriptionEdit] = useState("");
  const [coordsEdit, setCoordsEdit] = useState({ lat: "", lng: "" });
  const [locationDataEdit, setLocationDataEdit] = useState([]);
  const [AutocompleteListEdit, setAutocompleteListEdit] = useState([]);
  const [latitudeEdit, setlatitudeEdit] = useState("");
  const [longtitudeEdit, setlongtitudeEdit] = useState("");
  //End   States For Edit Model

  const [deleteId, setDeleteId] = useState("");
  const [editId, setEditId] = useState("");
  var Token = "";
  const APIkey = "Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4";
  const baseURL = `http://132.145.149.69:8000/api/user/login/`;

  let config = {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getAccessToken}`,
    },
  };

  useEffect(() => {
    axios
      .post(baseURL, {
        email: "admin@gmail.com",
        password: "admin@123",
      })
      .then((response) => {
        Token = response.data.token.access;
        setAccessToken(Token);
        console.log("Token --> ", Token);

        axios
          .get(`${alllocationUrl}`, {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${Token}`,
            },
          })
          .then((response) => {
            console.log("Results : ", response.data.results);
            setLocationData([...response.data.results]);
            console.log("All Lcoation", response.data);
          });
        getLocation();
      });
  }, [post]);

  // getallLocations();
  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return LocationData.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, LocationData]);

  const deletehandleClick = (event, param) => {
    console.log(event);
    console.log(param);
  };

  //Start Delete Function Location

  function deleteLocation() {
    console.log("Access ID : ", deleteId);
    axios
      .delete(
        `http://132.145.149.69:8000/api/location/accessSingleLocation/${deleteId}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setPost(response.data);
        handleDeleteModalClose();
        toast.error("Location Sucessfully Deleted");
      });
  }
  //End  Delete Function Location

  // Start Add Location function
  function createLocation() {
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
          type: 1,
          customers: [1],
        },
        config
      )
      .then((response) => {
        setPost(response.data);
        toast.success("Location Added Sucessfully.");
        handleClose();
      })
      .catch((error) => {
        toast.error("Please Add Correct Value.");
        // notifyError();
      });
  }
  // End Add Location function

  // Start Handle Location Edit
  function handleLocationEdit(id) {
    console.log("Handle Location Edit : ", id);
    setEditId(id);
    setshowEditModal(true);
    axios
      .get(
        `http://132.145.149.69:8000/api/location/accessSingleLocation/${id}/`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        // setPost(response.data);
        console.log("Data  : ", response.data.geofence_radius);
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
        console.log("Edit Data GetName  : ", response.data.name);
        console.log("Edit Data Get Requests : ", response.data);
        // handleEditModalClose();
      });
  }
  // End Handle Location Edit

  // Start Edit Location function
  function editLocation() {
    console.log("Edit Access ID : ", editId);
    console.log(
      "Edit Model Value : ",
      addressEdit,
      nameEdit,
      locationTypeEdit,
      descriptionEdit,
      Address,
      geofenceRadiusEdit
    );
    console.log("Lat Long From Edit  Model  : ", coords.lng, coords.lat);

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
          type: 1,
          customers: [1],
        },
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setPost(response.data);
        // setName();
        toast.success("Location Updated Sucessfully.");
        console.log("Edit Data Put Requests : ", response.data);
        handleEditModalClose();
      });
  }
  // End Edit Location function

  // if (!post) return "No post!";

  //End Post Request

  // // Get Request
  // const [post, setPost] = React.useState(null);

  // React.useEffect(() => {
  //   axios.get(baseURL).then((response) => {
  //     setPost(response.data);
  //   });
  // }, []);
  // console.log("Lcoation Data : ", post);
  // if (!post) return null;

  // End Get Request

  const visiblePopup = (val) => {
    setshowPopup(val);
  };

  const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  const autosuggest = (e) => {
    let searchString = e.target.value;
    setAddress(searchString);
    if (searchString != "") {
      fetch(
        `https://autosuggest.search.hereapi.com/v1/autosuggest?apiKey=${APIkey}&at=33.738045,73.084488&limit=5&resultType=city&q=${searchString}&lang=en-US`
      )
        .then((res) => res.json())
        .then((json) => {
          console.log("marker list ==> ", json);
          var innerHTML = [];
          var innerHTMLEdit = [];
          if (json.length != 0) {
            let dropData = json.items.map((item) => {
              if ((item.position != undefined) & (item.position != ""))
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
              // innerHTML += `<li onClick="addMarkerToMap(${item.position.lat},${item.position.lng},'${item.title}')">${item.title}</li>`;
            });
          }
          setAutocompleteList([...innerHTML]);
          setAutocompleteListEdit([...innerHTMLEdit]);
        });
    }
  };

  const addMarkerToMap = (lat, lng, title) => {
    setAddress(title);
    setAutocompleteList([]);
    setAutocompleteListEdit([]);
    // map.removeObjects(map.getObjects());
    // document.getElementById("search").value = title;
    // var selectedLocationMarker = new H.map.Marker({ lat, lng });
    // map.addObject(selectedLocationMarker);
    // document.getElementById("list").innerHTML = ``;
    // map.setCenter({ lat, lng }, true);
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

  // const getLocationEdit = () => {
  //   if (navigator.geolocation) {
  //     navigator.geolocation.getCurrentPosition(showPositionEdit);
  //   } else {
  //     // x.innerHTML = "Geolocation is not supported by this browser.";
  //     alert("Geolocation is not supported by this browser.");
  //   }
  // };

  // const showPositionEdit = (position) => {
  //   const coordsdata1 = {
  //     lat: latitudeEdit,
  //     lng: longtitudeEdit,
  //   };
  //   setCoordsEdit((coordsData) => ({
  //     ...coordsData,
  //     ...coordsdata1,
  //   }));
  //   setcoords((coordsData) => ({
  //     ...coordsData,
  //     ...coordsdata1,
  //   }));
  // };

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
    // const coordsdata1 = {
    //   lat: latitudeEdit,
    //   lng: longtitudeEdit,
    // };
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

  function navClick() {
    alert("Clicked ");
  }

  // useEffect(() => {
  //   getLocation();
  // }, []);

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
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(showPosition);
    }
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
                            Name <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            onChange={(e) => setName(e.target.value)}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            onChange={(e) => setlocationType(e.target.value)}
                          >
                            <option>Select Type</option>
                            <option value="One">One</option>
                            <option value="Two">Two</option>
                            <option value="Three">Three</option>
                          </Form.Select>
                        </Form.Group>
                        <Form.Text
                          onClick={showEditModal}
                          className="text-muted my-2 d-block"
                        >
                          <Nav.Link onClick={show}>+ Create New Type</Nav.Link>
                        </Form.Text>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "150px" }}
                              onChange={(e) => setDescription(e.target.value)}
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Label>
                          Address <span className="require-star">*</span>{" "}
                        </Form.Label>
                        <Form.Control
                          type="name"
                          placeholder=""
                          defaultValue={Address}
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
                          ""
                        )}
                      </Col>

                      {/* <Col lg={12}>
                        
                        <LocationMap />
                      </Col> */}
                      <Col lg={6} className="my-3">
                        <Form.Label>
                          Geofence radius{" "}
                          <span className="require-star">*</span>{" "}
                        </Form.Label>
                        <Form.Select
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
                      onClick={handleClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button className="btn-outline" variant="">
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={createLocation}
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
                  <Modal.Title>Edit Location 01</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Name <span className="require-star">*</span>{" "}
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
                            Location Type{" "}
                            <span className="require-star">*</span>{" "}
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
                            <option value="1">One</option>
                            <option value="2">Two</option>
                            <option value="3">Three</option>
                          </Form.Select>
                        </Form.Group>
                        <Form.Text className="text-muted my-2 d-block">
                          <Nav.Link>+ Create New Type</Nav.Link>
                        </Form.Text>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{" "}
                          </Form.Label>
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
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <div className="add-location">
                          <Form.Label>
                            Address <span className="require-star">*</span>{" "}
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
                          ""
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
                            address={Address}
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
                          Geofence radius{" "}
                          <span className="require-star">*</span>{" "}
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
                      onClick={deleteLocation}
                    >
                      Cancel
                    </Button>
                  </div>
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
                      className="btn btn-filter ms-2"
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
                    <Button
                      variant=""
                      className="btn btn-opacity"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Group Type
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-opacity"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Type
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Location
                    </Button>
                  </div>
                </div>
                <div className="dashboard-table">
                  <Table>
                    <thead>
                      <tr>
                        <th>
                          {" "}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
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
                      {currentTableData.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                />
                              </td>
                              {console.log(
                                "Data In Table : ",
                                data.type["name"]
                              )}
                              <td>{data.name}</td>
                              <td>{data.type["name"]}</td>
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
                                          </span>{" "}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{" "}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{" "}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{" "}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{" "}
                                        </li>
                                        <li>
                                          <span className="customer-list mb-1">
                                            Customer 3
                                          </span>{" "}
                                        </li>
                                      </ul>
                                    </div>
                                  ) : (
                                    ""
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
                                    <Dropdown.Item href="#">View</Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        handleLocationEdit(data.id);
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
                      {/* <tr>
                        <td>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </td>
                        <td>Location 1</td>
                        <td>Depot</td>
                        <td>Adress name 23 Suburb City</td>
                        <td>
                          <span className="customer-list">Customer 1</span>
                        </td>
                        <td>
                          <p>Please add here your description of the place </p>
                        </td>
                        <td>Supervisor</td>
                        <td>
                          <Dropdown className="action-dropdown">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                              Action
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item href="#">View</Dropdown.Item>
                              <Dropdown.Item
                                href="#"
                                onClick={() => setshowEditModal(true)}
                              >
                                Edit
                              </Dropdown.Item>
                              <Dropdown.Item
                                href="#"
                                onClick={() => setshowDeleteModal(true)}
                              >
                                Delete
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </td>
                      </tr> */}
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
                    Created by <a href="">Projaix</a>{" "}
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
              className="cancel"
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
      <ToastContainer />
    </>
  );
}

export default Location;
