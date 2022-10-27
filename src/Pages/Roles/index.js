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
import {
  getAllCustomers,
} from "../../Redux/Action/userAction.js";
import Header from "../../Components/Header";
import "../../Css/Roles.css";

const Roles = (props) => {
  const dispatch = useDispatch();
  const { allRoles } = useSelector((state) => state.userReducer);
  const { allCustomer } = useSelector((state) => state.userReducer);

  const [show, setShow] = useState(false);
  const [RoleId, setRoleId] = useState("");
  const [CustomerOptions, setCustomerOptions] = useState([]);
  const [AssignCustomer, setAssignCustomer] = useState([]);

  const roleHandleClose = () => setShow(false);
  const roleHandleShow = () => setShow(true);

  useEffect(() => {
    dispatch(getAllRoles());
  }, []);

  useEffect(() => {
    var tempCustomers = [];
    allCustomer?.results?.map((custData) => {
      tempCustomers.push({ id: custData.id, name: custData.customer_name });
    });
    setCustomerOptions(tempCustomers);
  }, [allCustomer]);

  const isEmpty = (obj) => {
    var returnVal = false;
    for (var prop in obj) {
      if (obj[prop])
        returnVal = true;
    }
    return returnVal;
  }

  const handleRoleUpdate = (id) => {
    roleHandleShow();
    setRoleId(id);
    dispatch(getAllCustomers());
  }

  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
          <Col lg={12}>
            <Row>
              {allRoles?.results?.map((data) => {
                var roleCount = 0;
                Object.entries(data?.role_permissions).map(([key, val]) => {
                  if (isEmpty(data?.role_permissions?.[key]) && data?.role_permissions?.[key]) {
                    roleCount += 1;
                  }
                });
                return (<>
                  <Col lg={5}>
                    <div className="role-cards">
                      <div className="role-name-edit">
                        <h3>{data.name}</h3>
                        <Button className="btn view-header-btn ms-3" onClick={() => handleRoleUpdate(data.id)}>
                          Edit Role
                        </Button>
                      </div>
                      <p>Total users with this role: {roleCount}</p>
                      <ul>
                        {isEmpty(data?.role_permissions?.location) && data?.role_permissions?.location ? <li>{data?.role_permissions?.location?.add ? "Add" : ''} {data?.role_permissions?.location?.edit ? "Edit" : ''} {data?.role_permissions?.location?.view ? "View" : ''} {data?.role_permissions?.location?.delete ? "Delete" : ''} Location</li> : ''}
                        {isEmpty(data?.role_permissions?.location_type) && data?.role_permissions?.location_type ? <li>{data?.role_permissions?.location_type?.add ? "Add" : ''} {data?.role_permissions?.location_type?.edit ? "Edit" : ''} {data?.role_permissions?.location_type?.view ? "View" : ''} {data?.role_permissions?.location_type?.delete ? "Delete" : ''} Location Type</li> : ''}
                        {isEmpty(data?.role_permissions?.location_group) && data?.role_permissions?.location_group ? <li>{data?.role_permissions?.location_group?.add ? "Add" : ''} {data?.role_permissions?.location_group?.edit ? "Edit" : ''} {data?.role_permissions?.location_group?.view ? "View" : ''} {data?.role_permissions?.location_group?.delete ? "Delete" : ''} Location Group</li> : ''}
                        {isEmpty(data?.role_permissions?.zone) && data?.role_permissions?.zone ? <li>{data?.role_permissions?.zone?.add ? "Add" : ''} {data?.role_permissions?.zone?.edit ? "Edit" : ''} {data?.role_permissions?.zone?.view ? "View" : ''} {data?.role_permissions?.zone?.delete ? "Delete" : ''} Zone</li> : ''}
                        {isEmpty(data?.role_permissions?.zone_type) && data?.role_permissions?.zone_type ? <li>{data?.role_permissions?.zone_type?.add ? "Add" : ''} {data?.role_permissions?.zone_type?.edit ? "Edit" : ''} {data?.role_permissions?.zone_type?.view ? "View" : ''} {data?.role_permissions?.zone_type?.delete ? "Delete" : ''} Zone Type</li> : ''}
                        {isEmpty(data?.role_permissions?.zone_group) && data?.role_permissions?.zone_group ? <li>{data?.role_permissions?.zone_group?.add ? "Add" : ''} {data?.role_permissions?.zone_group?.edit ? "Edit" : ''} {data?.role_permissions?.zone_group?.view ? "View" : ''} {data?.role_permissions?.zone_group?.delete ? "Delete" : ''} Zone Group</li> : ''}
                        {isEmpty(data?.role_permissions?.vehicle) && data?.role_permissions?.vehicle ? <li>{data?.role_permissions?.vehicle?.add ? "Add" : ''} {data?.role_permissions?.vehicle?.edit ? "Edit" : ''} {data?.role_permissions?.vehicle?.view ? "View" : ''} {data?.role_permissions?.vehicle?.delete ? "Delete" : ''} Vehicles</li> : ''}
                        {isEmpty(data?.role_permissions?.vehicle_type) && data?.role_permissions?.vehicle_type ? <li>{data?.role_permissions?.vehicle_type?.add ? "Add" : ''} {data?.role_permissions?.vehicle_type?.edit ? "Edit" : ''} {data?.role_permissions?.vehicle_type?.view ? "View" : ''} {data?.role_permissions?.vehicle_type?.delete ? "Delete" : ''} Vehicle Type</li> : ''}
                        {isEmpty(data?.role_permissions?.vehicle_group) && data?.role_permissions?.vehicle_group ? <li>{data?.role_permissions?.vehicle_group?.add ? "Add" : ''} {data?.role_permissions?.vehicle_group?.edit ? "Edit" : ''} {data?.role_permissions?.vehicle_group?.view ? "View" : ''} {data?.role_permissions?.vehicle_group?.delete ? "Delete" : ''} Vehicle Group</li> : ''}
                        {isEmpty(data?.role_permissions?.driver) && data?.role_permissions?.driver ? <li>{data?.role_permissions?.driver?.add ? "Add" : ''} {data?.role_permissions?.driver?.edit ? "Edit" : ''} {data?.role_permissions?.driver?.view ? "View" : ''} {data?.role_permissions?.driver?.delete ? "Delete" : ''} Drivers</li> : ''}
                        {isEmpty(data?.role_permissions?.city) && data?.role_permissions?.city ? <li>{data?.role_permissions?.city?.add ? "Add" : ''} {data?.role_permissions?.city?.edit ? "Edit" : ''} {data?.role_permissions?.city?.view ? "View" : ''} {data?.role_permissions?.city?.delete ? "Delete" : ''} Cities</li> : ''}
                      </ul>
                    </div>
                  </Col>
                </>);
              })}
            </Row>
          </Col>
        </Row>
        <Row className="mt-3">{/* <DataTable /> */}</Row>
      </Container>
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
              <Multiselect
                options={CustomerOptions}
                displayValue="name"
                selectedValues={AssignCustomer}
                onSelect={(data) => setAssignCustomer(data)}
                onRemove={(data) => setAssignCustomer(data)}
              />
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
    </div>
  );
};

export default Roles;
