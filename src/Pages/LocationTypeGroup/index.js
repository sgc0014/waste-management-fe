import React, { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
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
} from 'react-bootstrap';
import AddressGoogleMap from '../../Components/Map/AddressGoogleMap';
import { CustomizedButton } from '../../Components';
import LocationHereMap from '../../Components/Map/LocationHereMap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { DataTable } from '../../Components';
import { DisplayMapFC } from '../../Components/Map/DisplayMapFC';
import Header from '../../Components/Header';
import { BiSearch } from 'react-icons/bi';
import { MdOutlineAdd } from 'react-icons/md';
import { HiFilter } from 'react-icons/hi';
import addIcon from '../../assets/images/add-icon.svg';
import addIconColor from '../../assets/images/add-iconColor.svg';
import addLocation from '../../assets/images/add_location.svg';
import autoLocation from '../../assets/images/autoLocation.svg';
import LocationClose from '../../assets/images/close.svg';
// import "../../Css/LocationTable.css";
import '../../Css/LocationTypeGroup.css';


import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Multiselect } from 'multiselect-react-dropdown';


let PageSize = 10;
function LocationTypeGroup(props) {
  var Token = '';
  // All Urls
  const locationTypeGroupUrl = `http://132.145.149.69:8000/api/location/addLocationGroup/`;
  const alllocationTypeGroupUrl = `http://132.145.149.69:8000/api/location/allLocationGroups/`;
  const baseURL = `http://132.145.149.69:8000/api/user/login/`;

  const data = [
    { Country: 'India', id: 1 },
    { Country: 'America', id: 2 },
    { Country: 'France', id: 3 },
  ];
  const [options] = useState(data);

  const [currentPage, setCurrentPage] = useState(1);
  const { show, handleClose, handleShow } = props;
  const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [getAccessToken, setAccessToken] = useState('');
  const [locationTypeGroup, setLocationTypeGroup] = React.useState(null);
  const [LocationTypeGroupData, setLocationTypeGroupData] = useState([]);

  const [locationTypeGroupName, setLocationTypeGroupName] = useState('');
  const [locationTypeGroupDescription, setLocationTypeGroupDescription] =
    useState('');
  const [locationTypeGroupLocation, setLocationTypeGroupLocation] =
    useState('');

  //Start Table Display Data State
  const [locationTypeGroupEditId, setLocationTypeGroupEditId] = useState('');

  const [locationTypeGroupEditName, setLocationTypeGroupEditName] =
    useState('');

  const [locationTypeGroupEditDesc, setLocationTypeGroupEditDesc] =
    useState('');
  const [locationTypeGroupEditLocation, setLocationTypeGroupEditLocation] =
    useState('');

  // End Table Display Data State

  //Start Edit Model State
  const [locationTypeGroupEditNameM, setLocationTypeGroupEditNameM] =
    useState('');
  const [locationTypeGroupEditDescM, setLocationTypeGroupEditDescM] =
    useState('');

  // const [
  //   locationTypeGroupEditDescriptionM,
  //   setLocationTypeGroupEditDescriptionM,
  // ] = useState("");

  const [locationTypeGroupEditLocationM, setLocationTypeGroupEditLocationM] =
    useState('');
  //End Edit Model State

  const visiblePopup = (val) => {
    setshowPopup(val);
  };

  const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleViewModalClose = () => setshowViewModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  let config = {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${getAccessToken}`,
    },
  };

  //Start Location Type Group
  useEffect(() => {
    axios
      .post(baseURL, {
        email: 'admin@gmail.com',
        password: 'admin@123',
      })
      .then((response) => {
        Token = response.data.token.access;
        setAccessToken(Token);
        console.log('Token --> ', Token);

        axios
          .get(`${alllocationTypeGroupUrl}`, {
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${Token}`,
            },
          })
          .then((response) => {
            console.log(
              'Results Location Type Gorups  : ',
              response.data.results
            );
            setLocationTypeGroupData([...response.data.results]);
            console.log('All Location', response.data);
          });
        // getLocation();
      });
  }, [locationTypeGroup]);
  //End Location Type Group

  const LocationTypeGroupTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return LocationTypeGroupData.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, LocationTypeGroupData]);

  // Start Add Location Type Group function
  function createLocationTypeGroup() {
    console.log(
      'Location Type Group Data : ',
      locationTypeGroupName,
      locationTypeGroupDescription,
      locationTypeGroupLocation
    );
    // locationTypeGroupName;
    // locationTypeGroupDescription;
    // locationTypeGroupLocation;
    axios
      .post(
        locationTypeGroupUrl,
        {
          name: locationTypeGroupName,
          description: locationTypeGroupDescription,
          location: [locationTypeGroupLocation],
        },
        config
      )
      .then((response) => {
        // setPost(response.data);
        setLocationTypeGroup(response.data);

        toast.success('Location Group Added Sucessfully.');

        handleClose();
      });
  }
  // End Add Location Type Group function

  // Start Location Type Group  Edit

  function handleLocationTypeGroupEdit(type, editId) {
    if (type == 'edit') {
      setshowEditModal(true);
    }
    if (type == 'view') {
      setshowViewModal(true);
    }

    // setLocationTypeGroupDeleteId(editId);
    setLocationTypeGroupEditId(editId);
    axios
      .get(
        `http://132.145.149.69:8000/api/location/accessSingleLocationGroup/${editId}/`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        {
          response.data.location.map((locationdata) =>
            setLocationTypeGroupEditLocationM(locationdata.name)
          );
        }

        setLocationTypeGroupEditNameM(response.data.name);
        setLocationTypeGroupEditDescM(response.data.description);
      });
  }
  //End Location Type Group Edit

  // Start Edit Location Group function

  function editLocationTypeGroup() {
    axios
      .put(
        `http://132.145.149.69:8000/api/location/accessSingleLocationGroup/${locationTypeGroupEditId}/`,
        {
          name: locationTypeGroupEditNameM,
          description: locationTypeGroupEditDescM,
          location: [locationTypeGroupEditLocationM],
        },
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setLocationTypeGroup(response.data);

        toast.success('Location Group Updated Sucessfully.');
        handleEditModalClose();
      })
      .catch((error) => {
        toast.error('Please Enter Correct Value.');

      });
  }
  // End Edit Location Type Group function

  // Start Location Type Group  Delete

  const [locationTypeGroupDeleteId, setLocationTypeGroupDeleteId] =
    useState('');

  function handleLocationTypeGroupDelete(deleteId) {
    setshowDeleteModal(true);

    setLocationTypeGroupDeleteId(deleteId);
  }
  //End Location Type Delete

  function deleteLocationTypeGroup() {
    console.log('Delete Button Activated : ');
    axios
      .delete(
        `http://132.145.149.69:8000/api/location/accessSingleLocationGroup/${locationTypeGroupDeleteId}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setLocationTypeGroup(response.data);

        toast.error('Location Type Deleted');

        handleDeleteModalClose();
      });
  }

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
                show={showEditModal}
                className="new-wastemgmt-model"
                onHide={handleEditModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Edit New Location Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Location Group Name{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            onChange={(e) =>
                              setLocationTypeGroupName(e.target.value)
                            }
                          />
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: '100px' }}
                              onChange={(e) =>
                                setLocationTypeGroupDescription(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group
                          className="mb-3 zone-type-created add-location-field"
                          controlId=""
                        >
                          <Form.Label>Add Location(s)</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Search Location"
                            onChange={(e) =>
                              setLocationTypeGroupLocation(e.target.value)
                            }
                          />
                          <a href="#" className="add-location-icon">
                            <img src={addLocation} className alt="" />
                          </a>
                        </Form.Group>
                      </Col>

                      <Col lg={6}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Grouped Locations</Form.Label>
                          <div className="grouped-locations-box">
                            <div className="grouped-locations-list">
                              <h3>Location 1</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>
                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>
                            <div className="grouped-locations-list">
                              <h3>Location 1</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>
                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>
                            <div className="grouped-locations-list">
                              <h3>Location 1</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>
                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>
                            <div className="grouped-locations-list">
                              <h3>Location 1</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>
                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>
                          </div>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Admin 24-08-2022"
                            onChange={(e) =>
                              setLocationTypeGroupLocation(e.target.value)
                            }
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
                      onClick={handleEditModalClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={deleteLocationTypeGroup}
                    >
                      Delete
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={editLocationTypeGroup}
                    >
                      Save
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showViewModal}
                className="new-wastemgmt-model location-group-view-model"
                onHide={handleViewModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>View New Location Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Location Group Name{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            onChange={(e) =>
                              setLocationTypeGroupName(e.target.value)
                            }
                          />
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: '100px' }}
                              onChange={(e) =>
                                setLocationTypeGroupDescription(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Grouped Locations</Form.Label>
                          <div className="grouped-locations-box">
                            <div className="grouped-locations-list">
                              <h3>Location 1</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>
                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>
                            <div className="grouped-locations-list">
                              <h3>Location 1</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>
                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>
                            <div className="grouped-locations-list">
                              <h3>Location 1</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>
                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>
                            <div className="grouped-locations-list">
                              <h3>Location 1</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>
                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>
                          </div>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Admin 24-08-2022"
                            onChange={(e) =>
                              setLocationTypeGroupLocation(e.target.value)
                            }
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
                      onClick={handleEditModalClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={deleteLocationTypeGroup}
                    >
                      Delete
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      disabled
                    // onClick={editLocationTypeGroup}
                    >
                      Edit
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
                      <Form.Control
                        type="search"
                        placeholder="Search Location Types"
                      />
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
                      className="btn btn-opacity"
                    // onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Location Type
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-opacity"
                    // onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Location
                    </Button>

                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Location Group
                    </Button>
                    <Modal
                      className="new-wastemgmt-model"
                      show={show}
                      onHide={handleClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Add New Location Group</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={6}>
                              <Form.Group
                                className="zone-type-name"
                                controlId=""
                              >
                                <Form.Label>
                                  Location Group Name{' '}
                                  <span className="require-star">*</span>{' '}
                                </Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder="Name Here"
                                  onChange={(e) =>
                                    setLocationTypeGroupName(e.target.value)
                                  }
                                />
                              </Form.Group>
                            </Col>

                            <Col lg={12}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Description{' '}
                                  <span className="require-star">*</span>{' '}
                                </Form.Label>
                                <FloatingLabel controlId="floatingTextarea2">
                                  <Form.Control
                                    as="textarea"
                                    placeholder="Short Description Here (50 words)"
                                    style={{ height: '100px' }}
                                    onChange={(e) =>
                                      setLocationTypeGroupDescription(
                                        e.target.value
                                      )
                                    }
                                  />
                                </FloatingLabel>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                              >
                                <Form.Label>Add Location(s)</Form.Label>
                                <Form.Control
                                  type="text"
                                  placeholder="Search Location"
                                  onChange={(e) =>
                                    setLocationTypeGroupLocation(e.target.value)
                                  }
                                />
                                <a href="#" className="add-location-icon">
                                  <img src={addLocation} className alt="" />
                                </a>
                              </Form.Group>
                            </Col>
                            {/* <Col lg={6}>
                              <Form.Group
                                className="mb-3 zone-type-created"
                                controlId=""
                              >
                                <Form.Label>Grouped Locations</Form.Label>
                                <Form.Control
                                  type="text"
                                  placeholder="Admin 24-08-2022"
                                  onChange={(e) =>
                                    setLocationTypeGroupLocation(e.target.value)
                                  }
                                />
                              </Form.Group>
                              <Form.Text className="text-muted my-2 d-block">
                                <Nav.Link>+ Create New Type</Nav.Link>
                              </Form.Text>
                            </Col> */}
                            <Col lg={6}>
                              <Form.Group
                                className="mb-3 zone-type-created"
                                controlId=""
                              >
                                <Form.Label>Grouped Locations</Form.Label>
                                <div className="grouped-locations-box">
                                  <div className="grouped-locations-list">
                                    <h3>Location 1</h3>
                                    <div className="grouped-address-cite">
                                      <p>Adress name</p>
                                      <span>Suburb City</span>
                                    </div>
                                    <a
                                      href="#"
                                      className="location-list-close-icon"
                                    >
                                      <img src={LocationClose} alt="" />
                                    </a>
                                  </div>
                                  <div className="grouped-locations-list">
                                    <h3>Location 1</h3>
                                    <div className="grouped-address-cite">
                                      <p>Adress name</p>
                                      <span>Suburb City</span>
                                    </div>
                                    <a
                                      href="#"
                                      className="location-list-close-icon"
                                    >
                                      <img src={LocationClose} alt="" />
                                    </a>
                                  </div>
                                  <div className="grouped-locations-list">
                                    <h3>Location 1</h3>
                                    <div className="grouped-address-cite">
                                      <p>Adress name</p>
                                      <span>Suburb City</span>
                                    </div>
                                    <a
                                      href="#"
                                      className="location-list-close-icon"
                                    >
                                      <img src={LocationClose} alt="" />
                                    </a>
                                  </div>
                                  <div className="grouped-locations-list">
                                    <h3>Location 1</h3>
                                    <div className="grouped-address-cite">
                                      <p>Adress name</p>
                                      <span>Suburb City</span>
                                    </div>
                                    <a
                                      href="#"
                                      className="location-list-close-icon"
                                    >
                                      <img src={LocationClose} alt="" />
                                    </a>
                                  </div>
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
                            onClick={createLocationTypeGroup}
                          >
                            Save
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>
                  </div>
                </div>
                <div className="dashboard-table location-type">
                  <Table>
                    <thead>
                      <tr>
                        <th>
                          {' '}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </th>
                        <th>location Type Group Name</th>
                        <th>DESCRIPTION</th>
                        <th>grouped LOCATION TYPES</th>
                        <th>CREATED BY</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LocationTypeGroupTableData.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                />
                              </td>
                              <td>{data.name}</td>
                              <td>{data.description}</td>
                              <td>
                                <span className="table-badge">
                                  {data.location.map((locationdata) => (
                                    <>
                                      {locationdata.name}
                                      <br />
                                    </>
                                  ))}
                                </span>
                              </td>
                              <td>System</td>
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
                                      onClick={() => {
                                        handleLocationTypeGroupEdit(
                                          'view',
                                          data.id
                                        );
                                      }}
                                    >
                                      View
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        handleLocationTypeGroupEdit(
                                          'edit',
                                          data.id
                                        );
                                      }}
                                    >
                                      Edit
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        handleLocationTypeGroupDelete(data.id);
                                      }}
                                    >
                                      Delete
                                    </Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          </>
                        );
                      })}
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
                  <p>
                    Created by <a href="">Projaix</a>{' '}
                  </p>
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
        <ToastContainer />
      </div>
      <div className="table-models">
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={handleDeleteModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Location</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this Location?
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={handleDeleteModalClose}
            >
              Cancel
            </Button>

            <Button
              variant=""
              className="delete"
              onClick={deleteLocationTypeGroup}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}

export default LocationTypeGroup;
