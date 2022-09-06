import React, { useState, useMemo, useEffect } from "react";
import axios from "axios";
import {
    Col,
    Row,
    Form,
    Container,
    Button,
    Nav,
    Modal,
    Table,
    Pagination,
    Dropdown,
} from "react-bootstrap";

import { CustomizedButton } from "../../Components";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addLocation from "../../assets/images/add_location.svg";
import LocationClose from "../../assets/images/close.svg";
import "../../Css/LocationTypeGroup.css";
import { AddLocation, AddType, AddGroup } from "../../Components";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


let PageSize = 10;
function ZoneGroup(props) {
    var Token = "";
    // All Urls
    const locationTypeGroupUrl = `http://132.145.149.69:8000/api/location/addLocationGroup/`;
    const alllocationTypeGroupUrl = `http://132.145.149.69:8000/api/location/allLocationGroups/`;
    const baseURL = `http://132.145.149.69:8000/api/user/login/`;

    const data = [
        { Country: "India", id: 1 },
        { Country: "America", id: 2 },
        { Country: "France", id: 3 },
    ];
    const [options] = useState(data);
    const [currentPage, setCurrentPage] = useState(1);
    const { show, handleClose, handleShow } = props;
    const [showDeleteModal, setshowDeleteModal] = useState(false);
    const [showEditModal, setshowEditModal] = useState(false);
    const [showViewModal, setshowViewModal] = useState(false);
    const [showFilterModal, setshowFilterModal] = useState(false);
    const [getAccessToken, setAccessToken] = useState("");
    const [locationTypeGroup, setLocationTypeGroup] = React.useState(null);
    const [LocationTypeGroupData, setLocationTypeGroupData] = useState([]);
    const [locationTypeGroupName, setLocationTypeGroupName] = useState("");
    const [locationTypeGroupDescription, setLocationTypeGroupDescription] =
        useState("");
    const [locationTypeGroupLocation, setLocationTypeGroupLocation] =
        useState("");
    const [locationTypeGroupEditId, setLocationTypeGroupEditId] = useState("");
    const [locationTypeGroupEditName, setLocationTypeGroupEditName] =
        useState("");
    const [locationTypeGroupEditDesc, setLocationTypeGroupEditDesc] =
        useState("");
    const [locationTypeGroupEditLocation, setLocationTypeGroupEditLocation] =
        useState("");
    const [locationTypeGroupEditNameM, setLocationTypeGroupEditNameM] =
        useState("");
    const [locationTypeGroupEditDescM, setLocationTypeGroupEditDescM] =
        useState("");
    const [locationTypeGroupEditLocationM, setLocationTypeGroupEditLocationM] =
        useState("");
    const [showLocationModal, setshowLocationModal] = useState(false);
    const [showAddTypeModal, setshowAddTypeModal] = useState(false);
    const [locationTypeGroupDeleteId, setLocationTypeGroupDeleteId] =
        useState("");

    const handleFilterModalClose = () => setshowFilterModal(false);
    const handleEditModalClose = () => setshowEditModal(false);
    const handleViewModalClose = () => setshowViewModal(false);
    const handleDeleteModalClose = () => setshowDeleteModal(false);
    const handleAddTypeModalClose = () =>
        showAddTypeModal ? setshowAddTypeModal(false) : setshowAddTypeModal(true);
    const handleLocationModalClose = () =>
        showLocationModal
            ? setshowLocationModal(false)
            : setshowLocationModal(true);

    let config = {
        headers: {
            Accept: "application/json",
            Authorization: `Bearer ${getAccessToken}`,
        },
    };

    //Start Location Type Group
    useEffect(() => {
        axios
            .post(baseURL, {
                email: "admin@gmail.com",
                password: "admin@123",
            })
            .then((response) => {
                Token = response.data.token.access;
                setAccessToken(Token);
                axios
                    .get(`${alllocationTypeGroupUrl}`, {
                        headers: {
                            Accept: "application/json",
                            Authorization: `Bearer ${Token}`,
                        },
                    })
                    .then((response) => {
                        setLocationTypeGroupData([...response.data.results]);
                        console.log("All Location", response.data);
                    });
                // getLocation();
            });
    }, [locationTypeGroup]);
    //End Location Type Group

    const LocationTypeGroupTableData = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return LocationTypeGroupData.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, LocationTypeGroupData]);

    // Start Location Type Group  Edit
    function handleLocationTypeGroupEdit(type, editId) {
        if (type == "edit") {
            setshowEditModal(true);
        }
        if (type == "view") {
            setshowViewModal(true);
        }

        // setLocationTypeGroupDeleteId(editId);
        setLocationTypeGroupEditId(editId);
        axios
            .get(
                `http://132.145.149.69:8000/api/location/accessSingleLocationGroup/${editId}/`,
                {
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${getAccessToken}`,
                    },
                }
            )
            .then((response) => {
                {
                    response.data.location.map((locationdata) =>
                        setLocationTypeGroupEditLocationM(locationdata.name)
                    );
                }

                setLocationTypeGroupEditNameM(response.data.name);
                setLocationTypeGroupEditDescM(response.data.description);
            });
    }
    //End Location Type Group Edit

    // Start Edit Location Group function

    function editLocationTypeGroup() {
        axios
            .put(
                `http://132.145.149.69:8000/api/location/accessSingleLocationGroup/${locationTypeGroupEditId}/`,
                {
                    name: locationTypeGroupEditNameM,
                    description: locationTypeGroupEditDescM,
                    location: [locationTypeGroupEditLocationM],
                },
                {
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${getAccessToken}`,
                    },
                }
            )
            .then((response) => {
                setLocationTypeGroup(response.data);

                toast.success("Location Group Updated Sucessfully.");
                handleEditModalClose();
            })
            .catch((error) => {
                toast.error("Please Enter Correct Value.");
            });
    }
    // End Edit Location Type Group function

    // Start Location Type Group  Delete
    function handleLocationTypeGroupDelete(deleteId) {
        setshowDeleteModal(true);

        setLocationTypeGroupDeleteId(deleteId);
    }
    //End Location Type Delete

    function deleteLocationTypeGroup() {
        console.log("Delete Button Activated : ");
        axios
            .delete(
                `http://132.145.149.69:8000/api/location/accessSingleLocationGroup/${locationTypeGroupDeleteId}`,
                {
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${getAccessToken}`,
                    },
                }
            )
            .then((response) => {
                setLocationTypeGroup(response.data);

                toast.error("Location Type Deleted");

                handleDeleteModalClose();
            });
    }


    // ---------------
    const [addZoneShow, addZonesetShow] = useState(false);

    const addZoneHandleClose = () => addZonesetShow(false);
    const addZoneHandleShow = () => addZonesetShow(true);
    // ---------------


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
                                show={addZoneShow}
                                className="new-wastemgmt-model"
                                onHide={addZoneHandleClose}
                            >
                                <Modal.Header closeButton>
                                    <Modal.Title>Add New Zone Group</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    <Form>
                                        <Row>
                                            <Col lg={6}>
                                                <Form.Group className="zone-type-name" controlId="">
                                                    <Form.Label>
                                                        Location Group Name
                                                        <span className="require-star">*</span>
                                                    </Form.Label>
                                                    <Form.Control
                                                        type="name"
                                                        placeholder="Name Here"
                                                        onChange={(e) =>
                                                            setLocationTypeGroupName(e.target.value)
                                                        }
                                                    />
                                                </Form.Group>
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
                                                            style={{ height: "100px" }}
                                                            onChange={(e) =>
                                                                setLocationTypeGroupDescription(e.target.value)
                                                            }
                                                        />
                                                    </FloatingLabel>
                                                </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                                <Form.Group
                                                    className="mb-3 zone-type-created add-location-field"
                                                    controlId=""
                                                >
                                                    <Form.Label>Add Location(s)</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        placeholder="Search Location"
                                                        onChange={(e) =>
                                                            setLocationTypeGroupLocation(e.target.value)
                                                        }
                                                    />
                                                    <a href="#" className="add-location-icon">
                                                        <img src={addLocation} className alt="" />
                                                    </a>
                                                </Form.Group>
                                            </Col>

                                            <Col lg={6}>
                                                <Form.Group
                                                    className="mb-3 zone-type-created"
                                                    controlId=""
                                                >
                                                    <Form.Label>Grouped Locations</Form.Label>
                                                    <div className="grouped-locations-box">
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
                                            onClick={addZoneHandleClose}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                    <div className="model-footer-right">
                                        <Button
                                            className="btn-outline"
                                            variant=""
                                            onClick={addZoneHandleClose}
                                        >
                                            Save & Add Another
                                        </Button>
                                        <Button
                                            className="btn-fill"
                                            variant=""
                                            onClick={editLocationTypeGroup}
                                        >
                                            Save
                                        </Button>
                                    </div>
                                </Modal.Footer>
                            </Modal>

                            <Modal
                                show={showViewModal}
                                className="new-wastemgmt-model location-group-view-model"
                                onHide={handleViewModalClose}
                            >
                                <Modal.Header closeButton>
                                    <Modal.Title>View New Zone Group</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    <Form>
                                        <Row>
                                            <Col lg={6}>
                                                <Form.Group className="zone-type-name" controlId="">
                                                    <Form.Label>
                                                        Location Group Name
                                                        <span className="require-star">*</span>
                                                    </Form.Label>
                                                    <Form.Control
                                                        type="name"
                                                        placeholder="Name Here"
                                                        onChange={(e) =>
                                                            setLocationTypeGroupName(e.target.value)
                                                        }
                                                    />
                                                </Form.Group>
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
                                                            style={{ height: "100px" }}
                                                            onChange={(e) =>
                                                                setLocationTypeGroupDescription(e.target.value)
                                                            }
                                                        />
                                                    </FloatingLabel>
                                                </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                                <Form.Group
                                                    className="mb-3 zone-type-created add-location-field"
                                                    controlId=""
                                                >
                                                    <Form.Label>Add Location(s)</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        placeholder="Search Location"
                                                        onChange={(e) =>
                                                            setLocationTypeGroupLocation(e.target.value)
                                                        }
                                                    />
                                                    <a href="#" className="add-location-icon">
                                                        <img src={addLocation} className alt="" />
                                                    </a>
                                                </Form.Group>
                                            </Col>

                                            <Col lg={6}>
                                                <Form.Group
                                                    className="mb-3 zone-type-created"
                                                    controlId=""
                                                >
                                                    <Form.Label>Grouped Locations</Form.Label>
                                                    <div className="grouped-locations-box">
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
                                            onClick={handleEditModalClose}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                    <div className="model-footer-right">
                                        <Button
                                            className="btn-outline"
                                            variant=""
                                            onClick={deleteLocationTypeGroup}
                                        >
                                            Delete
                                        </Button>
                                        <Button
                                            className="btn-fill"
                                            variant=""
                                            disabled
                                        // onClick={editLocationTypeGroup}
                                        >
                                            Edit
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
                                            <Form.Control
                                                type="search"
                                                placeholder="Search Location Types"
                                            />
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
                                        {/* <CustomizedButton
                      variant=""
                      onClick={() => setshowAddTypeModal(true)}
                      icon={addIconColor}
                      name="Add Location Type"
                    />

                    <CustomizedButton
                      variant=""
                      onClick={() => setshowLocationModal(true)}
                      icon={addIconColor}
                      name="Add Location"
                    /> */}

                                        <Button
                                            variant=""
                                            className="btn btn-fill"
                                            onClick={addZoneHandleShow}
                                            name="Add Zone Group "
                                        >
                                            <img src={addIconColor} alt="" /> Add Zone Group</Button>


                                    </div>
                                </div>
                                <div className="dashboard-table location-type">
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
                                                <th>ZONE Type Name</th>
                                                <th>DESCRIPTION</th>
                                                <th>Grouped zones</th>
                                                <th>CREATED BY</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <Form.Check
                                                        className="table-check-box"
                                                        aria-label="option 1"
                                                    />
                                                </td>
                                                <td>Group 1</td>
                                                <td>Please add here your description of the place </td>
                                                <td>
                                                    <span className="table-badge">Zone 1</span>
                                                </td>
                                                <td>System</td>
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
                                                                    handleLocationTypeGroupEdit(
                                                                        "view",
                                                                        data.id
                                                                    );
                                                                }}
                                                            >
                                                                View
                                                            </Dropdown.Item>
                                                            <Dropdown.Item
                                                                href="#"
                                                                onClick={() => {
                                                                    handleLocationTypeGroupEdit(
                                                                        "edit",
                                                                        data.id
                                                                    );
                                                                }}
                                                            >
                                                                Edit
                                                            </Dropdown.Item>
                                                            <Dropdown.Item
                                                                href="#"
                                                                onClick={() => {
                                                                    handleLocationTypeGroupDelete(data.id);
                                                                }}
                                                            >
                                                                Delete
                                                            </Dropdown.Item>
                                                        </Dropdown.Menu>
                                                    </Dropdown>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <Form.Check
                                                        className="table-check-box"
                                                        aria-label="option 1"
                                                    />
                                                </td>
                                                <td>Group 1</td>
                                                <td>Please add here your description of the place </td>
                                                <td>
                                                    <span className="table-badge">Zone 1</span>
                                                </td>
                                                <td>System</td>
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
                                                                    handleLocationTypeGroupEdit(
                                                                        "view",
                                                                        data.id
                                                                    );
                                                                }}
                                                            >
                                                                View
                                                            </Dropdown.Item>
                                                            <Dropdown.Item
                                                                href="#"
                                                                onClick={() => {
                                                                    handleLocationTypeGroupEdit(
                                                                        "edit",
                                                                        data.id
                                                                    );
                                                                }}
                                                            >
                                                                Edit
                                                            </Dropdown.Item>
                                                            <Dropdown.Item
                                                                href="#"
                                                                onClick={() => {
                                                                    handleLocationTypeGroupDelete(data.id);
                                                                }}
                                                            >
                                                                Delete
                                                            </Dropdown.Item>
                                                        </Dropdown.Menu>
                                                    </Dropdown>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <Form.Check
                                                        className="table-check-box"
                                                        aria-label="option 1"
                                                    />
                                                </td>
                                                <td>Group 1</td>
                                                <td>Please add here your description of the place </td>
                                                <td>
                                                    <span className="table-badge">Zone 1</span>
                                                </td>
                                                <td>System</td>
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
                                                                    handleLocationTypeGroupEdit(
                                                                        "view",
                                                                        data.id
                                                                    );
                                                                }}
                                                            >
                                                                View
                                                            </Dropdown.Item>
                                                            <Dropdown.Item
                                                                href="#"
                                                                onClick={() => {
                                                                    handleLocationTypeGroupEdit(
                                                                        "edit",
                                                                        data.id
                                                                    );
                                                                }}
                                                            >
                                                                Edit
                                                            </Dropdown.Item>
                                                            <Dropdown.Item
                                                                href="#"
                                                                onClick={() => {
                                                                    handleLocationTypeGroupDelete(data.id);
                                                                }}
                                                            >
                                                                Delete
                                                            </Dropdown.Item>
                                                        </Dropdown.Menu>
                                                    </Dropdown>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    <Row>
                                        <Col lg={12}>
                                            <Pagination>
                                                <Pagination.Item>Previous</Pagination.Item>
                                                <Pagination.Item>{1}</Pagination.Item>
                                                <Pagination.Item active>{2}</Pagination.Item>
                                                <Pagination.Item>{3}</Pagination.Item>
                                                <Pagination.Item>Next</Pagination.Item>
                                            </Pagination>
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
                <ToastContainer />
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

                        <Button
                            variant=""
                            className="delete"
                            onClick={deleteLocationTypeGroup}
                        >
                            Delete
                        </Button>
                    </Modal.Footer>
                </Modal>
            </div>
        </>
    );
}

export default ZoneGroup;
