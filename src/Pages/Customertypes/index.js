import React, { useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Dropdown,
} from "react-bootstrap";

import FloatingLabel from "react-bootstrap/FloatingLabel";

import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { MdOutlineAdd } from "react-icons/md";
import addIconColor from "../../assets/images/add-iconColor.svg";

import Header from "../../Components/Header";

import "../../Css/Customertypes.css";

function Customertypes(props) {
  const { show, handleClose, handleShow } = props;

  const [showFilterModal, setshowFilterModal] = useState(false);
  const handleFilterModalClose = () => setshowFilterModal(false);

  const [modalIsOpen, setModalIsOpen] = useState(false);

  const [showDeleteModal, deleteModaSetShow] = useState(false);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);

  const editCustomerOpen = () => {
    setModalIsOpen(true);
    console.log(1);
  };
  const editCustomerOpenClose = () => {
    setModalIsOpen(false);
  };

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
                  <Modal.Title>Add New Customer Type</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Customer Type Name
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control type="name" placeholder="Name Here" />
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Label>
                          Description <span className="require-star">*</span>
                        </Form.Label>
                        <FloatingLabel controlId="floatingTextarea2">
                          <Form.Control
                            as="textarea"
                            placeholder="Short Description Here (50 words)"
                            style={{ height: "150px" }}
                          />
                        </FloatingLabel>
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
                    <Button
                      variant=""
                      className="btn btn-fill"
                      // onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Customer
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-opacity"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Customer Type
                    </Button>
                  </div>
                </div>
                <div className="dashboard-table customers-type-list-table">
                  <Modal
                    className="new-wastemgmt-model"
                    show={modalIsOpen}
                    onHide={editCustomerOpenClose}
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>Edit Customer Type</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                      <Form>
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Customers Name
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Control
                                type="name"
                                placeholder="Name Here"
                              />
                            </Form.Group>
                          </Col>
                          <Col lg={12}>
                            <Form.Label>
                              Description{" "}
                              <span className="require-star">*</span>
                            </Form.Label>
                            <FloatingLabel controlId="floatingTextarea2">
                              <Form.Control
                                className="mb-3"
                                as="textarea"
                                placeholder="Short Description Here (50 words)"
                                style={{ height: "150px" }}
                              />
                            </FloatingLabel>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Created by</Form.Label>
                              <Form.Control
                                className="custom-input"
                                type="name"
                                placeholder="Admin 23-08-2022"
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
                          onClick={editCustomerOpenClose}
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
                          onClick={editCustomerOpenClose}
                        >
                          Save
                        </Button>
                      </div>
                    </Modal.Footer>
                  </Modal>

                  <Table>
                    <thead>
                      <tr>
                        <th>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </th>
                        <th>CUSTOMER TYPE Name</th>
                        <th>DESCRIPTION</th>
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
                        <td>Sub Contractor</td>
                        <td>Please add here your description of the type </td>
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
                                onClick={editCustomerOpen}
                              >
                                Edit
                              </Dropdown.Item>
                              <Dropdown.Item
                                href="#"
                                onClick={deleteModalhandleShow}
                              >
                                Delete
                              </Dropdown.Item>
                              <Modal
                                className="delete-location"
                                show={showDeleteModal}
                                onHide={deleteModalHandleClose}
                              >
                                <Modal.Header closeButton>
                                  <Modal.Title>
                                    Delete Customer Type
                                  </Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                  Are you sure you want to delete this Location?
                                </Modal.Body>
                                <Modal.Footer>
                                  <Button
                                    variant=""
                                    className="btn-null"
                                    onClick={deleteModalHandleClose}
                                  >
                                    Cancel
                                  </Button>

                                  <Button
                                    variant=""
                                    className="delete"
                                    onClick={deleteModalHandleClose}
                                  >
                                    Delete
                                  </Button>
                                </Modal.Footer>
                              </Modal>
                            </Dropdown.Menu>
                          </Dropdown>
                        </td>
                      </tr>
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

export default Customertypes;
