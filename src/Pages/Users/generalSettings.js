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

const GeneralSettings = (props) => {
  const { show, handleClose, handleShow } = props;
  const { singleUser, allRoles, successDeleteUser, successUpdateUser } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [InviteUserShow, setShow] = useState(false);
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Role, setRole] = useState("");
  const [ActionType, setActionType] = useState("edit");
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [userId, setuserId] = useState("");

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const InviteUserHandleClose = () => setShow(false);
  const InviteUserHandleShow = () => setShow(true);

  useEffect(() => {
    let base64Url = localStorage.getItem("token").split('.')[1]; // token you get
    let base64 = base64Url.replace('-', '+').replace('_', '/');
    let decodedData = JSON.parse(Buffer.from(base64, 'base64').toString('binary'));
    const User_Id = decodedData?.user_id;
    setuserId(User_Id);
    dispatch(getSingleUser(User_Id));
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
    if (successDeleteUser === 204) {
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
      password_complexity: singleUser.password_complexity
    };
    dispatch(updateSingleUser(userId, createData));
  }

  useEffect(() => {
    if (successUpdateUser === 200) {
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
                        <Form.Select aria-label="company name">
                          <option>Company Name</option>
                          <option value="3">Google</option>
                          <option value="1">Tcs</option>
                        </Form.Select>
                      </Col>
                    </Col>

                    <Form.Group as={Row} className="mb-0" controlId="formHorizontalEmail">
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
                    <Form.Group as={Row} className="mb-0" controlId="formHorizontalEmail">
                      <Col sm={6}>
                        <Form.Label column sm={4}>
                          State/Provence
                        </Form.Label>
                        <Col sm={9}>
                          <Form.Select aria-label="company name">
                            <option>Select State/ Provence</option>
                            <option value="3">Gujarat</option>
                            <option value="1">Maharashtra</option>
                          </Form.Select>
                        </Col>
                      </Col>
                    </Form.Group>
                    <Form.Group as={Row} className="mb-0" controlId="formHorizontalEmail">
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
                    <Form.Group as={Row} className="mb-4" controlId="formHorizontalEmail">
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

export default GeneralSettings;
