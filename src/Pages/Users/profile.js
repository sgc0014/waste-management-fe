import React, { useState, useEffect } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Table,
  Nav,
  Dropdown,
  Pagination,
  Modal,
  Tab,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addInviteUser from "../../assets/images/add-Invite-User.svg";
import deleteicon from "../../assets/images/delete.svg";
import userprofile from "../../assets/images/profile-svg.svg"

import { HiFilter } from 'react-icons/hi';
import Header from "../../Components/Header";
import "../../Css/UserList.css";
import { DataTable } from "../../Components";
import { ToastContainer, toast } from "react-toastify";
import {
  getSingleUser,
  getAllRoles,
  deleteSingleUser,
  setInitialVal,
  updateSingleUser
} from "../../Redux/Action/userAction.js";
import { useNavigate } from "react-router-dom";

const UserDetails = (props) => {
  const { show, handleClose, handleShow } = props;
  const { singleUser, allRoles, successDeleteUser, successUpdateUser } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUrl = window.location.pathname;
  var userId = currentUrl.substring(currentUrl.lastIndexOf('/') + 1);

  const [InviteUserShow, setShow] = useState(false);
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Role, setRole] = useState("");
  const [ActionType, setActionType] = useState("view");
  const [showDeleteModal, deleteModaSetShow] = useState(false);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const InviteUserHandleClose = () => setShow(false);
  const InviteUserHandleShow = () => setShow(true);

  useEffect(() => {
    dispatch(getSingleUser(userId));
    dispatch(getAllRoles());
  }, []);

  useEffect(() => {
    if (singleUser) {
      setFirstName(singleUser.first_name);
      setLastName(singleUser.last_name);
      setEmail(singleUser.email);
      setRole(singleUser?.role?.id);
    }
  }, [singleUser]);

  const handleDeleteUser = () => {
    dispatch(deleteSingleUser(userId));
  }

  useEffect(() => {
    if (successDeleteUser == 204) {
      deleteModalHandleClose();
      dispatch(setInitialVal());
      toast.success("User deleted successfully.");
      navigate("/users");
    }
  }, [successDeleteUser]);

  const handleUpdateUser = () => {
    let requiredCheck = false;
    if (FirstName === "") {
      toast.error("Please Enter First Name");
      requiredCheck = true;
    }
    if (LastName == "") {
      toast.error("Please Enter Last Name");
      requiredCheck = true;
    }
    if (Email == "") {
      toast.error("Please Enter Email");
      requiredCheck = true;
    }
    if (Role == "") {
      toast.error("Please select role");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const createData = {
      first_name: FirstName,
      last_name: LastName,
      email: Email,
      role: Role,
      change_password: singleUser.change_password,
      password_complexity: singleUser.password_complexity
    };
    dispatch(updateSingleUser(userId, createData));
  }

  useEffect(() => {
    if (successUpdateUser == 200) {
      dispatch(setInitialVal());
      toast.success("User updated successfully.");
      setActionType('view');
    }
  }, [successUpdateUser]);

  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
          <Col lg={12}>
            <div className="viewUser">
              <div className="city-details-box">
                <div className="city-details-wrp profile_page_wrp">
                  <div className="profile_img_details">
                    <div className="city-image profile_img">
                      {/* <p>{singleUser?.first_name?.charAt(0).toUpperCase()}</p> */}
                      <img src={userprofile} />
                    </div>
                    <div className="city-location-left profile_heading me-4">
                      <h3>John Karas</h3>
                      <p>{singleUser?.role?.name} </p>
                    </div>
                    <div className="contracts-box">
                      <h6>3</h6>
                      <p>Contracts</p>
                    </div>
                    <div className="contracts-box">
                      <h6>75</h6>
                      <p>Contracts</p>
                    </div>
                    <div className="contracts-box">
                      <h6>300</h6>
                      <p>Contracts</p>
                    </div>
                  </div>
                  <div className="city-details-text profile-details-text ">
                    <div className="city-location profile_location">
                      <div className="city-location-right">
                        <Nav.Link href="/users"><Button className="city-location-btn-delete" variant="">User List</Button></Nav.Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="city-details-tabs">
                  <Tab.Container id="left-tabs-example" defaultActiveKey="overview">
                    <Row>
                      <Col sm={12}>
                        <Nav variant="pills" className="city-details-tabs-list">
                          <Nav.Item>
                            <Nav.Link eventKey="overview">Details</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey="contacts">Security</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey="customers">Events & Logs</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey="settings">General Settings</Nav.Link>
                          </Nav.Item>
                        </Nav>
                      </Col>
                    </Row>
                    <Row>
                      <Col sm={12}>
                        <Tab.Content className="city-details-tabs-data">
                          <Tab.Pane eventKey="overview" id="overview" className="profile_tab_content">
                            <Row>
                              <Col lg={12}>
                                <div className="add-contact">
                                  <p>User Details</p>
                                </div>
                              </Col>
                              <Col lg={12}>
                                <div className="contact-box">
                                  <Row>
                                    <Col lg={6}>
                                      <div className="profilePage_details">
                                        <Row>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>First Name</Form.Label>
                                              <Form.Control className="" type="name" placeholder="Name" value={FirstName} onChange={(e) => setFirstName(e.target.value)} readOnly={ActionType == 'view'} />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>Last Name</Form.Label>
                                              <Form.Control className="" type="name" placeholder="Name" value={LastName} onChange={(e) => setLastName(e.target.value)} readOnly={ActionType == 'view'} />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>Email</Form.Label>
                                              <Form.Control className="" type="email" placeholder="emma@gmail.com" value={Email} onChange={(e) => setEmail(e.target.value)} readOnly={ActionType == 'view'} />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>Phone</Form.Label>
                                              <Form.Control className="" type="number" placeholder="+69 6958790379" readOnly={ActionType == 'view'} />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={12}>
                                            <Form.Group className="security-options-heading" controlId="">
                                              <Form.Label>
                                                Role<span className="require-star">*</span>{' '}
                                              </Form.Label>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={12}>
                                            <div className="administrator">
                                              {
                                                allRoles?.results?.map((data) => {
                                                  return (
                                                    <div className="new-user-role-list">
                                                      <div className="new-user-role-check">
                                                        <Form.Check
                                                          inline
                                                          type="checkbox"
                                                          id="accountAdmin"
                                                          checked={Role == data.id}
                                                          onChange={() => setRole(data.id)}
                                                          disabled={ActionType == 'view'}
                                                        />
                                                      </div>
                                                      <div className="new-user-role-title">
                                                        <Form.Group>
                                                          <Form.Label htmlFor="accountAdmin">
                                                            {data.name}
                                                          </Form.Label>
                                                          <p>
                                                            Best for business owners and company
                                                            administrators
                                                          </p>
                                                        </Form.Group>
                                                      </div>
                                                    </div>);
                                                })
                                              }
                                              {
                                                ActionType != 'view' &&
                                                <div className="profile_page_button">
                                                  <button type="button" class="zone-btn-save btn" onClick={() => handleUpdateUser()}>Save</button>
                                                  <button type="button" class="delete_profile_button btn" onClick={() => deleteModaSetShow(true)}>Delete</button>
                                                  <Button variant="" className="btn-null" onClick={() => setActionType('view')}>
                                                    Cancel
                                                  </Button>
                                                </div>
                                              }
                                            </div >
                                          </Col >
                                        </Row >
                                      </div >
                                    </Col >
                                    <Col lg={6}>

                                      {/* <div className="city-location-right text-right">
                                        {ActionType == 'view' && <a onClick={() => deleteModaSetShow(true)} style={{ cursor: "pointer" }}><img src={deleteicon} alt="" /></a>}
                                        <Button className="city-location-btn-delete ms-3" variant="" onClick={() => setActionType('edit')} disabled={ActionType == 'edit'} >Edit</Button>
                                      </div > */}
                                    </Col >
                                  </Row >
                                </div >
                              </Col >
                            </Row >
                          </Tab.Pane >
                          <Tab.Pane eventKey="contacts" id="contacts">
                            <Row>
                              <Col lg={12}>
                                <div className="add-contact">
                                  <p>Security</p>
                                </div>
                              </Col>
                              <Col lg={12}>
                                <div className="contact-box">
                                  <Row>
                                    <Col lg={6}>
                                      <div className="profilePage_details">
                                        <Row>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>Current Password</Form.Label>
                                              <Form.Control className="" type="password" placeholder="Password" />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>

                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>New Password</Form.Label>
                                              <Form.Control className="" type="password" placeholder="Password" />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>Confirm New Password</Form.Label>
                                              <Form.Control className="" type="password" placeholder="Password" />
                                            </Form.Group>
                                          </Col>
                                        </Row>
                                      </div>
                                    </Col>
                                  </Row>
                                  <div className="profile_page_button">
                                    <button type="button" class="zone-btn-save btn">Update</button>
                                    <Button variant="" className="btn-null" onClick={InviteUserHandleClose}>
                                      Cancel
                                    </Button>
                                  </div>
                                </div>
                              </Col>
                            </Row>
                          </Tab.Pane>
                          <Tab.Pane eventKey="customers" id="customers">
                            <Row>
                              <Col lg={6}>
                                <div className="add-contact">
                                  <p className="tab-title">Event & Logs</p>
                                </div>
                              </Col>
                            </Row>
                            <Row>
                              <Col lg={12}>
                                <div className="dashboard-table-box mt-0">
                                  <Row>
                                    <Col lg={12}>
                                      <div class="security-options-heading">
                                        <label class="form-label" for="">Login Sessions</label>
                                      </div>
                                    </Col>
                                    <Col lg={8}>
                                      <div className="profile_events">
                                        <Table>
                                          <thead>
                                            <tr>
                                              <th>Location</th>
                                              <th>Device</th>
                                              <th>IP Address</th>
                                              <th>Time</th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            <tr>
                                              <td>Australia</td>
                                              <td>Chome - Windows</td>
                                              <td>207.17.29.227</td>
                                              <td>23 seconds ago</td>
                                            </tr>
                                            <tr>
                                              <td>Australia</td>
                                              <td>Safari - iOS</td>
                                              <td>207.17.48.227</td>
                                              <td>3 days ago</td>
                                            </tr>
                                            <tr>
                                              <td>Australia</td>
                                              <td>Chrome - Windows</td>
                                              <td></td>
                                              <td>last week</td>
                                            </tr>
                                          </tbody>
                                        </Table>
                                      </div>
                                    </Col>
                                    <Col lg={12}>
                                      <div className="events">
                                        <div className="e_heading">
                                          <div class="security-options-heading">
                                            <label class="form-label" for="">Events</label>
                                          </div>
                                          <div className="downloadReport">
                                            <Button className="Download_Report_button" variant="">Download Report</Button>
                                          </div>
                                        </div>
                                        <div className="events_d">
                                          <div className="e-details">
                                            <p>Invoice<strong>#WER-45670</strong> <span className="blue-span">In Progress</span></p>
                                          </div>
                                          <div className="events_date">
                                            <p>20 Jun 2022, 9:23 pm</p>
                                          </div>
                                        </div>
                                        <div className="events_d">
                                          <div className="e-details">
                                            <p>Sean Bean has made payment to<strong>#XRS-45670</strong></p>
                                          </div>
                                          <div className="events_date">
                                            <p>20 Jun 2022, 9:23 pm</p>
                                          </div>
                                        </div>
                                        <div className="events_d">
                                          <div className="e-details">
                                            <p>Invoice<strong>#KIO-45656</strong>status has changed from <span className="pending-status">Pending</span></p>
                                          </div>
                                          <div className="events_date">
                                            <p>20 Jun 2022, 9:23 pm</p>
                                          </div>
                                        </div>
                                        <div className="events_d">
                                          <div className="e-details">
                                            <p>Invoice<strong>#KIO-45656</strong> status has changed from In Transit to<span className="approved-status">Approved</span></p>
                                          </div>
                                          <div className="events_date">
                                            <p>20 Jun 2022, 9:23 pm</p>
                                          </div>
                                        </div>
                                        <div className="events_d">
                                          <div className="e-details">
                                            <p>Melody Macy has made payment to<strong>#XRS-45670</strong> <span className="blue-span">In Progress</span></p>
                                          </div>
                                          <div className="events_date">
                                            <p>20 Jun 2022, 9:23 pm</p>
                                          </div>
                                        </div>

                                        <div className="events_d">
                                          <div className="e-details">
                                            <p>Melody Macy has made payment to<strong>#XRS-45670</strong> <span className="blue-span">In Progress</span></p>
                                          </div>
                                          <div className="events_date">
                                            <p>20 Jun 2022, 9:23 pm</p>
                                          </div>
                                        </div>
                                        <div className="events_d">
                                          <div className="e-details">
                                            <p>Invoice<strong>#LOP-45640</strong> has been<span className="declined-status">Declined</span></p>
                                          </div>
                                          <div className="events_date">
                                            <p>20 Jun 2022, 9:23 pm</p>
                                          </div>
                                        </div>
                                      </div>
                                    </Col>
                                  </Row>
                                </div>
                              </Col>
                            </Row>
                          </Tab.Pane>
                          <Tab.Pane eventKey="settings" id="settings">
                            <Row>
                              <Col lg={6}>
                                <div className="add-contact">
                                  <p className="tab-title">Company Details</p>
                                </div>
                              </Col>
                            </Row>
                            <Row>
                              <Col lg={12}>
                                <div className="dashboard-table-box mt-0 setting-control ">
                                  <Form>
                                    <Row>
                                      <Col sm={6}>
                                        <Form.Label column sm={4}>
                                          Company Name
                                        </Form.Label>
                                        <Col sm={9}>
                                          <Form.Select aria-label="company name">
                                            <option>Company Name</option>
                                            <option value="3">Google</option>
                                            <option value="1">Tcs</option>
                                          </Form.Select>
                                        </Col>                                      
                                      </Col>

                                      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                        <Col sm={6}>
                                          <Form.Label column sm={4}>
                                            Country
                                          </Form.Label>
                                          <Col sm={9}>
                                            <Form.Select aria-label="company name">
                                              <option>Select Country</option>
                                              <option value="3">India(in)</option>
                                              <option value="1">Usa</option>
                                            </Form.Select>
                                          </Col>
                                        </Col>
                                      </Form.Group>
                                      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                        <Col sm={6}>
                                          <Form.Label column sm={4}>
                                            State/Provence
                                          </Form.Label>
                                          <Col sm={9}>
                                            <Form.Select aria-label="company name">
                                              <option>Select State/ Provence</option>
                                              <option value="3">India(in)</option>
                                              <option value="1">Usa</option>
                                            </Form.Select>
                                          </Col>
                                        </Col>
                                      </Form.Group>
                                      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                        <Col sm={6}>
                                          <Form.Label column sm={4}>
                                            City
                                          </Form.Label>
                                          <Col sm={9}>
                                            <Form.Select aria-label="company name">
                                              <option>Select City</option>
                                              <option value="3">Surat</option>
                                              <option value="1">Mumbai</option>
                                            </Form.Select>
                                          </Col>
                                        </Col>
                                      </Form.Group>

                                      <Form.Group as={Row} className="mb-3 " controlId="formHorizontalEmail">
                                        <Col sm={6}>
                                          <Form.Label column sm={4}>
                                            Address
                                          </Form.Label>
                                          <Col sm={9}>
                                            <Form.Control
                                              type="name"
                                              placeholder="" />
                                          </Col>
                                        </Col>
                                      </Form.Group>
                                      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                        <Col sm={6}>
                                          <Form.Label column sm={4}>
                                            Time Zone
                                          </Form.Label>
                                          <Col sm={9}>
                                            <Form.Select aria-label="company name">
                                              <option>UTC -10:00 (Hawaii)</option>
                                              <option value="3">UTC -11:00 (Hawaii)</option>
                                              <option value="1">UTC -12:00 (Hawaii)</option>
                                            </Form.Select>
                                          </Col>
                                        </Col>
                                      </Form.Group>

                                    </Row>

                                  </Form>
                                  <div className="profile_page_button setting-page-btn">
                                                  <button type="button" class="zone-btn-save btn" onClick={() => handleUpdateUser()}>Save</button>
                                                  <button type="button" class="delete_profile_button btn" onClick={() => deleteModaSetShow(true)}>Delete</button>
                                                  <Button variant="" className="btn-null" onClick={() => setActionType('view')}>
                                                    Cancel
                                                  </Button>
                                                </div>
                                </div>
                              </Col>
                            </Row>
                          </Tab.Pane>

                        </Tab.Content >
                      </Col >
                    </Row >
                  </Tab.Container >
                </div >
              </div >
            </div >
          </Col >
        </Row >
        <Row className="mt-3">{/* <DataTable /> */}</Row>
      </Container >
      <Modal
        className="delete-location"
        show={showDeleteModal}
        onHide={deleteModalHandleClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>Delete User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this User?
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
            onClick={handleDeleteUser}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
      <ToastContainer />
    </div >
  );
};

export default UserDetails;
