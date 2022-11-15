import React, { useState } from "react";

import {
    Col,
    Row,
    Form,
    Container,
    Dropdown,
    Nav,
    Table,
    Pagination,
    Button,
    Modal,
    FloatingLabel
} from "react-bootstrap";
import Agreements from "../../assets/images/Agreements.png";
import ContractRates from "../../assets/images/Contract-Rates.png";
import Contracts from "../../assets/images/Contracts.png";
import { Multiselect } from "multiselect-react-dropdown";
import CustomFields from "../../assets/images/Custom-Fields.png";
import Header from "../../Components/Header";
import addIconColor from "../../assets/images/add-iconColor.svg";
import "../../Css/AdminDashboard.css";
import { BiSearch } from "react-icons/bi";
import { ToastContainer, toast } from "react-toastify";
import addLocation from "../../assets/images/add_location.svg";
import { MdChevronLeft } from "react-icons/md";
const SLA = (props) => {
    const [showEditModal, setshowEditModal] = useState(false);

    const handleEditModalClose = () => setshowEditModal(false);

    const [showViewModal, setshowViewModal] = useState(false);

    const handleViewModalClose = () => setshowViewModal(false);


    return (
        <div className="dashboard-view">
            <Container fluid>
                <Row>
                    <Col lg={12}>
                        <Header />
                    </Col>
                </Row >
                <Row>
                    <div className="dashboard-table-box">
                        <div className="table-top">
                            <div className="table-top-left">
                                <Form.Group className="search-box" controlId="formBasicEmail">
                                    <BiSearch />
                                    <Form.Control type="search" placeholder="Search" />
                                </Form.Group>
                            </div>
                            <div className="table-top-right">
                                <Nav.Link href="/zones/add">
                                    <Button
                                        variant=""
                                        className="btn btn-fill"

                                    >
                                        <img src={addIconColor} alt="" /> Add New SLA
                                    </Button>
                                </Nav.Link>
                            </div>
                        </div>

                        <div className="dashboard-table sla-table">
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
                                        <th>SLA  Name</th>
                                        <th>Calendar</th>
                                        <th>lAST MODIFIED</th>
                                        <th>CREATION  date</th>
                                        <th>Action</th>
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
                                        <td>Default SLA</td>
                                        <td>
                                            Default
                                        </td>
                                        <td>3 days ago</td>
                                        <td>10 Mar 2022, 22:00</td>
                                        <td>
                                            <Dropdown className="action-dropdown">
                                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                                    Action
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#" onClick={() => setshowViewModal(true)}>View</Dropdown.Item>
                                                    <Dropdown.Item href="#" onClick={() => setshowEditModal(true)}>Edit</Dropdown.Item>
                                                    <Dropdown.Item href="#">Delete</Dropdown.Item>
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
                                        <td>SLA 1</td>
                                        <td>
                                            Default
                                        </td>
                                        <td>3 days ago</td>
                                        <td>10 Mar 2022, 22:00</td>
                                        <td>
                                            <Dropdown className="action-dropdown">
                                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                                    Action
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#" onClick={() => setshowViewModal(true)}>View</Dropdown.Item>
                                                    <Dropdown.Item href="#" onClick={() => setshowEditModal(true)}>Edit</Dropdown.Item>
                                                    <Dropdown.Item href="#">Delete</Dropdown.Item>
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
                                        <td>SLA 1</td>
                                        <td>
                                            Default
                                        </td>
                                        <td>3 days ago</td>
                                        <td>10 Mar 2022, 22:00</td>
                                        <td>
                                            <Dropdown className="action-dropdown">
                                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                                    Action
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#" onClick={() => setshowViewModal(true)}>View</Dropdown.Item>
                                                    <Dropdown.Item href="#" onClick={() => setshowEditModal(true)}>Edit</Dropdown.Item>
                                                    <Dropdown.Item href="#">Delete</Dropdown.Item>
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
                </Row>


            </Container >
            <Modal show={showEditModal} className="new-wastemgmt-model sla-model" onHide={handleEditModalClose}              >
                <Modal.Header closeButton>
                    <Modal.Title>Edit <span> Default SLA </span></Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <div className="sla-model-box-top">
                            <Row>
                                <Col lg={6}>
                                    <Form.Group
                                        className="mb-3"
                                        controlId="">
                                        <Form.Label> Name <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Control
                                            type="name"
                                            placeholder="Default SLA" />
                                    </Form.Group>
                                </Col>
                                <Col lg={6}>
                                    <Form.Group
                                        className="mb-3"
                                        controlId=""
                                    >
                                        <Form.Label> Creation Date <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Control
                                            type="name"
                                            placeholder="Name Here"
                                        />
                                    </Form.Group>
                                </Col>
                                <Col lg={12}>
                                    <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Description </Form.Label>
                                        <FloatingLabel controlId="floatingTextarea2">
                                            <Form.Control
                                                as="textarea"
                                                placeholder="Short Description Here (50 words)"
                                                style={{ height: "100px" }}

                                            />
                                        </FloatingLabel>
                                    </Form.Group>
                                </Col>
                                <Col lg={6}>
                                    <Form.Group className=" " controlId="">
                                        <Form.Label>
                                            Calendar{' '}
                                            <span className="require-star">*</span>{' '}
                                        </Form.Label>
                                        <Form.Select
                                            aria-label="Default select example">
                                            <option>Select Attribute </option>
                                            <option value="">Calendar</option>
                                            <option value="">Calendar</option>
                                            <option value="">Calendar</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col lg={6}>
                                    <Button className="btn edit-calendar-sla" variant="link">Edit Calendar / Set new Calendar</Button>
                                </Col>
                            </Row>
                            <Row>
                                <div className="edit-calendar">
                                    <h6>Edit Default calendar or set a new one - Set Hours</h6>
                                    <Form>
                                        <Form.Group className="edit-calendar-top-input mb-3" controlId="formBasicEmail">
                                            <Form.Control type="text" placeholder="Default Calendar" />
                                        </Form.Group>
                                        <Form.Group className="edit-calendar-top-select mb-3">
                                            <Form.Select id="disabledSelect">
                                                <option>Disabled select</option>
                                            </Form.Select>
                                        </Form.Group>
                                        <div className="edit-calendar-date-selection">
                                            <Row>
                                                <Col lg={10} className="mx-auto">
                                                    <div className="schedule-sheet">

                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Sunday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Monday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>from</Form.Label>
                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>to</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Tuesday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Wednesday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>



                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Sunday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Thursday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Friday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>



                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Saturday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>
                                                                </div>
                                                            </Col>
                                                        </Row>
                                                    </div>
                                                </Col>
                                                <Col lg={12}>
                                                    <div className="edit-calenda-bottom-btn">
                                                        <Button className="btn-outline" variant=""> Cancel</Button>
                                                        <Button className="btn-fill" variant="">  Save</Button>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </div>
                                    </Form>
                                </div>
                            </Row>
                        </div>
                        <div className="sla-model-box-center">
                            <div className="sla-ticket-title-box">
                                <Row>
                                    <Col lg={4}>
                                        <h5>Impact</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <h5>First Response</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <h5>Closed Ticket</h5>
                                    </Col>
                                </Row>
                            </div>
                            <div className="sla-ticket-list">
                                <Row>
                                    <Col lg={4}>
                                        <h5>No Impact</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Minor</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Major</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Minor</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Site Down</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Server Issue</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                            <div className="sla-assigned-customer-list">
                                <Row>
                                    {/* <Col lg={6} className="my-3">
                                        <Form.Group className=" " controlId="">
                                            <Form.Label>
                                                Assigned Customer(s) to SLA
                                                <span className="require-star">*</span>{' '}
                                            </Form.Label>
                                            <Multiselect
                                                options={CustomersOptions}
                                                displayValue="name"
                                                selectedValues={Customers}
                                                onSelect={(data) => setCustomers(data)}
                                                onRemove={(data) => setCustomers(data)}
                                            />
                                        </Form.Group>
                                        <div className="position-relative">
                                            <a href="#" className="add-location-icon">
                                                <img src={addLocation} className alt="" /> </a>
                                        </div>
                                    </Col> */}
                                    <Col lg={6}>
                                        <Form.Group
                                            className="custom-input mb-3"
                                            controlId="">
                                            <Form.Label> Last Modified by <span className="require-star">*</span></Form.Label>
                                            <Form.Control type="name"
                                                placeholder="" />
                                        </Form.Group>
                                    </Col>
                                </Row>
                            </div>
                        </div>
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
                        <Button className="btn-outline" variant="">  Delete</Button>
                        <Button className="btn-fill" variant="">  Save</Button>
                    </div>
                </Modal.Footer>
            </Modal>
            <Modal show={showViewModal} className="new-wastemgmt-model sla-model" onHide={handleViewModalClose}              >
                <Modal.Header closeButton>
                    <Modal.Title>View <span> Default SLA </span></Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <div className="sla-model-box-top">
                            <Row>
                                <Col lg={6}>
                                    <Form.Group
                                        className="mb-3"
                                        controlId="">
                                        <Form.Label> Name <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Control
                                            type="name"
                                            placeholder="Default SLA" />
                                    </Form.Group>
                                </Col>
                                <Col lg={6}>
                                    <Form.Group
                                        className="mb-3"
                                        controlId=""
                                    >
                                        <Form.Label> Creation Date <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Control
                                            type="name"
                                            placeholder="Name Here"
                                        />
                                    </Form.Group>
                                </Col>
                                <Col lg={12}>
                                    <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Description </Form.Label>
                                        <FloatingLabel controlId="floatingTextarea2">
                                            <Form.Control
                                                as="textarea"
                                                placeholder="Short Description Here (50 words)"
                                                style={{ height: "100px" }}

                                            />
                                        </FloatingLabel>
                                    </Form.Group>
                                </Col>
                                <Col lg={6}>
                                    <Form.Group className=" " controlId="">
                                        <Form.Label>
                                            Calendar{' '}
                                            <span className="require-star">*</span>{' '}
                                        </Form.Label>
                                        <Form.Select
                                            aria-label="Default select example">
                                            <option>Select Attribute </option>
                                            <option value="">Calendar</option>
                                            <option value="">Calendar</option>
                                            <option value="">Calendar</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col lg={6}>
                                    <Button className="btn edit-calendar-sla" variant="link">Edit Calendar / Set new Calendar</Button>
                                </Col>
                            </Row>
                            <Row>
                                <div className="edit-calendar">
                                    <h6>Edit Default calendar or set a new one - Set Hours</h6>
                                    <Form>
                                        <Form.Group className="edit-calendar-top-input mb-3" controlId="formBasicEmail">
                                            <Form.Control type="text" placeholder="Default Calendar" />
                                        </Form.Group>
                                        <Form.Group className="edit-calendar-top-select mb-3">
                                            <Form.Select id="disabledSelect">
                                                <option>Disabled select</option>
                                            </Form.Select>
                                        </Form.Group>
                                        <div className="edit-calendar-date-selection">
                                            <Row>
                                                <Col lg={10} className="mx-auto">
                                                    <div className="schedule-sheet">

                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Sunday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Monday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>from</Form.Label>
                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>to</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Tuesday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Wednesday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>



                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Sunday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Thursday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>


                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Friday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>



                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        <Row className="align-items-center my-3">
                                                            <Col lg={3}>
                                                                <div className="working-days-list">
                                                                    <Form.Check
                                                                        aria-label="option 1"
                                                                        label="Saturday"
                                                                    />
                                                                </div>
                                                            </Col>
                                                            <Col lg={9}>
                                                                <div className="working-time-slot">
                                                                    <Form.Group controlId="">
                                                                        <Form.Label>From</Form.Label>

                                                                        <Form.Control type="time" placeholder="" />
                                                                    </Form.Group>
                                                                    <Form.Group>
                                                                        <Form.Label>To</Form.Label>

                                                                        <Form.Control type="time" placeholder=" " />
                                                                    </Form.Group>
                                                                </div>
                                                            </Col>
                                                        </Row>
                                                    </div>
                                                </Col>
                                                <Col lg={12}>
                                                    <div className="edit-calenda-bottom-btn">
                                                        <Button className="btn-outline" variant=""> Cancel</Button>
                                                        <Button className="btn-fill" variant="">  Save</Button>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </div>
                                    </Form>
                                </div>
                            </Row>
                        </div>
                        <div className="sla-model-box-center">
                            <div className="sla-ticket-title-box">
                                <Row>
                                    <Col lg={4}>
                                        <h5>Impact</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <h5>First Response</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <h5>Closed Ticket</h5>
                                    </Col>
                                </Row>
                            </div>
                            <div className="sla-ticket-list">
                                <Row>
                                    <Col lg={4}>
                                        <h5>No Impact</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Minor</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Major</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Minor</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Site Down</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col lg={4}>
                                        <h5>Server Issue</h5>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="sla-form-box">
                                            <div className="sla-time-box">
                                                <div className="time-inout-box">
                                                    <input placeholder="3" />
                                                </div>
                                                <Form.Group className="time-option" controlId="">
                                                    <Form.Select
                                                        aria-label="Default select example">
                                                        <option>Select Attribute </option>
                                                        <option value="">Hours</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </div>
                                            <Nav.Link className="reset-time">Reset</Nav.Link>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                            <div className="sla-assigned-customer-list">
                                <Row>
                                    {/* <Col lg={6} className="my-3">
                                        <Form.Group className=" " controlId="">
                                            <Form.Label>
                                                Assigned Customer(s) to SLA
                                                <span className="require-star">*</span>{' '}
                                            </Form.Label>
                                            <Multiselect
                                                options={CustomersOptions}
                                                displayValue="name"
                                                selectedValues={Customers}
                                                onSelect={(data) => setCustomers(data)}
                                                onRemove={(data) => setCustomers(data)}
                                            />
                                        </Form.Group>
                                        <div className="position-relative">
                                            <a href="#" className="add-location-icon">
                                                <img src={addLocation} className alt="" /> </a>
                                        </div>
                                    </Col> */}
                                    <Col lg={6}>
                                        <Form.Group
                                            className="custom-input mb-3"
                                            controlId="">
                                            <Form.Label> Last Modified by <span className="require-star">*</span></Form.Label>
                                            <Form.Control type="name"
                                                placeholder="" />
                                        </Form.Group>
                                    </Col>
                                </Row>
                            </div>
                        </div>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <div className="model-footer-left">
                        <Button
                            className="btn-null"
                            variant=""
                            onClick={handleViewModalClose}
                        >
                            Cancel
                        </Button>
                    </div>
                    <div className="model-footer-right">
                        <Button className="btn-outline" variant="">  Delete</Button>
                        <Button className="btn-fill" variant="">  Save</Button>
                    </div>
                </Modal.Footer>
            </Modal>
            <ToastContainer />
        </div >
    );
};

export default SLA;
