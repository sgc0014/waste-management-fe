import React, { useEffect, useState } from "react";
import { Multiselect } from "multiselect-react-dropdown";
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
import { useDispatch, useSelector } from "react-redux";
import {
  getAllRoles,
} from "../../Redux/Action/userAction.js";
import Header from "../../Components/Header";
import "../../Css/Roles.css";


const Roles = (props) => {
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();
  const { allRoles } = useSelector((state) => state.userReducer);
  const roleHandleClose = () => setShow(false);
  const roleHandleShow = () => setShow(true);
  useEffect(() => {
    dispatch(getAllRoles());
  },[]);

  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
          <Col lg={12}>
            <Row>
              <Col lg={5}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Administrator</h3>
                    <Button className="btn view-header-btn ms-3" onClick={roleHandleShow}>
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 5</p>
                  <ul>
                    <li>Add Edit Delete Location & Location Group</li>
                    <li>Add Edit Delete Zone & Zone Group</li>
                    <li>Add Edit Delete Vehicles </li>
                    <li>Add Edit Delete Drivers </li>
                    <li>Edit Cities</li>

                  </ul>
                </div>
              </Col>
              <Col lg={5}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Operator & Customer Level</h3>
                    <Button className="btn view-header-btn ms-3">
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 4</p>
                  <ul>
                    <li>Add Edit Location & Location Group</li>
                    <li>Add Edit  Zone & Zone Group</li>
                    <li>Add Edit Vehicles</li>
                    <li>Add Edit Drivers</li>
                    
                  </ul>
                </div>
              </Col>
              {/* <Col lg={2}>
                <div className="new_add_role">
                  <button type="button" name="Add Zone Group " class="btn btn-fill btn"> Add New Role</button>
                </div>
              </Col> */}
              <Col lg={5}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Zone Zone Group & Admin-Zone Level</h3>
                    <Button className="btn view-header-btn ms-3">
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 4</p>
                  <ul>
                    <li>Add Edit Location & Location Group</li>
                    <li>Add Edit  Zone & Zone Group</li>
                    <li>Add Edit Vehicles</li>
                    <li>Add Edit Drivers</li>                 
                  </ul>
                </div>
              </Col>
              <Col lg={5}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Service & Support Customer Level Zone Level</h3>
                    <Button className="btn view-header-btn ms-3">
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 4</p>
                  <ul>
                    <li>View Location & Location Group</li>
                    <li>View   Zone & Zone Group</li>
                    <li>View  Vehicles</li>
                    <li>View  Drivers</li>        
                  </ul>
                </div>
              </Col>
              <Col lg={5}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Reporter & Customer Level Zone Level</h3>
                    <Button className="btn view-header-btn ms-3">
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 1</p>
                  <ul>
                    <li>Dashboard & Reports</li>                    
                  </ul>
                </div>
              </Col>
              <Modal show={show} onHide={roleHandleClose} className="update-role">
                <Modal.Header closeButton>
                  <Modal.Title>Update Role</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>Role Name <span class="require-star">*</span></Form.Label>
                      <Form.Control type="text" placeholder="Role Name" />
                    </Form.Group>
                    <div className="role_modal_detail mb-3">
                      <h6 className="model-title">Role Permissions</h6>
                      <div className="user-role-table">
                        <Table>
                          <tbody>
                            <tr>
                              <td>Administrator Access</td>
                              <td colSpan={3}>
                                <Form.Check
                                  type="checkbox"
                                  label="Select All"
                                />
                              </td>
                              <td></td>
                              <td></td>
                            </tr>
                            <tr>
                              <td>User Management</td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Read"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Write"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Create"
                                />
                              </td>
                            </tr>
                            <tr>
                              <td>Content Management</td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Read"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Write"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Create"
                                />
                              </td>
                            </tr>
                            <tr>
                              <td>Clients Management</td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Read"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Write"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Create"
                                />
                              </td>
                            </tr>
                            <tr>
                              <td>Database Management</td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Read"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Write"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Create"
                                />
                              </td>
                            </tr>
                            <tr>
                              <td>Assets Management</td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Read"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Write"
                                />
                              </td>
                              <td>
                                <Form.Check
                                  type="checkbox"
                                  label="Create"
                                />
                              </td>
                            </tr>
                          </tbody>
                        </Table>
                      </div>
                    </div>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                      <Form.Label>Assign to Customer</Form.Label>
                      <Multiselect />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                      <Form.Label>Assign to Contract</Form.Label>
                      <Multiselect />
                    </Form.Group>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">

                  </div>
                  <div className="model-footer-right">
                    <Button className="btn-null" variant="" onClick={roleHandleClose}>
                      Cancel
                    </Button>
                    <Button
                      name="save"
                      className="btn-fill"
                      variant=""
                    >
                      Save
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Row>
          </Col>
        </Row>
        <Row className="mt-3">{/* <DataTable /> */}</Row>
      </Container>
    </div>
  );
};

export default Roles;
