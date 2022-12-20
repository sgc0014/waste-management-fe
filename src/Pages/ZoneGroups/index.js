import React, { useState, useMemo, useEffect } from "react";
// import axios from "axios";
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
import moment from "moment";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addListIcon from "../../assets/images/add_location.svg";
import "../../Css/LocationTypeGroup.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import {
  getZoneGroupList,
  getZoneList,
  setInitialVal,
  deleteSelectedZoneGroup,
  saveZoneGroup,
  updateZoneGroup,
  getSingleZoneGroup,
  deleteSingleZoneGroup,
} from "../../Redux/Action/zoneAction.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import CustomPagination from "../../CustomPagination";
import { Multiselect } from "multiselect-react-dropdown";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";
let PageSize = 10;

function ZoneGroup() {
  // All Urls
  const browserLocation = useLocation();
  const alllocationTypeGroupUrl =
    process.env.REACT_APP_BASE_API_URL + `location/allLocationGroups/`;

  const dispatch = useDispatch();
  const {
    allZoneGroups,
    allZone,
    SuccessDeleteSelectedZoneGroup,
    SuccessAddZoneGroup,
    SuccessUpdateZoneGroup,
    SingleZoneGroup,
    SuccessDeleteZoneGroup,
  } = useSelector((state) => state.zoneReducer);
  const { allCustomer } = useSelector((state) => state.userReducer);
  const [zoneGroupName, setZoneGroupName] = React.useState("");
  const [zoneGorups, setZoneGroups] = useState([]);
  const [EditZoneGroupName, setEditZoneGroupName] = React.useState("");
  const [EditZoneGroupDesc, setEditZoneGroupDesc] = useState("");
  const [EditZoneGroupedList, setEditZoneGroupedList] = useState([]);
  const [CurrentPageZoneGroup, SetCurrentPageZoneGroup] = useState(1);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);
  // const [locationTypeGroup, setLocationTypeGroup] = React.useState(null);
  // const [LocationTypeGroupData, setLocationTypeGroupData] = useState([]);
  const [zoneGroupDescription, setZoneGroupDescription] = useState("");
  const [locationTypeGroupLocation, setLocationTypeGroupLocation] = useState(
    []
  );
  const [locationTypeGroupEditId, setLocationTypeGroupEditId] = useState("");
  const [locationTypeGroupDeleteId, setLocationTypeGroupDeleteId] =
    useState("");
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [SelectedLocation, setSelectedLocation] = useState([]);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [addZoneShow, addZonesetShow] = useState(false);
  const [ZoneGroupBtnType, setZoneGroupBtnType] = useState("");
  const [ActionType, setActionType] = useState("");
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [EditCustomers, setEditCustomers] = useState([]);
  const [FilterModal, setFilterModal] = useState(false);
  const [SearchFilter, setSearchFilter] = useState("");
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [ZoneGroupCreatedByFilter, setZoneGroupCreatedByFilter] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [ZonesFilter, setZonesFilter] = useState([]);
  // const { allCustomer } = useSelector((state) => state.userReducer);
  const addZoneHandleClose = () => addZonesetShow(false);
  const addZoneHandleShow = () => {
    dispatch(getZoneList());
    dispatch(getAllCustomers());
    addZonesetShow(true);
  };

  const handleViewModalClose = () => setshowViewModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  useEffect(() => {
    let temp = [];
    allZone?.results?.forEach((data) => {
      temp.push({ id: data.id, name: data.name });
    });
    setZoneGroups(temp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allZone]);

  useEffect(() => {
    // dispatch(getZoneList());
    // dispatch(getZoneGroupList());

    return () => {
      dispatch(setInitialVal());
    }; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageZoneGroup - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allZoneGroups?.results?.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageZoneGroup, allZoneGroups?.results]);

  // Start zone Group  Edit
  const handleZoneGroupEdit = (type, editId) => {
    setActionType(type);
    setshowViewModal(true);
    setLocationTypeGroupEditId(editId);
    dispatch(getSingleZoneGroup(editId));
  };

  useEffect(() => {
    if (SingleZoneGroup) {
      setEditZoneGroupName(SingleZoneGroup.name);
      setEditZoneGroupDesc(SingleZoneGroup.description);
      setEditZoneGroupedList(SingleZoneGroup.zones);
      let temp = [];
      SingleZoneGroup.customer &&
        SingleZoneGroup.customer.forEach((custdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data.id === custdata.id) {
              temp.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setEditCustomers(temp);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SingleZoneGroup]);
  //End Location Type Group Edit

  // Start Edit Location Group function
  const handleUpdateZoneGroup = () => {
    let requiredCheck = false;
    let tempZoneGroup = [];
    EditZoneGroupedList &&
      EditZoneGroupedList?.map((data) => tempZoneGroup.push(data.id));
    if (EditZoneGroupName === "") {
      toast.error("Please add zone group name");
      requiredCheck = true;
    }
    if (tempZoneGroup <= 0) {
      toast.error("Please select zone");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    EditCustomers && EditCustomers?.map((data) => tempCustomers.push(data.id));
    const insertData = {
      name: EditZoneGroupName,
      description: EditZoneGroupDesc,
      zones: tempZoneGroup,
      customer: tempCustomers,
    };
    dispatch(updateZoneGroup(insertData, locationTypeGroupEditId));
  };

  useEffect(() => {
    if (SuccessUpdateZoneGroup === 200) {
      dispatch(getZoneGroupList());
      handleViewModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone group updated successfully");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessUpdateZoneGroup]);
  // End Edit Location Type Group function

  // Start Location Type Group  Delete
  function handleLocationTypeGroupDelete(deleteId) {
    setshowDeleteModal(true);
    setLocationTypeGroupDeleteId(deleteId);
  }
  //End Location Type Delete

  function deleteLocationTypeGroup() {
    dispatch(deleteSingleZoneGroup(locationTypeGroupDeleteId));
  }

  useEffect(() => {
    if (SuccessDeleteZoneGroup === 204) {
      dispatch(getZoneGroupList());
      handleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleViewModalClose();
      toast.success("Zone group Deleted");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteZoneGroup]);

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    currentTableData?.forEach((data) => {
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
        setSelectedLocation(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  useEffect(() => {
    let queryString = "";
    if (SearchFilter != "") {
      queryString = '?q=' + SearchFilter;
      dispatch(getZoneGroupList(queryString));
    }
    else {
      dispatch(getZoneGroupList());
    }
  }, [SearchFilter, browserLocation]);

  useEffect(() => {
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    allZoneGroups?.results?.map((data) => {
      if (repeatedTempCreatedBy.indexOf(data?.created_by?.username) === -1) {
        repeatedTempCreatedBy.push(data?.created_by?.username);
        tempCreatedBy.push({
          id: data?.created_by?.id,
          name: data?.created_by?.username,
        });
      }
    });
    if (ZoneGroupCreatedByFilter.length === 0) {
      setZoneGroupCreatedByFilter(tempCreatedBy);
    }
  }, [allZoneGroups]);


  /* end checkbox */
  /* start checkbox functionality */
  const handleMultipleZoneGroupDelete = () => {
    const Ids = SelectedLocation.join(",");

    dispatch(deleteSelectedZoneGroup(Ids));
  };

  useEffect(() => {
    if (SuccessDeleteSelectedZoneGroup === 204) {
      dispatch(getZoneGroupList());
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone Group Deleted Successfully");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteSelectedZoneGroup]);
  /* end checkbox functionality */
  // ---------------

  // ---------------
  // const handleRemoveGroupedLocation = (id) => {
  //   setLocationTypeGroupLocation((locationTypeGroupLocation) =>
  //     locationTypeGroupLocation.filter((locationGroupLoc) => {
  //       return locationGroupLoc.id !== id;
  //     })
  //   );
  // };

  // const handleRemoveEditGroupedLocation = (id) => {
  //   setEditZoneGroupedList((EditZoneGroupedList) =>
  //     EditZoneGroupedList.filter((locationGroupLoc) => {
  //       return locationGroupLoc.id !== id;
  //     })
  //   );
  // };

  const handleCreateZoneGroup = (buttontype) => {
    setZoneGroupBtnType(buttontype);
    let requiredCheck = false;
    let tempZoneGroup = [];
    locationTypeGroupLocation &&
      locationTypeGroupLocation?.map((data) => tempZoneGroup.push(data.id));
    if (zoneGroupName === "") {
      toast.error("Please add zone group name");
      requiredCheck = true;
    }
    if (tempZoneGroup <= 0) {
      toast.error("Please select zone");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    Customers && Customers?.map((data) => tempCustomers.push(data.id));
    const insertData = {
      name: zoneGroupName,
      description: zoneGroupDescription,
      zones: tempZoneGroup,
      customer: tempCustomers,
    };
    dispatch(saveZoneGroup(insertData));
  };

  const applyFilter = (event) => {
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let tempZones = [];
    ZonesFilter &&
      ZonesFilter?.map((data) => tempZones.push(data.id));
    let queryString = "";
    if (tempZones.length > 0) {
      queryString += (queryString === "" ? "?" : "&") + 'zone=' + tempZones.join(",");
    }
    if (CreatedByFilter !== "") {
      queryString += (queryString === "" ? "?" : "&") + 'created_by=' + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += (queryString === "" ? "?" : "&") + 'customer=' + tempCustomers.join(",");
    }
    // setFilterModal(true);
    dispatch(getZoneGroupList(queryString));
    setFilterModal(false);
  };

  useEffect(() => {
    if (SuccessAddZoneGroup?.status === 201) {
      dispatch(getZoneGroupList());
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone group created successfully");
      if (ZoneGroupBtnType === "Add another") {
        setZoneGroupName("");
        setZoneGroupDescription("");
        setLocationTypeGroupLocation([]);
      } else {
        setZoneGroupName("");
        setZoneGroupDescription("");
        setLocationTypeGroupLocation([]);
        addZoneHandleClose();
      }
    } else if (SuccessAddZoneGroup?.data?.detail) {
      toast.error(SuccessAddZoneGroup?.data?.detail);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessAddZoneGroup]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allCustomer]);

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
                show={addZoneShow}
                className="new-wastemgmt-model"
                onHide={addZoneHandleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Add New Zone Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Zone Group Name
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={zoneGroupName}
                            onChange={(e) => setZoneGroupName(e.target.value)}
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
                              value={zoneGroupDescription}
                              onChange={(e) =>
                                setZoneGroupDescription(e.target.value)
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
                            Add Zone(s)<span className="require-star">*</span>
                          </Form.Label>
                          <CustomMultiSelect
                            options={zoneGorups}
                            displayValue="name"
                            selectedValues={locationTypeGroupLocation}
                            onSelect={(data) =>
                              setLocationTypeGroupLocation(data)
                            }
                          // onRemove={(data) =>
                          //   setLocationTypeGroupLocation(data)
                          // }
                          />

                          <div className="position-relative">
                            <button className="add-location-icon">
                              <img src={addListIcon} className alt="" />
                            </button>
                          </div>
                        </Form.Group>
                      </Col>

                      {CheckIsItAccessible("assignCustomer", "zone_group") && (
                        <Col lg={12} className="my-3">
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <CustomMultiSelect
                            options={CustomersOptions}
                            displayValue="name"
                            selectedValues={Customers}
                            onSelect={(data) => setCustomers(data)}
                            onRemove={(data) => setCustomers(data)}
                          />
                          <div className="position-relative">
                            {" "}
                            <button className="add-location-icon">
                              {" "}
                              <img src={addListIcon} className alt="" />{" "}
                            </button>{" "}
                          </div>
                        </Col>
                      )}
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={addZoneHandleClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={(e) => handleCreateZoneGroup("Add another")}
                    >
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={(e) => handleCreateZoneGroup("Save")}
                    >
                      Save
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showViewModal}
                className="new-wastemgmt-model location-group-view-model"
                onHide={handleViewModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {ActionType === "edit" ? "Edit" : "View"} New Zone Group
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Location Group Name
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={EditZoneGroupName}
                            readOnly={ActionType === "view"}
                            onChange={(e) =>
                              setEditZoneGroupName(e.target.value)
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
                              value={EditZoneGroupDesc}
                              readOnly={ActionType === "view"}
                              onChange={(e) =>
                                setEditZoneGroupDesc(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>

                      {ActionType === "edit" ? (
                        <Col lg={12} className="hide-option-preview">
                          <Form.Group
                            className="mb-3 zone-type-created add-location-field"
                            controlId=""
                          >
                            <Form.Label>
                              Add Zone(s)<span className="require-star">*</span>
                            </Form.Label>
                            <CustomMultiSelect
                              options={zoneGorups}
                              displayValue="name"
                              selectedValues={EditZoneGroupedList}
                              onSelect={(data) => setEditZoneGroupedList(data)}
                              onRemove={(data) => setEditZoneGroupedList(data)}
                            />
                            <div className="position-relative">
                              {" "}
                              <button className="add-location-icon">
                                {" "}
                                <img src={addListIcon} className alt="" />{" "}
                              </button>{" "}
                            </div>
                          </Form.Group>
                        </Col>
                      ) : (
                        ""
                      )}

                      {CheckIsItAccessible("assignCustomer", "zone_group") && (
                        <Col lg={12} className="my-3">
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <CustomMultiSelect
                            options={CustomersOptions}
                            displayValue="name"
                            selectedValues={EditCustomers}
                            onSelect={(data) => setEditCustomers(data)}
                            onRemove={(data) => setEditCustomers(data)}
                            disable={ActionType === "view"}
                          />
                          <div className="position-relative">
                            {" "}
                            <div className="add-location-icon">
                              {" "}
                              <img src={addListIcon} className alt="" />{" "}
                            </div>{" "}
                          </div>
                        </Col>
                      )}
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
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={() =>
                        handleLocationTypeGroupDelete(locationTypeGroupEditId)
                      }
                    >
                      Delete
                    </Button>
                    {ActionType === "edit" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={handleUpdateZoneGroup}
                      >
                        Save
                      </Button>
                    ) : (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() =>
                          handleZoneGroupEdit("edit", locationTypeGroupEditId)
                        }
                      >
                        Edit
                      </Button>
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
                      <Form.Control
                        type="search"
                        placeholder="Search"
                        onKeyUp={(e) => setSearchFilter(e.target.value)}
                      />
                    </Form.Group>
                    {/* <Button
                      variant=""
                      className="btn btn-filter"
                      onClick={() => setshowFilterModal(true)}
                    >
                      <HiFilter /> Filter
                    </Button> */}
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={() => setFilterModal(!FilterModal)}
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
                                <div className="position-relative">
                                  {" "}
                                  <button className="add-location-icon">
                                    {" "}
                                    <img
                                      src={addListIcon}
                                      className
                                      alt=""
                                    />{" "}
                                  </button>{" "}
                                </div>
                              </Col>
                              <Col lg={12}>
                                <Form.Group className=" " controlId="">
                                  <Form.Label>Zone(s)</Form.Label>
                                  <CustomMultiSelect
                                    options={allZone?.results}
                                    displayValue="name"
                                    selectedValues={ZonesFilter}
                                    onSelect={(data) => setZonesFilter(data)}
                                    onRemove={(data) => setZonesFilter(data)}
                                  />
                                  <div className="position-relative">
                                    {" "}
                                    <button className="add-location-icon">
                                      {" "}
                                      <img
                                        src={addListIcon}
                                        className
                                        alt=""
                                      />{" "}
                                    </button>{" "}
                                  </div>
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
                                  {ZoneGroupCreatedByFilter?.map((data) => (
                                    <option value={data?.id}>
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
                                Cancel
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

                    {/* <Modal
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
                            onClick={() => {}}
                          >
                            Apply
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal> */}
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span> Selected
                        </div>
                        {CheckIsItAccessible("delete", "zone_group") && (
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
                        {CheckIsItAccessible("add", "zone_group") && (
                          <Button
                            variant=""
                            className="btn btn-fill"
                            onClick={() => {
                              setFilterModal(false);
                              addZoneHandleShow();
                            }}
                            name="Add Zone Group "
                          >
                            <img src={addIconColor} alt="" /> Add Zone Group
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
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
                        <th>ZONE Type Name</th>
                        <th>DESCRIPTION</th>
                        <th>Grouped zones</th>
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
                              <td>{data.name}</td>
                              <td>
                                <p className="description-data">
                                  {data.description}
                                </p>
                              </td>
                              <td>
                                {data.zones.length > 0 ? (
                                  <span className="table-badge">
                                    {data?.zones?.map((zonesdata) => (
                                      <>
                                        {zonesdata.name}
                                        <br />
                                      </>
                                    ))}
                                  </span>
                                ) : (
                                  ""
                                )}

                                {/* <span className="table-badge">Zone 1</span> */}
                              </td>
                              <td>{data?.created_by?.username}</td>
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
                                      "zone_group"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleZoneGroupEdit("view", data.id);
                                          }}
                                        >
                                          View
                                        </Dropdown.Item>
                                      )}
                                    {CheckIsItAccessible(
                                      "edit",
                                      "zone_group"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleZoneGroupEdit("edit", data.id);
                                          }}
                                        >
                                          Edit
                                        </Dropdown.Item>
                                      )}
                                    {CheckIsItAccessible(
                                      "delete",
                                      "zone_group"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationTypeGroupDelete(
                                              data.id
                                            );
                                          }}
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
                        currentPage={CurrentPageZoneGroup}
                        totalCount={allZoneGroups?.results?.length}
                        pageSize={PageSize}
                        onPageChange={(page) => SetCurrentPageZoneGroup(page)}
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
            <Modal.Title>Delete Zone Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this Zone Group?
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
            <Modal.Title>Delete Zone Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete all selected Zone Groups?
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
              onClick={handleMultipleZoneGroupDelete}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </LayoutContainer>
  );
}

export default ZoneGroup;
