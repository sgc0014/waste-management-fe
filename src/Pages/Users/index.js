import React, { useState, useMemo, useEffect } from "react";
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
} from "react-bootstrap";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import CustomPagination from "../../CustomPagination";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addInviteUser from "../../assets/images/add-Invite-User.svg";
import { HiFilter } from "react-icons/hi";
import Header from "../../Components/Header";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import moment from "moment";
import "../../Css/UserList.css";
import { DataTable } from "../../Components";
import {
  getAllCustomerUsers,
  setInitialVal,
  getAllRoles,
  AddCustomerUser,
  InviteCustomerUser
} from "../../Redux/Action/userAction.js";

let PageSize = 10;

const Users = (props) => {
  const { show, handleClose, handleShow } = props;
  const dispatch = useDispatch();
  const { allCustomerUsers, allRoles, successAddCustomerUser, successInviteCustomerUser } = useSelector((state) => state.userReducer);
  const [InviteUserShow, setShow] = useState(false);
  const [addUserShow, setAddShow] = useState(false);
  const [userView, userSetShow] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectAllUsers, setselectAllUsers] = useState(false);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [editUserShow, editUserSetShow] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [CurrentPageZone, setCurrentPageZone] = useState(1);
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [Role, setRole] = useState("");
  const [ChangePassword, setChangePassword] = useState(false);
  const [PasswordComplexity, setPasswordComplexity] = useState(false);
  const [ActionType, setActionType] = useState("");
  const [ActionId, setActionId] = useState("");

  const editUserHandleClose = () => editUserSetShow(false);
  const editUserHandleShow = () => editUserSetShow(true);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const InviteUserHandleClose = () => setShow(false);
  const InviteUserHandleShow = () => setShow(true);
  const addUserHandleClose = () => setAddShow(false);
  const userViewHandleClose = () => userSetShow(false);
  const userViewHandleShow = () => userSetShow(true);

  const addUserHandleShow = (type) => {
    setActionType(type);
    setAddShow(true);
    dispatch(getAllRoles());
  };

  useEffect(() => {
    dispatch(getAllCustomerUsers());
  }, []);

  /* start checkbox */
  const handleAllChange = (e) => {
    setselectAllUsers(e.target.checked);
    let newDatas = [];
    currentTableData?.map((data) => {
      if (CheckboxList.length > 0) {
        newDatas = CheckboxList?.map((Checkbox) => {
          return { ...Checkbox, [data.id]: e.target.checked };
        });
      } else {
        newDatas = { ...newDatas, [data.id]: e.target.checked };
      }
    });
    setCheckboxList(newDatas);
  };

  const handleSingleChecked = (e, id) => {
    setselectAllUsers(false);
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };

  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      Object.keys(CheckboxList).map((key, i) => {
        if (CheckboxList[key]) {
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    }
  }, [CheckboxList]);

  const clearAllCheckbox = () => {
    setCheckboxList([]);
    setbuttonVisible(false);
  };
  /* end checkbox */

  const allUsers = {
    results: [
      {
        id: 1,
        username: "Emma Smith",
        email: "emma@email.com",
        role: "Account Admin",
        status: "Active",
        lastlogin: "3 days ago",
        joinedDate: "10 Mar 2022, 22:00",
      },
      {
        id: 2,
        username: "Emma Smith",
        email: "emma@email.com",
        role: "Account Admin",
        status: "Invited",
        lastlogin: "3 days ago",
        joinedDate: "10 Mar 2022, 22:00",
      },
    ],
  };

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allCustomerUsers?.results?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, allCustomerUsers?.results]);

  const handleCreateUser = () => {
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
    if (ActionType == 'add' && Password == "") {
      toast.error("Please Enter Password");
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
      password: Password,
      role: Role,
      change_password: ChangePassword,
      password_complexity: PasswordComplexity
    };
    if (ActionType == 'invite') {
      dispatch(InviteCustomerUser(createData));
    }
    else {
      dispatch(AddCustomerUser(createData));
    }
  }

  useEffect(() => {
    if (successAddCustomerUser == 201) {
      dispatch(getAllCustomerUsers());
      addUserHandleClose();
      dispatch(setInitialVal());
      toast.success("User Created Successfully.");
    }
  }, [successAddCustomerUser]);

  useEffect(() => {
    if (successInviteCustomerUser == 201) {
      dispatch(getAllCustomerUsers());
      addUserHandleClose();
      dispatch(setInitialVal());
      toast.success("An invitation was successfully sent to this user.");
    }
  }, [successInviteCustomerUser]);

  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
          <Col lg={12}>
            <div className="dashboard-table-box">
              <div className="table-top">
                <div className="table-top-left">
                  <Form.Group className="search-box" controlId="formBasicEmail">
                    <BiSearch />
                    <Form.Control type="search" placeholder="Search" />
                  </Form.Group>
                  <div className="filter-box">
                    <Button
                      variant=""
                      className="btn btn-filter"
                      onClick={() => setShowFilterModal(!false)}
                    >
                      <HiFilter /> Filter
                    </Button>
                    {showFilterModal === true ? (
                      <div className="filter-model" show={showFilterModal}>
                        <div className="filter-header">
                          <h3>Filter Options</h3>
                        </div>
                        <div className="filter-body">
                          <Row>
                            <Col lg={12}>
                              <Form.Group className=" " controlId="">
                                <Form.Label>
                                  Role
                                  <span className="require-star">*</span>{" "}
                                </Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option>Select Attribute </option>
                                </Form.Select>
                              </Form.Group>
                            </Col>
                            <Col lg={12}>
                              <Form.Group className=" " controlId="">
                                <Form.Label>
                                  Status
                                  <span className="require-star">*</span>{" "}
                                </Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option>Select Attribute </option>
                                </Form.Select>
                              </Form.Group>
                            </Col>
                          </Row>
                        </div>
                        <div className="filter-footer modal-footer">
                          <div className="model-footer-left"></div>
                          <div className="model-footer-right">
                            <button
                              type="button"
                              class="btn-null btn"
                              onClick={() => setShowFilterModal(false)}
                            >
                              Cancel
                            </button>
                            <button type="button" class="btn-fill btn">
                              Save Place
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="table-top-right">
                  {buttonVisible ? (
                    <div className="delete-items">
                      <a href="#">
                        <span>1</span> Selected
                      </a>
                      <Button className="btn-delete" variant="">
                        Delete Selected
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant=""
                      className="btn invite-user-btn"
                      onClick={() => addUserHandleShow('invite')}
                    >
                      <img src={addInviteUser} alt="" /> Invite User
                    </Button>
                  )}

                  {!buttonVisible ? (
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={() => addUserHandleShow('add')}
                    >
                      <img src={addIconColor} alt="" /> Add User
                    </Button>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="dashboard-table user-list-table">
                <Table>
                  <thead>
                    <tr>
                      <th>
                        <Form.Check
                          className="table-check-box"
                          aria-label="option 1"
                          checked={selectAllUsers}
                          onChange={(e) => handleAllChange(e)}
                        />
                      </th>
                      <th>User Name</th>
                      <th>ROLE</th>
                      <th>status</th>
                      <th>lAST LOGIN</th>
                      <th>Joined date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentTableData?.map((data) => (
                      <tr>
                        <td>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleSingleChecked(e, data.id)}
                            checked={CheckboxList[data.id]}
                          />
                        </td>
                        <td>
                          {data.first_name} {data.last_name} <br />{data.email}
                        </td>
                        <td>{data?.role?.name}</td>
                        <td>
                          <span className="active-status">{data.status}</span>
                        </td>
                        <td>{data.lastlogin}</td>
                        <td>{moment(data.created_at).format("DD-MM-YYYY hh:mm:ss")}</td>
                        <td>
                          <Nav.Link href="/contracts">
                            {/* <MdOutlineWork /> */}{" "}
                          </Nav.Link>
                          <Dropdown className="action-dropdown">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                              Action
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item
                                href="/userdetails/1"
                              // onClick={userViewHandleShow}
                              >
                                View
                              </Dropdown.Item>

                              <Dropdown.Item
                                href=""
                                onClick={editUserHandleShow}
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
                    ))}
                  </tbody>
                </Table>
                <Row>
                  <Col lg={12}>
                    <CustomPagination
                      className="pagination-bar"
                      currentPage={CurrentPageZone}
                      totalCount={allCustomerUsers?.results?.length}
                      pageSize={PageSize}
                      onPageChange={(page) => setCurrentPageZone(page)}
                    />
                  </Col>
                </Row>
              </div>
            </div>
          </Col>
        </Row>
        <Row className="mt-3">{/* <DataTable /> */}</Row>
        <Modal
          show={userView}
          onHide={userViewHandleClose}
          className="invite-new-user-model"
        >
          <Modal.Header closeButton>
            <Modal.Title>View New User</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group
                    className="mb-3"
                    controlId=""
                  >
                    <Form.Label>
                      Location Type Name{" "}
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="Name Here"
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className=" " controlId="">
                    <Form.Label>
                      Location Type Attribute{" "}
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                    <Form.Select aria-label="Default select example">
                      <option>Select Attribute </option>
                      <option value="STARTING POINT">
                        Starting point
                      </option>
                      <option value="ENDING POINT">
                        Ending point
                      </option>
                      <option value="DUMPING STATION">
                        Dumping station
                      </option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group
                    className="mb-3"
                    controlId=""
                  >
                    <Form.Label>
                      Email
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="Name Here"
                    />
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="" controlId="">
                    <Form.Label>
                      Role{" "}
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <div className="new-user-role-list-box">
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="accountAdmin"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="accountAdmin">
                            Account Admin
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="Administrator"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="Administrator">
                            Administrator
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="Operator"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="Operator">
                            Operator
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="reporter"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="reporter">
                            Reporter
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="Service"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="Service">
                            Service & Support (Help desk)
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={12}>
                  <Form.Group
                    className="security-options-heading"
                    controlId=""
                  >
                    <Form.Label>
                      Security Options{" "}
                    </Form.Label>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <div className="security_options">
                    <div className="table-check-box">
                      <Form.Check
                        inline
                        label="User can change password on first time login"
                        type="checkbox"
                        id="changePassword"
                      />
                    </div>
                  </div>
                  <div className="security_options">
                    <div className="table-check-box">
                      <Form.Check
                        inline
                        label="Password complexity"
                        type="checkbox"
                        id="complexity"
                      />
                    </div>
                  </div>
                </Col>
              </Row>
            </Form>
          </Modal.Body>

          <Modal.Footer>
            <div className="model-footer-left">
              <Button
                variant=""
                className="btn-null"
                onClick={userViewHandleClose}
              >
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">
              {/* <Button variant="" onClick={InviteUserHandleClose}>
                            Invite
                          </Button> */}
              <button
                type="button"
                class="zone-btn-save btn"
              >
                Create
              </button>
            </div>
          </Modal.Footer>
        </Modal>
        <Modal
          show={editUserShow}
          onHide={editUserHandleClose}
          className="invite-new-user-model"
        >
          <Modal.Header closeButton>
            <Modal.Title>View New User</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group
                    className="mb-3"
                    controlId=""
                  >
                    <Form.Label>
                      Location Type Name{" "}
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="Name Here"
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className=" " controlId="">
                    <Form.Label>
                      Location Type Attribute{" "}
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                    <Form.Select aria-label="Default select example">
                      <option>Select Attribute </option>
                      <option value="STARTING POINT">
                        Starting point
                      </option>
                      <option value="ENDING POINT">
                        Ending point
                      </option>
                      <option value="DUMPING STATION">
                        Dumping station
                      </option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group
                    className="mb-3"
                    controlId=""
                  >
                    <Form.Label>
                      Email
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="Name Here"
                    />
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="" controlId="">
                    <Form.Label>
                      Role{" "}
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <div className="new-user-role-list-box">
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="accountAdmin"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="accountAdmin">
                            Account Admin
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="Administrator"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="Administrator">
                            Administrator
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="Operator"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="Operator">
                            Operator
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="reporter"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="reporter">
                            Reporter
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                    <div className="new-user-role-list">
                      <div className="new-user-role-check">
                        <Form.Check
                          inline
                          type="checkbox"
                          id="Service"
                        />
                      </div>
                      <div className="new-user-role-title">
                        <Form.Group>
                          <Form.Label htmlFor="Service">
                            Service & Support (Help desk)
                          </Form.Label>
                          <p>
                            Best for business owners and
                            company administrators
                          </p>
                        </Form.Group>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={12}>
                  <Form.Group
                    className="security-options-heading"
                    controlId=""
                  >
                    <Form.Label>
                      Security Options{" "}
                      <span className="require-star">
                        *
                      </span>{" "}
                    </Form.Label>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <div className="security_options">
                    <div className="table-check-box">
                      <Form.Check
                        inline
                        label="User can change password on first time login"
                        type="checkbox"
                        id="changePassword"
                      />
                    </div>
                  </div>
                  <div className="security_options">
                    <div className="table-check-box">
                      <Form.Check
                        inline
                        label="Password complexity"
                        type="checkbox"
                        id="complexity"
                      />
                    </div>
                  </div>
                </Col>
              </Row>
            </Form>
          </Modal.Body>

          <Modal.Footer>
            <div className="model-footer-left">
              <Button
                variant=""
                className="btn-null"
                onClick={editUserHandleClose}
              >
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">
              {/* <Button variant="" onClick={InviteUserHandleClose}>
                            Invite
                          </Button> */}
              <button
                type="button"
                class="zone-btn-save btn"
              >
                Create
              </button>
            </div>
          </Modal.Footer>
        </Modal>
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={deleteModalHandleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete User</Modal.Title>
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

            <Button
              variant=""
              className="delete"
              onClick={deleteModalHandleClose}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
        {/* Add User model  */}
        <Modal
          show={addUserShow}
          className="invite-new-user-model"
          onHide={addUserHandleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>{ActionType == 'invite' ? 'Invite New User' : 'Add New User'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form className="model-user-fild">
              <Row>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      First Name{" "}
                      <span className="require-star">*</span>{" "}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="First Name Here"
                      value={FirstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Last Name{" "}
                      <span className="require-star">*</span>{" "}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="Last Name Here"
                      value={LastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Email <span className="require-star">*</span>
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="Email Here"
                      value={Email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                {ActionType != 'invite' ?
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Password <span className="require-star">*</span>
                      </Form.Label>
                      <Form.Control
                        type="password"
                        name="nameLocationType"
                        placeholder="Password Here"
                        value={Password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </Form.Group>
                  </Col> : ''}
                <Col lg={12}>
                  <Form.Group className="" controlId="">
                    <Form.Label>
                      Role <span className="require-star">*</span>
                    </Form.Label>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <div className="new-user-role-list-box">
                    {allRoles?.results?.map((data) => {
                      return (
                        <div className="new-user-role-list">
                          <div className="new-user-role-check">
                            <Form.Check
                              inline
                              type="checkbox"
                              id="accountAdmin"
                              checked={Role == data.id}
                              onChange={() => setRole(data.id)}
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
                    })}
                  </div>
                </Col>
                <Col lg={12}>
                  <Form.Group
                    className="security-options-heading"
                    controlId=""
                  >
                    <Form.Label>
                      Security Options{" "}
                    </Form.Label>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <div className="security_options">
                    <div className="table-check-box">
                      <Form.Check
                        inline
                        label="User can change password on first time login"
                        type="checkbox"
                        id="changePassword"
                        checked={ChangePassword}
                        onChange={(e) => setChangePassword(e.target.checked)}
                      />
                    </div>
                  </div>
                  <div className="security_options">
                    <div className="table-check-box">
                      <Form.Check
                        inline
                        label="Password complexity"
                        type="checkbox"
                        id="complexity"
                        checked={PasswordComplexity}
                        onChange={(e) => setPasswordComplexity(e.target.checked)}
                      />
                    </div>
                  </div>
                </Col>
              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left">
              <Button
                variant=""
                className="btn-null"
                onClick={addUserHandleClose}
              >
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">
              <button type="button" class="zone-btn-save btn" onClick={handleCreateUser}>
                {ActionType == 'invite' ? 'Invite' : 'Create'}
              </button>
            </div>
          </Modal.Footer>
        </Modal>
        {/* Add User model  over */}
      </Container>
      <ToastContainer />
    </div>
  );
};

export default Users;
