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
} from "react-bootstrap";

import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { MdOutlineAdd } from "react-icons/md";
import Header from "../../Components/Header";

import "../../Css/Drivers.css";

function Drivers(props) {
  const { show, handleClose, handleShow } = props;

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
                            Description <span className="require-star">*</span>{" "}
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
                          <option>500 meters</option>
                          <option>600 meters</option>
                          <option>700 meters</option>
                        </Form.Select>
                        <Form.Text className="text-muted">
                          <Nav.Link>Manual set Radius</Nav.Link>
                        </Form.Text>
                      </Col>
                      <Col lg={6}>
                        <p className="model-text-details">
                          The geofence radius is used to determine the location
                          entries that are associated to this place.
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
                  </div>
                  <div className="table-top-right">
                    <Button variant="" className="btn btn-opacity">
                      <HiFilter /> Filter
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <MdOutlineAdd /> Add Driver
                    </Button>
                  </div>
                </div>
                <div className="dashboard-table driver-list-table">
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
                        <th>Driver Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Assigned Vehicle</th>
                        <th>Work Status</th>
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
                          <p className="driver-name">Scot Travis</p>
                        </td>
                        <td>name@email.com</td>
                        <td>+30 65986549865</td>
                        <td>
                          <p className="assigned-vehicle">A7-DHHDS</p>
                        </td>
                        <td>
                          <span className="work-status-badge"> off Work</span>
                        </td>
                        <td>
                          <Form.Select aria-label="Default select example">
                            <option value="1">Action</option>
                          </Form.Select>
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
                          <p className="driver-name">Scot Travis</p>
                        </td>
                        <td>name@email.com</td>
                        <td>+30 65986549865</td>
                        <td>
                          <p className="assigned-vehicle">A7-DHHDS</p>
                        </td>
                        <td>
                          <span className="work-status-badge"> off Work</span>
                        </td>
                        <td>
                          <Form.Select aria-label="Default select example">
                            <option value="1">Action</option>
                          </Form.Select>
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
                          <p className="driver-name">Scot Travis</p>
                        </td>
                        <td>name@email.com</td>
                        <td>+30 65986549865</td>
                        <td>
                          <p className="assigned-vehicle">A7-DHHDS</p>
                        </td>
                        <td>
                          <span className="work-status-badge"> off Work</span>
                        </td>
                        <td>
                          <Form.Select aria-label="Default select example">
                            <option value="1">Action</option>
                          </Form.Select>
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

export default Drivers;
