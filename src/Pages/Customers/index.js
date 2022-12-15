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
import { CheckIsItAccessible } from "../../Helper.js";
import { BiSearch } from "react-icons/bi";
import moment from "moment";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addLocation from "../../assets/images/add_location.svg";
import Header from "../../Components/Header";
import "../../Css/Customers.css";
import { CustomerType } from "../../Components";
import {
  getAllCustomers,
  deleteSingleCustomer,
  setInitialVal,
  deleteSelectedCustomers,
  getAllCustomerTypes,
  AddCustomer,
  getSingleCustomer,
  updateSelectedCustomer,
} from "../../Redux/Action/userAction.js";
import {
  getZoneList,
  getZoneGroupList,
} from "../../Redux/Action/zoneAction.js";
import { getAllCities } from "../../Redux/Action/cityAction.js";
import { useDispatch, useSelector } from "react-redux";
import CustomPagination from "../../CustomPagination";
import { ToastContainer, toast } from "react-toastify";
import { Multiselect } from "multiselect-react-dropdown";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";

let PageSize = 10;
function Customers() {
  const browserLocation = useLocation();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const dispatch = useDispatch();
  const { allZone, allZoneGroups } = useSelector((state) => state.zoneReducer);
  const {
    allCustomer,
    successDeleteCustomer,
    successDeleteSelectedCustomer,
    successAddCustomer,
    allCustomerType,
    SingleCustomer,
    successUpdatedCustomer,
    successAddCustomerType,
  } = useSelector((state) => state.userReducer);
  const { allCity } = useSelector((state) => state.cityReducer);

  // const [showFilterModal, setshowFilterModal] = useState(false);
  // const [modalIsOpen, setModalIsOpen] = useState(false);
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [SelectedCustId, setSelectedCustId] = useState("");
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [SelectedCustomer, setSelectedCustomer] = useState([]);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [CustType, setCustType] = useState("");
  const [CustName, setCustName] = useState("");
  const [CustCity, setCustCity] = useState([]);
  const [CustAddress, setCustAddress] = useState("");
  const [CustMobile, setCustMobile] = useState("");
  const [CustEmail, setCustEmail] = useState("");
  const [CustUserName, setCustUserName] = useState("");
  const [ButtonType, setButtonType] = useState("");
  const [CustZone, setCustZone] = useState([]);
  const [CustZoneGroup, setCustZoneGroup] = useState([]);
  const [ActionType, setActionType] = useState("");
  const [EditId, setEditId] = useState("");
  const [showCustomerType, setshowCustomerType] = useState(false);
  const [CustomerTypeFrom, setCustomerTypeFrom] = useState("");
  const [TypeCreatedBy, setTypeCreatedBy] = useState("");
  const [FilterModal, setFilterModal] = useState(false);
  const [SearchFilter, setSearchFilter] = useState("");
  const [CustomerCreatedByFilter, setCustomerCreatedByFilter] = useState([]);
  const [FilteredCustomers, setFilteredCustomers] = useState([]);
  // const handleFilterModalClose = () => setshowFilterModal(false);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const handleCustomerTypeClose = () => {
    if (CustomerTypeFrom === "add") {
      handleShow();
    }
    setshowCustomerType(false);
  };

  const editCustomerOpen = (type, id) => {
    setEditId(id);
    setActionType(type);
    handleShow();
    dispatch(getAllCustomerTypes());
    dispatch(getZoneList());
    dispatch(getZoneGroupList());
    dispatch(getAllCities());
    dispatch(getSingleCustomer(id));
  };

  useEffect(() => {
    if (SingleCustomer?.id) {
      setCustType(SingleCustomer?.customer_type?.id);
      setCustName(SingleCustomer.customer_name);
      let tempCities = [];
      let tempZones = [];
      let tempZoneGroups = [];
      if (SingleCustomer?.city?.length > 0) {
        SingleCustomer?.city &&
          SingleCustomer?.city.forEach((custdata) => {
            allCity?.results?.forEach((data) => {
              if (data.id === custdata.id) {
                tempCities.push({
                  id: data.id,
                  name: data.name,
                });
              }
            });
          });
      }
      setCustCity(tempCities);
      if (SingleCustomer?.zones?.length > 0) {
        SingleCustomer?.zones &&
          SingleCustomer?.zones.forEach((custdata) => {
            allZone?.results?.forEach((data) => {
              if (data.id === custdata.id) {
                tempZones.push({
                  id: data.id,
                  name: data.name,
                });
              }
            });
          });
      }
      setCustZone(tempZones);
      if (SingleCustomer?.zone_group?.length > 0) {
        SingleCustomer?.zone_group &&
          SingleCustomer?.zone_group.forEach((custdata) => {
            allZoneGroups?.results?.forEach((data) => {
              if (data.id === custdata.id) {
                tempZoneGroups.push({
                  id: data.id,
                  name: data.name,
                });
              }
            });
          });
      }
      setCustZoneGroup(tempZoneGroups);
      setCustAddress(SingleCustomer.address);
      setCustMobile(SingleCustomer.mobile);
      setCustEmail(SingleCustomer.email);
      setCustUserName(SingleCustomer.name);
      var createdByVal =
        SingleCustomer?.created_by?.username +
        " " +
        moment(SingleCustomer.createdAt).format("DD-MM-YYYY");
      setTypeCreatedBy(createdByVal);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SingleCustomer]);

  // const editCustomerOpenClose = () => {
  //   setModalIsOpen(false);
  // };

  const handleDeleteCustomer = (id) => {
    deleteModalhandleShow();
    setSelectedCustId(id);
  };

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return FilteredCustomers?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, FilteredCustomers]);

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

  const DeleteCustomer = () => {
    dispatch(deleteSingleCustomer(SelectedCustId));
  };

  const handleMultipleCustomerDelete = () => {
    const Ids = SelectedCustomer.join(",");
    dispatch(deleteSelectedCustomers(Ids));
  };

  const handleAddCustomer = () => {
    setActionType("add");
    handleShow();
    dispatch(getAllCustomerTypes());
    dispatch(getZoneList());
    dispatch(getZoneGroupList());
    dispatch(getAllCities());
    setCustEmail("");
    setCustUserName("");
    setCustName("");
    setCustCity([]);
    setCustAddress("");
    setCustMobile("");
    setCustType("");
    setCustZone([]);
    setCustZoneGroup([]);
  };

  const [LocationTypeFilter, setLocationTypeFilter] = useState("");
  // const [LocationTypeAndCreatedByFilter, setLocationTypeAndCreatedByFilter] =
  //   useState([]);
  const [CreatedByFilter, setCreatedByFilter] = useState("");

  useEffect(() => {
    if (successDeleteSelectedCustomer === 204) {
      toast.success("Customer deleted successfully");
      dispatch(getAllCustomers());
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteSelectedCustomer]);

  useEffect(() => {
    if (successDeleteCustomer === 204) {
      toast.success("Customer deleted successfully");
      deleteModalHandleClose();
      dispatch(getAllCustomers());
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteCustomer]);

  useEffect(() => {
    dispatch(getAllCustomers());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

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
    CustZoneGroup && CustZoneGroup?.map((data) => tempZoneGroups.push(data.id));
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
      toast.success("Customer create successfully");
      dispatch(getAllCustomers());
      dispatch(setInitialVal());
      clearAllCheckbox();
      if (ButtonType === "save") {
        handleClose();
      } else {
        setCustEmail("");
        setCustUserName("");
        setCustName("");
        setCustCity([]);
        setCustAddress("");
        setCustMobile("");
        setCustType("");
        setCustZone([]);
        setCustZoneGroup([]);
      }
    } else if (successAddCustomer?.status === 409) {
      toast.error(successAddCustomer.data);
      dispatch(setInitialVal());
    } else if (successAddCustomer?.status === 403) {
      toast.error(successAddCustomer.data);
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddCustomer]);

  const handleUpdateCustomer = () => {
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
      toast.error("Please enter name");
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
    CustZoneGroup && CustZoneGroup?.map((data) => tempZoneGroups.push(data.id));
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
    dispatch(updateSelectedCustomer(EditId, customerData));
  };

  useEffect(() => {
    if (successUpdatedCustomer === 200) {
      toast.success("Customer updated successfully");
      dispatch(getAllCustomers());
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdatedCustomer]);

  useEffect(() => {
    if (successAddCustomerType === 201) {
      toast.success("Customer type created successfully");
      dispatch(getAllCustomerTypes());
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddCustomerType]);

  const handleAddNewCustomerType = () => {
    setCustomerTypeFrom("add");
    setshowCustomerType(true);
    handleClose();
  };

  // const handleSearch = (search) => {
  //   let queryString = "";
  //   if (search != "") {
  //     queryString = '?q=' + search;
  //     dispatch(getAllCustomers(queryString));
  //   }
  //   else {
  //     dispatch(getAllCustomers());
  //   }
  // };
  const handleSearch = (search) => {
    let value = search.toLowerCase();
    let result = [];
    result = allCustomer?.results?.filter((data) => {
      return data.customer_name.toLowerCase().indexOf(value) !== -1;
    });
    setFilteredCustomers(result);
  }

  useEffect(() => {
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    if (allCustomer?.results?.length > 0) {
      setFilteredCustomers(allCustomer?.results);
      allCustomer?.results?.map((data) => {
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
    }
  }, [allCustomer]);

  const applyFilter = (event) => {
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += (queryString === "" ? "?" : "&") + 'created_by=' + CreatedByFilter;
    }
    if (LocationTypeFilter != "") {
      queryString += (queryString === "" ? "?" : "&") + 'customer_type=' + LocationTypeFilter;
    }
    dispatch(getAllCustomers(queryString));
    setFilterModal(false);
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
              <Modal
                className="new-wastemgmt-model"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {ActionType === "add"
                      ? "Add New"
                      : ActionType === "edit"
                        ? "Edit"
                        : "View"}{" "}
                    Customer
                  </Modal.Title>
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
                            {/* <option value="Admin">Admin</option>
                            <option value="Operator">Operator</option>
                            <option value="Zone Level Admin">
                              Zone Level Admin
                            </option>
                            <option value="Service & Support">
                              Service & Support
                            </option>
                            <option value="Reporter">Reporter</option> */}
                            {allCustomerType?.results?.map((cusData) => {
                              return (
                                <>
                                  <option value={cusData.id}>
                                    {cusData.name}
                                  </option>
                                </>
                              );
                            })}
                          </Form.Select>
                          {ActionType === "add" || ActionType === "edit" ? (
                            <Form.Text className="text-muted my-2 d-block">
                              <Nav.Link
                                onClick={() => handleAddNewCustomerType()}
                              >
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
                          {/* <Form.Select
                            onChange={(e) => setCustCity(e.target.value)}
                            value={CustCity}
                            disabled={ActionType === "view"}
                          >
                            <option>Select City</option>
                            {allCity?.results?.map((cityData) => {
                              return (
                                <>
                                  <option value={cityData.id}>
                                    {cityData.name}
                                  </option>
                                </>
                              );
                            })}
                          </Form.Select> */}
                        </Form.Group>
                      </Col>
                      {/* <Col lg={12}>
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
                      </Col> */}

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
                      {ActionType === "view" || ActionType === "edit" ? (
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>Created by</Form.Label>
                            <Form.Control
                              className="custom-input"
                              type="name"
                              placeholder="Admin 23-08-2022"
                              readOnly
                              value={TypeCreatedBy}
                            />
                          </Form.Group>
                        </Col>
                      ) : (
                        ""
                      )}
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={handleClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    {ActionType === "add" ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleSaveCustomer("save&add")}
                      >
                        Save & Add Another
                      </Button>
                    ) : (
                      ""
                    )}
                    {(ActionType === "edit" || ActionType === "view") &&
                      CheckIsItAccessible("delete", "customer") ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleDeleteCustomer(EditId)}
                      >
                        Delete
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType === "add" || ActionType === "edit" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                          if (ActionType === "add") {
                            handleSaveCustomer("save");
                          }
                          if (ActionType === "edit") {
                            handleUpdateCustomer();
                          }
                        }}
                      >
                        Save
                      </Button>
                    ) : (
                      CheckIsItAccessible("edit", "customer") && (
                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={() => editCustomerOpen("edit", EditId)}
                        >
                          Edit
                        </Button>
                      )
                    )}
                  </div>
                </Modal.Footer>
              </Modal>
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
                        onClick={() => { setFilterModal(!FilterModal); dispatch(getAllCustomerTypes()); }}
                      >
                        <HiFilter /> Filter
                      </Button>
                      {FilterModal ? (
                        <div
                          className="filter-model filter-model-detail"
                          show={FilterModal}
                        >
                          <div className="filter-header">
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body">
                            <Row>
                              <Col lg={12}>
                                <Form.Label>Customer Type</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={LocationTypeFilter}
                                  onChange={(e) =>
                                    setLocationTypeFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Type</option>
                                  {allCustomerType?.results?.map((cusData) => {
                                    return (
                                      <>
                                        <option value={cusData.id}>
                                          {cusData.name}
                                        </option>
                                      </>
                                    );
                                  })}
                                </Form.Select>
                              </Col>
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
                                onClick={() => setFilterModal(false)}
                              >
                                {" "}
                                Cancel{" "}
                              </button>
                              <button
                                type="button"
                                class="btn-fill btn"
                                onClick={() => applyFilter()}
                              >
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
                        {CheckIsItAccessible("delete", "customer") && (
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
                        {CheckIsItAccessible("add", "customer_type") && (
                          <Button
                            variant=""
                            className="btn btn-opacity"
                            onClick={() => {
                              setCustomerTypeFrom("");
                              setshowCustomerType(true);
                              setFilterModal(false);
                            }}
                          >
                            <img src={addIconColor} alt="" /> Add Customer Type
                          </Button>
                        )}
                        {CheckIsItAccessible("add", "customer") && (
                          <Button
                            variant=""
                            className="btn btn-fill"
                            onClick={() => {
                              setFilterModal(false);
                              handleAddCustomer();
                            }}
                          >
                            <img src={addIconColor} alt="" /> Add Customer
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table customers-list-table">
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
                        <th>CUSTOMER Name</th>
                        <th>Type</th>
                        <th>City</th>
                        {/* <th>ZONE</th>
                        <th>ZONE GROUP</th> */}
                        <th>CONTACT INFORMATION</th>
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTableData?.map((data, index) => {
                        return (
                          <>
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
                              <td>{data.customer_name}</td>
                              <td>{data?.customer_type?.name}</td>
                              <td>
                                {data.city.length > 0 ? (
                                  <span class="table-badge">
                                    {data?.city?.map((singleZone) => (
                                      <>
                                        {singleZone.name}
                                        <br />
                                      </>
                                    ))}
                                  </span>
                                ) : (
                                  ""
                                )}
                              </td>
                              {/* <td>
                                {data.zones.length > 0 ? (
                                  <span class="table-badge">
                                    {data?.zones?.map((singleZone) => (
                                      <>
                                        {singleZone.name}
                                        <br />
                                      </>
                                    ))}
                                  </span>
                                ) : (
                                  ""
                                )}
                              </td>
                              <td>
                                {data.zone_group.length > 0 ? (
                                  <span class="table-badge">
                                    {data?.zone_group?.map((singleZone) => (
                                      <>
                                        {singleZone.name}
                                        <br />
                                      </>
                                    ))}
                                  </span>
                                ) : (
                                  ""
                                )}
                              </td> */}
                              <td>
                                {/* Jhone | 23, street London +30 5678 445 454 */}
                                {data.name} | {data.address} {data.mobile}
                              </td>
                              <td>{data.created_by.email}</td>
                              <td>
                                <p className="date-data">
                                  {moment(data.updatedAt).format(
                                    "DD-MM-YYYY hh:mm:ss"
                                  )}
                                </p>
                              </td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible(
                                      "view",
                                      "customer"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() =>
                                            editCustomerOpen("view", data.id)
                                          }
                                        >
                                          View
                                        </Dropdown.Item>
                                      )}
                                    {CheckIsItAccessible(
                                      "edit",
                                      "customer"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() =>
                                            editCustomerOpen("edit", data.id)
                                          }
                                        >
                                          Edit
                                        </Dropdown.Item>
                                      )}
                                    {CheckIsItAccessible(
                                      "delete",
                                      "customer"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() =>
                                            handleDeleteCustomer(data.id)
                                          }
                                        >
                                          Delete
                                        </Dropdown.Item>
                                      )}
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          </>
                        );
                      })}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={allCustomer?.results?.length}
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
          <Modal.Title>Delete Customer</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this Customer?</Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={deleteModalHandleClose}
          >
            Cancel
          </Button>
          <Button variant="" className="delete" onClick={DeleteCustomer}>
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
          Are you sure you want to delete all selected Location?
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
      {showCustomerType ? (
        <CustomerType
          show={showCustomerType}
          handleClose={handleCustomerTypeClose}
          ActionType="add"
        />
      ) : (
        ""
      )}
      <ToastContainer />
    </LayoutContainer>
  );
}

export default Customers;
