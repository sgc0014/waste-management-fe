import React, { useEffect, useState } from "react";
import { Multiselect } from "multiselect-react-dropdown";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Table,
  Modal,
} from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper.js";
import { useDispatch, useSelector } from "react-redux";
import addLocation from "../../assets/images/add_location.svg";
import {
  getAllRoles,
  getAllCustomers,
  getSingleRole,
  updateSingleRole,
  setInitialVal,
} from "../../Redux/Action/userAction.js";
import { getAllContracts } from "../../Redux/Action/contractAction.js";
import Header from "../../Components/Header";
import "../../Css/Roles.css";
import { ToastContainer, toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";

const Roles = () => {
  const dispatch = useDispatch();
  const browserLocation = useLocation();
  const { allRoles, singleRole, allCustomer, successUpdateRole } = useSelector(
    (state) => state.userReducer
  );
  const { allContracts } = useSelector((state) => state.contractReducer);
  const [show, setShow] = useState(false);
  const [RoleId, setRoleId] = useState("");
  const [CustomerOptions, setCustomerOptions] = useState([]);
  const [ContractOptions, setContractOptions] = useState([]);
  const [AssignCustomer, setAssignCustomer] = useState([]);
  const [RoleName, setRoleName] = useState("");
  const [RolePermissions, setRolePermissions] = useState({});
  const [Contract, setContract] = useState([]);
  const [AllRolesData] = useState({
    location: "Location",
    location_type: "Location Type",
    location_group: "Location Group",
    zone: "Zone",
    zone_type: "Zone Type",
    zone_group: "Zone Group",
    vehicle: "Vehicles",
    vehicle_type: "Vehicle Type",
    vehicle_group: "Vehicle Group",
    driver: "Drivers",
    city: "Cities",
  });

  const roleHandleClose = () => setShow(false);
  const roleHandleShow = () => setShow(true);

  useEffect(() => {
    dispatch(getAllRoles()); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

  useEffect(() => {
    var tempCustomers = [];
    allCustomer?.results?.forEach((custData) => {
      tempCustomers.push({ id: custData.id, name: custData.customer_name });
    });
    setCustomerOptions(tempCustomers);
  }, [allCustomer]);

  useEffect(() => {
    var tempCustomers1 = [];
    allContracts?.results?.forEach((custData) => {
      tempCustomers1.push({ id: custData.id, name: custData.contract_name });
    });
    setContractOptions(tempCustomers1);
  }, [allContracts]);

  const isEmpty = (obj) => {
    var returnVal = false;
    for (var prop in obj) {
      if (obj[prop]) returnVal = true;
    }
    return returnVal;
  };

  const handleRoleUpdate = (id) => {
    roleHandleShow();
    setRoleId(id);
    dispatch(getAllCustomers());
    dispatch(getSingleRole(id));
    dispatch(getAllContracts());
  };

  const handleSelectAll = (checkedVal) => {
    // Object.entries(RolePermissions).map(([key, val]) => {
    //   if(!RolePermissions?.[key])
    //   {
    //     RolePermissions[key] = {};
    //   }
    //   RolePermissions[key].add = checkedVal;
    //   RolePermissions[key].view = checkedVal;
    //   RolePermissions[key].edit = checkedVal;
    //   RolePermissions[key].delete = checkedVal;
    // });
    // setRolePermissions({...RolePermissions});
  };

  useEffect(() => {
    if (singleRole) {
      setRoleName(singleRole.name);
      setRolePermissions(singleRole.role_permissions);
      let tempCustomers = [];
      singleRole?.customer &&
        singleRole?.customer.forEach((customerdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data.id === customerdata.id) {
              tempCustomers.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setAssignCustomer(tempCustomers);
      let tempContracts = [];
      singleRole?.contract &&
        singleRole?.contract.forEach((customerdata) => {
          allContracts?.results?.forEach((data) => {
            if (data.id === customerdata.id) {
              tempContracts.push({
                id: data.id,
                name: data.contract_name,
              });
            }
          });
        });
      setContract(tempCustomers);
    }     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleRole]);

  const handleRolePermissionUpdate = (module, permission, val) => {
    if (RolePermissions[module]) {
      RolePermissions[module][permission] = val;
    } else {
      RolePermissions[module] = {};
      RolePermissions[module][permission] = val;
    }
    setRolePermissions({ ...RolePermissions });
  };

  const handleUpdateSingleRole = () => {
    var requiredCheck = false;
    if (RoleName === "") {
      toast.error("Please Enter Role Name");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    AssignCustomer &&
      AssignCustomer?.forEach((data) => tempCustomers.push(data.id));
    let tempContracts = [];
    Contract && Contract?.forEach((data) => tempContracts.push(data.id));
    const createData = {
      name: RoleName,
      role_permissions: RolePermissions,
      customer: tempCustomers,
      contract: tempContracts,
    };
    dispatch(updateSingleRole(RoleId, createData));
  };

  useEffect(() => {
    if (successUpdateRole === 200) {
      dispatch(getAllRoles());
      roleHandleClose();
      dispatch(setInitialVal());
      toast.success("Role Updated Successfully.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdateRole]);

  return (
    <LayoutContainer>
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
                  Object.entries(data?.role_permissions).forEach(([key, val]) => {
                    if (
                      isEmpty(data?.role_permissions?.[key]) &&
                      data?.role_permissions?.[key]
                    ) {
                      roleCount += 1;
                    }
                  });
                  return (
                    <>
                      <Col xl={5} lg={6} className="mb-3">
                        <div className="role-cards">
                          <div className="role-name-edit">
                            <h3>{data.name}</h3>
                            {CheckIsItAccessible("edit", "role") && (
                              <Button
                                className="btn view-header-btn ms-3"
                                onClick={() => handleRoleUpdate(data.id)}
                              >
                                Edit Role
                              </Button>
                            )}
                          </div>
                          <p>Total users with this role: {roleCount}</p>
                          <ul>
                            {isEmpty(data?.role_permissions?.location) &&
                            data?.role_permissions?.location ? (
                              <li>
                                {data?.role_permissions?.location?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.location?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.location?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.location?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Location
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.location_type) &&
                            data?.role_permissions?.location_type ? (
                              <li>
                                {data?.role_permissions?.location_type?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.location_type?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.location_type?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.location_type?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Location Type
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.location_group) &&
                            data?.role_permissions?.location_group ? (
                              <li>
                                {data?.role_permissions?.location_group?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.location_group?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.location_group?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.location_group?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Location Group
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.zone) &&
                            data?.role_permissions?.zone ? (
                              <li>
                                {data?.role_permissions?.zone?.add ? "Add" : ""}{" "}
                                {data?.role_permissions?.zone?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.zone?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.zone?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Zone
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.zone_type) &&
                            data?.role_permissions?.zone_type ? (
                              <li>
                                {data?.role_permissions?.zone_type?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.zone_type?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.zone_type?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.zone_type?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Zone Type
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.zone_group) &&
                            data?.role_permissions?.zone_group ? (
                              <li>
                                {data?.role_permissions?.zone_group?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.zone_group?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.zone_group?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.zone_group?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Zone Group
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.vehicle) &&
                            data?.role_permissions?.vehicle ? (
                              <li>
                                {data?.role_permissions?.vehicle?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Vehicles
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.vehicle_type) &&
                            data?.role_permissions?.vehicle_type ? (
                              <li>
                                {data?.role_permissions?.vehicle_type?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle_type?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle_type?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle_type?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Vehicle Type
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.vehicle_group) &&
                            data?.role_permissions?.vehicle_group ? (
                              <li>
                                {data?.role_permissions?.vehicle_group?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle_group?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle_group?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.vehicle_group?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Vehicle Group
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.driver) &&
                            data?.role_permissions?.driver ? (
                              <li>
                                {data?.role_permissions?.driver?.add
                                  ? "Add"
                                  : ""}{" "}
                                {data?.role_permissions?.driver?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.driver?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.driver?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Drivers
                              </li>
                            ) : (
                              ""
                            )}
                            {isEmpty(data?.role_permissions?.city) &&
                            data?.role_permissions?.city ? (
                              <li>
                                {data?.role_permissions?.city?.add ? "Add" : ""}{" "}
                                {data?.role_permissions?.city?.edit
                                  ? "Edit"
                                  : ""}{" "}
                                {data?.role_permissions?.city?.view
                                  ? "View"
                                  : ""}{" "}
                                {data?.role_permissions?.city?.delete
                                  ? "Delete"
                                  : ""}{" "}
                                Cities
                              </li>
                            ) : (
                              ""
                            )}
                          </ul>
                        </div>
                      </Col>
                    </>
                  );
                })}
              </Row>
            </Col>
          </Row>
          <Row>{/* <DataTable /> */}</Row>
        </Container>
        <Modal show={show} onHide={roleHandleClose} className="update-role">
          <Modal.Header closeButton>
            <Modal.Title>Update Role</Modal.Title>
          </Modal.Header>
          <Modal.Body className="update-role-model-body">
            <Form>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  Role Name <span class="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Role Name"
                  value={RoleName}
                  onChange={(e) => setRoleName(e.target.value)}
                />
              </Form.Group>
              <div className="role_modal_detail mb-3">
                <h6 className="model-title">Role Permissions</h6>
                <div className="user-role-table">
                  <Table responsive>
                    <tbody>
                      <tr>
                        <td>Administrator Access</td>
                        <td colSpan={3}>
                          <Form.Check
                            type="checkbox"
                            label="Select All"
                            onChange={(e) => handleSelectAll(e.target.checked)}
                          />
                        </td>
                        <td></td>
                        <td></td>
                      </tr>
                      {Object.entries(AllRolesData).map(([key, val]) => {
                        return (
                          <tr>
                            <td>{val} Management</td>
                            <td>
                              <Form.Check
                                type="checkbox"
                                label="Read"
                                checked={RolePermissions?.[key]?.view}
                                onChange={(e) =>
                                  handleRolePermissionUpdate(
                                    key,
                                    "view",
                                    e.target.checked
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Form.Check
                                type="checkbox"
                                label="Write"
                                checked={RolePermissions?.[key]?.edit}
                                onChange={(e) =>
                                  handleRolePermissionUpdate(
                                    key,
                                    "edit",
                                    e.target.checked
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Form.Check
                                type="checkbox"
                                label="Create"
                                checked={RolePermissions?.[key]?.add}
                                onChange={(e) =>
                                  handleRolePermissionUpdate(
                                    key,
                                    "add",
                                    e.target.checked
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Form.Check
                                type="checkbox"
                                label="Delete"
                                checked={RolePermissions?.[key]?.delete}
                                onChange={(e) =>
                                  handleRolePermissionUpdate(
                                    key,
                                    "delete",
                                    e.target.checked
                                  )
                                }
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                </div>
              </div>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Assign to Customer</Form.Label>
                <CustomMultiSelect
                  options={CustomerOptions}
                  displayValue="name"
                  selectedValues={AssignCustomer}
                  onSelect={(data) => setAssignCustomer(data)}
                  onRemove={(data) => setAssignCustomer(data)}
                />
                <div className="position-relative">
                  <button className="add-location-icon">
                    <img src={addLocation} className alt="" />
                  </button>
                </div>
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Assign to Contract</Form.Label>
                <CustomMultiSelect
                  options={ContractOptions}
                  displayValue="name"
                  selectedValues={Contract}
                  onSelect={(data) => setContract(data)}
                  onRemove={(data) => setContract(data)}
                />
                <div className="position-relative">
                  <button href="#" className="add-location-icon">
                    <img src={addLocation} className alt="" />
                  </button>
                </div>
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left"></div>
            <div className="model-footer-right">
              <Button className="btn-null" variant="" onClick={roleHandleClose}>
                Cancel
              </Button>
              <Button
                name="save"
                className="btn-fill"
                variant=""
                onClick={handleUpdateSingleRole}
              >
                Save
              </Button>
            </div>
          </Modal.Footer>
        </Modal>
        <ToastContainer />
      </div>
    </LayoutContainer>
  );
};

export default Roles;
