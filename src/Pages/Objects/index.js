import React from "react";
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
} from "react-bootstrap";

import Header from "../../Components/Header";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import addIconColor from "../../assets/images/add-iconColor.svg";
import { HiFilter } from "react-icons/hi";
import "../../Css/Objects.css";
import { useState } from "react";

function Objects(props) {
  const { show, handleClose, handleShow } = props;

  
  const [showDeleteModal,  deleteModaSetShow] = useState(false);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);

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
                  <Modal.Title>Add New Object</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Object Name<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Object Type
                          </Form.Label>
                          <Form.Select className="custom-select">
                            <option>Search Object Type</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <p class="model-fields-title">select object type first to show property type selection accoridinly</p>
                      <Col lg={12}>
                        <Form.Group className="mb-4" controlId="">
                          <Form.Label>Property Type 1 </Form.Label>
                          <div className="two-field-model">
                            <Form.Control type="name" placeholder="Select Type" />
                            <Form.Control className="custom-input" type="name" placeholder="Type Value" />
                          </div>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-4" controlId="">
                          <Form.Label>Property Type 2 </Form.Label>
                          <div className="two-field-model">
                            <Form.Control type="name" placeholder="Select Type" />
                            <Form.Control className="custom-input" type="name" placeholder="Type Value" />
                          </div>
                        </Form.Group>
                      </Col>
                      <p class="model-fields-title">CUSTODY</p>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link to Vehicle<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Assign to Customer<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Assign to Customer</Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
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
                    <Form.Group
                      className="search-box"
                      controlId=""
                    >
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
                      <img src={addIconColor} alt="" /> Add Customer Type
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Customer
                    </Button>
                  </div>
                </div>
                <div className="dashboard-table vehicles-list-table">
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
                        <th>Name</th>
                        <th>OBJECT TYPE</th>
                        <th>Serial Number</th>
                        <th>Serial Number</th>
                        <th>status</th>
                        <th>CREATED BY</th>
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
                        <td>
                          <p className="name-key">Object 1</p>
                        </td>
                        <td>Bin</td>
                        <td>
                          000.000.000
                        </td>
                        <td>
                          <span class="table-badge">Vehicle 1</span>
                        </td>
                        <td>
                          <span className="work-status-badge work-off">Out of Service</span>
                        </td>
                        <td>Supervisor</td>
                        <td>
                          <Dropdown className="action-dropdown">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                              Action
                            </Dropdown.Toggle>
                            <Dropdown.Menu >
                              <Dropdown.Item href="#">View</Dropdown.Item>
                              <Dropdown.Item href="#" >Edit</Dropdown.Item>
                              <Dropdown.Item href="#" onClick={deleteModalhandleShow}>Delete</Dropdown.Item>
                              <Modal
                                className="delete-location"
                                show={showDeleteModal}
                                onHide={deleteModalHandleClose}
                              >
                                <Modal.Header closeButton>
                                  <Modal.Title>Delete Customer Type</Modal.Title>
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

                                  <Button variant="" className="delete" onClick={deleteModalHandleClose}>
                                    Delete
                                  </Button>
                                </Modal.Footer>
                              </Modal>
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
                        <td>
                          <p className="name-key">Object 1</p>
                        </td>
                        <td>Bin</td>
                        <td>
                          000.000.000
                        </td>
                        <td>
                          <span class="table-badge">Vehicle 1</span>
                        </td>
                        <td>
                          <span className="work-status-badge work-on">In Servoce</span>
                        </td>
                        <td>Supervisor</td>
                        <td>
                          <Dropdown className="action-dropdown">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                              Action
                            </Dropdown.Toggle>
                            <Dropdown.Menu >
                              <Dropdown.Item href="#">View</Dropdown.Item>
                              <Dropdown.Item href="#" >Edit</Dropdown.Item>
                              <Dropdown.Item href="#">Delete</Dropdown.Item>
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

export default Objects;
