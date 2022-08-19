import React from "react";
import { Col, Row, Form, Container, Button, Table, Nav, Dropdown, Pagination, Modal } from "react-bootstrap";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import addIconColor from "../../assets/images/add-iconColor.svg";
import Header from "../../Components/Header";
import "../../Css/ZoneTypes.css"
import { DataTable } from "../../Components";

const Zones = (props) => {
  const { show, handleClose, handleShow } = props;
  console.log("Places");
  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
          <Col lg={12}>
            <div className="dashboard-table-box">
              <div className="table-top">
                <div className="table-top-left">
                  <Form.Group className="search-box" controlId="formBasicEmail">
                    <BiSearch />
                    <Form.Control type="search" placeholder="Search" />
                  </Form.Group>
                </div>
                <div className="table-top-right">

                  <Nav.Link>
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Zone Type
                    </Button>
                    <Modal
                      className="new-wastemgmt-model"
                      show={show}
                      onHide={handleClose}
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
                                  Zone Type Name <span className="require-star">*</span>{" "}
                                </Form.Label>
                                <Form.Control type="name" placeholder="Name Here" />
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
                            Save
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>

                  </Nav.Link>
                </div>
              </div>

              <div className="dashboard-table zone-table">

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
                      <td>Zone A</td>
                      <td>
                        A description of the area can go here and of the trucks
                        that work there…
                      </td>
                      <td>22 July 2021</td>
                      <td>
                        <Dropdown className="action-dropdown">
                          <Dropdown.Toggle variant="" id="dropdown-basic">
                            Action
                          </Dropdown.Toggle>
                          <Dropdown.Menu >
                            <Dropdown.Item href="#">View</Dropdown.Item>
                            <Dropdown.Item href="#" onClick={handleShow}>Edit</Dropdown.Item>
                            <Modal
                              className="new-wastemgmt-model"
                              show={show}
                              onHide={handleClose}
                            >
                              <Modal.Header closeButton>
                                <Modal.Title>Edit Zone Group</Modal.Title>
                              </Modal.Header>
                              <Modal.Body>
                                <Form>
                                  <Row>
                                    <Col lg={6}>
                                      <Form.Group className="zone-type-name" controlId="">
                                        <Form.Label>
                                          Zone Type Name <span className="require-star">*</span>{" "}
                                        </Form.Label>
                                        <Form.Control type="name" placeholder="Name Here" />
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
                                          />
                                        </FloatingLabel>
                                      </Form.Group>
                                    </Col>
                                    <Col lg={6}>
                                      <Form.Group className="mb-3 zone-type-created" controlId="" >
                                        <Form.Label>Created by</Form.Label>
                                        <Form.Control type="text" placeholder="Admin 24-08-2022" />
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
                                    Save
                                  </Button>
                                </div>
                              </Modal.Footer>
                            </Modal>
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
                      <td>Zone A</td>
                      <td>
                        A description of the area can go here and of the trucks
                        that work there…
                      </td>
                      <td>22 July 2021</td>
                      <td>
                        <Dropdown className="action-dropdown">
                          <Dropdown.Toggle variant="" id="dropdown-basic">
                            Action
                          </Dropdown.Toggle>
                          <Dropdown.Menu >
                            <Dropdown.Item href="#">View</Dropdown.Item>
                            <Dropdown.Item href="#">Edit</Dropdown.Item>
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
          </Col>
        </Row>
        <Row className="mt-3">{/* <DataTable /> */}</Row>
      </Container>
    </div>
  );
};

export default Zones;
