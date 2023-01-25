import React, { useState, useEffect } from "react";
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
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import { CustomizedButton } from "../../Components";
import { CheckIsItAccessible } from "../../Helper.js";
import moment from "moment";
import CustomPagination from "../../CustomPagination";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import LocationClose from "../../assets/images/close.svg";
import "../../Css/LocationTypeGroup.css";
import { AddLocation, AddType, AddGroup } from "../../Components";
import "bootstrap/dist/css/bootstrap.min.css";
// import "../../App.css";
// import ProjaxLogo from "../../../src/assets/images/projaxlogo.png";

import {
  deleteLocationGroup,
  getLocationGroupsList,
  setInitialVal,
  getSingleLocationGroup,
  getLocationDetail,
  updateSingleLocationGroup,
  deleteSelectedLocationGroups,
  getAllCreatedByLocationGroup,
  getAllLocation,
} from "../../Redux/Action/locationAction.js";
import { getAllCustomerNamesList, getAllCustomers } from "../../Redux/Action/userAction.js";
import { ToastContainer, toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import "react-toastify/dist/ReactToastify.css";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
// import { Tooltip } from "@mui/material";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import useDebounce from "../../Components/useDebounce/useDebounce";
let PageSize = 10;

function LocationTypeGroup() {
  const browserLocation = useLocation();

  const {
    suceessDeleteLocationGroup,
    allLocationGroup,
    singleLocationGroup,
    allLocation,
    successUpdatedSingleLocationGroup,
    successSelectedDeleteLocationGroup,
    successAddLocation,
    createdByLocationGroupList,
  } = useSelector((state) => state.locationReducer);
  const { total = 0, page = 1 } = allLocationGroup;
  const { allCustomer } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);

  const [location, setLocation] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [locationTypeGroupLocation, setLocationTypeGroupLocation] =
    useState("");
  const [locationTypeGroupEditId, setLocationTypeGroupEditId] = useState("");
  const [locationTypeGroupEditNameM, setLocationTypeGroupEditNameM] =
    useState("");
  const [locationTypeGroupEditDescM, setLocationTypeGroupEditDescM] =
    useState("");
  const [showLocationModal, setshowLocationModal] = useState(false);
  const [showAddTypeModal, setshowAddTypeModal] = useState(false);
  const [locationTypeGroupDeleteId, setLocationTypeGroupDeleteId] =
    useState("");
  const [CheckboxList, setCheckboxList] = useState([]);
  const [createdByEdit, setCreatedByEdit] = useState("");
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedLocationGroup, setSelectedLocationGroup] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [FilterModal, setFilterModal] = useState(false);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [LocationFilter, setLocationFilter] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("");
  const [searchString, setSearchString] = useState("");
  const [paginationMode, setPaginationMode] = useState("");
  const [AddLocationBtnType, setAddLocationBtnType] = useState("");
  const [typeModalStatus, setTypeModalStatus] = useState(false);
  const [visibilityAddLocationModel, setVisibilityAddLocationModel] =
    useState(false);
  const [addLocationTypeModelBase, setAddLocationTypeModelBase] =
    useState(false);
  const [visibilityEditLocationModel, setVisibilityEditLocationModel] =
    useState(false);
  const [visibilityAddLocationTypeModel, setVisibilityAddLocationTypeModel] =
    useState(false);
  const debouncedSearch = useDebounce(searchString, 600);

  const handleEditModalClose = () => setshowEditModal(false);
  const handleViewModalClose = () => setshowViewModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const handleAddTypeModalClose = () =>
    showAddTypeModal ? setshowAddTypeModal(false) : setshowAddTypeModal(true);
  const handleLocationModalClose = () =>
    showLocationModal
      ? setshowLocationModal(false)
      : setshowLocationModal(true);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  //Start Location Type Group
  useEffect(() => {
    dispatch(getLocationGroupsList(1, PageSize, "", debouncedSearch));
    setPaginationMode("search");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation, debouncedSearch]);

  useEffect(() => {
    dispatch(getAllCreatedByLocationGroup());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleCreateNewLocationTypeShow(type) {
    setAddLocationTypeModelBase(type);
    if (type === "EDIT") {
      setVisibilityEditLocationModel(false);
    }
    if (type === "ADD") {
      setVisibilityAddLocationModel(false);
    }
    setVisibilityAddLocationTypeModel(true);
  }

    const handleAddLocationTypeHide = (type) => {
      setVisibilityAddLocationTypeModel(false);
      if (type === "EDIT") {
        setVisibilityEditLocationModel(true);
      }
      if (type === "ADD") {
        setVisibilityAddLocationModel(true);
      }
    };

  const handleDeleteLocation = (index) => {
    let data = [...locationTypeGroupLocation];
    delete data[index];
    var filtered = data.filter(function (el) {
      return el != null;
    });
    setLocationTypeGroupLocation(filtered);
  };
  //End Location Type Group

  useEffect(() => {
    setCurrentPage(page);
  }, [page]);

  // Start Location Type Group  Edit
  const handleLocationTypeGroupEdit = (type, editId) => {
    if (type === "edit") {
      setshowEditModal(true);
      setshowViewModal(false);
    }
    if (type === "view") {
      setshowViewModal(true);
      setshowEditModal(false);
    }

    setLocationTypeGroupEditId(editId);
    dispatch(getSingleLocationGroup(editId));
    dispatch(getLocationDetail());
    dispatch(getAllCustomers());
  };

  useEffect(() => {
    if (singleLocationGroup) {
      let temp = [];
      singleLocationGroup?.location &&
        singleLocationGroup?.location.forEach((locationdata) => {
          allLocation?.results?.forEach((data) => {
            if (data.id === locationdata.id) {
              temp.push({
                id: data.id,
                name: data.name,
                address: data.address,
              });
            }
          });
        });
      setLocationTypeGroupLocation([...temp]);
      let tempCustomers = [];
      singleLocationGroup?.customer &&
        singleLocationGroup?.customer.forEach((customerdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data?.id === customerdata?.id) {
              tempCustomers.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setCustomers([...tempCustomers]);
      setLocationTypeGroupEditNameM(singleLocationGroup.name);
      setLocationTypeGroupEditDescM(singleLocationGroup.description);
      setCreatedByEdit(
        singleLocationGroup?.created_by?.username +
          " " +
          moment(singleLocationGroup?.createdAt).format("DD-MM-YYYY")
      );
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleLocationGroup, allLocation]);

  const editLocationTypeGroup = () => {
    let tempLocation = [];
    locationTypeGroupLocation &&
      locationTypeGroupLocation?.map((data) => tempLocation.push(data.id));
    let requiredCheck = false;
    if (locationTypeGroupEditNameM === "") {
      toast.error("Please Enter Name");
      requiredCheck = true;
    }
    if (tempLocation.length <= 0) {
      toast.error("Please Select Location.");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    Customers && Customers?.map((data) => tempCustomers.push(data.id));
    const updateData = {
      name: locationTypeGroupEditNameM,
      description: locationTypeGroupEditDescM,
      location: tempLocation,
      customer: tempCustomers,
    };
    dispatch(updateSingleLocationGroup(locationTypeGroupEditId, updateData));
  };

  useEffect(() => {
    if (successUpdatedSingleLocationGroup === 200) {
      dispatch(getLocationGroupsList(1, PageSize, "", ""));
      handleEditModalClose();
      dispatch(setInitialVal());
      toast.success("Location Group Updated Sucessfully.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdatedSingleLocationGroup]);
  // End Edit Location Type Group function

  // Start Location Type Group  Delete
  function handleLocationTypeGroupDelete(deleteId) {
    setshowDeleteModal(true);
    setLocationTypeGroupDeleteId(deleteId);
  }
  //End Location Type Delete

  /* start delete location group */
  const deleteLocationTypeGroup = () => {
    dispatch(deleteLocationGroup(locationTypeGroupDeleteId));
  };

  useEffect(() => {
    if (suceessDeleteLocationGroup === 204) {
      toast.success("Location Group Deleted Successfully");
      dispatch(getLocationGroupsList(1, PageSize));
      handleDeleteModalClose();
      handleEditModalClose();
      handleViewModalClose();
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [suceessDeleteLocationGroup]);
  /* end delete location group */

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allLocationGroup?.results?.forEach((data) => {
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

  const applyFilter = () => {
    setPaginationMode("filter");
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let tempLocations = [];
    LocationFilter &&
      LocationFilter?.map((data) => tempLocations.push(data.id));
    let queryString = "";
    if (tempLocations.length > 0) {
      queryString += "&location=" + tempLocations.join(",");
    }
    if (CreatedByFilter !== "") {
      queryString += "&created_by=" + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += "&customer=" + tempCustomers.join(",");
    }
    setQueryString(queryString);
    dispatch(getLocationGroupsList(1, PageSize, queryString));
    setFilterModal(false);
  };

  useEffect(() => {
    let temp = [];
    allLocation?.results?.forEach((data) => {
      temp.push({ id: data.id, name: data.name, address: data.address });
    });
    setLocation(temp);
  }, [allLocation]);
  /* end checkbox */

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
        setSelectedLocationGroup(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  const handleMultipleLocationDelete = () => {
    const Ids = SelectedLocationGroup.join(",");
    dispatch(deleteSelectedLocationGroups(Ids));
  };

      useEffect(() => {
        if (successAddLocation.status === 201) {
          toast.success("Location Added Sucessfully.");
          if (!(AddLocationBtnType === "save&add")) {
            setVisibilityAddLocationModel(false);
          }
          dispatch(setInitialVal());
        } // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [successAddLocation]);

  useEffect(() => {
    if (successSelectedDeleteLocationGroup === 204) {
      dispatch(getLocationGroupsList(1, PageSize));
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Location Groups Deleted Successfully");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successSelectedDeleteLocationGroup]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  const hanldePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      if (paginationMode === "search") {
        dispatch(getLocationGroupsList(page, PageSize, "", searchString));
        return;
      }
      if (paginationMode === "filter") {
        dispatch(getLocationGroupsList(page, PageSize, queryString, ""));
        return;
      }
      dispatch(getLocationGroupsList(page, PageSize));
    }
  };

  const handleFilterModal = () => {
    if (!FilterModal) {
      setFilterModal(true);
      dispatch(getLocationDetail());
      dispatch(getAllCustomers());
      dispatch(getAllCreatedByLocationGroup());
    } else setFilterModal(false);
  };

  const renderTooltip = (props,text) => (
    <Tooltip id="button-tooltip" className="tool-tip-z-index" {...props}>
      {text}
    </Tooltip>
  );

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
                show={showEditModal}
                className="new-wastemgmt-model"
                onHide={handleEditModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Edit New Location Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Location Group Name{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={locationTypeGroupEditNameM}
                            onChange={(e) =>
                              setLocationTypeGroupEditNameM(e.target.value)
                            }
                          />
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "100px" }}
                              value={locationTypeGroupEditDescM}
                              onChange={(e) =>
                                setLocationTypeGroupEditDescM(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12} className="hide-option-preview">
                        <Form.Group
                          className="mb-3 zone-type-created add-location-field"
                          controlId=""
                        >
                          <Form.Label>
                            Add Location(s)
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <CustomMultiSelect
                            options={location}
                            displayValue="name"
                            selectedValues={locationTypeGroupLocation}
                            onSelect={(data) =>
                              setLocationTypeGroupLocation(data)
                            }
                            onRemove={(data) =>
                              setLocationTypeGroupLocation(data)
                            }
                          />
                        </Form.Group>
                      </Col>

                      {CheckIsItAccessible("assignCustomer", "customer") && (
                        <Col lg={12}>
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <CustomMultiSelect
                            options={CustomersOptions}
                            displayValue="name"
                            selectedValues={Customers}
                            onSelect={(data) => setCustomers(data)}
                            onRemove={(data) => setCustomers(data)}
                          />
                        </Col>
                      )}
                      <br />
                      <Col lg={6} style={{ marginTop: "15px" }}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Admin 24-08-2022"
                            value={createdByEdit}
                            disabled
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
                      onClick={handleEditModalClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    {CheckIsItAccessible("delete", "locationgroup") && (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() =>
                          handleLocationTypeGroupDelete(locationTypeGroupEditId)
                        }
                      >
                        Delete
                      </Button>
                    )}
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={editLocationTypeGroup}
                    >
                      Save
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showViewModal}
                className="new-wastemgmt-model location-group-view-model location-group-view-model-new"
                onHide={handleViewModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>View New Location Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Location Type Group Name{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={locationTypeGroupEditNameM}
                            disabled
                          />
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "100px" }}
                              value={locationTypeGroupEditDescM}
                              disabled
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          {/* <OverlayTrigger
                            placement="right"
                            delay={{ show: 250, hide: 400 }}
                            overlay={renderTooltip}
                          >
                            <span>iasdbcuidcuidbuicb</span>
                          </OverlayTrigger> */}

                          {/* <OverlayTrigger
                            placement="right"
                            delay={{ show: 250, hide: 400 }}
                            overlay={renderTooltip}
                          >
                            <img
                              src={ProjaxLogo}
                              alt=""
                            />
                          </OverlayTrigger> */}

                          <Form.Label>Grouped Locations</Form.Label>
                          <div className="grouped-locations-box">
                            {locationTypeGroupLocation.length > 0 &&
                              locationTypeGroupLocation.map(
                                (locadata, index) => (
                                  <div className="grouped-locations-list">
                                    <h3>{locadata.name}</h3>                                   
                                    {/* <Tooltip id="tooltip" title={locadata.address}>
                                      <div className="grouped-address-cite">
                                        <span>{locadata.address}</span>
                                      </div>
                                    </Tooltip> */}
                                    <OverlayTrigger
                                      placement="right"
                                      delay={{ show: 250, hide: 400 }}
                                      overlay={(e) =>
                                        renderTooltip(e, locadata.address)
                                      }
                                    >
                                      <div className="grouped-address-cite">
                                        <span>{locadata.address}</span>
                                      </div>
                                    </OverlayTrigger>
                                    <a
                                      onClick={() =>
                                        handleDeleteLocation(index)
                                      }
                                      className="location-list-close-icon"
                                    >
                                      <img src={LocationClose} alt="" />
                                    </a>
                                  </div>
                                )
                              )}
                          </div>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Admin 24-08-2022"
                            value={createdByEdit}
                            disabled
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
                      onClick={handleViewModalClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    {CheckIsItAccessible("delete", "locationgroup") && (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() =>
                          handleLocationTypeGroupDelete(locationTypeGroupEditId)
                        }
                      >
                        Delete
                      </Button>
                    )}
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={() =>
                        handleLocationTypeGroupEdit(
                          "edit",
                          locationTypeGroupEditId
                        )
                      }
                    >
                      Edit
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                {/* <div className="loader"></div> */}
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder="Search"
                        onChange={(e) => handleSearch(e.target.value)}
                        // onKeyUp={(e) => setSearchFilter(e.target.value)}
                      />
                    </Form.Group>
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={handleFilterModal}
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
                                <Form.Label>Customer(s)</Form.Label>
                                <CustomMultiSelect
                                  options={CustomersOptions}
                                  displayValue="name"
                                  selectedValues={CustomersFilter}
                                  onSelect={(data) => setCustomersFilter(data)}
                                  onRemove={(data) => setCustomersFilter(data)}
                                />
                              </Col>
                              <Col lg={12}>
                                <Form.Group
                                  className="location-label"
                                  controlId=""
                                >
                                  <Form.Label>Location</Form.Label>
                                  <CustomMultiSelect
                                    options={allLocation?.results}
                                    displayValue="name"
                                    selectedValues={LocationFilter}
                                    onSelect={(data) => setLocationFilter(data)}
                                    onRemove={(data) => setLocationFilter(data)}
                                  />
                                </Form.Group>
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
                                  {createdByLocationGroupList?.map(
                                    (data, key) => (
                                      <option key={key} value={data?.id}>
                                        {data?.username}
                                      </option>
                                    )
                                  )}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div className="model-footer-left"></div>
                            <div className="model-footer-right d-flex">
                              <Button
                                className="btn-null"
                                variant=""
                                onClick={handleClose}
                              >
                                Cancel
                              </Button>
                              <Button
                                className="btn-fill"
                                variant=""
                                onClick={() => applyFilter()}
                              >
                                Apply
                              </Button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <button>
                          <span>{CheckboxListCount}</span> Selected
                        </button>
                        {CheckIsItAccessible("delete", "locationgroup") && (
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
                        {CheckIsItAccessible("add", "locationtype") && (
                          <CustomizedButton
                            variant=""
                            onClick={() => {
                              setFilterModal(false);
                              setshowAddTypeModal(true);
                            }}
                            icon={addIconColor}
                            name="Add Location Type"
                          />
                        )}
                        {CheckIsItAccessible("add", "location") && (
                          <CustomizedButton
                            variant=""
                            onClick={() => {
                              setFilterModal(false);
                              setVisibilityAddLocationModel(true);
                              setTypeModalStatus(false);
                              dispatch(getAllCustomerNamesList());
                            }}
                            icon={addIconColor}
                            name="Add Location"
                          />
                        )}
                        {CheckIsItAccessible("add", "locationgroup") && (
                          <CustomizedButton
                            variant=""
                            className="btn btn-fill"
                            onClick={() => {
                              setFilterModal(false);
                              handleShow();
                              dispatch(getAllCustomers());
                              dispatch(getLocationDetail());
                            }}
                            icon={addIconColor}
                            name="Add Location Group"
                          />
                        )}
                      </>
                    )}

                    {show ? (
                      <AddGroup show={show} handleClose={handleClose} />
                    ) : (
                      ""
                    )}
                    <AddLocation
                      visibility={visibilityAddLocationModel}
                      onHide={() => setVisibilityAddLocationModel(false)}
                      createNewType={() =>
                        handleCreateNewLocationTypeShow("ADD")
                      }
                      onCancel={() => setVisibilityAddLocationModel(false)}
                      setAddLocationBtnType={setAddLocationBtnType}
                    />
                    {showAddTypeModal ? (
                      <AddType
                        show={showAddTypeModal}
                        handleClose={handleAddTypeModalClose}
                        handleAddLocation={handleLocationModalClose}
                      />
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                <Col lg={12}>
                  <AddType
                    show={visibilityAddLocationTypeModel}
                    handleClose={() => {
                      !typeModalStatus
                        ? handleAddLocationTypeHide(addLocationTypeModelBase)
                        : setVisibilityAddLocationTypeModel(false);
                    }}
                    handleAddLocation={() =>
                      setVisibilityAddLocationTypeModel(false)
                    }
                  />
                </Col>
                <div className="dashboard-table location-type">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>
                          {" "}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th>location Type Group Name</th>
                        <th>DESCRIPTION</th>
                        <th>grouped LOCATION TYPES</th>
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allLocationGroup?.results?.length > 0 ? (
                        allLocationGroup?.results?.map((data, index) => {
                          return (
                              <tr key={index}>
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
                                <td>
                                  {data.location.length > 0 ? (
                                    <span className="table-badge">
                                      {data?.location?.map((locationdata) => (
                                        <>
                                          {locationdata.name}
                                          <br />
                                        </>
                                      ))}
                                    </span>
                                  ) : (
                                    ""
                                  )}
                                </td>
                                <td>{data?.created_by?.username}</td>
                                <td>
                                  <p className="date-data">
                                    {moment(data.updated_at).format(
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
                                        "locationgroup"
                                      ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationTypeGroupEdit(
                                              "view",
                                              data.id
                                            );
                                          }}
                                        >
                                          {" "}
                                          View
                                        </Dropdown.Item>
                                      )}
                                      {CheckIsItAccessible(
                                        "change",
                                        "locationgroup"
                                      ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationTypeGroupEdit(
                                              "edit",
                                              data.id
                                            );
                                            setCustomers([]);
                                            // dispatch(getAllCustomers());
                                            // dispatch(getLocationDetail());
                                            // setCustomersOptions([]);
                                          }}
                                        >
                                          Edit
                                        </Dropdown.Item>
                                      )}
                                      {CheckIsItAccessible(
                                        "delete",
                                        "locationgroup"
                                      ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationTypeGroupDelete(
                                              data.id
                                            );
                                          }}
                                        >
                                          {" "}
                                          Delete{" "}
                                        </Dropdown.Item>
                                      )}
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </td>
                              </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan="7">
                            <div className="no-record-found">
                              <p>no record found</p>
                            </div>
                          </td>
                        </tr>
                      )}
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
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    Created by <button>Projaix</button>{" "}
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>About</Nav.Link>
                  <Nav.Link>Support</Nav.Link>
                  <Nav.Link>Purchase</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
      </div>
      <div className="table-models">
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={handleDeleteModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Location Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this location group?
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={handleDeleteModalClose}
            >
              Cancel
            </Button>

            <Button
              variant=""
              className="delete"
              onClick={deleteLocationTypeGroup}
            >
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
            Are you sure you want to delete all selected Location groups?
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
              onClick={handleMultipleLocationDelete}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </LayoutContainer>
  );
}

export default LocationTypeGroup;
