import React from "react";

import {
  Col,
  Row,
  Form,
  Container,
  Stack,
  Button,
  Nav,
  Navbar,
  NavLink,
  Modal,
} from "react-bootstrap";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";

import Header from "../Header";
import "../../Css/HomeScreen.css";

const Homescreen = (props) => {
  const { show, handleClose, handleShow } = props;
  return (
    <>
      <Col md={8} className="p-0">
        <div className="dashboard-view">
          <Container fluid>
            <Row>
              <Col lg={12}>
                <Header />
              </Col>
              <Col lg={12}>
                <Button variant="primary" onClick={handleShow}>
                  Launch demo modal
                </Button>
                <Modal
                  className="new-wastemgmt-model"
                  show={show}
                  onHide={handleClose}
                >
                  <Modal.Header closeButton>
                    <Modal.Title>New Location</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <Form>
                      <Row>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Name <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Control type="name" placeholder="" />
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Address <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Control type="name" placeholder="" />
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Description{" "}
                              <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <FloatingLabel controlId="floatingTextarea2">
                              <Form.Control
                                as="textarea"
                                placeholder="Leave a comment here"
                                style={{ height: "150px" }}
                              />
                            </FloatingLabel>
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Label>
                            Type <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Col>
                        <Col lg={6}>
                          <Form.Label>
                            Geofence radius{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>500 meterss</option>
                            <option>600 meters</option>
                            <option>700 meters</option>
                          </Form.Select>
                          <Form.Text className="text-muted">
                            <Nav.Link>Manual set Radius</Nav.Link>
                          </Form.Text>
                        </Col>
                        <Col lg={6}>
                          <p className="model-text-details">
                            The geofence radius is used to determine the
                            location entries that are associated to this place.
                          </p>
                        </Col>
                        <Col lg={12}>map</Col>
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
              <Col lg={4}>
                <div className="zone-list-wrp">
                  <Form.Group className="search-box" controlId="">
                    <BiSearch />
                    <Form.Control type="search" placeholder="Search" />
                  </Form.Group>
                  <Button className="zone-btn"> Add Zone +</Button>
                  <ul className="zone-list-data">
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                  </ul>
                </div>
              </Col>
              <Col lg={8}>
                <div className="zone-map">
                  <div className="zone-map-top">
                    <Button type="button" className="view-zones-btn btn">
                      Zones A
                    </Button>
                    <Button type="button" className="view-control-btn btn">
                      Edit
                    </Button>
                    <Button type="button" className="view-control-btn btn">
                      Delete
                    </Button>
                  </div>
                  <div>map</div>
                </div>
              </Col>
            </Row>
            <Row className="mt-3">
              <Col lg={12}>
                <Button variant="primary" onClick={handleShow}>
                  Launch demo modal
                </Button>
                <Modal
                  className="new-wastemgmt-model"
                  show={show}
                  onHide={handleClose}
                >
                  <Modal.Header closeButton>
                    <Modal.Title>New Location</Modal.Title>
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
                            <Form.Control type="name" placeholder="" />
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Type <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Select>
                              <option>Default select</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Name <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Control type="name" placeholder="" />
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Address <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Control type="name" placeholder="" />
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Mobile <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Control type="name" placeholder="" />
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>Email </Form.Label>
                            <Form.Control type="name" placeholder="" />
                          </Form.Group>
                        </Col>
                        <p className="model-fields-title">
                          Location information
                        </p>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Citey <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Select>
                              <option>Default select</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Zone <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Select>
                              <option>Default select</option>
                            </Form.Select>
                            <Form.Text className="text-muted mx-1 d-block">
                              <MdOutlineAdd /> Add Zone Manually
                            </Form.Text>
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
          </Container>
        </div>
      </Col>
    </>
  );
};

export default Homescreen;
