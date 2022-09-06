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

const Users = (props) => {
  const { show, handleClose, handleShow } = props;
  const [InviteUserShow, setShow] = useState(false);

  const InviteUserHandleClose = () => setShow(false);
  const InviteUserHandleShow = () => setShow(true);

  const [addUserShow, setAddShow] = useState(false);

  const addUserHandleClose = () => setAddShow(false);
  const addUserHandleShow = () => setAddShow(true);

  console.log("Places");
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
                  <Button
                    variant=""
                    className="btn btn-filter"
                    // onClick={() => setshowFilterModal(true)}
                  >
                    <HiFilter /> Filter
                  </Button>
                </div>
                <div className="table-top-right">
                  <Button
                    variant=""
                    className="btn invite-user-btn"
                    onClick={InviteUserHandleShow}
                  >
                    <img src={addInviteUser} alt="" /> Invite User
                  </Button>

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
                                  STARTING POINT
                                </option>
                                <option value="ENDING POINT">
                                  ENDING POINT
                                </option>
                                <option value="DUMPING STATION">
                                  DUMPING STATION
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

                  <Button
                    variant=""
                    className="btn btn-fill"
                    onClick={addUserHandleShow}
                  >
                    <img src={addIconColor} alt="" /> Add User
                  </Button>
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
                                  STARTING POINT
                                </option>
                                <option value="ENDING POINT">
                                  ENDING POINT
                                </option>
                                <option value="DUMPING STATION">
                                  DUMPING STATION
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
                          // defaultChecked={selectAllLocation}
                          // onChange={handleAllChange}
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
                    <tr>
                      <td>
                        <Form.Check
                          className="table-check-box"
                          aria-label="option 1"
                          // defaultChecked={selectAllLocation}
                          // onChange={handleAllChange}
                        />
                      </td>
                      <td>Emma Smith emma@email.com</td>
                      <td>Account Admin</td>
                      <td>
                        {" "}
                        <span className="active-status">Active</span>{" "}
                      </td>
                      <td>3 days ago</td>
                      <td>10 Mar 2022, 22:00</td>
                      <td>
                        <Dropdown className="action-dropdown">
                          <Dropdown.Toggle variant="" id="dropdown-basic">
                            Action
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item href="#">View</Dropdown.Item>
                            <Dropdown.Item href="#">Edit</Dropdown.Item>
                            <Dropdown.Item href="#">Delete</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <Form.Check
                          className="table-check-box"
                          aria-label="option 1"
                          // defaultChecked={selectAllLocation}
                          // onChange={handleAllChange}
                        />
                      </td>
                      <td>Emma Smith emma@email.com</td>
                      <td>Account Admin</td>
                      <td>
                        {" "}
                        <span className="invited-status">Invited</span>{" "}
                      </td>
                      <td>3 days ago</td>
                      <td>10 Mar 2022, 22:00</td>
                      <td>
                        <Dropdown className="action-dropdown">
                          <Dropdown.Toggle variant="" id="dropdown-basic">
                            Action
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item href="#">View</Dropdown.Item>
                            <Dropdown.Item href="#">Edit</Dropdown.Item>
                            <Dropdown.Item href="#">Delete</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </td>
                    </tr>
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
