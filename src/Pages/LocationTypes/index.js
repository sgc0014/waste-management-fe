import React, { useEffect, useMemo, useState } from 'react';
// import { useEffect, useMemo, useState } from "react";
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
import { Multiselect } from 'multiselect-react-dropdown';
import AddressGoogleMap from '../../Components/Map/AddressGoogleMap';
import axios from 'axios';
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
import autoLocation from '../../assets/images/autoLocation.svg';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CustomPagination from '../../CustomPagination';
import { CustomizedButton } from '../../Components';
// import { getLocationTypeDetail } from '../../Redux/Action/locationTypeAction.js';
// import { useDispatch, useSelector } from 'react-redux';
// import Snackbar from "@material-ui/core/Snackbar";
// import "../../Css/LocationTable.css";
import '../../Css/LocationTypes.css';
import { useSelector } from 'react-redux';

function LocationTypes(props) {
  // All Urls

  const { allLocation } = useSelector((state) => state.locationReducer)
  console.log("allLocation==>", allLocation.results)

  let SERVER_URL = 'http://132.145.149.69:8000';
  console.log(process.env);
  const baseURL = `http://132.145.149.69:8000/api/user/login/`;
  const baseLocationTypeurl = `http://132.145.149.69:8000/api/location/addLocationType/`;
  // const baseURL = "http://132.145.149.69:8000/api/location/addLocationType/";
  const allLocationTypesUrl = `http://132.145.149.69:8000/api/location/allLocationTypes/`;

  // End All Urls
  let PageSize = 10;

  const [location, setLocation] = useState(null);
  const [showLocationGroupModalLG, setshowLocationGroupModalLG] = useState(false);
  const [CurrentPageLocationTypes, setCurrentPageLocationTypes] = useState(1);
  const [locationTypeGroupDescription, setLocationTypeGroupDescription] = useState('');
  const [locationTypeGroupLocation, setLocationTypeGroupLocation] = useState('');
  const handleLocationGroupModalCloseLG = () =>
    setshowLocationGroupModalLG(false);

  const { show, handleClose, handleShow } = props;
  const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [LocationTy, setLcoationTy] = React.useState(null);
  const [getAccessToken, setAccessToken] = React.useState('');

  const [descriptionLocationType, setdescriptionLoationType] = useState('');
  const [nameLocationType, setnameLocationType] = useState('');
  const [locationTypeAttribute, setlocationTypeAttribute] = useState('');
  const [locationType, setLocationType] = React.useState(null);
  const [locationTypeEditId, setLocationTypeEditId] = useState('');

  const visiblePopup = (val) => {
    setshowPopup(val);
  };

  var Token = '';
  const [openAlert, setOpenAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [allLocationType, setallLocationType] = useState([]);
  const [errors, setErrors] = useState({});
  const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleViewModalClose = () => setshowViewModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  // Start Edit Location Type Edit
  const [descriptionLocationTypeEdit, setdescriptionLoationTypeEdit] =
    useState('');
  const [nameLocationTypeEdit, setnameLocationTypeEdit] = useState('');
  const [locationTypeAttributeEdit, setlocationTypeAttributeEdit] =
    useState('');
  const [locationTypedeleteId, setLocationTypeDeleteId] = useState('');
  // End Edit Location Type Edit
  // const { allLocationTypedata } = useSelector((state) => state.locationReducer);
  // console.log('allLocationTypedata==>', allLocationTypedata.results);
  // const dispatch = useDispatch();

  function getLocationType() {
    axios
      .get(`${allLocationTypesUrl}`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((response) => {
        console.log('Results : ', response.data.results);
        setallLocationType([...response.data.results]);
        console.log('All Lcoation', response.data);
        return response;
      });
  }
  function openLocationGroupModal() {
    setshowLocationGroupModalLG(true);
    let temp = [];
    allLocation.results.map((data) => {
      temp.push({ id: data.id, name: data.name });
    });
    setLocation(temp);

  }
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
        getLocationType();
        // dispatch(getLocationTypeDetail());
        // getLocation();
      });
  }, [locationType]);

  let config = {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${getAccessToken}`,
    },
  };

  // Get All Location Types API

  const usersData = {
    name: nameLocationType,
    attribute: locationTypeAttribute,
    description: descriptionLocationType,
  };

  function createLocationTypes() {
    if (
      nameLocationType === '' ||
      descriptionLocationType === '' ||
      locationTypeAttribute === ''
    ) {
      toast.error('Enter All Require Value.');
      setErrors({ ...errors, nameLocationType: null });
    } else {
      axios
        .post(baseLocationTypeurl, usersData, config)
        .then((response) => {
          console.log('Response : ', response.data);

          setLocationType(response);
          toast.success('Location Type Added Successfully.');
          handleClose();
        })
        .catch((error) => {
          toast.error('Please Add Correct Value.');
        });
    }
    let token = `Bearer ${getAccessToken}`;
    axios.get(`${allLocationTypesUrl}`, config).then((response) => {
      setallLocationType([...response.data]);

      console.log('All Location Types From Save Places', response.data);
    });
  }

  const currentTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageLocationTypes - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allLocationType.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageLocationTypes, allLocationType]);

  // Start Lcoation Type Edit
  function handleLocationTypeEdit(type, editId) {
    if (type == 'edit') {
      setshowEditModal(true);
    }
    if (type == 'view') {
      setshowViewModal(true);
    }
    // setEditId(id);

    // setshowEditModal(true);
    setLocationTypeEditId(editId);
    axios
      .get(
        `http://132.145.149.69:8000/api/location/accessSingleLocationType/${editId}/`,

        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        console.log('Edit Location Type Data  : ', response.data.name);

        setlocationTypeAttributeEdit(response.data.attribute);
        setnameLocationTypeEdit(response.data.name);
        setdescriptionLoationTypeEdit(response.data.description);
      });
  }
  //End Lcoation Type Edit

  // Start Lcoation Type Delete
  function handleLocationTypeDelete(deleteId) {
    setshowDeleteModal(true);
    setLocationTypeDeleteId(deleteId);
    console.log('Delete Id : ', deleteId);
    // showDeleteModal();
  }
  //End Location Type Delete

  // Start Edit Location function
  function editLocationType() {
    axios
      .put(
        `http://132.145.149.69:8000/api/location/accessSingleLocationType/${locationTypeEditId}/`,
        {
          name: nameLocationTypeEdit,
          description: descriptionLocationTypeEdit,
          attribute: locationTypeAttributeEdit,
        },
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        // setName();
        console.log('Edit Location Type  Put Requests : ', response.data);
        setLocationType(response);
        toast.success('Location Type Updated Succesfully.');
        handleEditModalClose();
      })
      .catch((error) => {
        toast.error('Please Enter Correct Value.');
      });
  }
  // End Edit Location function

  function deleteLocationType() {
    console.log('Delete Button Activated : ');
    axios
      .delete(
        `http://132.145.149.69:8000/api/location/accessSingleLocationType/${locationTypedeleteId}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setLocationType(response.data);
        toast.error('Location Type Deleted Successfully.');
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
                className="new-wastemgmt-model"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Add New Location Type</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Location Type Name{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="nameLocationType"
                            placeholder="Name Here"
                            onChange={(e) =>
                              setnameLocationType(e.target.value)
                            }
                            value={nameLocationType}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.nameLocationType}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type Attribute{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            onChange={(e) =>
                              setlocationTypeAttribute(e.target.value)
                            }
                          >
                            <option>Select Attribute </option>
                            <option value="STARTING POINT">
                              STARTING POINT
                            </option>
                            <option value="ENDING POINT">ENDING POINT</option>
                            <option value="DUMPING STATION">
                              DUMPING STATION
                            </option>
                          </Form.Select>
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
                              style={{ height: '150px' }}
                              onChange={(e) =>
                                setdescriptionLoationType(e.target.value)
                              }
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
                      onClick={createLocationTypes}
                    >
                      {/* Same as */}
                      Save Place
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showEditModal}
                className="new-wastemgmt-model"
                onHide={handleEditModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Edit Location Type </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Location Type Name{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="nameLocationType"
                            placeholder="Name Here"
                            defaultValue={nameLocationTypeEdit}
                            value={nameLocationTypeEdit}
                            onChange={(e) =>
                              setnameLocationTypeEdit(e.target.value)
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.nameLocationType}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type Attribute{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            defaultValue={locationTypeAttributeEdit}
                            value={locationTypeAttributeEdit}
                            onChange={(e) =>
                              setlocationTypeAttributeEdit(e.target.value)
                            }
                          >
                            <option>Select Attribute </option>

                            <option value="STARTING POINT">
                              STARTING POINT
                            </option>
                            <option value="ENDING POINT">ENDING POINT</option>
                            <option value="DUMPING STATION">
                              DUMPING STATION
                            </option>
                          </Form.Select>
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
                              style={{ height: '150px' }}
                              defaultValue={descriptionLocationTypeEdit}
                              value={descriptionLocationTypeEdit}
                              onChange={(e) =>
                                setdescriptionLoationTypeEdit(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Supervisor 13-02-2021"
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
                    <Button className="btn-outline" variant="">
                      Delete
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={editLocationType}
                    >
                      Save
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showViewModal}
                className="new-wastemgmt-model"
                onHide={handleViewModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>View Location Type </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Location Type Name{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="nameLocationType"
                            placeholder="Name Here"
                            defaultValue={nameLocationTypeEdit}
                            value={nameLocationTypeEdit}
                            onChange={(e) =>
                              setnameLocationTypeEdit(e.target.value)
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.nameLocationType}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type Attribute{' '}
                            <span className="require-star">*</span>{' '}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            defaultValue={locationTypeAttributeEdit}
                            value={locationTypeAttributeEdit}
                            onChange={(e) =>
                              setlocationTypeAttributeEdit(e.target.value)
                            }
                          >
                            <option>Select Attribute </option>

                            <option value="STARTING POINT">
                              STARTING POINT
                            </option>
                            <option value="ENDING POINT">ENDING POINT</option>
                            <option value="DUMPING STATION">
                              DUMPING STATION
                            </option>
                          </Form.Select>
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
                              style={{ height: '150px' }}
                              defaultValue={descriptionLocationTypeEdit}
                              value={descriptionLocationTypeEdit}
                              onChange={(e) =>
                                setdescriptionLoationTypeEdit(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Supervisor 13-02-2021"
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
                      onClick={handleViewModalClose}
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
                      disabled
                    // onClick={editLocationType}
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
                    <CustomizedButton
                      onClick={() => openLocationGroupModal()}
                      icon={addIconColor}
                      name="Add Group Type"
                    />
                    {/* <CustomizedButton
                      variant=""
                      className="btn btn-fill"
                      onClick={() => handleAddLocation(true)}
                      icon={addIconColor}
                      name="Add Location"
                      // onClick={setshowDeleteModalLT}
                    /> */}

                    <Button variant="" className="btn btn-opacity">
                      <img src={addIconColor} alt="" /> Add Location
                    </Button>

                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Location Type
                    </Button>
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
                        <th>Location Type Name</th>
                        <th>Attribute(opt.)</th>
                        <th>DESCRIPTION</th>
                        <th>CREATED BY</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTableData.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                />
                              </td>
                              {console.log('Data In Table : ', data)}
                              <td>{data.name}</td>
                              <td>{data.attribute}</td>
                              <td>{data.description}</td>
                              <td>{data.created_by.username}</td>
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
                                        handleLocationTypeEdit('view', data.id);
                                      }}
                                    >
                                      View
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      // onClick={() => setshowEditModal(true)}
                                      onClick={() => {
                                        handleLocationTypeEdit('edit', data.id);
                                      }}
                                    >
                                      Edit
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        handleLocationTypeDelete(data.id);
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
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={CurrentPageLocationTypes}
                        totalCount={allLocationType.length}
                        pageSize={PageSize}
                        onPageChange={(page) => CurrentPageLocationTypes(page)}
                      />
                    </Col>
                    {/* <Col lg={12}>
                      <Pagination>
                        <Pagination.Item>Previous</Pagination.Item>
                        <Pagination.Item>{1}</Pagination.Item>
                        <Pagination.Item active>{2}</Pagination.Item>
                        <Pagination.Item>{3}</Pagination.Item>
                        <Pagination.Item>Next</Pagination.Item>
                      </Pagination>
                    </Col> */}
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
          {/* <Snackbar
            open={openAlert}
            autoHideDuration={6000}
            onClose={() => {
              setOpenAlert(true);
            }}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <Alert
              onClose={() => {
                setOpenAlert(false);
              }}
              severity={"error"}
            >
              {errorMessage}
            </Alert>
          </Snackbar> */}
          {/* <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          /> */}
          <ToastContainer />
          <Col lg={12}>
            <Modal
              className="new-wastemgmt-model"
              show={showLocationGroupModalLG}
              onHide={handleLocationGroupModalCloseLG}
            >
              <Modal.Header closeButton>
                <Modal.Title>Add New Location Type Group</Modal.Title>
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
                          // value={locationTypeGroupName}
                          placeholder="Name Here"
                        // onChange={(e) => setLocationTypeGroupName(e.target.value)}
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
                            value={locationTypeGroupDescription}

                            style={{ height: '100px' }}

                            onChange={(e) =>
                              setLocationTypeGroupDescription(e.target.value)
                            }
                          />
                        </FloatingLabel>
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      {/* <Form.Group as={Col} controlId="my_multiselect_field">
                    <Form.Label>My multiselect</Form.Label>

                    <Form.Select aria-label="Default select example">
                      <option value="field1">Field 1</option>
                      <option value="field2">Field 2</option>
                      <option value="field3">Field 3</option>
                    </Form.Select>
                  </Form.Group> */}

                      {console.log(
                        'setLocationTypeGroupLocation',
                        // locationTypeGroupLocation
                      )}
                      <Form.Label>Add Location(s)</Form.Label>
                      <Multiselect
                        options={location}
                        displayValue="name"
                        selectedValues={locationTypeGroupLocation}
                        onSelect={(data) => setLocationTypeGroupLocation(data)}
                        onRemove={(data) => setLocationTypeGroupLocation(data)}
                      />


                      {/* <Form.Group
                    className="mb-3 zone-type-created"
                    controlId=""
                    value={location}
                    onChange={(e) =>
                      setLocation(
                        [].slice
                          .call(e.target.selectedOptions)
                          .map((item) => item.value)
                      )
                    } */}
                      {/* > */}

                      {/* <Form.Label>Add Locations's</Form.Label>

                    <Form.Control
                      type="text"
                      placeholder="Admin 24-08-2022"
                      onChange={(e) =>
                        setLocationTypeGroupLocation(e.target.value)
                      }
                    />
                  </Form.Group> */}

                    </Col>
                    <Col lg={6}>
                      <Form.Group className="mb-3 zone-type-created" controlId="">
                        <Form.Label>Grouped Locations</Form.Label>
                        <div className="grouped-locations-box">
                          {/* allLocation.results.map */}
                          {/* {allLocation.results.map((data) => {
                        return (
                          <>
                            <div className="grouped-locations-list">
                              <h3>{data.name}</h3>
                              <div className="grouped-address-cite">
                                <p>Adress name</p>
                                <span>Suburb City</span>
                              </div>

                              <a href="#" className="location-list-close-icon">
                                <img src={LocationClose} alt="" />
                              </a>
                            </div>

                            <br />
                          </>
                        );
                      })} */}

                          <div className="grouped-locations-list">
                            <h3>Location 1</h3>
                            <div className="grouped-address-cite">
                              <p>Adress name</p>
                              <span>Suburb City</span>
                            </div>
                            <a href="#" className="location-list-close-icon">
                              {/* <img src={LocationClose} alt="" /> */}
                            </a>
                          </div>
                          <div className="grouped-locations-list">
                            <h3>Location 1</h3>
                            <div className="grouped-address-cite">
                              <p>Adress name</p>
                              <span>Suburb City</span>
                            </div>
                            <a href="#" className="location-list-close-icon">
                              {/* <img src={LocationClose} alt="" /> */}
                            </a>
                          </div>
                          <div className="grouped-locations-list">
                            <h3>Location 1</h3>
                            <div className="grouped-address-cite">
                              <p>Adress name</p>
                              <span>Suburb City</span>
                            </div>
                            <a href="#" className="location-list-close-icon">
                              {/* <img src={LocationClose} alt="" /> */}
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
                    onClick={handleLocationGroupModalCloseLG}
                  >
                    Cancel
                  </Button>
                </div>
                <div className="model-footer-right">

                  <Button
                    name="saveAdd"
                    className="btn-outline"
                    variant=""
                  // onClick={(e) => createLocationTypeGroup(e)}
                  >
                    Save & Add Another
                  </Button>
                  <Button
                    name="save"
                    className="btn-fill"
                    variant=""
                  // onClick={(e) => createLocationTypeGroup(e)}

                  >
                    Save
                  </Button>
                </div>
              </Modal.Footer>
            </Modal>
          </Col>
          {/* Add Group Model */}

        </Container>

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

            <Button variant="" className="delete" onClick={deleteLocationType}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}

export default LocationTypes;
