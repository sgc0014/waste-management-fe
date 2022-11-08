import React, { useState, useEffect } from "react";
import { Buffer } from 'buffer';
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
import avatar from "../../assets/images/Frame.svg"
import editprofile from "../../assets/images/editprofile.svg"
import pencil from "../../assets/images/pen-to-square-regular.svg"
import serviceIcon from "../../assets/images/service.svg";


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
  updateSingleUser,
  getProfileDetails,
  postUpdateProfileDetails
} from "../../Redux/Action/userAction.js";
import { useNavigate } from "react-router-dom";
import { Avatar } from "@material-ui/core";
import mapImage from "../../assets/images/map.png";

const Profile = (props) => {
  const { show, handleClose, handleShow } = props;
  const { singleUser, allRoles, successDeleteUser, successUpdateUser, userProfile } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [InviteUserShow, setShow] = useState(false);
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Country, setCountry] = useState("");
  const [Role, setRole] = useState("");
  const [Phone, setPhone] = useState("");
  const [ActionType, setActionType] = useState("edit");
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [userId, setuserId] = useState("");
  const [TimeZone, setTimeZone] = useState("");
  const [HourFormat, setHourFormat] = useState("");
  const [Distance, setDistance] = useState("");
  const [Weight, setWeight] = useState("");
  const [Volume, setVolume] = useState("");
  const [Currency, setCurrency] = useState("");
  const [ContractId, setContractId] = useState("");


  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const InviteUserHandleClose = () => setShow(false);
  const InviteUserHandleShow = () => setShow(true);

  useEffect(() => {
    let base64Url = localStorage.getItem("token").split('.')[1]; // token you get
    let base64 = base64Url.replace('-', '+').replace('_', '/');
    let decodedData = JSON.parse(Buffer.from(base64, 'base64').toString('binary'));
    const User_Id = decodedData?.user_id;
    setuserId(User_Id);
    dispatch(getProfileDetails(User_Id));
    dispatch(getAllRoles());
  }, []);

  // useEffect(() => {
  //   if (singleUser) {
  //     setFirstName(singleUser.first_name);
  //     setLastName(singleUser.last_name);
  //     setEmail(singleUser.email);
  //     setRole(singleUser?.role?.id);
  //   }
  // }, [singleUser]);

  useEffect(() => {
    if (userProfile) {

      let { first_name, last_name, email, phone, role } = userProfile || {}
      setFirstName(first_name)
      setLastName(last_name)
      setEmail(email)
      setPhone(phone)
      setRole(role)
    }
  }, [userProfile])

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


  const contractData = {
    "country": Country,
    "timezone": TimeZone,
    "hour_format": HourFormat,
    "distance": Distance,
    "weight": Weight,
    "volume": Volume,
    "currency": Currency,
    "contract": ContractId
  };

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
      id: userId,
      first_name: FirstName,
      last_name: LastName,
      email: Email,
      // role: Role,
      phone: Phone,
      // change_password: singleUser.change_password,
      // password_complexity: singleUser.password_complexity
    };
    // dispatch(updateSingleUser(userId, createData));
    dispatch(postUpdateProfileDetails(createData));
  }

  useEffect(() => {
    if (successUpdateUser == 200) {
      dispatch(setInitialVal());
      toast.success("User updated successfully.");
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
                    <div className="city-image profile_img ">
                      {/* <p>{singleUser?.first_name?.charAt(0).toUpperCase()}</p> */}
                      <img src={userprofile} />
                      {/* <img src ={avatar}/> */}
                      <div className="profile_edit_img">
                        <label for="edit">
                          <img src={pencil} />
                        </label>
                        <Form.Check
                          type="file"
                          id="edit"
                        />
                      </div>
                    </div>
                    <div className="city-location-left profile_heading me-4">
                      <h3>{userProfile?.first_name} {userProfile?.last_name}</h3>
                      <p>{userProfile?.role} </p>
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
                            <Nav.Link eventKey="security">Security</Nav.Link>
                          </Nav.Item>
                          {(localStorage.getItem("role") == 'serviceProvider' || localStorage.getItem("role") == 'customer') &&
                            <Nav.Item>
                              <Nav.Link eventKey="MyContract">My Contract</Nav.Link>
                            </Nav.Item>}
                          <Nav.Item>
                            <Nav.Link eventKey="EventsLogs">Events & Logs</Nav.Link>
                          </Nav.Item>
                          {/* <Nav.Item>
                            <Nav.Link eventKey="settings">General Settings</Nav.Link>
                          </Nav.Item> */}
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
                                  <p>Edit Details</p>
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
                                              <Form.Control className="" type="number" placeholder="+69 6958790379" value={Phone} onChange={(e) => setPhone(e.target.value)} readOnly={ActionType == 'view'} />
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
                                                    id="accountAdmin"
                                                    checked
                                                    disabled={ActionType == 'view'}
                                                  />
                                                </div>
                                                <div className="new-user-role-title">
                                                  <Form.Group>
                                                    <Form.Label htmlFor="accountAdmin">
                                                      {userProfile?.role}
                                                    </Form.Label>
                                                    <p>
                                                      Best for business owners and company
                                                      administrators
                                                    </p>
                                                  </Form.Group>
                                                </div>
                                              </div>
                                              {
                                                ActionType != 'view' &&
                                                <div className="profile_page_button mt-5 ">
                                                  <button type="button" class="zone-btn-save btn" onClick={() => handleUpdateUser()}>Save</button>
                                                  <button type="button" class="delete_profile_button btn" onClick={() => deleteModaSetShow(true)}>Delete</button>
                                                  <Button variant="" className="btn-null">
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
                          </Tab.Pane>
                          <Tab.Pane eventKey="security" id="security">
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
                          <Tab.Pane eventKey="MyContract" id="MyContract">
                            <Row>
                              <Col lg={12}>
                                <div className="add-contact">
                                  <p>My Contract</p>
                                </div>
                              </Col>
                              <Col lg={12}>
                                <div className="mycontract-box">
                                  <Container>
                                    <Row>
                                      <Col lg={10}>
                                        <div className="add-contact">
                                          <p>Contract Details</p>
                                        </div>
                                      </Col>
                                      <Col lg={8}>
                                        <Form>
                                          <Row>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="mb-3 align-items-center"
                                                controlId="">
                                                <Form.Label column sm="5">
                                                  Contract Name
                                                  <span className="require-star">*</span>
                                                </Form.Label>
                                                <Form.Control
                                                  type="name"
                                                  placeholder="Bill"
                                                  readOnly
                                                />
                                                {/* <span className="error-msg">
                                            This field is require
                                          </span> */}
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group className="mb-3">
                                                <Form.Label column sm="5" >
                                                  Contract Type
                                                  <span className="require-star">*</span>
                                                </Form.Label>
                                                <Form.Control
                                                  type="name"
                                                  placeholder="Service Provider"
                                                  readOnly
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>Contract Start Date <span className="require-star">*</span></Form.Label>
                                                <Form.Control type="date" placeholder="Set Start Date" readOnly />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>Contract End Date <span className="require-star">*</span></Form.Label>
                                                <Form.Control type="date" placeholder="Set End Date" readOnly />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>Select Number of Zones<span className="require-star">*</span></Form.Label>
                                                <div className="select-zone-number">
                                                  <a href="#">
                                                    <div className="zone-number-box active">
                                                      <p>1-3</p>
                                                    </div>
                                                  </a>
                                                </div>
                                                <p className="form-sub-text">Customers will see this shortened version of your statement descriptor</p>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group className="mb-5" controlId="">
                                                <Form.Label>Select Number of Cities<span className="require-star">*</span></Form.Label>
                                                <div className="select-zone-number">
                                                  <a href="#">
                                                    <div className="zone-number-box active">
                                                      <p>1-3</p>
                                                    </div>
                                                  </a>
                                                </div>

                                              </Form.Group>
                                            </Col >
                                            <Col lg={12}>
                                              <Form.Group className="mb-5" controlId="">
                                                <Form.Label>Number of Vehicles<span className="require-star">*</span></Form.Label>
                                                <div className="select-zone-number">
                                                  <a href="#">
                                                    <div className="zone-number-box active">
                                                      <p>2-3</p>
                                                    </div>
                                                  </a>
                                                </div>

                                              </Form.Group>
                                            </Col >
                                            <Col lg={12}>
                                              <Form.Group className="mb-5 services-box" controlId="">
                                                <Form.Label>Service Level AGREEMENT (Single selection)<span className="require-star">*</span></Form.Label>

                                                <div className="services-agreement-box">
                                                  <div className="services-agreement-box-left">
                                                    <div className="services-image">
                                                      <img src={serviceIcon} alt="" />
                                                    </div>
                                                    <div className="services-text">
                                                      <h3 className="active" >Selection 1</h3>
                                                      <p>Use images to enhance your post flow</p>
                                                    </div>
                                                  </div>
                                                  <div className="services-agreement-box-right">
                                                    <Form.Check
                                                      name="group1"
                                                      type="radio"
                                                      id="service"
                                                    />
                                                  </div>
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>Select Services (multiple selection)<span className="require-star">*</span></Form.Label>

                                                <div className="services-agreement-box">
                                                  <div className="services-agreement-box-left">
                                                    <div className="services-image">
                                                      <img src={serviceIcon} alt="" />
                                                    </div>
                                                    <div className="services-text">
                                                      <h3 className="active">Trial</h3>
                                                      <p>Use images to enhance your post flow</p>
                                                    </div>
                                                  </div>
                                                  <div className="services-agreement-box-right">
                                                    <Form.Check
                                                      name="group3"
                                                      type="radio"
                                                      id="service"
                                                    />
                                                  </div>
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={10}>
                                              <Form className="review-contact-form">
                                                <Row>
                                                  <Col lg={12}>
                                                    <Form.Label column sm="4">
                                                      Contact Member E mail
                                                    </Form.Label>
                                                  </Col>
                                                </Row>

                                                <Row style={{ marginBottom: "8px" }}>
                                                  <Col lg={5}>
                                                    <Form.Group
                                                      className=" align-items-center"
                                                      controlId="">
                                                      <Form.Control
                                                        type="email"
                                                        placeholder="email" readOnly />
                                                      {/* <span className="error-msg">
                                                This field is require
                                              </span> */}
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={5}>
                                                    <Form.Select className="members-role-select" aria-label="Default select example" readOnly>
                                                      <option value="">Select Role</option>
                                                      <option value="">Admin</option>
                                                    </Form.Select>
                                                  </Col>
                                                  <Col lg={2}>
                                                    <div className="invite-btn">
                                                      <Button className="btn" variant="">Invited</Button>
                                                    </div>
                                                  </Col>

                                                  <Col lg={12}>
                                                    <Form.Text className="text-muted my-2 d-block">
                                                      <Nav.Link>+invite another member</Nav.Link>
                                                    </Form.Text>
                                                  </Col>
                                                </Row>


                                              </Form>
                                            </Col>
                                            <Col lg={7}>
                                              <div className="account-info">
                                                <h3>General Settings</h3>
                                              </div>
                                            </Col>
                                            <Col lg={12}>
                                              <Form>
                                                <Row className="general-border">
                                                  <Col lg={6}>
                                                    <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                                      <Form.Label column sm={4}>
                                                        Country <span className="require-star">*</span>
                                                      </Form.Label>
                                                      <Col sm={8}>
                                                        <Form.Select aria-label="Default select example" value={Country} onChange={(e) => setCountry(e.target.value)} disabled>
                                                          <option value="">Open this select menu</option>
                                                          <option>American Samoa(AS)</option>
                                                          <option>Australia (AU)</option>
                                                          <option>Greece (GR)</option>
                                                          <option>India (IN)</option>
                                                        </Form.Select>
                                                      </Col>
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={6}>
                                                    <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                                      <Form.Label column sm={4}>
                                                        Timezone <span className="require-star">*</span>
                                                      </Form.Label>
                                                      <Col sm={8}>
                                                        <Form.Select aria-label="Default select example" value={TimeZone} onChange={(e) => setTimeZone(e.target.value)} disabled>
                                                          <option value="">Open this select menu</option>
                                                          <option>(GMT+2:00) Athens</option>
                                                          <option>(UTC-04:00) Atlantic</option>
                                                          <option>(UTC−08:00) Pacific</option>
                                                        </Form.Select>
                                                      </Col>
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={6}>
                                                    <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                                      <Form.Label column sm={4}>
                                                        Hour Format <span className="require-star">*</span>
                                                      </Form.Label>
                                                      <Col sm={8}>
                                                        <Form.Select aria-label="Default select example" value={HourFormat} onChange={(e) => setHourFormat(e.target.value)} disabled>
                                                          <option value="">Open this select menu</option>
                                                          <option>24-hour clock</option>
                                                          <option>12-hour clock</option>
                                                        </Form.Select>
                                                      </Col>
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={6}>
                                                    <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                                      <Form.Label column sm={4}>
                                                        Distance <span className="require-star">*</span>
                                                      </Form.Label>
                                                      <Col sm={8}>
                                                        <Form.Select aria-label="Default select example" value={Distance} onChange={(e) => setDistance(e.target.value)} disabled>
                                                          <option value="">Open this select menu</option>
                                                          <option>Meters (m)</option>
                                                          <option>Millimeters (mm)</option>
                                                          <option>Kilometers (km)</option>
                                                          <option>Centimeters (cm)</option>
                                                        </Form.Select>
                                                      </Col>
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={6}>
                                                    <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                                      <Form.Label column sm={4}>
                                                        Weight <span className="require-star">*</span>
                                                      </Form.Label>
                                                      <Col sm={8}>
                                                        <Form.Select aria-label="Default select example" value={Weight} onChange={(e) => setWeight(e.target.value)} disabled>
                                                          <option value="">Open this select menu</option>
                                                          <option>Kilograms (Kg)</option>
                                                          <option>Milligram(mg)</option>
                                                          <option>Centigram(cg)</option>
                                                          <option>Gram(g)</option>
                                                          <option>Dekagram (dag)</option>
                                                          <option>Hectogram (hg)</option>
                                                        </Form.Select>
                                                      </Col>
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={6}>
                                                    <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                                      <Form.Label column sm={4}>
                                                        Volume <span className="require-star">*</span>
                                                      </Form.Label>
                                                      <Col sm={8}>
                                                        <Form.Select aria-label="Default select example" value={Volume} onChange={(e) => setVolume(e.target.value)} disabled>
                                                          <option value="">Open this select menu</option>
                                                          <option>Liter (L)</option>
                                                          <option>Gallon (gal)</option>
                                                          <option>Quart (qt)</option>
                                                          <option>Pint (pt)</option>
                                                        </Form.Select>
                                                      </Col>
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={6}>
                                                    <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                                      <Form.Label column sm={4}>
                                                        Currency<span className="require-star">*</span>
                                                      </Form.Label>
                                                      <Col sm={8}>
                                                        <Form.Select aria-label="Default select example" value={Currency} onChange={(e) => setCurrency(e.target.value)} disabled>
                                                          <option value="">Open this select menu</option>
                                                          <option>Dollars ($)</option>
                                                        </Form.Select>
                                                      </Col>
                                                    </Form.Group>
                                                  </Col>
                                                </Row>
                                              </Form>
                                            </Col>


                                            <Col lg={10}>
                                              <Col lg={7}>
                                                <div className="account-info">
                                                  <h3>Geofence Radius</h3>
                                                </div>
                                              </Col>
                                              <Form className="contract-map-coverage-form">
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-4 align-items-center"
                                                    controlId="">
                                                    <Form.Label column sm="4">
                                                      Enter Adress
                                                      <span className="require-star">*</span>
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="name"
                                                      placeholder="Address 01, Area, City" disabled />
                                                    {/* <span className="error-msg">
                                                  This field is require
                                                </span> */}
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="align-items-center"
                                                    controlId="">
                                                    <Form.Label column sm="3">
                                                      Location on Map
                                                      <span className="require-star">*</span>
                                                    </Form.Label>
                                                  </Form.Group>
                                                </Col>

                                                <Form.Group
                                                  as={Row}
                                                  className="mb-2"
                                                  controlId=""
                                                >

                                                  <Col sm="12">
                                                    <div className="map-box">
                                                      <img
                                                        className="img-fluid"
                                                        src={mapImage}
                                                        alt=""
                                                      />
                                                    </div>
                                                  </Col>
                                                </Form.Group>
                                                <Row>
                                                  <Col lg={5}>
                                                    <Form.Group
                                                      className="mb-4 align-items-center"
                                                      controlId="">
                                                      <Form.Label column sm="4" className="w-100">
                                                        Geofence Radius
                                                        <span className="require-star">*</span>
                                                      </Form.Label>
                                                      <Form.Select aria-label="Default select example" disabled>
                                                        <option>500 meters</option>
                                                        <option value="1">One</option>
                                                      </Form.Select>
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={7}>
                                                    <p className="form-sub-text">The geofence radius is used to determine the location entries that are associated to this place.</p>
                                                  </Col>
                                                </Row>
                                              </Form>
                                            </Col>
                                            <Col lg={12}>
                                              <div className="tab-bottom-btn">
                                                <Button className="btn-null btn pdf-btn mx-3" variant="" style={{ color: "white" }}>
                                                  Download as PDF
                                                </Button>
                                              </div>
                                            </Col>
                                          </Row>
                                        </Form>
                                      </Col>
                                    </Row>
                                  </Container>
                                </div>
                              </Col>
                            </Row>
                          </Tab.Pane>
                          <Tab.Pane eventKey="EventsLogs" id="EventsLogs">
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
                                        <Table responsive>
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

                                      </div>
                                    </Col>
                                  </Row>
                                </div>
                              </Col>
                            </Row>
                          </Tab.Pane>

                          {/* { <Tab.Pane eventKey="settings" id="settings">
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
                          </Tab.Pane> } */}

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

export default Profile;
