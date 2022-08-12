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
  Pagination,
} from "react-bootstrap";
import LocationMap from "../../Components/Map/LocationMap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";

import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { MdOutlineAdd } from "react-icons/md";
import { HiFilter } from "react-icons/hi";
import addIcon from "../../assets/images/add-icon.svg";
import addIconColor from "../../assets/images/add-iconColor.svg";
import "../../Css/LocationTable.css";
import "../../map.ts";

function Location(props) {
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

                      <Col lg={12}>
                        {/* Embedde Map Added */}
                        <LocationMap />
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
                    <Button variant="" className="btn btn-filter ms-2">
                      <HiFilter /> Filter
                    </Button>
                  </div>
                  <div className="table-top-right">
                    <Button
                      variant=""
                      className="btn btn-opacity"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Group Type
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-opacity"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Type
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <img src={addIcon} alt="" /> Add Location
                    </Button>
                  </div>
                </div>
                <div className="dashboard-table">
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
                        <th>location Name</th>
                        <th>TYPE</th>
                        <th>ADDRESS</th>
                        <th>customer(s)</th>
                        <th>DESCRIPTION (OPTIONAL)</th>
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
                        <td>Location 1</td>
                        <td>
                          Depot
                        </td>
                        <td>
                          Adress name 23
                          Suburb City
                        </td>
                        <td>
                          <span className="customer-list">Customer 1</span>
                        </td>
                        <td>
                          <p>Please add here your description of the place </p>
                        </td>
                        <td>
                          Supervisor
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
                        <td>Location 1</td>
                        <td>
                          Depot
                        </td>
                        <td>
                          Adress name 23
                          Suburb City
                        </td>
                        <td>
                          <span className="customer-list">Customer 1</span>
                        </td>
                        <td>
                          <p>Please add here your description of the place </p>
                        </td>
                        <td>
                          Supervisor
                        </td>
                        <td>
                          <Form.Select aria-label="Default select example">
                            <option value="1">Action</option>
                          </Form.Select>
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
                  <p>Created by <a href="">Projaix</a> </p>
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
      </div>
    </>
  );
}

export default Location;
