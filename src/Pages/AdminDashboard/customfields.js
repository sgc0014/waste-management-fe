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
    FloatingLabel,
    Tabs,
    Tab
} from "react-bootstrap";
import Header from "../../Components/Header";
import deleteIcon from "../../assets/images/delete-icon.svg"
import editIcon from "../../assets/images/edit-icon.svg"
import "../../Css/AdminDashboard.css";
import { ToastContainer } from "react-toastify";


const CustomFields = (props) => {
    const [showAddField, setShow] = useState(false);
    const AddFieldHandleClose = () => setShow(false);
    const AddFieldHandleShow = () => setShow(true);


    const [EditFieldShow, EditFieldsetShow] = useState(false);
    const EditFieldHandleClose = () => EditFieldsetShow(false);
    const EditFieldHandleShow = () => EditFieldsetShow(true);

    const [DeleteShow, DeleteSetShow] = useState(false);
    const DeleteHandleClose = () => DeleteSetShow(false);
    const DeleteHandleShow = () => DeleteSetShow(true);

    return (
        <div className="dashboard-view">
            <Container fluid>
                <Row>
                    <Col lg={12}>
                        <Header />
                    </Col>
                </Row>
                <Row>
                    <div className="admin-dashboard-box">
                        <div className="custom-fields-tabs">
                            <div className="add-fields-btn">
                                <Button className="btn btn-fill btn ms-auto" variant="" onClick={AddFieldHandleShow}>
                                    <span>+</span><span>Add New Field</span>
                                </Button>
                            </div>
                            <Tabs
                                defaultActiveKey="profile"
                                id="uncontrolled-tab-example"
                                className="mb-3">
                                <Tab eventKey="objects" title="Objects">
                                    <div className="custom-fields-tab-detail-box">
                                        <Form>
                                            <Row>
                                                <Col lg={8}>
                                                    <Row>
                                                        <Col lg={6}>
                                                            <div className="account-info">
                                                                <h3>Objects </h3>
                                                                <p>Add, View or edit Custom Fields</p>
                                                            </div>
                                                        </Col>
                                                        <Col lg={10}>
                                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                                                <Form.Label column sm={3}>
                                                                    Object Type <span className="require-star">*</span>
                                                                </Form.Label>
                                                                <Col sm={7}>
                                                                    <Form.Select aria-label="Default select example">
                                                                        <option value="">Type</option>
                                                                    </Form.Select>
                                                                </Col>
                                                                <Col lg={2}>
                                                                    <div className="edit-delete-btn">
                                                                        <Button className="btn" variant="link" onClick={EditFieldHandleShow}>
                                                                            <img src={editIcon} alt="" />
                                                                        </Button>
                                                                        <Button className="btn" variant="link" onClick={DeleteHandleShow}>
                                                                            <img src={deleteIcon} alt="" />
                                                                        </Button>
                                                                    </div>
                                                                </Col>
                                                            </Form.Group>
                                                        </Col>
                                                        <Col lg={10}>
                                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                                                <Form.Label column sm={3}>
                                                                    Object Type Value<span className="require-star">*</span>
                                                                </Form.Label>
                                                                <Col sm={7}>
                                                                    <Form.Select aria-label="Default select example">
                                                                        <option value="">Type value</option>
                                                                    </Form.Select>
                                                                </Col>
                                                                <Col lg={2}>
                                                                    <div className="edit-delete-btn">
                                                                        <Button className="btn" variant="link" onClick={EditFieldHandleShow}>
                                                                            <img src={editIcon} alt="" />
                                                                        </Button>
                                                                        <Button className="btn" variant="link">
                                                                            <img src={deleteIcon} alt="" />
                                                                        </Button>
                                                                    </div>
                                                                </Col>
                                                            </Form.Group>
                                                        </Col>
                                                        <Col lg={10}>
                                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                                                <Form.Label column sm={3}>
                                                                    Created by<span className="require-star">*</span>
                                                                </Form.Label>
                                                                <Col sm={7}>
                                                                    <Form.Select aria-label="Default select example">
                                                                        <option value="">Name</option>
                                                                    </Form.Select>
                                                                </Col>
                                                                <Col lg={2}>
                                                                    <div className="edit-delete-btn">
                                                                        <Button className="btn" variant="link" onClick={EditFieldHandleShow}>
                                                                            <img src={editIcon} alt="" />
                                                                        </Button>
                                                                        <Button className="btn" variant="link">
                                                                            <img src={deleteIcon} alt="" />
                                                                        </Button>
                                                                    </div>
                                                                </Col>
                                                            </Form.Group>
                                                        </Col>
                                                        <Col lg={10}>
                                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                                                <Form.Label column sm={3}>
                                                                    Customers<span className="require-star">*</span>
                                                                </Form.Label>
                                                                <Col sm={7}>
                                                                    <Form.Select aria-label="Default select example">
                                                                        <option value="">customer name</option>
                                                                    </Form.Select>
                                                                </Col>
                                                                <Col lg={2}>
                                                                    <div className="edit-delete-btn">
                                                                        <Button className="btn" variant="link" onClick={EditFieldHandleShow}>
                                                                            <img src={editIcon} alt="" />
                                                                        </Button>
                                                                        <Button className="btn" variant="link">
                                                                            <img src={deleteIcon} alt="" />
                                                                        </Button>
                                                                    </div>
                                                                </Col>
                                                            </Form.Group>
                                                        </Col>
                                                        <Col lg={10}>
                                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                                                <Form.Label column sm={3}>
                                                                    Location<span className="require-star">*</span>
                                                                </Form.Label>
                                                                <Col sm={7}>
                                                                    <Form.Select aria-label="Default select example">
                                                                        <option value="">Location name</option>
                                                                    </Form.Select>
                                                                </Col>
                                                                <Col lg={2}>
                                                                    <div className="edit-delete-btn">
                                                                        <Button className="btn" variant="link" onClick={EditFieldHandleShow}>
                                                                            <img src={editIcon} alt="" />
                                                                        </Button>
                                                                        <Button className="btn" variant="link">
                                                                            <img src={deleteIcon} alt="" />
                                                                        </Button>
                                                                    </div>
                                                                </Col>
                                                            </Form.Group>
                                                        </Col>
                                                        <Col lg={10}>
                                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                                                <Form.Label column sm={3}>
                                                                    Zone<span className="require-star">*</span>
                                                                </Form.Label>
                                                                <Col sm={7}>
                                                                    <Form.Select aria-label="Default select example">
                                                                        <option value="">Zone name</option>
                                                                    </Form.Select>
                                                                </Col>
                                                                <Col lg={2}>
                                                                    <div className="edit-delete-btn">
                                                                        <Button className="btn" variant="link" onClick={EditFieldHandleShow}>
                                                                            <img src={editIcon} alt="" />
                                                                        </Button>
                                                                        <Button className="btn" variant="link">
                                                                            <img src={deleteIcon} alt="" />
                                                                        </Button>
                                                                    </div>
                                                                </Col>
                                                            </Form.Group>
                                                        </Col>
                                                    </Row>
                                                </Col>
                                            </Row>
                                        </Form>
                                    </div>
                                </Tab>
                                <Tab eventKey="objectTypes" title="Object Types">
                                    2
                                </Tab>
                                <Tab eventKey="PropertyTypes" title="Property Types">
                                    3
                                </Tab>
                                <Tab eventKey="PropertyTypeValues" title="Property Type Values">
                                    4
                                </Tab>
                            </Tabs>
                        </div>
                    </div>
                </Row>
            </Container >

            {/* Add New Field */}
            <Modal show={showAddField} onHide={AddFieldHandleClose} className="add-new-field">
                <Modal.Header closeButton>
                    <Modal.Title>Add New Field</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Row>
                            <Col lg={6}>
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Name<span className="require-star">*</span></Form.Label>
                                    <Form.Control type="text" placeholder="Field Name" />
                                </Form.Group>
                            </Col>
                            <Col lg={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Type <span className="require-star">*</span></Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option value="">Select Group</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col lg={7}>
                                <Form.Group className="mb-3 row">
                                    <Form.Label>Options <span className="require-star">*</span></Form.Label>
                                    <Form.Check
                                        className="col-lg-6"
                                        reverse
                                        label="Required"
                                        name="group1"
                                        type="checkbox" />
                                    <Form.Check
                                        className="col-lg-6"
                                        reverse
                                        label="Not Required"
                                        name="group1"
                                        type="checkbox" />
                                    <Form.Check
                                        className="col-lg-6"
                                        reverse
                                        label="Private"
                                        name="group1"
                                        type="checkbox" />
                                    <Form.Check
                                        className="col-lg-6"
                                        reverse
                                        label="Not Private"
                                        name="group1"
                                        type="checkbox" />
                                </Form.Group>
                            </Col>
                        </Row>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <div className="model-footer-left">
                        <Button className="btn-null" variant="" onClick={AddFieldHandleClose}>Cancel</Button>
                    </div>
                    <div className="model-footer-right">
                        <Button
                            className="btn-outline"
                            onClick={AddFieldHandleClose}
                            variant="">
                            Delete
                        </Button>
                        <Button
                            className="btn-fill"
                            variant=""
                            onClick={AddFieldHandleClose}>
                            Add
                        </Button>
                    </div>
                </Modal.Footer>
            </Modal>
            {/* ^^^^ Add New Field ^^^^ */}

            {/* Edit  Field Zone */}
            <Modal show={EditFieldShow} onHide={EditFieldHandleClose} className="add-new-field">
                <Modal.Header closeButton>
                    <Modal.Title>Edit Field Zone</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Row>
                            <Col lg={6}>
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Name<span className="require-star">*</span></Form.Label>
                                    <Form.Control type="text" placeholder="Field Name" />
                                </Form.Group>
                            </Col>
                            <Col lg={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Type <span className="require-star">*</span></Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option value="">Select Group</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col lg={7}>
                                <Form.Group className="mb-3 row">
                                    <Form.Label>Options <span className="require-star">*</span></Form.Label>
                                    <Form.Check
                                        className="col-lg-6"
                                        reverse
                                        label="Required"
                                        name="group1"
                                        type="checkbox" />
                                    <Form.Check
                                        className="col-lg-6"
                                        reverse
                                        label="Not Required"
                                        name="group1"
                                        type="checkbox" />
                                    <Form.Check
                                        className="col-lg-6"
                                        reverse
                                        label="Private"
                                        name="group1"
                                        type="checkbox" />
                                    <Form.Check
                                        className="col-lg-6"
                                        reverse
                                        label="Not Private"
                                        name="group1"
                                        type="checkbox" />
                                </Form.Group>
                            </Col>
                        </Row>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <div className="model-footer-left">
                        <Button className="btn-null" variant="" onClick={AddFieldHandleClose}>Cancel</Button>
                    </div>
                    <div className="model-footer-right">
                        <Button
                            className="btn-outline"
                            onClick={EditFieldHandleClose}
                            variant="">
                            Delete
                        </Button>
                        <Button
                            className="btn-fill"
                            variant=""
                            onClick={EditFieldHandleClose}>
                            Add
                        </Button>
                    </div>
                </Modal.Footer>
            </Modal>
            {/* ^^^^ Edit Field Zone ^^^^ */}


            {/* Delete Model */}
            <Modal show={DeleteShow} onHide={DeleteHandleClose} className="custom-fields-delete-model">
                <Modal.Header closeButton>
                    <Modal.Title>Delete Field <span>Zone</span>?</Modal.Title>
                </Modal.Header>
                <Modal.Body>Do you want to delete Field Zone?</Modal.Body>
                <Modal.Footer>
                <div className="model-footer-right">
                        <Button className="btn-null" onClick={DeleteHandleClose} variant="">No</Button>
                        <Button className="btn-fill-red" variant="" onClick={DeleteHandleClose}>Yes</Button>
                    </div>
                </Modal.Footer>
            </Modal>
            {/* ^^^ Delete Model ^^^ */}

            <ToastContainer />
        </div >
    );
};

export default CustomFields;
