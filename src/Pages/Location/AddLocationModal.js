import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Form,
  Button,
  Nav,
  Modal,
} from "react-bootstrap";
import {
  getLocationTypesListByCustomer,
  saveLocation,
} from "../../Redux/Action/locationAction.js";
import { CheckIsItAccessible } from "../../Helper.js";
import "bootstrap/dist/css/bootstrap.min.css";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import "react-toastify/dist/ReactToastify.css";
import locationicon from "../../assets/images/locationicon.svg";
import "../../Css/LocationTable.css";
import { useDispatch, useSelector } from "react-redux";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";
import { validateLocationDetails } from "../../helpers/Validation.js";
import { getLanguageBasedAlignmentTable, translate } from "../../helpers/common.js";


function AddLocationModel(props) {
  const dispatch = useDispatch();

  const { allLocationType } = useSelector((state) => state.locationReducer);
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);

  const [locationName, setLocationName] = useState("");
  const [locationType, setLocationType] = useState("");
  const [description, setDescription] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [address, setAddress] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  const [coords, setCoords] = useState({});
  const [customerGroups, setCustomerGroups] = useState([]);
  const [locationTypeData, setLocationTypeData] = useState([]);
  const resetForm = () => {
    setLocationName("");
    setLocationType("");
    setDescription("");
    setGeofenceRadius(500);
    setCoords({});
    setCustomerGroups([]);
  }

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);

    const customerIds = selectedCustomerList.map((selectedCustomerDetails) => selectedCustomerDetails.id);
    if (customerIds.length > 0 && CheckIsItAccessible("assignCustomer", "customer")) {
      dispatch(getLocationTypesListByCustomer(customerIds.join(",")));
      setLocationTypeData(allLocationType?.results);
    }
  }

  const handleAddressCoords = (data) => {
    setAddress(data.address);
    setCoords({ lat: data.lat, lng: data.lng });
  }

  const showPosition = (position) => {
    setCoords({
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    });
  };

  function requestLocation() {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(showPosition);
    }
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

  function createLocation() {
    const isValidLocationDetails = validateLocationDetails({ locationName, address, locationType,customerGroups });
    if (isValidLocationDetails) {
      let customerIds = customerGroups.map((data) => data.id);
      const locationDetailsJson = generateLocationDetailsJson({ locationName, description, address, coords, geofenceRadius, locationType, customerIds });
      dispatch(saveLocation(locationDetailsJson))
      resetForm()
    }
  }

  const getAddressFromLatLng = (latitude, longitude) => {
    var geocoder = new window.google.maps.Geocoder();
    var latlng = new window.google.maps.LatLng(latitude, longitude);
    geocoder.geocode({ latLng: latlng }, function (results, status) {
      if (status === window.google.maps.GeocoderStatus.OK) {
        if (results[0]) {
          var formattedAddress = results[0].formatted_address;
          setAddress(formattedAddress);
          setAddress(address)
        } else {
          console.log("No results found");
        }
      } else {
        console.log("Geocoder failed due to: " + status);
      }
    });
  };
  useEffect(() => {
    if (latitude && longitude) {
      getAddressFromLatLng(latitude, longitude);
      setCoords({
        lat: parseFloat(latitude),
        lng: parseFloat(longitude),
      });

    }
  }, [latitude, longitude]);

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Add_First_Location")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <Form>
          <Row>
            <Col lg={12}>
              <Form.Group className="mb-3">
                <Form.Label>
                  {translate("Name")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("Name_Here")}
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                />
              </Form.Group>
            </Col>
            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12} className="my-3">
                <Form.Label>{translate("Assign_Customer(s)")}
                <span className="require-star">*</span>
                
                </Form.Label>
                <CustomMultiSelect
                  options={allCustomerNamesList}
                  displayValue={"customer_name"}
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
                  {translate("Location_Type")}{" "}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  value={locationType}
                  onChange={(e) => setLocationType(e.target.value)}
                >
                  <option>{translate("Select_Type")}</option>
                  {locationTypeData.map((data, index) => {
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
                  <Nav.Link onClick={props.createNewType}>
                    + {translate("Create New Type")}
                  </Nav.Link>
                </Form.Text>
              )}
            </Col>
            <Col lg={12}>
              <Form.Group className="mb-3">
                <Form.Label>{translate("Description")} </Form.Label>
                <FloatingLabel controlId="floatingTextarea2">
                  <Form.Control
                    as="textarea"
                    placeholder={translate("Short_Description_Here_(50_words)")}
                    style={{ height: "150px" }}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
            <Form.Label>
              {translate("GeoLocation")} <span className="require-star">*</span>
            </Form.Label>
            <Col lg={6}>


              <div className="mb-3" style={getLanguageBasedAlignmentTable()}>
                <input
                  placeholder={translate("Container Lat")}
                  name="latitude"
                  type="name"
                  id=""
                  className="form-control"
                  value={latitude}
                  onChange={(e) => {
                    setLatitude(e.target.value)
                    if (
                      e.target.value === "" &&
                      longitude === ""
                    ) {
                    }
                  }}
                />
              </div>
            </Col>
            <Col lg={6}>

              <div className="mb-3" style={getLanguageBasedAlignmentTable()}>
                <input
                  placeholder={translate("Container Lng")}
                  name="longitude"
                  type="name"
                  id=""
                  className="form-control"
                  value={longitude}
                  onChange={(e) => {
                    setLongitude(e.target.value)

                    if (
                      e.target.value === "" &&
                      longitude === ""
                    ) {
                      // setLocationBy("");
                    }
                  }}
                />
              </div>
            </Col>

            <Col lg={12}>
              <div className="address-field">
                <Form.Label>
                  {translate("Address")} <span className="require-star">*</span>
                </Form.Label>
                <GoogleSearchBox
                  handleAddressCoords={handleAddressCoords}
                  address={address}
                  setAddress={setAddress}
                />
                <Button
                  text={translate("Allow_access")}
                  tone=""
                  onClick={requestLocation}
                  className="locationicon"
                >
                  {" "}
                  <img src={locationicon} alt="" />
                </Button>
              </div>
              <p className="location-sub-text">
                {translate(
                  `Drag_the_map_marker_to_point_location._Address_field_given_above__can_be_used_to_search_location.`
                )}
              </p>
            </Col>

            <Col lg={6} className="my-3">
              <Form.Label>Geofence radius</Form.Label>
              <Form.Select
                value={geofenceRadius}
                onChange={(e) => setGeofenceRadius(parseInt(e.target.value))}
              >
                <option value={500}>500 meters</option>
                <option value={1000}>1000 meters</option>
                <option value={1500}>1500 meters</option>
              </Form.Select>
            </Col>
            <Col lg={6} className="my-3">
              <p className="model-text-details">
                {translate(
                  `The_geofence_radius_is_used_to_determine_the_location_entries_that_are_associated_to_this_place.`
                )}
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
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <div className="model-footer-left">
          <Button className="btn-null" variant="" onClick={props.onCancel}>
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          <Button
            className="btn-outline"
            variant=""
            onClick={() => {
              createLocation();
              props?.setAddLocationBtnType("save&add");
            }}
          >
            {translate("Save_&_Add_Another")}
          </Button>
          <Button
            className="btn-fill"
            variant=""
            onClick={() => {
              createLocation();
              props?.setAddLocationBtnType("add");
            }}
          >
            {translate("Save_Place")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default AddLocationModel;