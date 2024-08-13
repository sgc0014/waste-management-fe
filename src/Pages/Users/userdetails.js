import React, { useState, useEffect } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Table,
  Nav,
  Modal,
  Tab,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import editdelete from "../../assets/images/editdelete.svg";
import pencil from "../../assets/images/pen-to-square-regular.svg";
import Header from "../../Components/Header";
import "../../Css/UserList.css";
import { ToastContainer, toast } from "react-toastify";
import {
  getSingleUser,
  getAllRoles,
  deleteSingleUser,
  setInitialVal,
  updateSingleUser,
  postChangePasswordeDetails,
  postChangePasswordeDetailsResponse,
} from "../../Redux/Action/userAction.js";
import {
  handleResetPassword,
  handleShowLoader,
} from "../../Redux/Action/contractAction.js";
import { useNavigate } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import { useTranslation } from "react-i18next";

const UserDetails = () => {
  const {t:translate} = useTranslation()

  const {
    singleUser,
    allRoles,
    successDeleteUser,
    successUpdateUser,
    changePasswordStatus,
    changePasswordMessage,
  } = useSelector((state) => state.userReducer);
  const { successResetPassword, showLoader } = useSelector(
    (state) => state.contractReducer
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUrl = window.location.pathname;
  var userId = currentUrl.substring(currentUrl.lastIndexOf("/") + 1);

  // const [InviteUserShow, setInviteUserShow] = useState(false);
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Role, setRole] = useState("");
  const [ActionType, setActionType] = useState("view");
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confPassowrd, setConfPassowrd] = useState("");
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  // const InviteUserHandleClose = () => setInviteUserShow(false);
  // const InviteUserHandleShow = () => setShow(true);
  const isLoading = showLoader;

  useEffect(() => {
    dispatch(getSingleUser(userId));
    dispatch(getAllRoles());
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
  };

  useEffect(() => {
    if (successDeleteUser === 204) {
      deleteModalHandleClose();
      dispatch(setInitialVal());
      toast.success("User deleted successfully.");
      navigate("/users");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteUser]);

  const handleUpdateUser = () => {
    let requiredCheck = false;
    if (FirstName === "") {
      toast.error("Please Enter First Name");
      requiredCheck = true;
    }
    if (LastName === "") {
      toast.error("Please Enter Last Name");
      requiredCheck = true;
    }
    if (Email === "") {
      toast.error("Please Enter Email");
      requiredCheck = true;
    }
    if (Role === "") {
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
      password_complexity: singleUser.password_complexity,
    };
    dispatch(updateSingleUser(userId, createData));
  };

  useEffect(() => {
    if (successUpdateUser === 200) {
      dispatch(setInitialVal());
      toast.success("User updated successfully.");
      setActionType("view");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdateUser]);

  const ResetPassword = () => {
    let requiredCheck = false;
    if (Email === "") {
      toast.error("Please enter email");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    var InviteData = {
      email: Email,
    };
    dispatch(handleShowLoader(true));
    dispatch(handleResetPassword(InviteData));
  };

  useEffect(() => {
    if (successResetPassword.status === 200) {
      toast.success(successResetPassword.data.success);
      dispatch(setInitialVal());
      dispatch(handleShowLoader(false));
    } else if (successResetPassword?.status === 400) {
      toast.error(successResetPassword?.data?.detail);
      dispatch(setInitialVal());
      dispatch(handleShowLoader(false));
    }
  }, [successResetPassword]);

  const handleChangePassword = () => {
    let complexPassRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (currentPassword === "") {
      toast.error("Please Enter Current Password");
      return;
    }
    if (
      !complexPassRegex.test(newPassword) &&
      singleUser?.password_info?.password_complexity
    ) {
      toast.error(
        "Password must contain at least 8 characters, 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character"
      );
      return;
    }
    if (newPassword === "") {
      toast.error("Please Enter New Password");
      return;
    }
    if (confPassowrd === "") {
      toast.error("Please Enter Confirm Password");
      return;
    }
    if (newPassword !== confPassowrd) {
      toast.error("Password and Confirm password did not match");
      return;
    }
    if (newPassword.trim().length < 6) {
      toast.error("Password must contain at least 6 characters");
      return;
    }
    let changePasswordPayload = {
      cur_password: currentPassword,
      password: newPassword,
      password2: confPassowrd,
    };
    dispatch(postChangePasswordeDetails(changePasswordPayload));
  };

  useEffect(() => {
    if (changePasswordStatus === 200) {
      toast.success(changePasswordMessage);
    }
    if (changePasswordMessage && changePasswordStatus !== 200) {
      toast.error(changePasswordMessage);
    }
    dispatch(postChangePasswordeDetailsResponse({}));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changePasswordStatus]);

  return (
    <LayoutContainer>
      {isLoading ? (
        <div className="loader-box">
          <div className="loader"></div>
        </div>
      ) : null}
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
                      <div className="city-image profile_img user-view">
                        <p>{singleUser?.first_name?.charAt(0).toUpperCase()}</p>
                        {/* <img src={userprofile} /> */}
                        <div className="profile_edit_img">
                          <label htmlFor="edit">
                            <img src={pencil} alt="pencilIcon" />
                          </label>
                          <Form.Check type="file" id="edit" />
                        </div>
                      </div>
                      <div className="city-location-left profile_heading me-4">
                        <h3>
                          {singleUser.first_name} {singleUser.last_name}
                        </h3>
                        <p>{singleUser?.role?.name} </p>
                      </div>
                    </div>
                    <div className="city-details-text profile-details-text ">
                      <div className="city-location profile_location justify-content-end">
                        <div className="city-location-right ">
                          <Nav.Link href="/users">
                            <Button
                              className="city-location-btn-delete "
                              variant=""
                            >
                              {translate("User List")}{" "}
                            </Button>
                          </Nav.Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="city-details-tabs">
                    <Tab.Container
                      id="left-tabs-example"
                      defaultActiveKey="overview"
                    >
                      <Row>
                        <Col sm={12}>
                          <Nav
                            variant="pills"
                            className="city-details-tabs-list"
                          >
                            <Nav.Item>
                              <Nav.Link eventKey="overview">
                                {translate("Details")}{" "}
                              </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                              <Nav.Link eventKey="contacts">
                                {translate("Security")}
                              </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                              <Nav.Link eventKey="customers">
                                {translate("Event & Logs")}
                              </Nav.Link>
                            </Nav.Item>
                          </Nav>
                        </Col>
                      </Row>
                      <Row>
                        <Col sm={12}>
                          <Tab.Content className="city-details-tabs-data">
                            <Tab.Pane
                              eventKey="overview"
                              id="overview"
                              className="profile_tab_content"
                            >
                              <Row>
                                <Col lg={12}>
                                  <div className="add-contact">
                                    <p>{translate("User Details")}</p>
                                  </div>
                                </Col>
                                <Col lg={12}>
                                  <div className="contact-box">
                                    <Row>
                                      <Col lg={6}>
                                        <div className="profilePage_details">
                                          <Row>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate("First Name")}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="name"
                                                  placeholder="Name"
                                                  value={FirstName}
                                                  onChange={(e) =>
                                                    setFirstName(e.target.value)
                                                  }
                                                  readOnly={
                                                    ActionType === "view"
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate("Last Name")}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="name"
                                                  placeholder="Name"
                                                  value={LastName}
                                                  onChange={(e) =>
                                                    setLastName(e.target.value)
                                                  }
                                                  readOnly={
                                                    ActionType === "view"
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate("Email")}{" "}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="email"
                                                  placeholder="emma@gmail.com"
                                                  value={Email}
                                                  onChange={(e) =>
                                                    setEmail(e.target.value)
                                                  }
                                                  readOnly={
                                                    ActionType === "view"
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate("Phone")}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="number"
                                                  placeholder="+69 6958790379"
                                                  readOnly={
                                                    ActionType === "view"
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="security-options-heading"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate("Role")}
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <div className="administrator">
                                                {allRoles?.results?.map(
                                                  (data) => {
                                                    return (
                                                      <div className="new-user-role-list">
                                                        <div className="new-user-role-check">
                                                          <Form.Check
                                                            inline
                                                            type="checkbox"
                                                            id="accountAdmin"
                                                            checked={
                                                              Role === data.id
                                                            }
                                                            onChange={() =>
                                                              setRole(data.id)
                                                            }
                                                            disabled={
                                                              ActionType ===
                                                              "view"
                                                            }
                                                          />
                                                        </div>
                                                        <div className="new-user-role-title">
                                                          <Form.Group>
                                                            <Form.Label htmlFor="accountAdmin">
                                                              {data.name}
                                                            </Form.Label>
                                                            <p>
                                                              Best for business
                                                              owners and company
                                                              administrators
                                                            </p>
                                                          </Form.Group>
                                                        </div>
                                                      </div>
                                                    );
                                                  }
                                                )}
                                                {ActionType !== "view" && (
                                                  <div className="profile_page_button">
                                                    <button
                                                      type="button"
                                                      className="zone-btn-save btn"
                                                      onClick={() =>
                                                        handleUpdateUser()
                                                      }
                                                    >
                                                      {translate("Save")}{" "}
                                                    </button>
                                                    <button
                                                      type="button"
                                                      className="delete_profile_button btn"
                                                      onClick={() =>
                                                        deleteModaSetShow(true)
                                                      }
                                                    >
                                                      {translate("Delete")}
                                                    </button>
                                                    <Button
                                                      variant=""
                                                      className="btn-null"
                                                      onClick={() =>
                                                        setActionType("view")
                                                      }
                                                    >
                                                      {translate("Cancel")}
                                                    </Button>
                                                  </div>
                                                )}
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </Col>
                                      <Col lg={6}>
                                        <div className="city-location-right text-right">
                                          {ActionType === "view" && (
                                            <button
                                              onClick={() =>
                                                deleteModaSetShow(true)
                                              }
                                              style={{ cursor: "pointer" }}
                                            >
                                              <img src={editdelete} alt="" />
                                            </button>
                                          )}
                                          <Button
                                            className="city-location-btn-delete ms-3"
                                            variant=""
                                            onClick={() =>
                                              setActionType("edit")
                                            }
                                            disabled={ActionType === "edit"}
                                          >
                                            {translate("Edit")}{" "}
                                          </Button>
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
                                    <p>{translate("Security")} </p>
                                  </div>
                                </Col>
                                <Col lg={12}>
                                  <div className="contact-box">
                                    <Row>
                                      <Col lg={6}>
                                        <div className="profilePage_details">
                                          <Row>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate(
                                                    "Current Password"
                                                  )}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="password"
                                                  placeholder={translate(
                                                    "Password"
                                                  )}
                                                  onChange={(e) =>
                                                    setCurrentPassword(
                                                      e.target.value
                                                    )
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}></Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate("New Password")}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="password"
                                                  placeholder={translate(
                                                    "Password"
                                                  )}
                                                  onChange={(e) =>
                                                    setNewPassword(
                                                      e.target.value
                                                    )
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate(
                                                    "Confirm New Password"
                                                  )}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="password"
                                                  placeholder={translate(
                                                    "Password"
                                                  )}
                                                  onChange={(e) =>
                                                    setConfPassowrd(
                                                      e.target.value
                                                    )
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                          </Row>
                                        </div>
                                      </Col>
                                    </Row>
                                    <div className="profile_page_button">
                                      <button
                                        type="button"
                                        className="zone-btn-save btn"
                                        onClick={handleChangePassword}
                                      >
                                        {translate("Update")}
                                      </button>
                                      <Button
                                        variant=""
                                        className="btn-null"
                                        onClick={() => {}}
                                      >
                                        {translate("Cancel")}
                                      </Button>
                                      {(localStorage.getItem("role") ===
                                        "admin" ||
                                        localStorage.getItem("role") ===
                                          "serviceProvider" ||
                                        localStorage.getItem("role") ===
                                          "serviceProviderAdminUser") && (
                                        <button
                                          type="button"
                                          className="zone-btn-save btn"
                                          onClick={ResetPassword}
                                        >
                                          {translate("Reset Password")}{" "}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </Col>
                              </Row>
                            </Tab.Pane>
                            <Tab.Pane eventKey="customers" id="customers">
                              <Row>
                                <Col lg={6}>
                                  <div className="add-contact">
                                    <p className="tab-title">
                                      {translate("Event & Logs")}
                                    </p>
                                  </div>
                                </Col>
                              </Row>
                              <Row>
                                <Col lg={12}>
                                  <div className="dashboard-table-box mt-0">
                                    <Row>
                                      <Col lg={12}>
                                        <div className="security-options-heading">
                                          <label className="form-label">
                                            {translate("Login Sessions")}
                                          </label>
                                        </div>
                                      </Col>
                                      <Col lg={8}>
                                        <div className="profile_events">
                                          <Table responsive>
                                            <thead>
                                              <tr>
                                                <th>{translate("Location")}</th>
                                                <th>{translate("Device")}</th>
                                                <th>
                                                  {translate("IP Address")}
                                                </th>
                                                <th>{translate("Time")}</th>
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
                                            <div className="security-options-heading">
                                              <label className="form-label">
                                                {translate("Events")}
                                              </label>
                                            </div>
                                            <div className="downloadReport">
                                              <Button
                                                className="Download_Report_button"
                                                variant=""
                                              >
                                                {translate("Download Report")}{" "}
                                              </Button>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Invoice
                                                <strong>#WER-45670</strong>{" "}
                                                <span className="blue-span">
                                                  In Progress
                                                </span>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Sean Bean has made payment to
                                                <strong>#XRS-45670</strong>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Invoice
                                                <strong>#KIO-45656</strong>
                                                status has changed from{" "}
                                                <span className="pending-status">
                                                  Pending
                                                </span>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Invoice
                                                <strong>#KIO-45656</strong>{" "}
                                                status has changed from In
                                                Transit to
                                                <span className="approved-status">
                                                  Approved
                                                </span>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Melody Macy has made payment to
                                                <strong>#XRS-45670</strong>{" "}
                                                <span className="blue-span">
                                                  In Progress
                                                </span>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>

                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Melody Macy has made payment to
                                                <strong>#XRS-45670</strong>{" "}
                                                <span className="blue-span">
                                                  In Progress
                                                </span>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Invoice
                                                <strong>#LOP-45640</strong> has
                                                been
                                                <span className="declined-status">
                                                  Declined
                                                </span>
                                              </p>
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
          <Row>{/* <DataTable /> */}</Row>
        </Container>
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={deleteModalHandleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>{translate("Delete User")}</Modal.Title>
          </Modal.Header>
          <Modal.Body>{translate("Are you sure you want to delete this User?")}</Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={deleteModalHandleClose}
            >
            {translate("Cancel")}  
            </Button>

            <Button variant="" className="delete" onClick={handleDeleteUser}>
           {translate("Delete")} 
            </Button>
          </Modal.Footer>
        </Modal>
        <ToastContainer />
      </div>
    </LayoutContainer>
  );
};

export default UserDetails;
