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
  Pagination,
  Dropdown,
} from "react-bootstrap";
import AddressGoogleMap from "../../Components/Map/AddressGoogleMap";

import LocationHereMap from "../../Components/Map/LocationHereMap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import { DisplayMapFC } from "../../Components/Map/DisplayMapFC";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { MdOutlineAdd } from "react-icons/md";
import { HiFilter } from "react-icons/hi";
import addIcon from "../../assets/images/add-icon.svg";
import addIconColor from "../../assets/images/add-iconColor.svg";
import autoLocation from "../../assets/images/autoLocation.svg"
import "../../Css/LocationTable.css";

function Location(props) {
  const { show, handleClose, handleShow } = props;
  const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);

  const visiblePopup = (val) => {
    setshowPopup(val);
  }


  const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);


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
                  <Modal.Title>Add First Location</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Name <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="Name Here" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select aria-label="Default select example">
                            <option>Select Type</option>
                            <option value="1">One</option>
                            <option value="2">Two</option>
                            <option value="3">Three</option>
                          </Form.Select>
                        </Form.Group>
                        <Form.Text className="text-muted my-2 d-block">
                          <Nav.Link>+ Create New Type</Nav.Link>
                        </Form.Text>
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
                              style={{ height: "150px" }}
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <div className="add-location">
                          <Form.Label >
                            Address <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <img className="auto-location" src={autoLocation} alt="" />
                          <Form.Control type="name" placeholder="" />
                        </div>
                        <p className="location-sub-text">Drag the map marker to point location. Address field given above can be used to search location.</p>
                      </Col>


                      {/* <Col lg={12}>
                        
                        <LocationMap />
                      </Col> */}
                      <Col lg={6} className="my-3">
                        <Form.Label>
                          Geofence radius{" "}
                          <span className="require-star">*</span>{" "}
                        </Form.Label>
                        <Form.Select>
                          <option>500 meters</option>
                          <option>600 meters</option>
                          <option>700 meters</option>
                        </Form.Select>

                      </Col>
                      <Col lg={6} className="my-3">
                        <p className="model-text-details">
                          The geofence radius is used to determine the location
                          entries that are associated to this place.
                        </p>
                      </Col>



                      <Col lg={12}>
                        {/* Here  Map Component */}
                        {/* <LocationSearch /> */}
                        <div className="map-control" s>
                          <LocationHereMap />
                          Google Map
                          <AddressGoogleMap />
                        </div>
                        {/* <DisplayMapFC /> */}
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

              <Modal show={showEditModal}
                className="new-wastemgmt-model"

                onHide={handleEditModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Edit Location 01</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Name <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="Name Here" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select aria-label="Default select example">
                            <option>Select Type</option>
                            <option value="1">One</option>
                            <option value="2">Two</option>
                            <option value="3">Three</option>
                          </Form.Select>
                        </Form.Group>
                        <Form.Text className="text-muted my-2 d-block">
                          <Nav.Link>+ Create New Type</Nav.Link>
                        </Form.Text>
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
                              style={{ height: "150px" }}
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <div className="add-location">
                          <Form.Label >
                            Address <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <img className="auto-location" src={autoLocation} alt="" />
                          <Form.Control type="name" placeholder="" />
                        </div>

                      </Col>


                      {/* <Col lg={12}>
                        
                        <LocationMap />
                      </Col> */}
                      <Col lg={12}>
                        {/* Here  Map Component */}
                        {/* <LocationSearch /> */}
                        <div className="map-control" s>
                          <LocationHereMap />
                          Google Map
                          <AddressGoogleMap />
                        </div>
                        {/* <DisplayMapFC /> */}
                      </Col>
                      <Col lg={6} className="my-3">
                        <Form.Label>
                          Geofence radius{" "}
                          <span className="require-star">*</span>{" "}
                        </Form.Label>
                        <Form.Select>
                          <option>500 meters</option>
                          <option>600 meters</option>
                          <option>700 meters</option>
                        </Form.Select>

                      </Col>
                      <Col lg={6} className="my-3">
                        <p className="model-text-details">
                          The geofence radius is used to determine the location
                          entries that are associated to this place.
                        </p>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Created by
                          </Form.Label>
                          <Form.Control type="text" placeholder="Supervisor 13-02-2021" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Customer(s)
                          </Form.Label>
                          <div className="model-customer-box">
                            <ul>
                              <li><span class="customer-list mb-1">Customer 1</span></li>
                              <li><span class="customer-list mb-1">Customer 1</span></li>
                            </ul>
                          </div>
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
                      onClick={handleEditModalClose}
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
                      onClick={handleClose}
                    >
                      Save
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
                    <Button variant="" className="btn btn-filter ms-2" onClick={()=> setshowFilterModal(true)}>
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
                            Cancel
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
                      <img src={addIconColor} alt="" /> Add Location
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
                          <div className="customer-box">
                            <span className="customer-list mb-1" onClick={() => visiblePopup(1)}>Customer 1</span>
                            {showPopup === 1 ? <div>
                              <ul className="customer-list-box">
                                <li><span className="customer-list mb-1">Customer 3</span> </li>
                                <li><span className="customer-list mb-1">Customer 3</span> </li>
                                <li><span className="customer-list mb-1">Customer 3</span> </li>
                                <li><span className="customer-list mb-1">Customer 3</span> </li>
                                <li><span className="customer-list mb-1">Customer 3</span> </li>
                                <li><span className="customer-list mb-1">Customer 3</span> </li>
                              </ul>
                            </div> : ''}
                          </div>
                        </td>
                        <td>
                          <p>Please add here your description of the place </p>
                        </td>
                        <td>
                          Supervisor
                        </td>
                        <td>
                          <Dropdown className="action-dropdown">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                              Action
                            </Dropdown.Toggle>
                            <Dropdown.Menu >
                              <Dropdown.Item href="#">View</Dropdown.Item>
                              <Dropdown.Item href="#" onClick={() => setshowEditModal(true)}>Edit</Dropdown.Item>
                              <Dropdown.Item href="#" onClick={() => setshowDeleteModal(true)}>Delete</Dropdown.Item>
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
                          <Dropdown className="action-dropdown">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                              Action
                            </Dropdown.Toggle>
                            <Dropdown.Menu >
                              <Dropdown.Item href="#">View</Dropdown.Item>
                              <Dropdown.Item href="#" onClick={() => setshowEditModal(true)}>Edit</Dropdown.Item>
                              <Dropdown.Item href="#" onClick={() => setshowDeleteModal(true)}>Delete</Dropdown.Item>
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

      <div className="table-models">
        <Modal className="delete-location" show={showDeleteModal} onHide={handleDeleteModalClose}>
          <Modal.Header closeButton>
            <Modal.Title>Delete Location</Modal.Title>
          </Modal.Header>
          <Modal.Body>Are you sure you want to delete this Location?</Modal.Body>
          <Modal.Footer>
            <Button variant="" className="cancel" onClick={handleDeleteModalClose}>
              Cancel
            </Button>
            <Button variant="" className="delete" onClick={handleDeleteModalClose}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}

export default Location;
