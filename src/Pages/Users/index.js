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
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addInviteUser from "../../assets/images/add-Invite-User.svg";
import { HiFilter } from "react-icons/hi";
import Header from "../../Components/Header";
import "../../Css/UserList.css";
import { DataTable } from "../../Components";

let PageSize = 10;

const Users = (props) => {
  const { show, handleClose, handleShow } = props;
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

  const editUserHandleClose = () => editUserSetShow(false);
  const editUserHandleShow = () => editUserSetShow(true);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const InviteUserHandleClose = () => setShow(false);
  const InviteUserHandleShow = () => setShow(true);
  const addUserHandleClose = () => setAddShow(false);
  const addUserHandleShow = () => setAddShow(true);
  const userViewHandleClose = () => userSetShow(false);
  const userViewHandleShow = () => userSetShow(true);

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
    return allUsers?.results?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, allUsers?.results]);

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
                      onClick={InviteUserHandleShow}
                    >
                      <img src={addInviteUser} alt="" /> Invite User
                    </Button>
                  )}

                  {/* Invite User model  */}
                  <Modal
                    show={InviteUserShow}
                    className="invite-new-user-model"
                    onHide={InviteUserHandleClose}
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>Invite New User</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                      <Form>
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Location Type Name{" "}
                                <span className="require-star">*</span>{" "}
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
                                <span className="require-star">*</span>{" "}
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
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Email
                                <span className="require-star">*</span>{" "}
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
                                Role <span className="require-star">*</span>{" "}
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
                                      Best for business owners and company
                                      administrators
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
                                      Best for business owners and company
                                      administrators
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
                                      Best for business owners and company
                                      administrators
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
                                      Best for business owners and company
                                      administrators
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
                                      Best for business owners and company
                                      administrators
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
                                <span className="require-star">*</span>{" "}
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
                          onClick={InviteUserHandleClose}
                        >
                          Cancel
                        </Button>
                      </div>
                      <div className="model-footer-right">
                        {/* <Button variant="" onClick={InviteUserHandleClose}>
                          Invite
                        </Button> */}
                        <button type="button" class="zone-btn-save btn">
                          Invite
                        </button>
                      </div>
                    </Modal.Footer>
                  </Modal>
                  {/* Invite User model  over */}
                  {!buttonVisible ? (
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={addUserHandleShow}
                    >
                      <img src={addIconColor} alt="" /> Add User
                    </Button>
                  ) : (
                    ""
                  )}
                  {/* Add User model  */}
                  <Modal
                    show={addUserShow}
                    className="invite-new-user-model"
                    onHide={addUserHandleClose}
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>Add New User</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                      <Form>
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Location Type Name{" "}
                                <span className="require-star">*</span>{" "}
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
                                <span className="require-star">*</span>{" "}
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
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Email <span className="require-star">*</span>
                              </Form.Label>
                              <Form.Control
                                type="text"
                                name="nameLocationType"
                                placeholder="Name Here"
                              />
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Password <span className="require-star">*</span>
                              </Form.Label>
                              <Form.Control
                                type="password"
                                name="nameLocationType"
                                placeholder="Password Here"
                              />
                            </Form.Group>
                          </Col>
                          <Col lg={12}>
                            <Form.Group className="" controlId="">
                              <Form.Label>
                                Role <span className="require-star">*</span>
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
                                      Best for business owners and company
                                      administrators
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
                                      Best for business owners and company
                                      administrators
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
                                      Best for business owners and company
                                      administrators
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
                                      Best for business owners and company
                                      administrators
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
                                      Best for business owners and company
                                      administrators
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
                                <span className="require-star">*</span>{" "}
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
                          onClick={addUserHandleClose}
                        >
                          Cancel
                        </Button>
                      </div>
                      <div className="model-footer-right">
                        {/* <Button variant="" onClick={InviteUserHandleClose}>
                          Invite
                        </Button> */}
                        <button type="button" class="zone-btn-save btn">
                          Create
                        </button>
                      </div>
                    </Modal.Footer>
                  </Modal>
                  {/* Add User model  over */}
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
                    {currentTableData.map((data) => (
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
                          {data.username} {data.email}
                        </td>
                        <td>{data.role}</td>
                        <td>
                          <span className="active-status">{data.status}</span>
                        </td>
                        <td>{data.lastlogin}</td>
                        <td>{data.joinedDate}</td>
                        <td>
                          <Dropdown className="action-dropdown">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                              Action
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item
                                href="#"
                                onClick={userViewHandleShow}
                              >
                                View
                              </Dropdown.Item>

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
                              <Dropdown.Item
                                href="#"
                                onClick={editUserHandleShow}
                              >
                                Edit
                              </Dropdown.Item>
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

                              <Dropdown.Item
                                href="#"
                                onClick={deleteModalhandleShow}
                              >
                                Delete
                              </Dropdown.Item>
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
                            </Dropdown.Menu>
                          </Dropdown>
                        </td>
                      </tr>
                    ))}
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
        <Row className="mt-3">{/* <DataTable /> */}</Row>
      </Container>
    </div>
  );
};

export default Users;
