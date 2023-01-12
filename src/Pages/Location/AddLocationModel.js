import React, { useState } from "react";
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
import { toast } from 'react-toastify';


function AddLocationModel(props) {
    const dispatch = useDispatch();

    const { allLocationType } = useSelector((state) => state.locationReducer);
    const { allCustomerNamesList } = useSelector((state) => state.userReducer);

    const [locationName, setLocationName] = useState("");
    const [locationType, setLocationType] = useState("");
    const [description, setDescription] = useState("");
    const [address, setAddress] = useState("");
    const [geofenceRadius, setGeofenceRadius] = useState(500);
    const [coords, setCoords] = useState({});
    const [customerGroups, setCustomerGroups] = useState([]);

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
        if (customerIds.length > 0 && CheckIsItAccessible("assignCustomer", "location")) {
            dispatch(getLocationTypesListByCustomer(customerIds.join(",")));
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

    function createLocation() {
        const isValidLocationDetails = validateLocationDetails({ locationName, address, locationType });
        if (isValidLocationDetails) {
            let customerIds = customerGroups.map((data) => data.id);
            const locationDetailsJson = generateLocationDetailsJson({ locationName, description, address, coords, geofenceRadius, locationType, customerIds });
            dispatch(saveLocation(locationDetailsJson))
        }
    }

    return (
        <Modal
            className="new-wastemgmt-model"
            show={props.visibility}
            onHide={props.onHide}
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
                                    Name
                                    <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                    type="name"
                                    placeholder="Name Here"
                                    value={locationName}
                                    onChange={(e) => setLocationName(e.target.value)}
                                />
                            </Form.Group>
                        </Col>

                        {CheckIsItAccessible("assignCustomer", "location") && (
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
                                    onChange={(e) => setLocationType(e.target.value)}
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
                                        onClick={props.createNewType}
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
                                    setGeofenceRadius(parseInt(e.target.value))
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
                        onClick={props.onCancel}
                    >
                        Cancel
                    </Button>
                </div>
                <div className="model-footer-right">
                    <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => {
                            createLocation();
                            resetForm();
                        }}
                    >
                        Save & Add Another
                    </Button>
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                            createLocation();
                            resetForm();
                        }}
                    >
                        Save Place
                    </Button>
                </div>
            </Modal.Footer>
        </Modal>
    );
}

export default AddLocationModel;