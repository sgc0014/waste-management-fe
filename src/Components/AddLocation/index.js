import React, { useState, useMemo, useEffect } from "react";
import { Col, Row, Form, Button, Nav, Modal } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import locationicon from "../../assets/images/locationicon.svg";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import addLocation from "../../assets/images/add_location.svg";
import { toast } from "react-toastify";
import axios from "axios";
import { CheckIsItAccessible } from "../../Helper.js";
import { useDispatch, useSelector } from "react-redux";
import { Multiselect } from "multiselect-react-dropdown";
import {
  getLocationDetail,
  getLocationTypesList,
  setInitialVal,
  saveLocation,
} from "../../Redux/Action/locationAction.js";
import { AddType } from "../../Components";
import { getAllCustomers } from "../../Redux/Action/userAction.js";

const AddLocation = (props) => {
  var Token = "";
  const APIkey = "Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4";
  const baseURL = process.env.REACT_APP_BASE_API_URL + `user/login/`;
  const locationUrl = process.env.REACT_APP_BASE_API_URL + `location/addLocation/`;

  const { show, handleClose, handleAddType } = props;
  const { allLocationType, successAddLocation } = useSelector(
    (state) => state.locationReducer
  );
  const { allCustomer } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const [Name, setName] = useState("");
  const [Address, setAddress] = useState("");
  const [Description, setDescription] = useState("");
  const [geofenceRadius, setgeofenceRadius] = useState(500);
  const [selectAllLocation, setSelectAllLocation] = useState(false);
  const [locationType, setLocationType] = useState("");
  const [showEditModal, setshowEditModal] = useState(false);
  const [AutocompleteList, setAutocompleteList] = useState([]);
  const [coords, setcoords] = useState({ lat: "", lng: "" });
  const [getAccessToken, setAccessToken] = useState("");
  const [post, setPost] = React.useState(null);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [CustomerGroups, setCustomerGroups] = useState("");
  const [AddLocationBtnType, setAddLocationBtnType] = useState("");

  let config = {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getAccessToken}`,
    },
  };

  useEffect(() => {
    // axios
    //   .post(baseURL, {
    //     email: "admin@gmail.com",
    //     password: "admin@123",
    //   })
    //   .then((response) => {
    //     Token = response.data.token.access;
    //     localStorage.setItem("token", Token);
    //     setAccessToken(Token);
    //   });
    dispatch(getLocationDetail());
    getLocation();
  }, [post]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.map((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  useEffect(() => {
    dispatch(getLocationTypesList());
  }, [props]);

  const handleAddNewType = () => {
    handleAddType();
    handleClose();
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition);
    } else {
      // x.innerHTML = "Geolocation is not supported by this browser.";
      alert("Geolocation is not supported by this browser.");
    }
  };

  const cancelButtonLT = (value) => {
    handleNewLocationType();
    if (selectAllLocation) {
      setSelectAllLocation(false);
    } else {
      setSelectAllLocation(true);
    }
  };

  const handleNewLocationType = () => {
    handleClose();
  };

  const requestLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(showPosition);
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

  const addMarkerToMap = (lat, lng, title) => {
    setAddress(title);
    setAutocompleteList([]);

    let updatedValue = {};
    updatedValue = { lat: lat, lng: lng };
    setcoords((coords) => ({
      ...coords,
      ...updatedValue,
    }));
  };

  const cancelLocation = () => {
    handleClose();
  };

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
            });
          }
          setAutocompleteList([...innerHTML]);
        });
    }
  };

  const createLocation = (buttontype) => {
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
  };

  useEffect(() => {
    if (successAddLocation === 201) {
      toast.success("Location Added Sucessfully.");
      if (AddLocationBtnType === "save&add") {
        setName("");
        setAddress("");
        setLocationType("");
        setDescription("");
        setgeofenceRadius(500);
      } else {
        handleClose();
      }
      dispatch(getLocationDetail());
      dispatch(setInitialVal());
    }
  }, [successAddLocation]);

  return (
    <>
      <Col lg={12}>
        <Modal className="new-wastemgmt-model" show={show} onHide={handleClose}>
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
                      require
                      // defaultValue={Name}
                      value={Name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className=" " controlId="">
                    <Form.Label>
                      Location Type <span className="require-star">*</span>{" "}
                    </Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      // defaultValue={locationType}
                      value={locationType}
                      onChange={(e) => setLocationType(e.target.value)}
                    >
                      <option>Select Type</option>
                      {allLocationType?.results?.map((data, index) => {
                        return (
                          <>
                            <option value={data.id}>{data.name}</option>
                            <br />
                          </>
                        );
                      })}
                    </Form.Select>
                  </Form.Group>
                  {CheckIsItAccessible("add", "location_type") && (
                    <Form.Text
                      onClick={showEditModal}
                      className="text-muted my-2 d-block"
                    >
                      <Nav.Link onClick={handleAddNewType}>
                        + Create New Type
                      </Nav.Link>
                    </Form.Text>
                  )}
                </Col>
                <Col lg={12}>
                  <Form.Group className="mb-3" controlId="">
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
                  <Form.Label>
                    Address <span className="require-star">*</span>{" "}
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
                    Drag the map marker to point location. Address field given
                    above can be used to search location.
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

                <Col lg={12}>
                  {/* Here  Map Component */}
                  {/* <div className="map-control"> */}
                  <GoogleCustomMap
                    type="location"
                    coords={coords}
                    address={Address}
                    geofenceRadius={geofenceRadius}
                  />
                  {/* </div> */}
                  {/* <DisplayMapFC /> */}
                </Col>
                <Col lg={6} className="my-3">
                  <Form.Label>Geofence radius</Form.Label>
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

                {/* <Col lg={6} className="my-3">
                  <Form.Label>Add Customer(s)</Form.Label>
                  <Multiselect
                    options={CustomersOptions}
                    displayValue="name"
                    selectedValues={CustomerGroups}
                    onSelect={(data) => setCustomerGroups(data)}
                    onRemove={(data) => setCustomerGroups(data)}
                  />
                </Col> */}
                {CheckIsItAccessible("assignCustomer", "location") && (
                  <Col lg={12} className="my-3">
                    <Form.Label>Assign Customer(s)</Form.Label>
                    <Multiselect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={CustomerGroups}
                      onSelect={(data) => setCustomerGroups(data)}
                      onRemove={(data) => setCustomerGroups(data)}
                    />
                    <div className="position-relative"> <a href="#" className="add-location-icon"> <img src={addLocation} className alt="" /> </a> </div>
                  </Col>
                )}
              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left">
              <Button className="btn-null" variant="" onClick={cancelLocation}>
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">
              <Button
                className="btn-outline"
                onClick={() => createLocation("save&add")}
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
                onClick={() => createLocation("save")}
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
      </Col>
    </>
  );
};

export default AddLocation;
