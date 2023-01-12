import React, { useState } from "react";
import moment from "moment";
import {
    Col,
    Row,
    Form,
    Button,
    Nav,
    Modal,
    FloatingLabel,
} from "react-bootstrap";
import autoLocation from "../../assets/images/autoLocation.svg";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useEffect } from 'react';
import GoogleCustomMap from '../../Components/Map/GoogleCustomMap';
import { useDispatch, useSelector } from "react-redux";
import { getAllCustomerNamesList } from "../../Redux/Action/userAction";
import { CheckIsItAccessible } from "../../Helper";
import { getLocationTypesListByCustomer } from "../../Redux/Action/locationAction";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";

function ViewLocationModel(props) {
    const { locationDetails } = props;

    const dispatch = useDispatch();

    const { allLocationType } = useSelector((state) => state.locationReducer);
    const { allCustomerNamesList } = useSelector((state) => state.userReducer);

    const [locationName, setLocationName] = useState("");
    const [locationType, setLocationType] = useState("");
    const [description, setDescription] = useState("");
    const [address, setAddress] = useState("");
    const [createdBy, setCreatedBy] = useState("");
    const [geofenceRadius, setGeofenceRadius] = useState(500);
    const [coords, setCoords] = useState({});
    const [customerIds, setCustomerIds] = useState([]);
    const [customerGroups, setCustomerGroups] = useState([]);

    useEffect(() => {
        dispatch(getAllCustomerNamesList());
    }, []);

    useEffect(() => {
        setLocationName(locationDetails?.name);
        setLocationType(locationDetails?.locationType || "");
        setDescription(locationDetails?.description)
        setAddress(locationDetails?.address)
        setCreatedBy(locationDetails?.created_by?.username + " " + moment(locationDetails?.createdAt).format("DD-MM-YYYY"))
        setGeofenceRadius(500)
        setCoords({ lat: locationDetails?.latitude, lng: locationDetails?.longitude })
        setCustomerIds(locationDetails?.customers)
        setCustomerGroups(
            (customerIds?.map((customerId) => {
                let result = allCustomerNamesList.results.find((data) => data.id === customerId)
                return {
                    id: result.id,
                    name: result.customer_name,
                }
            }))
        )
    }, [locationDetails]);

    const handleAssignCustomer = (selectedCustomerList = []) => {
        setCustomerGroups(selectedCustomerList);

        const customerIds = selectedCustomerList.map((selectedCustomerDetails) => selectedCustomerDetails.id);
        if (customerIds?.length > 0 && CheckIsItAccessible("assignCustomer", "location")) {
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

    return (
        <Modal
            show={props.visibility}
            className="new-wastemgmt-model"
            onHide={props.onHide}
        >
            <Modal.Header closeButton>
                <Modal.Title>View {locationDetails.name}</Modal.Title>
                <Button
                    variant=""
                    className="btn-add-group"
                    onClick={() => { }}
                >
                    + Add to Group
                </Button>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Row>
                        <Col lg={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Name <span className="require-star">*</span>{" "}
                                </Form.Label>
                                <Form.Control
                                    type="name"
                                    placeholder="Name Here"
                                    defaultValue={locationName}
                                    value={locationName}
                                    onChange={(e) => setLocationName(e.target.value)}
                                    readOnly={true}
                                />
                            </Form.Group>
                        </Col>

                        {CheckIsItAccessible("assignCustomer", "location") && (
                            <Col lg={12}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Assign Customer(s)</Form.Label>
                                    <div className="model-customer-box">
                                        <ul>
                                            {
                                                customerIds?.length > 0 &&
                                                customerGroups?.map((row, key) => (
                                                    <li key={key}>
                                                        <span class="customer-list mb-1">
                                                            {row.name}
                                                        </span>
                                                    </li>
                                                ))
                                            }
                                        </ul>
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
                                <Form.Control
                                    type="name"
                                    placeholder="Location type"
                                    value={locationType}
                                    readOnly={true}
                                />
                            </Form.Group>
                        </Col>
                        <Col lg={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Description </Form.Label>
                                <FloatingLabel controlId="floatingTextarea2">
                                    <Form.Control
                                        as="textarea"
                                        placeholder="Short Description Here (50 words)"
                                        style={{ height: "150px" }}
                                        defaultValue={description}
                                        value={description}
                                        onChange={(e) =>
                                            setDescription(e.target.value)
                                        }
                                        readOnly={true}
                                    />
                                </FloatingLabel>
                            </Form.Group>
                        </Col>
                        <Col lg={12}>
                            <div className="add-location mb-4">
                                <Form.Label>
                                    Address <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                    type="name"
                                    placeholder={address}
                                    defaultValue={address}
                                    value={address}
                                    readOnly={true}
                                />
                            </div>
                        </Col>

                        <Col lg={12}>
                            {/* Here  Map Component */}
                            <div className="map-control">
                                <GoogleCustomMap
                                    type="location"
                                    coords={coords}
                                    address={address}
                                    geofenceRadius={geofenceRadius}
                                />
                            </div>
                        </Col>
                        <Col lg={6} className="my-3">
                            <Form.Label>Geofence radius </Form.Label>
                            <Form.Select
                                defaultValue={geofenceRadius}
                                value={geofenceRadius}
                                onChange={(e) =>
                                    setGeofenceRadius(parseInt(e.target.value))
                                }
                                disabled={true}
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
                                    value={createdBy}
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
                        onClick={props.onCancel}
                    >
                        Cancel
                    </Button>
                </div>
                <div className="model-footer-right">
                    {CheckIsItAccessible("delete", "location") && (
                        <Button
                            className="btn-outline"
                            variant=""
                            onClick={props.onDelete}
                        >
                            Delete
                        </Button>
                    )}
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={props.onEdit}
                    >
                        Edit
                    </Button>
                </div>
            </Modal.Footer>
        </Modal>
    );
}

export default ViewLocationModel;