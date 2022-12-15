import React, { useEffect, useMemo, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Dropdown,
} from "react-bootstrap";

import {
  getAllCustomerTypes,
  setInitialVal,
  deleteSelectedCustomerTypes,
  deleteCustomerTypes,
  AddCustomer,
  getAllCustomerUsers,
} from "../../Redux/Action/userAction.js";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addLocation from "../../assets/images/add_location.svg";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import CustomPagination from "../../CustomPagination";
import "../../Css/Customertypes.css";
import moment from "moment";
import { ToastContainer, toast } from "react-toastify";
import { CustomerType } from "../../Components";
import {
  getZoneList,
  getZoneGroupList,
} from "../../Redux/Action/zoneAction.js";
import { CheckIsItAccessible } from "../../Helper.js";
import { getAllCities } from "../../Redux/Action/cityAction.js";
import { Multiselect } from "multiselect-react-dropdown";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";

let PageSize = 10;
function Customertypes() {
  const browserLocation = useLocation();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const dispatch = useDispatch();
  const {
    allCustomerType,
    successAddCustomerType,
    successDeleteSelectedCustomerType,
    successDeleteCustomerType,
    successUpdatedCustomerType,
    successAddCustomer,
  } = useSelector((state) => state.userReducer);
  const { allCity } = useSelector((state) => state.cityReducer);
  const { allZone } = useSelector((state) => state.zoneReducer);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [ActionType, setActionType] = useState("");
  const [ActionId, setActionId] = useState("");
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedCustomer, setSelectedCustomer] = useState([]);
  const [CustType, setCustType] = useState("");
  const [CustName, setCustName] = useState("");
  const [CustCity, setCustCity] = useState("");
  const [CustAddress, setCustAddress] = useState("");
  const [CustMobile, setCustMobile] = useState("");
  const [CustEmail, setCustEmail] = useState("");
  const [CustUserName, setCustUserName] = useState("");
  const [CustomerTypeFrom, setCustomerTypeFrom] = useState("");
  const [ButtonType, setButtonType] = useState("");
  const [CustZone, setCustZone] = useState([]);
  const [showAddCustomer, setshowAddCustomer] = useState(false);
  const [SearchFilter, setSearchFilter] = useState("");
  const [CustomerCreatedByFilter, setCustomerCreatedByFilter] = useState([]);
  // const [CustZoneGroup, setCustZoneGroup] = useState([]);

  const [showFilterModal1, setShowFilterModal1] = useState(false);
  const [LocationTypeFilter, setLocationTypeFilter] = useState("");
  // const [LocationTypeAndCreatedByFilter, setLocationTypeAndCreatedByFilter] =
  //   useState([]);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [setFilteredCustomerTypes, setFilteredCustomerTypes] = useState([]);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const handleshowAddCustomerClose = () => {
    setshowAddCustomer(false);
  };

  const actionCustomerOpen = (id, type) => {
    handleShow();
    setActionId(id);
    setActionType(type);
    setCustomerTypeFrom("");
  };

  const handleAddCustomerType = () => {
    setActionType("add");
    setCustomerTypeFrom("");
    handleShow();
  };

  const handleAddNewCustomerType = () => {
    setCustomerTypeFrom("add");
    setshowAddCustomer(false);
    handleShow();
  };

  useEffect(() => {
    dispatch(getAllCustomerTypes());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allCustomerType?.results?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, allCustomerType?.results]);

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    currentTableData?.forEach((data) => {
      if (CheckboxList.length > 0) {
        newDatas = CheckboxList?.forEach((Checkbox) => {
          return { ...Checkbox, [data.id]: e.target.checked };
        });
      } else {
        newDatas = { ...newDatas, [data.id]: e.target.checked };
      }
    });
    setCheckboxList(newDatas);
  };

  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };

  const clearAllCheckbox = () => {
    setCheckboxList([]);
    setbuttonVisible(false);
  };

  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedLocation = [];
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedLocation.push(key);
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedCustomer(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);
  /* end checkbox */

  /* multiple delete start */
  const handleMultipleCustomerDelete = () => {
    const Ids = SelectedCustomer.join(",");
    dispatch(deleteSelectedCustomerTypes(Ids));
  };

  useEffect(() => {
    if (successDeleteSelectedCustomerType === 204) {
      toast.success("Customer type deleted successfully");
      dispatch(getAllCustomerTypes());
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteSelectedCustomerType]);
  /* multiple delete end */

  const handleDeleteCustomerType = (id) => {
    deleteModalhandleShow();
    setActionId(id);
  };

  const deleteCustomerType = () => {
    dispatch(deleteCustomerTypes(ActionId));
  };

  useEffect(() => {
    if (successDeleteCustomerType === 204) {
      toast.success("Customer type deleted successfully");
      dispatch(getAllCustomerTypes());
      deleteModalHandleClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteCustomerType]);

  useEffect(() => {
    if (successAddCustomerType === 201) {
      toast.success("Customer type create successfully");
      dispatch(getAllCustomerTypes());
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddCustomerType]);

  useEffect(() => {
    if (successUpdatedCustomerType === 200) {
      toast.success("Customer type updated successfully");
      dispatch(getAllCustomerTypes());
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdatedCustomerType]);

  const handleSaveCustomer = (buttonType) => {
    setButtonType(buttonType);
    let requiredCheck = false;
    if (CustName === "") {
      toast.error("Please enter customer name");
      requiredCheck = true;
    }
    if (CustType === "") {
      toast.error("Please select customer type");
      requiredCheck = true;
    }
    if (CustUserName === "") {
      toast.error("Please enter username");
      requiredCheck = true;
    }
    if (CustMobile === "") {
      toast.error("Please enter customer mobile");
      requiredCheck = true;
    }
    if (CustEmail === "") {
      toast.error("Please enter customer email");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCities = [];
    let tempZones = [];
    let tempZoneGroups = [];
    CustCity && CustCity?.map((data) => tempCities.push(data.id));
    CustZone && CustZone?.map((data) => tempZones.push(data.id));
    // CustZoneGroup && CustZoneGroup?.map((data) => tempZoneGroups.push(data.id));
    const customerData = {
      email: CustEmail,
      name: CustUserName,
      customer_name: CustName,
      city: tempCities,
      address: CustAddress,
      mobile: CustMobile,
      customer_type: CustType,
      zones: tempZones,
      zone_group: tempZoneGroups,
    };
    dispatch(AddCustomer(customerData));
  };

  useEffect(() => {
    if (successAddCustomer?.status === 201) {
      toast.success("Customer created successfully");
      dispatch(getAllCustomerUsers());
      dispatch(setInitialVal());
      clearAllCheckbox();
      if (ButtonType === "save") {
        setshowAddCustomer(false);
      } else {
        setCustEmail("");
        setCustUserName("");
        setCustName("");
        setCustCity("");
        setCustAddress("");
        setCustMobile("");
        setCustType("");
        setCustZone("");
      }
    } else if (successAddCustomer?.status === 409) {
      toast.error(successAddCustomer.data);
      dispatch(setInitialVal());
    } else if (successAddCustomer?.status === 403) {
      toast.error(successAddCustomer.data);
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddCustomer]);

  const handleAddCustomer = () => {
    setActionType("add");
    setshowAddCustomer(true);
    dispatch(getAllCustomerTypes());
    dispatch(getZoneList());
    dispatch(getZoneGroupList());
    dispatch(getAllCities());
    setCustEmail("");
    setCustUserName("");
    setCustName("");
    setCustCity("");
    setCustAddress("");
    setCustMobile("");
    setCustType("");
    setCustZone("");
  };

  const handleCustomerTypeClose = () => {
    handleClose();
    if (CustomerTypeFrom === "add") {
      setshowAddCustomer(true);
    }
  };

  // useEffect(() => {
  //   let queryString = "";
  //   if (SearchFilter != "") {
  //     queryString = '?q=' + SearchFilter;
  //     dispatch(getAllCustomerTypes(queryString));
  //   }
  //   else {
  //     dispatch(getAllCustomerTypes());
  //   }
  // }, [SearchFilter]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    let result = [];
    result = allCustomerType?.results?.filter((data) => {
      return data.name.toLowerCase().indexOf(value) !== -1;
    });
    setFilteredCustomerTypes(result);
  }

  useEffect(() => {
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    allCustomerType?.results?.map((data) => {
      if (repeatedTempCreatedBy.indexOf(data?.created_by?.username) === -1) {
        repeatedTempCreatedBy.push(data?.created_by?.username);
        tempCreatedBy.push({
          id: data?.created_by?.id,
          name: data?.created_by?.username,
        });
      }
    });
    if (CreatedByFilter.length === 0) {
      setCustomerCreatedByFilter(tempCreatedBy);
    }
  }, [allCustomerType]);

  const applyFilter = (event) => {
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += (queryString === "" ? "?" : "&") + 'created_by=' + CreatedByFilter;
    }
    dispatch(getAllCustomerTypes(queryString));
    setShowFilterModal1(false);
  };

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              {show ? (
                <CustomerType
                  show={show}
                  handleClose={handleCustomerTypeClose}
                  ActionId={ActionId}
                  ActionType={ActionType}
                  handleDeleteCustomerType={handleDeleteCustomerType}
                  actionCustomerOpen={() =>
                    actionCustomerOpen(ActionId, "edit")
                  }
                />
              ) : (
                ""
              )}
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control type="search" placeholder="Search" onChange={(e) => handleSearch(e.target.value)} />
                    </Form.Group>
                    {/* <Button
                      variant=""
                      className="btn btn-filter"
                      onClick={() => setshowFilterModal(true)}
                    >
                      <HiFilter /> Filter
                    </Button>
                    <Modal
                      show={showFilterModal}
                      className="new-wastemgmt-model filter"
                      onHide={handleFilterModalClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Filter Options</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={12}>
                              <Form.Group className=" " controlId="">
                                <Form.Label>Location Type</Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option>Select Type</option>
                                  <option value="1">One</option>
                                  <option value="2">Two</option>
                                  <option value="3">Three</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>

                            <Col lg={12} className="my-3">
                              <Form.Label>Created By</Form.Label>
                              <Form.Select>
                                <option>Select</option>
                                <option>1</option>
                              </Form.Select>
                            </Col>
                          </Row>
                        </Form>
                      </Modal.Body>
                      <Modal.Footer>
                        <div className="model-footer-right">
                          <Button
                            className="btn-null"
                            variant=""
                            onClick={handleFilterModalClose}
                          >
                            Reset
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            onClick={handleClose}
                          >
                            Apply
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal> */}

                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={() => setShowFilterModal1(!false)}
                      >
                        <HiFilter /> Filter
                      </Button>
                      {showFilterModal1 === true ? (
                        <div
                          className="filter-model filter-model-detail"
                          show={showFilterModal1}
                        >
                          <div className="filter-header">
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body">
                            <Row>
                              <Col lg={12}>
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {CustomerCreatedByFilter?.map((data, key) => (
                                    <option
                                      key={key}
                                      value={data?.id}
                                    >
                                      {data?.name}
                                    </option>
                                  ))}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div className="model-footer-left"></div>
                            <div className="model-footer-right">
                              <button
                                type="button"
                                class="btn-null btn"
                                onClick={() => setShowFilterModal1(false)}
                              >
                                Cancel
                              </button>
                              <button type="button" class="btn-fill btn" onClick={() => applyFilter()}>
                                Apply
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
                        <div>
                          <span>{CheckboxListCount}</span> Selected
                        </div>
                        {CheckIsItAccessible("delete", "customer_type") && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            Delete Selected
                          </Button>
                        )}
                      </div>
                    ) : (
                      <>
                        {CheckIsItAccessible("add", "customer") && (
                          <Button
                            variant=""
                            className="btn btn-opacity"
                            onClick={handleAddCustomer}
                          >
                            <img src={addIconColor} alt="" /> Add Customer
                          </Button>
                        )}
                        {CheckIsItAccessible("add", "customer_type") && (
                          <Button
                            variant=""
                            className="btn btn-fill"
                            onClick={handleAddCustomerType}
                          >
                            <img src={addIconColor} alt="" /> Add Customer Type
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table customers-type-list-table">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th>CUSTOMER TYPE Name</th>
                        <th>DESCRIPTION</th>
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTableData?.map((data, index) => {
                        return (
                          <tr>
                            <td>
                              <Form.Check
                                className="table-check-box"
                                aria-label="option 1"
                                onChange={(e) =>
                                  handleSingleChecked(e, data.id)
                                }
                                checked={CheckboxList[data.id]}
                              />
                            </td>
                            <td>{data.name}</td>
                            <td>
                              <p className="description-data">
                                {data.description}
                              </p>
                            </td>
                            <td>{data?.created_by?.email}</td>
                            <td>
                              <p className="date-data">
                                {moment(data.updatedAt).format(
                                  "DD-MM-YYYY hh:mm:ss"
                                )}
                              </p>
                            </td>
                            <td>
                              <Dropdown className="action-dropdown">
                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                  Action
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  {CheckIsItAccessible(
                                    "view",
                                    "customer_type"
                                  ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          actionCustomerOpen(data.id, "view")
                                        }
                                      >
                                        View
                                      </Dropdown.Item>
                                    )}
                                  {CheckIsItAccessible(
                                    "edit",
                                    "customer_type"
                                  ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          actionCustomerOpen(data.id, "edit")
                                        }
                                      >
                                        Edit
                                      </Dropdown.Item>
                                    )}
                                  {CheckIsItAccessible(
                                    "delete",
                                    "customer_type"
                                  ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          handleDeleteCustomerType(data.id)
                                        }
                                      >
                                        Delete
                                      </Dropdown.Item>
                                    )}
                                </Dropdown.Menu>
                              </Dropdown>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={allCustomerType?.results?.length}
                        pageSize={PageSize}
                        onPageChange={(page) => setCurrentPage(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <Modal
        className="delete-location"
        show={showDeleteModal}
        onHide={deleteModalHandleClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>Delete Customer Type</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this customer type?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={deleteModalHandleClose}
          >
            Cancel
          </Button>

          <Button variant="" className="delete" onClick={deleteCustomerType}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="delete-location"
        show={ShowMultipleDeleteModal}
        onHide={handleMultipleDeleteModalClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>Delete Location</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete all selected customer types?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={handleMultipleDeleteModalClose}
          >
            Cancel
          </Button>

          <Button
            variant=""
            className="delete"
            onClick={handleMultipleCustomerDelete}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="new-wastemgmt-model"
        show={showAddCustomer}
        onHide={handleshowAddCustomerClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>Add New Customer</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col lg={6}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>
                    Customers Name
                    <span className="require-star">*</span>{" "}
                  </Form.Label>
                  <Form.Control
                    type="name"
                    placeholder="Name Here"
                    onChange={(e) => setCustName(e.target.value)}
                    value={CustName}
                    readOnly={ActionType === "view"}
                  />
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>
                    Customer Type<span className="require-star">*</span>{" "}
                  </Form.Label>
                  <Form.Select
                    onChange={(e) => setCustType(e.target.value)}
                    value={CustType}
                    disabled={ActionType === "view"}
                  >
                    <option value="">Select type</option>
                    {allCustomerType?.results?.map((cusData) => {
                      return (
                        <>
                          <option value={cusData.id}>{cusData.name}</option>
                        </>
                      );
                    })}
                  </Form.Select>
                  {ActionType === "add" || ActionType === "edit" ? (
                    <Form.Text className="text-muted my-2 d-block">
                      <Nav.Link onClick={() => handleAddNewCustomerType()}>
                        + Create New Type
                      </Nav.Link>
                    </Form.Text>
                  ) : (
                    ""
                  )}
                </Form.Group>
              </Col>
              <p className="model-fields-title">LOCATION INFORMATION</p>
              <Col lg={12}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>City </Form.Label>
                  <Multiselect
                    options={allCity?.results}
                    displayValue="name"
                    selectedValues={CustCity}
                    onSelect={(data) => setCustCity(data)}
                    onRemove={(data) => setCustCity(data)}
                    // disablePreSelectedValues={ActionType === "view"}
                    disable={ActionType === "view"}
                  />
                  <div className="position-relative">
                    {" "}
                    <button className="add-location-icon">
                      {" "}
                      <img src={addLocation} className alt="" />{" "}
                    </button>{" "}
                  </div>
                </Form.Group>
              </Col>
              <Col lg={12}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>Zone </Form.Label>
                  <Multiselect
                    options={allZone?.results}
                    displayValue="name"
                    selectedValues={CustZone}
                    onSelect={(data) => setCustZone(data)}
                    onRemove={(data) => setCustZone(data)}
                    // disablePreSelectedValues={ActionType === "view"}
                    disable={ActionType === "view"}
                  />
                  <div className="position-relative">
                    {" "}
                    <button className="add-location-icon">
                      {" "}
                      <img src={addLocation} className alt="" />{" "}
                    </button>{" "}
                  </div>
                </Form.Group>
              </Col>

              <p className="model-fields-title">Contact information</p>
              <Col lg={6}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>
                    Name<span className="require-star">*</span>{" "}
                  </Form.Label>
                  <Form.Control
                    type="name"
                    placeholder="Costas Costas"
                    onChange={(e) => setCustUserName(e.target.value)}
                    value={CustUserName}
                    readOnly={ActionType === "view"}
                  />
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    type="name"
                    placeholder="address 23"
                    onChange={(e) => setCustAddress(e.target.value)}
                    value={CustAddress}
                    readOnly={ActionType === "view"}
                  />
                </Form.Group>
              </Col>
              <p className="model-fields-title">Location information</p>
              <Col lg={6}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>
                    Mobile<span className="require-star">*</span>{" "}
                  </Form.Label>
                  <Form.Control
                    type="name"
                    placeholder="+34 553 343 4343"
                    onChange={(e) => setCustMobile(e.target.value)}
                    value={CustMobile}
                    readOnly={ActionType === "view"}
                  />
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>
                    Email<span className="require-star">*</span>{" "}
                  </Form.Label>
                  <Form.Control
                    type="name"
                    placeholder="Email@email.com"
                    onChange={(e) => setCustEmail(e.target.value)}
                    value={CustEmail}
                    readOnly={ActionType === "view"}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <div className="model-footer-left">
            <Button
              className="btn-null"
              variant=""
              onClick={handleshowAddCustomerClose}
            >
              Cancel
            </Button>
          </div>
          <div className="model-footer-right">
            <Button
              className="btn-outline"
              variant=""
              onClick={() => handleSaveCustomer("save&add")}
            >
              Save & Add Another
            </Button>
            <Button
              className="btn-fill"
              variant=""
              onClick={() => {
                handleSaveCustomer("save");
              }}
            >
              Save
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
      <ToastContainer />
    </LayoutContainer>
  );
}

export default Customertypes;
