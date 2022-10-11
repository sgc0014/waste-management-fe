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
  Badge,
  Dropdown,
} from "react-bootstrap";

import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { MdOutlineAdd } from "react-icons/md";
import Header from "../../Components/Header";
import { Multiselect } from "multiselect-react-dropdown";
import addLocation from "../../assets/images/add_location.svg";
import closeIcon from "../../assets/images/close.svg";


import "../../Css/Drivers.css";

function Drivers(props) {
  const { show, handleClose, handleShow } = props;

  const [showFilterModal, setshowFilterModal] = useState(false);
  const handleFilterModalClose = () => setshowFilterModal(false);

  const [addDriverShow, addDriverSetShow] = useState(false);

  const addDriverHandleClose = () => addDriverSetShow(false);
  const addDriverHandleShow = () => addDriverSetShow(true);


  const [showDeleteModal, deleteModaSetShow] = useState(false);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);

  const [editDriverShow, editDriverSetShow] = useState(false);

  const editDriverHandleClose = () => editDriverSetShow(false);
  const editDriverHandleShow = () => editDriverSetShow(true);



  const [viewDriverShow, viewDriverSetShow] = useState(false);

  const viewDriverHandleClose = () => viewDriverSetShow(false);
  const viewDriverHandleShow = () => viewDriverSetShow(true);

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
                      <Form.Control type="search" placeholder="Search Location Types" />
                    </Form.Group>
                    <Button variant="" className="btn btn-filter" onClick={() => setshowFilterModal(true)}>
                      <HiFilter /> Filter
                    </Button>

                    <Modal show={showFilterModal}
                      className="new-wastemgmt-model filter"
                      onHide={handleFilterModalClose}>
                      <Modal.Header closeButton>
                        <Modal.Title>Filter Options</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>

                            <Col lg={12}>
                              <Form.Group className=" " controlId="">
                                <Form.Label>
                                  Location Type
                                </Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option>Select Type</option>
                                  <option value="1">One</option>
                                  <option value="2">Two</option>
                                  <option value="3">Three</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>

                            <Col lg={12} className="my-3">
                              <Form.Label>
                                Created By
                              </Form.Label>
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

                    <Button variant="" className="btn btn-fill" onClick={addDriverHandleShow}>
                      <MdOutlineAdd /> Add Driver
                    </Button>

                    <Modal
                      className="new-wastemgmt-model"
                      show={addDriverShow}
                      onHide={addDriverHandleClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Add New Driver</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  First Name
                                </Form.Label>
                                <Form.Control type="name" placeholder="First Name Here" />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Last Name
                                </Form.Label>
                                <Form.Control type="name" placeholder="Last Name Here" />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Email
                                </Form.Label>
                                <Form.Control type="name" placeholder="Email  Here" />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Phone
                                </Form.Label>
                                <Form.Control type="name" placeholder="Phone Here" />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>Work Status</Form.Label>
                                <Form.Select>
                                  <option selected>Select Work Status</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>
                            <Row>
                              <Col lg={6}>
                                <Form.Group className="" controlId="">
                                  <Form.Label>
                                    Assign Vehicle(s)
                                  </Form.Label>
                                  <div className="custom-search">
                                    <Multiselect />
                                    <button className="add-location-btn"><img src={addLocation} /></button>
                                  </div>
                                </Form.Group>
                              </Col>
                              <Col lg={6}>
                                <Form.Group className="mb-3 zone-type-created" controlId="">
                                  <Form.Label>Grouped Vehicles</Form.Label>
                                  <div className="grouped-locations-box">



                                  </div>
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
                            onClick={addDriverHandleClose}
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
                            onClick={addDriverHandleClose}
                          >
                            Create
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>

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
                        <th>Work Status</th>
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
                          <p className="driver-name">Scot Travis</p>
                        </td>
                        <td>name@email.com</td>
                        <td>+30 65986549865</td>

                        <td>
                          <span className="work-status-badge work-off"> off Work</span>
                        </td>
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
                              <Dropdown.Item href="#" onClick={viewDriverHandleShow}>View</Dropdown.Item>

                              <Modal
                                className="new-wastemgmt-model model-outline"
                                show={viewDriverShow}
                                onHide={viewDriverHandleClose}
                              >
                                <Modal.Header closeButton>
                                  <Modal.Title>Driver Details</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                  <Form>
                                    <Row>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            First Name
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="First Name Here" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Last Name
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="Last Name Here" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Email
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="Email  Here" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Phone
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="Phone Here" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>Work Status</Form.Label>
                                          <Form.Select>
                                            <option selected>Select Work Status</option>
                                          </Form.Select>
                                        </Form.Group>
                                      </Col>

                                      <Col lg={12}>
                                        <Form.Group className="" controlId="">
                                          <Form.Label>
                                            Assign Vehicle(s)
                                          </Form.Label>
                                          <div className="grouped-locations-box">
                                            <div className="grouped-locations-list">
                                              <h3>Location  1</h3>
                                              <div className="grouped-address-cite">
                                                <span>Adress name 23</span>
                                                <p>Suburb City</p>
                                              </div>
                                              <a href="#" className="location-list-close-icon">
                                                <img src={closeIcon} alt="" />
                                              </a>
                                            </div>
                                            <div className="grouped-locations-list">
                                              <h3>Location  1</h3>
                                              <div className="grouped-address-cite">
                                                <span>Adress name 23</span>
                                                <p>Suburb City</p>
                                              </div>
                                              <a href="#" className="location-list-close-icon">
                                                <img src={closeIcon} alt="" />
                                              </a>
                                            </div>
                                            <div className="grouped-locations-list">
                                              <h3>Location  1</h3>
                                              <div className="grouped-address-cite">
                                                <span>Adress name 23</span>
                                                <p>Suburb City</p>
                                              </div>
                                              <a href="#" className="location-list-close-icon">
                                                <img src={closeIcon} alt="" />
                                              </a>
                                            </div>
                                          </div>
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mt-3" controlId="">
                                          <Form.Label>
                                            Created by
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="" />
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
                                      onClick={viewDriverHandleClose}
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
                                      onClick={viewDriverHandleClose}
                                    >
                                      Edit
                                    </Button>
                                  </div>
                                </Modal.Footer>
                              </Modal>


                              <Dropdown.Item
                                onClick={editDriverHandleShow}
                                href="#">
                                Edit </Dropdown.Item>

                              <Modal
                                className="new-wastemgmt-model"
                                show={editDriverShow}
                                onHide={editDriverHandleClose}

                              >
                                <Modal.Header closeButton>
                                  <Modal.Title>Edit Driver</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                  <Form>
                                    <Row>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            First Name
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="First Name Here" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Last Name
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="Last Name Here" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Email
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="Email  Here" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Phone
                                          </Form.Label>
                                          <Form.Control type="name" placeholder="Phone Here" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>Work Status</Form.Label>
                                          <Form.Select>
                                            <option selected>Select Work Status</option>
                                          </Form.Select>
                                        </Form.Group>
                                      </Col>
                                      <Row>
                                        <Col lg={6}>
                                          <Form.Group className="" controlId="">
                                            <Form.Label>
                                              Assign Vehicle(s)
                                            </Form.Label>
                                            <div className="custom-search">
                                              <Multiselect />
                                              <button className="add-location-btn"><img src={addLocation} /></button>
                                            </div>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group className="mb-3 zone-type-created" controlId="">
                                            <Form.Label>Assigned Vehicles</Form.Label>
                                            <div className="assigne-text grouped-locations-box p-4 pt-3">
                                              <p>Vehicle 1</p>
                                              <p>Vehicle 2</p>
                                              <p>Vehicle 3</p>
                                            </div>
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
                                      onClick={editDriverHandleClose}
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
                                      onClick={editDriverHandleClose}
                                    >
                                      Save
                                    </Button>
                                  </div>
                                </Modal.Footer>
                              </Modal>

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
                          <p className="driver-name">Scot Travis</p>
                        </td>
                        <td>name@email.com</td>
                        <td>+30 65986549865</td>
                        <td>
                          <span className="work-status-badge work-on"> On Duty</span>
                        </td>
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
                              <Dropdown.Item href="#" onClick={viewDriverHandleShow}>View</Dropdown.Item>
                              <Dropdown.Item
                                href="#"
                                onClick={editDriverHandleShow}
                              >
                                Edit
                              </Dropdown.Item>
                              <Dropdown.Item
                                href="#"
                                onClick={deleteModalhandleShow}
                              >
                                Delete
                              </Dropdown.Item>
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

export default Drivers;
