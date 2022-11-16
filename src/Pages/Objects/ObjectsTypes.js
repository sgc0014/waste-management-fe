import React, { useEffect, useMemo } from "react";
import {
    Col,
    Row,
    Form,
    Container,
    Button,
    Nav,
    Modal,
    Table,
    Badge,
    Dropdown,
    FloatingLabel,
} from "react-bootstrap";

import Header from "../../Components/Header";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import addIconColor from "../../assets/images/add-iconColor.svg";
import closeIcon from "../../assets/images/close.svg";
import { HiFilter } from "react-icons/hi";
import "../../Css/Objects.css";
import { useState } from "react";
import { getAllObjects } from "../../Redux/Action/objectAction.js";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

let PageSize = 10;
function ObjectsTypes(props) {
    const dispatch = useDispatch();
    const browserLocation = useLocation();
    const { allObject } = useSelector((state) => state.objectReducer);
    const { show, handleClose, handleShow } = props;

    const [showDeleteModal, deleteModelSetShow] = useState(false);
    const [objectViewShow, objectViewSetShow] = useState(false);
    const [objectEditShow, objectEditSetShow] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const deleteModelHandleClose = () => deleteModelSetShow(false);
    const deleteModelHandleShow = () => deleteModelSetShow(true);
    const objectViewHandleClose = () => objectViewSetShow(false);
    const objectViewHandleShow = () => objectViewSetShow(true);
    const objectEditHandleClose = () => objectEditSetShow(false);
    const objectEditHandleShow = () => objectEditSetShow(true);

    useEffect(() => {
        dispatch(getAllObjects());
    }, [browserLocation]);

    const currentTableData = useMemo(() => {
        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        return allObject?.results?.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, allObject?.results]);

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
                                    <Modal.Title>Add New Object Type</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    <Form>
                                        <Row>
                                            <Col lg={6}>
                                                <Form.Group className="mb-4" controlId="">
                                                    <Form.Label>
                                                        Object Type Name<span className="require-star">*</span>{" "}
                                                    </Form.Label>
                                                    <Form.Control type="name" placeholder="Name Here" />
                                                </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                                <Form.Group className="mb-3" controlId="">
                                                    <Form.Label>Description </Form.Label>
                                                    <FloatingLabel controlId="floatingTextarea2">
                                                        <Form.Control
                                                            as="textarea"
                                                            placeholder="Short Dercription Here (50 words)"
                                                            style={{ height: "150px" }}
                                                        />
                                                    </FloatingLabel>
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
                                            onClick={handleClose}
                                        >
                                            Save Place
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
                                        <Form.Group className="search-box" controlId="">
                                            <BiSearch />
                                            <Form.Control type="search" placeholder="Search" />
                                        </Form.Group>
                                        <Button variant="" className="btn btn-filter btn">
                                            <HiFilter /> Filter
                                        </Button>
                                    </div>
                                    <div className="table-top-right">
                                        <Button
                                            variant=""
                                            className="btn btn-opacity"
                                            onClick={handleShow}
                                        >
                                            <img src={addIconColor} alt="" /> Add Object
                                        </Button>
                                        <Button
                                            variant=""
                                            className="btn btn-fill"
                                            onClick={handleShow}
                                        >
                                            <img src={addIconColor} alt="" /> Add Object Type
                                        </Button>
                                    </div>
                                </div>
                                <div className="dashboard-table object-type-table">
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
                                                <th>Object types</th>
                                                <th>DESCRIPTION</th>
                                                <th>CREATED BY</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentTableData?.map((data, index) => {
                                                return (
                                                    <>
                                                        <tr>
                                                            <td>
                                                                <Form.Check
                                                                    className="table-check-box"
                                                                    aria-label="option 1"
                                                                />
                                                            </td>
                                                            <td>
                                                                <p className="name-key">Property 1</p>
                                                            </td>
                                                            <td>Please add here your description of the type</td>
                                                            <td>Supervisor</td>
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
                                                                            onClick={objectViewHandleShow}
                                                                        >
                                                                            View
                                                                        </Dropdown.Item>
                                                                        <Modal
                                                                            className="new-wastemgmt-model view-object-model"
                                                                            show={objectViewShow}
                                                                            onHide={objectViewHandleClose}
                                                                        >
                                                                            <Modal.Header closeButton>
                                                                                <Modal.Title>View Object</Modal.Title>
                                                                            </Modal.Header>
                                                                            <Modal.Body>
                                                                                <Form>
                                                                                    <Row>
                                                                                        <Col lg={6}>
                                                                                            <Form.Group className="mb-4" controlId="">
                                                                                                <Form.Label>
                                                                                                    Object Type Name<span className="require-star">*</span>{" "}
                                                                                                </Form.Label>
                                                                                                <Form.Control type="name" placeholder="Name Here" />
                                              
                                                                                            </Form.Group>
                                                                                        </Col>
                                                                                        <Col lg={12}>
                                                                                            <Form.Group className="mb-3" controlId="">
                                                                                                <Form.Label>Description </Form.Label>
                                                                                                <FloatingLabel controlId="floatingTextarea2">
                                                                                                    <Form.Control
                                                                                                        as="textarea"
                                                                                                        placeholder="Short Dercription Here (50 words)"
                                                                                                        style={{ height: "150px" }}
                                                                                                    />
                                                                                                </FloatingLabel>
                                                                                            </Form.Group>
                                                                                        </Col>
                                                                                        <Row>
                                                                                            <Col lg={6}>
                                                                                                <Form.Group
                                                                                                    className="mb-3"
                                                                                                    controlId=""
                                                                                                >
                                                                                                    <Form.Label>
                                                                                                        Created by
                                                                                                    </Form.Label>
                                                                                                    <Form.Control
                                                                                                        className="custom-input"
                                                                                                        type="name"
                                                                                                        placeholder="Admin      23-08-2022"
                                                                                                    />
                                                                                                </Form.Group>
                                                                                            </Col>
                                                                                        </Row>
                                                                                    </Row>
                                                                                </Form>
                                                                            </Modal.Body>
                                                                            <Modal.Footer>
                                                                                <div className="model-footer-left">
                                                                                    <Button
                                                                                        className="btn-null"
                                                                                        variant=""
                                                                                        onClick={objectViewHandleClose}
                                                                                    >
                                                                                        Cancel
                                                                                    </Button>
                                                                                </div>
                                                                                <div className="model-footer-right">
                                                                                    <Button
                                                                                        className="btn-outline"
                                                                                        variant=""
                                                                                    >
                                                                                        Delete
                                                                                    </Button>
                                                                                    <Button
                                                                                        className="btn-fill"
                                                                                        variant=""
                                                                                        onClick={objectViewHandleClose}
                                                                                    >
                                                                                        Edit
                                                                                    </Button>
                                                                                </div>
                                                                            </Modal.Footer>
                                                                        </Modal>
                                                                        <Dropdown.Item
                                                                            href="#"
                                                                            onClick={objectEditHandleShow}
                                                                        >
                                                                            Edit
                                                                        </Dropdown.Item>
                                                                        <Modal
                                                                            className="new-wastemgmt-model view-object-model"
                                                                            show={objectEditShow}
                                                                            onHide={objectEditHandleClose}
                                                                        >
                                                                            <Modal.Header closeButton>
                                                                                <Modal.Title>Edit Object Type</Modal.Title>
                                                                            </Modal.Header>
                                                                            <Modal.Body>
                                                                                <Form>
                                                                                    <Row>
                                                                                        <Col lg={6}>
                                                                                            <Form.Group className="mb-4" controlId="">
                                                                                                <Form.Label>
                                                                                                    Object Type Name<span className="require-star">*</span>{" "}
                                                                                                </Form.Label>
                                                                                                <Form.Control type="name" placeholder="Name Here" />
                                                                                            </Form.Group>
                                                                                        </Col>
                                                                                        <Col lg={12}>
                                                                                            <Form.Group className="mb-3" controlId="">
                                                                                                <Form.Label>Description </Form.Label>
                                                                                                <FloatingLabel controlId="floatingTextarea2">
                                                                                                    <Form.Control
                                                                                                        as="textarea"
                                                                                                        placeholder="Short Dercription Here (50 words)"
                                                                                                        style={{ height: "150px" }}
                                                                                                    />
                                                                                                </FloatingLabel>
                                                                                            </Form.Group>
                                                                                        </Col>
                                                                                        <Row>
                                                                                            <Col lg={6}>
                                                                                                <Form.Group
                                                                                                    className="mb-3"
                                                                                                    controlId=""
                                                                                                >
                                                                                                    <Form.Label>
                                                                                                        Created by
                                                                                                    </Form.Label>
                                                                                                    <Form.Control
                                                                                                        className="custom-input"
                                                                                                        type="name"
                                                                                                        placeholder="Admin      23-08-2022"
                                                                                                    />
                                                                                                </Form.Group>
                                                                                            </Col>
                                                                                        </Row>
                                                                                    </Row>
                                                                                </Form>
                                                                            </Modal.Body>
                                                                            <Modal.Footer>
                                                                                <div className="model-footer-left">
                                                                                    <Button
                                                                                        className="btn-null"
                                                                                        variant=""
                                                                                        onClick={objectEditHandleClose}
                                                                                    >
                                                                                        Cancel
                                                                                    </Button>
                                                                                </div>
                                                                                <div className="model-footer-right">
                                                                                    <Button
                                                                                        className="btn-outline"
                                                                                        variant=""
                                                                                    >
                                                                                        Delete
                                                                                    </Button>
                                                                                    <Button
                                                                                        className="btn-fill"
                                                                                        variant=""
                                                                                        onClick={objectEditHandleClose}
                                                                                    >
                                                                                        Edit
                                                                                    </Button>
                                                                                </div>
                                                                            </Modal.Footer>
                                                                        </Modal>
                                                                        <Dropdown.Item
                                                                            href="#"
                                                                            onClick={deleteModelHandleShow}
                                                                        >
                                                                            Delete
                                                                        </Dropdown.Item>
                                                                        <Modal
                                                                            className="delete-location"
                                                                            show={showDeleteModal}
                                                                            onHide={deleteModelHandleClose}
                                                                        >
                                                                            <Modal.Header closeButton>
                                                                                <Modal.Title>
                                                                                    Delete Customer Type
                                                                                </Modal.Title>
                                                                            </Modal.Header>
                                                                            <Modal.Body>
                                                                                Are you sure you want to delete this
                                                                                Location?
                                                                            </Modal.Body>
                                                                            <Modal.Footer>
                                                                                <Button
                                                                                    variant=""
                                                                                    className="btn-null"
                                                                                    onClick={deleteModelHandleClose}
                                                                                >
                                                                                    Cancel
                                                                                </Button>

                                                                                <Button
                                                                                    variant=""
                                                                                    className="delete"
                                                                                    onClick={deleteModelHandleClose}
                                                                                >
                                                                                    Delete
                                                                                </Button>
                                                                            </Modal.Footer>
                                                                        </Modal>
                                                                    </Dropdown.Menu>
                                                                </Dropdown>
                                                            </td>
                                                        </tr>
                                                    </>
                                                );
                                            })}
                                        </tbody>
                                    </Table>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    );
}

export default ObjectsTypes;
