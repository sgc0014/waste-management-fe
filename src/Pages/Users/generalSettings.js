import React, { useState, useEffect } from "react";
import { Col, Row, Form, Container, Button, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import "../../Css/UserList.css";
import { ToastContainer, toast } from "react-toastify";
import {
  getSingleUser,
  getAllRoles,
  deleteSingleUser,
  setInitialVal,
  // updateSingleUser,
  getCompanyDetail,
  UpdateCompanyDetails,
  addCompanyDetails,
} from "../../Redux/Action/userAction.js";
import { useNavigate } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";

const GeneralSettings = () => {
  const {
    // singleUser,
    successDeleteUser,
    successUpdateUser,
    companyDetails,
    successUpdateCompanyDetails,
    addedCompanyDetails,
    currentAction,
  } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { AuthData } = useSelector((state) => state.authReducer);
  const { user_id } = AuthData || {};
  // const [InviteUserShow, setInviteUserShow] = useState(false);
  // const [FirstName, setFirstName] = useState("");
  // const [LastName, setLastName] = useState("");
  // const [Email, setEmail] = useState("");
  // const [Role, setRole] = useState("");
  // const [ActionType, setActionType] = useState("edit");
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [userId, setuserId] = useState("");
  const [CompanyName, setCompanyName] = useState("");
  const [CompanyCountry, setCompanyCountry] = useState("");
  const [CompanyState, setCompanyState] = useState("");
  const [CompanyCity, setCompanyCity] = useState("");
  const [CompanyAddress, setCompanyAddress] = useState("");
  const [CompanyTimezone, setCompanyTimezone] = useState("");

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  // const InviteUserHandleClose = () => setInviteUserShow(false);
  // const InviteUserHandleShow = () => setInviteUserShow(true);

  useEffect(() => {
    setuserId(user_id);
    dispatch(getSingleUser(user_id));
    dispatch(getAllRoles());
    dispatch(getCompanyDetail(user_id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    if (companyDetails) {
      let { address, city, company_name, country, state, time_zone } =
        companyDetails || {};
      setCompanyAddress(address);
      setCompanyCity(city);
      setCompanyName(company_name);
      setCompanyCountry(country);
      setCompanyState(state);
      setCompanyTimezone(time_zone);
    }
  }, [companyDetails]);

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

  // const handleUpdateUser = () => {
  //   let requiredCheck = false;
  //   if (FirstName === "") {
  //     toast.error("Please Enter First Name");
  //     requiredCheck = true;
  //   }
  //   if (LastName === "") {
  //     toast.error("Please Enter Last Name");
  //     requiredCheck = true;
  //   }
  //   if (Email === "") {
  //     toast.error("Please Enter Email");
  //     requiredCheck = true;
  //   }
  //   if (Role === "") {
  //     toast.error("Please select role");
  //     requiredCheck = true;
  //   }
  //   if (requiredCheck) {
  //     return false;
  //   }
  //   const createData = {
  //     first_name: FirstName,
  //     last_name: LastName,
  //     email: Email,
  //     role: Role,
  //     change_password: singleUser.change_password,
  //     password_complexity: singleUser.password_complexity,
  //   };
  //   dispatch(updateSingleUser(userId, createData));
  // };

  useEffect(() => {
    if (successUpdateUser === 200) {
      dispatch(setInitialVal());
      toast.success("User updated successfully.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdateUser]);

  const handleUpdateCompanyDetails = () => {
    if (CompanyName === "") {
      toast.error("Please Enter Company Name");
      return;
    }
    if (CompanyCountry === "") {
      toast.error("Please Enter Company Name");
      return;
    }
    if (CompanyState === "") {
      toast.error("Please Enter Company Name");
      return;
    }
    if (CompanyCity === "") {
      toast.error("Please Enter Company Name");
      return;
    }
    if (CompanyAddress === "") {
      toast.error("Please Enter Company Name");
      return;
    }
    if (CompanyTimezone === "") {
      toast.error("Please Enter Company Name");
      return;
    }

    let apiPayload = {
      company_name: CompanyName,
      country: CompanyCountry,
      state: CompanyState,
      city: CompanyCity,
      address: CompanyAddress,
      time_zone: CompanyTimezone,
      user: userId,
    };

    if (companyDetails?.id) {
      dispatch(UpdateCompanyDetails(apiPayload));
      return;
    }

    dispatch(addCompanyDetails(apiPayload));
  };

  useEffect(() => {
    if (currentAction === "POST_ADD_COMPANY_DETAILS") {
      if (
        addedCompanyDetails.status === 201 ||
        addedCompanyDetails.status === 200
      ) {
        toast.success("Company Details Added Successfully");
      }
    }
    if (currentAction === "SUCCESS_UPDATE_COMPANY_SETTING") {
      if (
        successUpdateCompanyDetails.status === 201 ||
        successUpdateCompanyDetails.status === 200
      ) {
        toast.success("Company Details Updated Successfully");
      }
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Row>
              <Col lg={6}>
                <div className="add-contact my-4">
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
                          <Form.Control
                            type="text"
                            placeholder=""
                            value={CompanyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                          />
                        </Col>
                      </Col>

                      <Form.Group
                        as={Row}
                        className="mb-0"
                        controlId="formHorizontalEmail"
                      >
                        <Col sm={6}>
                          <Form.Label column sm={4}>
                            Country
                          </Form.Label>
                          <Col sm={9}>
                            <Form.Select
                              aria-label="company name"
                              value={CompanyCountry}
                              onChange={(e) =>
                                setCompanyCountry(e.target.value)
                              }
                            >
                              <option>Select Country</option>
                              <option value="3">India(in)</option>
                              <option value="1">Usa</option>
                            </Form.Select>
                          </Col>
                        </Col>
                      </Form.Group>
                      <Form.Group
                        as={Row}
                        className="mb-0"
                        controlId="formHorizontalEmail"
                      >
                        <Col sm={6}>
                          <Form.Label column sm={4}>
                            State/Province
                          </Form.Label>
                          <Col sm={9}>
                            <Form.Select
                              aria-label="company name"
                              value={CompanyState}
                              onChange={(e) => setCompanyState(e.target.value)}
                            >
                              <option>Select State/Province</option>
                              <option value="Gujarat">Gujarat</option>
                              <option value="Maharashtra">Maharashtra</option>
                            </Form.Select>
                          </Col>
                        </Col>
                      </Form.Group>
                      <Form.Group
                        as={Row}
                        className="mb-0"
                        controlId="formHorizontalEmail"
                      >
                        <Col sm={6}>
                          <Form.Label column sm={4}>
                            City
                          </Form.Label>
                          <Col sm={9}>
                            <Form.Select
                              aria-label="company name"
                              value={CompanyCity}
                              onChange={(e) => setCompanyCity(e.target.value)}
                            >
                              <option>Select City</option>
                              <option value="3">Surat</option>
                              <option value="1">Mumbai</option>
                            </Form.Select>
                          </Col>
                        </Col>
                      </Form.Group>

                      <Form.Group
                        as={Row}
                        className="mb-3 "
                        controlId="formHorizontalEmail"
                      >
                        <Col sm={6}>
                          <Form.Label column sm={4}>
                            Address
                          </Form.Label>
                          <Col sm={9}>
                            <Form.Control
                              type="name"
                              value={CompanyAddress}
                              onChange={(e) =>
                                setCompanyAddress(e.target.value)
                              }
                              placeholder=""
                            />
                          </Col>
                        </Col>
                      </Form.Group>
                      <Form.Group
                        as={Row}
                        className="mb-4"
                        controlId="formHorizontalEmail"
                      >
                        <Col sm={6}>
                          <Form.Label column sm={4}>
                            Time Zone
                          </Form.Label>
                          <Col sm={9}>
                            <Form.Select
                              aria-label="company name"
                              value={CompanyTimezone}
                              onChange={(e) =>
                                setCompanyTimezone(e.target.value)
                              }
                            >
                              <option value="0">UTC -10:00 (Hawaii)</option>
                              <option value="1">UTC -11:00 (Hawaii)</option>
                              <option value="2">UTC -12:00 (Hawaii)</option>
                            </Form.Select>
                          </Col>
                        </Col>
                      </Form.Group>
                    </Row>
                  </Form>
                  <div className="profile_page_button setting-page-btn">
                    <button
                      type="button"
                      class="zone-btn-save btn"
                      onClick={() => handleUpdateCompanyDetails()}
                    >
                      Save
                    </button>
                    {/* <button type="button" class="delete_profile_button btn" onClick={() => deleteModaSetShow(true)}>Delete</button> */}
                    <Button
                      variant=""
                      className="btn-null"
                      // onClick={() => setActionType("view")}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </Col>
            </Row>
          </Row>
          <Row className="mt-3">{/* <DataTable /> */}</Row>
        </Container>
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={deleteModalHandleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete User</Modal.Title>
          </Modal.Header>
          <Modal.Body>Are you sure you want to delete this User?</Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={deleteModalHandleClose}
            >
              Cancel
            </Button>

            <Button variant="" className="delete" onClick={handleDeleteUser}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
        <ToastContainer />
      </div>
    </LayoutContainer>
  );
};

export default GeneralSettings;
