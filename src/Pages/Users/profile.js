import React, { useState } from "react";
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
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addInviteUser from "../../assets/images/add-Invite-User.svg";
import { HiFilter } from 'react-icons/hi';
import Header from "../../Components/Header";
import "../../Css/UserList.css";
import { DataTable } from "../../Components";

const UserDetails = (props) => {
    console.log("user profile page");
  const { show, handleClose, handleShow } = props;
  const [InviteUserShow, setShow] = useState(false);

  const InviteUserHandleClose = () => setShow(false);
  const InviteUserHandleShow = () => setShow(true);
  console.log("Places");
  return (
    <div className="dashboard-view w-100">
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
                        <p>E</p>
                      </div>
                      <div className="city-location-left profile_heading">
                            <h3>Emma Smith</h3>
                            <p>Administrator </p>
                          </div>
                        </div>
                      <div className="city-details-text profile-details-text ">
                        <div className="city-location profile_location">
                          
                          <div className="city-location-right">
                            <Button className="city-location-btn-delete" variant="">Edit</Button>
                          </div>
                        </div>
                        
                      </div>
                    </div>
                    <div className="city-details-tabs">
                      <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                        <Row>
                          <Col sm={12}>
                            <Nav variant="pills" className="city-details-tabs-list" >
                              <Nav.Item>
                                <Nav.Link eventKey="overview">Details</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="contacts">Security</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="customers">Events & Logs</Nav.Link>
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
                                                            <Form.Control className="" type="name" placeholder="Name" />
                                                            </Form.Group>
                                                        </Col>
                                                        <Col lg={6}>
                                                        <Form.Group className="mb-3" controlId="">
                                                            <Form.Label>Last Name</Form.Label>
                                                            <Form.Control className="" type="name" placeholder="Name" />
                                                            </Form.Group>
                                                        </Col>
                                                        <Col lg={6}>
                                                        <Form.Group className="mb-3" controlId="">
                                                            <Form.Label>Email</Form.Label>
                                                            <Form.Control className="" type="email" placeholder="emma@gmail.com" />
                                                            </Form.Group>
                                                        </Col>
                                                        <Col lg={6}>
                                                        <Form.Group className="mb-3" controlId="">
                                                            <Form.Label>Phone</Form.Label>
                                                            <Form.Control className="" type="number" placeholder="+69 6958790379" />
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
                                                                <div className="new-user-role-list">
                                                                    <div className="new-user-role-check">
                                                                    <Form.Check
                                                                        inline
                                                                        type="checkbox"
                                                                        id="accountAdmin" />
                                                                    </div>
                                                                    <div className="new-user-role-title">
                                                                    <Form.Group>
                                                                        <Form.Label htmlFor="accountAdmin">Administrator</Form.Label>
                                                                        <p>Best for business owners and company administrators</p>
                                                                    </Form.Group>
                                                                    </div>
                                                                </div>
                                                                <div className="new-user-role-list">
                                                                    <div className="new-user-role-check">
                                                                    <Form.Check
                                                                        inline
                                                                        type="checkbox"
                                                                        id="accountAdmin" />
                                                                    </div>
                                                                    <div className="new-user-role-title">
                                                                    <Form.Group>
                                                                        <Form.Label htmlFor="accountAdmin">Administrator</Form.Label>
                                                                        <p>Best for business owners and company administrators</p>
                                                                    </Form.Group>
                                                                    </div>
                                                                </div>
                                                                <div className="new-user-role-list">
                                                                    <div className="new-user-role-check">
                                                                    <Form.Check
                                                                        inline
                                                                        type="checkbox"
                                                                        id="accountAdmin" />
                                                                    </div>
                                                                    <div className="new-user-role-title">
                                                                    <Form.Group>
                                                                        <Form.Label htmlFor="accountAdmin">Operator</Form.Label>
                                                                        <p>Best for business owners and company administrators</p>
                                                                    </Form.Group>
                                                                    </div>
                                                                </div>
                                                                <div className="new-user-role-list">
                                                                    <div className="new-user-role-check">
                                                                    <Form.Check
                                                                        inline
                                                                        type="checkbox"
                                                                        id="accountAdmin" />
                                                                    </div>
                                                                    <div className="new-user-role-title">
                                                                    <Form.Group>
                                                                        <Form.Label htmlFor="accountAdmin">Reporter</Form.Label>
                                                                        <p>Best for business owners and company administrators</p>
                                                                    </Form.Group>
                                                                    </div>
                                                                </div>
                                                                <div className="new-user-role-list border-none">
                                                                    <div className="new-user-role-check">
                                                                    <Form.Check
                                                                        inline
                                                                        type="checkbox"
                                                                        id="accountAdmin" />
                                                                    </div>
                                                                    <div className="new-user-role-title">
                                                                    <Form.Group>
                                                                        <Form.Label htmlFor="accountAdmin">Service & Support (Help desk)</Form.Label>
                                                                        <p>Best for business owners and company administrators</p>
                                                                    </Form.Group>
                                                                    </div>
                                                                </div>
                                                                <div className="profile_page_button">
                                                                    <button type="button" class="zone-btn-save btn">Save</button>
                                                                    <button type="button" class="delete_profile_button btn">Delete</button>
                                                                    <Button variant="" className="btn-null" onClick={InviteUserHandleClose}>
                                                                    Cancel
                                                                    </Button>
                                                            </div>
                                                            </div>
                                                        </Col> 
                                                    </Row>
                                                </div>
                                            </Col>
                                            <Col lg={6}>
                                                
                                            <div className="city-location-right text-right">
                            <Button className="city-location-btn-delete" variant="">Edit</Button>
                          </div>
                                            </Col>
                                        </Row>
                                    </div>
                                  </Col>
                                </Row>
                              </Tab.Pane>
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
                                            <Col lg={6}>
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
                                                                <td>23 seconds ago</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Australia</td>
                                                                <td>Chrome - Windows</td>
                                                                <td>207.34.43.19</td>
                                                                <td>23 seconds ago</td>
                                                            </tr>
                                                        </tbody>
                                                    </Table>
                                                </div>
                                            </Col>
                                            <Col lg={12}>
                                                <div className="events">
                                                    <div className="e_heading">
                                                        <div class="security-options-heading">
                                                            <label class="form-label" for="">Login Sessions</label>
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
                                                            <p>Invoice<strong>#KIO-45656</strong>status has changed from <span className="blue-span">Pending</span></p>
                                                        </div>
                                                        <div className="events_date">
                                                            <p>20 Jun 2022, 9:23 pm</p>
                                                        </div>
                                                    </div>
                                                    <div className="events_d">
                                                        <div className="e-details">
                                                            <p>Invoice<strong>#KIO-45656</strong> status has changed from In Transit to<span className="blue-span">Approved</span></p>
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
                                                            <p>Melody Macy has made payment to<strong>#XRS-45670</strong> <span className="blue-span">In Progress</span></p>
                                                        </div>
                                                        <div className="events_date">
                                                            <p>20 Jun 2022, 9:23 pm</p>
                                                        </div>
                                                    </div>
                                                    <div className="events_d">
                                                        <div className="e-details">
                                                            <p>Invoice<strong>#LOP-45640</strong> has been<span className="blue-span">In Progress</span></p>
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
                                                            <p>Max Smith has made payment to<strong>#SDK-45670</strong> <span className="blue-span">In Progress</span></p>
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
                          
                            </Tab.Content>
                          </Col>
                        </Row>
                      </Tab.Container>
                    </div>
                  </div>
            </div>
          </Col>
        </Row>
        <Row className="mt-3">{/* <DataTable /> */}</Row>
      </Container>
    </div>
  );
};

export default UserDetails;
