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
  getAllCreatedByCustomerType,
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
  getZoneGroupList,
  getAllZonesWithLimitedData,
} from "../../Redux/Action/zoneAction.js";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper.js";
import { getAllCitiesWithLimitedData } from "../../Redux/Action/cityAction.js";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { GET_SUCCESS_ADDED_CUSTOMER } from "../../Redux/Action/types.js";
import { getLanguageBasedAlignmentTable, } from "@/helpers/common.js";
import { useTranslation } from "react-i18next";

let PageSize = 10;
function Customertypes() {
  const {t:translate} = useTranslation()

  const isExpired = !!(localStorage.getItem("is_expired") === 'true');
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
    createdByCustomerTypeList
  } = useSelector((state) => state.userReducer);
  const { total, page = 1 } = allCustomerType
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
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
  const [CustomerCreatedByFilter, setCustomerCreatedByFilter] = useState([]);
  const [showFilterModal1, setShowFilterModal1] = useState(false);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [FilteredCustomerTypes, setFilteredCustomerTypes] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("")
  const [searchString, setSearchString] = useState("")
  const [paginationMode, setPaginationMode] = useState("")
  const debouncedSearch = useDebounce(searchString, 600)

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
    dispatch(getAllCustomerTypes(1, PageSize, queryString, debouncedSearch));
    setPaginationMode("search");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, browserLocation]);

  useEffect(() => {
    dispatch(getAllCreatedByCustomerType())
  }, [])

  const hanldePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page)
      dispatch(getAllCustomerTypes(page, PageSize, queryString, searchString));
    }
  }

  /* start checkbox */
  // useEffect(() => {
  //   setCurrentPage(page)
  // }, [allCustomerType]);

  const handleAllChange = (e) => {
    let newDatas = [];
    allCustomerType?.results?.forEach((data) => {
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
      dispatch(getAllCustomerTypes(1, PageSize, "", ""));
      handleMultipleDeleteModalClose();
      // dispatch(setInitialVal());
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
      dispatch(getAllCustomerTypes(1, PageSize, "", ""));
      deleteModalHandleClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteCustomerType]);

  useEffect(() => {
    if (successAddCustomerType?.status === 201) {
      toast.success("Customer type create successfully");
      dispatch(getAllCustomerTypes(1, PageSize, "", ""));
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddCustomerType]);

  useEffect(() => {
    if (successUpdatedCustomerType === 200) {
      toast.success("Customer type updated successfully");
      dispatch(getAllCustomerTypes(1, PageSize, "", ""));
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdatedCustomerType]);

  const handleSaveCustomer = (buttonType) => {
    if (containsForbiddenSymbols(CustName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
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
      // dispatch(getAllCustomerUsers());
      dispatch(getAllCustomerTypes(1, PageSize, queryString, searchString));
      // dispatch(setInitialVal());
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
      // dispatch(setInitialVal());
    } else if (successAddCustomer?.status === 403) {
      toast.error(successAddCustomer.data);
      // // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddCustomer]);

  const handleAddCustomer = () => {
    setActionType("add");
    setshowAddCustomer(true);
    dispatch(getAllCustomerTypes(1, PageSize, "", ""));
    Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
    dispatch(getZoneGroupList());
    Cities.length === 0 && dispatch(getAllCitiesWithLimitedData());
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

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value)
  }

  useEffect(() => {
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    allCustomerType?.results?.forEach((data) => {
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
  }, [allCustomerType, CreatedByFilter]);

  const applyFilter = () => {
    setPaginationMode("filter")
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += '&created_by=' + CreatedByFilter;
    }
    setQueryString(queryString)
    dispatch(getAllCustomerTypes(1, PageSize, queryString, searchString));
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
                      <Form.Control type="search" placeholder={("Search")} onChange={(e) => handleSearch(e.target.value)} />
                    </Form.Group>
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
                          <div className="filter-header" style={getLanguageBasedAlignmentTable()}>
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body">
                            <Row>
                              <Col lg={12} style={getLanguageBasedAlignmentTable()}>
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {createdByCustomerTypeList?.map((data, key) => (
                                    <option
                                      key={key}
                                      value={data?.id}
                                    >
                                      {data?.username}
                                    </option>
                                  ))}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div className="model-footer-left" style={localStorage.getItem('language') === 'he' ? { gap: '10px' } : { width: '100%', justifyContent: 'end', gap: '10px' }}>
                              <button
                                type="button"
                                className="btn-null btn"
                                onClick={() => setShowFilterModal1(false)}
                              >
                                Cancel
                              </button>
                              <button type="button" className="btn-fill btn" onClick={() => applyFilter()}>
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
                        {/* {CheckIsItAccessible("add", "customer") && (
                          <Button
                            variant=""
                            className="btn btn-opacity"
                            onClick={handleAddCustomer}
                          >
                            <img src={addIconColor} alt="" /> Add Customer
                          </Button>
                        )} */}
                        {
                          !isExpired
                          && CheckIsItAccessible("add", "customer_type")
                          && <Button
                            variant=""
                            className="btn btn-fill"
                            onClick={handleAddCustomerType}
                          >
                            <img src={addIconColor} alt="" /> Add Customer Type
                          </Button>
                        }
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table customers-type-list-table">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={getLanguageBasedAlignmentTable()}>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>CUSTOMER TYPE Name</th>
                        <th style={getLanguageBasedAlignmentTable()}>DESCRIPTION</th>
                        <th style={getLanguageBasedAlignmentTable()}>CREATED BY</th>
                        <th style={getLanguageBasedAlignmentTable()}>CREATED AT</th>
                        <th style={getLanguageBasedAlignmentTable()}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allCustomerType?.results?.map((data, index) => {
                        return (
                          <tr key={index}>
                            <td style={getLanguageBasedAlignmentTable()}>
                              <Form.Check
                                className="table-check-box"
                                aria-label="option 1"
                                onChange={(e) =>
                                  handleSingleChecked(e, data.id)
                                }
                                checked={CheckboxList[data.id]}
                              />
                            </td>
                            <td style={getLanguageBasedAlignmentTable()}>{data.name}</td>
                            <td style={getLanguageBasedAlignmentTable()}>
                              <p className="description-data">
                                {data.description}
                              </p>
                            </td>
                            <td style={getLanguageBasedAlignmentTable()}>{data?.created_by?.email}</td>
                            <td style={getLanguageBasedAlignmentTable()}>
                              <p className="date-data">
                                {moment(data.updated_at).format(
                                  "DD-MM-YYYY hh:mm:ss"
                                )}
                              </p>
                            </td>
                            <td style={getLanguageBasedAlignmentTable()}>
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
                                    "change",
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
                        totalCount={total}
                        pageSize={PageSize}
                        onPageChange={(page) => hanldePageChange(page)}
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
          <Modal.Title>Delete Customer Type</Modal.Title>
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
                    placeholder={translate("Name_Here")}
                    onChange={(e) => {
                      if (containsForbiddenSymbols(e.target.value)) {
                        toast.error(
                          translate(
                            "Forbidden symbol detected in name. Please remove it"
                          )
                        );
                      }
                      setCustName(e.target.value)}}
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
                  <CustomMultiSelect
                    options={Cities}
                    displayValue="name"
                    selectedValues={CustCity}
                    onSelect={(data) => setCustCity(data)}
                    onRemove={(data) => setCustCity(data)}
                    // disablePreSelectedValues={ActionType === "view"}
                    disable={ActionType === "view"}
                  />
                </Form.Group>
              </Col>
              <Col lg={12}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>Zone </Form.Label>
                  <CustomMultiSelect
                    options={Zones}
                    displayValue="name"
                    selectedValues={CustZone}
                    onSelect={(data) => setCustZone(data)}
                    onRemove={(data) => setCustZone(data)}
                    // disablePreSelectedValues={ActionType === "view"}
                    disable={ActionType === "view"}
                  />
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
