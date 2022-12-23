import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Table,
  Nav,
  Dropdown,
  Modal,
} from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import moment from "moment";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addListIcon from "../../assets/images/add_location.svg";
import Header from "../../Components/Header";
import "../../Css/ZoneTypes.css";
import "react-toastify/dist/ReactToastify.css";
import { CheckIsItAccessible } from "../../Helper.js";
import { ToastContainer, toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  getZoneTypesList,
  setInitialVal,
  deleteSelectedZoneType,
} from "../../Redux/Action/zoneAction.js";
import CustomPagination from "../../CustomPagination";
import {
  getAllCustomers,
  // getAllCustomerTypes,
} from "../../Redux/Action/userAction";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import useDebounce from "../../Components/useDebounce/useDebounce";

let PageSize = 10;

function Zones() {
  const browserLocation = useLocation();
  const baseZoneTypesurl =
    process.env.REACT_APP_BASE_API_URL + `zone/addZoneType/`;
  const dispatch = useDispatch();
  const { allZoneType, SuccessDeleteSelectedZoneType } = useSelector(
    (state) => state.zoneReducer
  );
  const { total = 0, page = 1 } = allZoneType
  const { allCustomer } = useSelector((state) => state.userReducer);
  const [getAccessTokenZoneTypes, setAccessTokenZoneTypes] = React.useState("");
  const [CurrentPageLocationTypes, setCurrentPageLocationTypes] = useState(1);
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [zoneTypes, setZoneTypes] = React.useState(null);
  const [zoneTypesName, setZoneTypesName] = React.useState("");
  const [zoneTypesDescription, setZoneTypesDescription] = useState("");
  const [locationTypedeleteId, setLocationTypeDeleteId] = useState("");
  const [viewAction, setviewAction] = useState(false);
  const [editAction, seteditAction] = useState(false);
  const [nameEdit, setNameEdit] = useState("");
  const [nameDescriptionEdit, setDescriptionEdit] = useState("");
  const [editId, setEditId] = useState("");
  // const [createdBy, setCreatedBy] = useState("");
  const [showEdit, setshowEdit] = useState(false);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [SelectedZoneType, setSelectedZoneType] = useState([]);

  const handleEditClose = () => setshowEdit(false);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  // const [showFilterModal1, setShowFilterModal1] = useState(false);
  // const [LocationTypeFilter, setLocationTypeFilter] = useState("");
  // const [LocationTypeAndCreatedByFilter, setLocationTypeAndCreatedByFilter] =
  //   useState([]);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [FilterModal, setFilterModal] = useState(false);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [ZoneTypeCreatedByFilter, setZoneTypeCreatedByFilter] = useState("");
  const [CustomersFilter, setCustomersFilter] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("")
  const [searchString, setSearchString] = useState("")
  const [paginationMode, setPaginationMode] = useState("")
  const debouncedSearch = useDebounce(searchString, 600)

  //Start  Display Data
  useEffect(() => {
    setAccessTokenZoneTypes(localStorage.getItem("token"));
  }, [zoneTypes]);

  useEffect(() => {
    dispatch(getAllCustomers());
  }, [])

  useEffect(() => {
    // dispatch(getZoneTypesList());
    return () => {
      dispatch(setInitialVal());
    }; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

  let config = {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getAccessTokenZoneTypes}`,
    },
  };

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
  //End  Display Data

  // Start Add Zone Types

  function createZoneTypes(type) {
    let requiredCheck = false;
    if (zoneTypesName === "") {
      toast.error("Please enter zone type name.");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    Customers && Customers?.map((data) => tempCustomers.push(data.id));

    const usersData = {
      name: zoneTypesName,
      description: zoneTypesDescription,
      customer: tempCustomers,
    };
    axios
      .post(baseZoneTypesurl, usersData, config)
      .then((response) => {
        // notifySuccess();
        toast.success("Zone Type Successfully Added.");
        if (type === "save") {
          handleClose();
        } else {
          setZoneTypesName("");
          setZoneTypesDescription("");
        }
        setZoneTypes([response.data]);
        // setallZoneTypes(response);
        dispatch(getZoneTypesList(1, PageSize));
      })
      .catch((error) => {
        toast.error(error?.response?.data?.detail);
        // notifyError();
      });
  }

  // Edit Add Zone Types

  // ==============================Start Delete Zone Type================================
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  function handleLocationTypeDelete(deleteId) {
    // setshowDeleteModal(true);
    setLocationTypeDeleteId(deleteId);
    setshowDeleteModal(true);
    // showDeleteModal();
  }

  function deleteLocationType() {
    axios
      .delete(
        process.env.REACT_APP_BASE_API_URL +
        `zone/accessSingleZoneTypes/${locationTypedeleteId}`,
        config
        // {
        //   headers: {
        //     Accept: "application/json",
        //     Authorization: `Bearer ${getAccessToken}`,
        //   },
        // }
      )
      .then((response) => {
        // setLocationType(response.data);
        setZoneTypes(response.data);
        toast.success("Zone Type Deleted Successfully.");
        handleDeleteModalClose();
        handleEditClose();
        dispatch(getZoneTypesList(1, PageSize));
        clearAllCheckbox();
      });
  }
  // ==============================End Delete Zone Type================================

  // ==============================Start Action Zone Type================================

  function handleLocationEdit(id, name) {
    setNameEdit("");
    setDescriptionEdit("");
    setCustomers([]);
    seteditAction(false);
    setviewAction(false);
    // setshowEditModal(true);

    if (name === "Edit") {
      seteditAction(true);
    } else {
      setviewAction(true);
    }
    setshowEdit(true);
    setEditId(id);

    axios
      .get(
        process.env.REACT_APP_BASE_API_URL + `zone/accessSingleZoneTypes/${id}`,
        config
      )
      .then((response) => {
        setNameEdit(response.data.name);
        // setCreatedBy(response.data.created_by.username);
        setDescriptionEdit(response.data.description);
        setCustomers(response.data.customer);
      });
  }

  const editZoneType = () => {
    let requiredCheck = false;
    if (nameEdit === "") {
      toast.error("Please enter zone type name.");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    Customers && Customers?.map((data) => tempCustomers.push(data.id));
    axios
      .put(
        process.env.REACT_APP_BASE_API_URL +
        `zone/accessSingleZoneTypes/${editId}/`,
        {
          name: nameEdit,
          description: nameDescriptionEdit,
          customer: tempCustomers,
        },
        config
      )
      .then((response) => {
        setZoneTypes([response.data]);
        dispatch(getZoneTypesList(1, PageSize));
        toast.success("Location Updated Sucessfully.");
        handleEditClose();
      });
  };

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allZoneType?.results?.forEach((data) => {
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
        setSelectedZoneType(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);
  /* end checkbox */

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value)
  }

  useEffect(() => {
    dispatch(getZoneTypesList(1, PageSize, "", debouncedSearch));
    setPaginationMode("search")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, browserLocation]);

  const hanldePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page)
      if (paginationMode === "search") {
        dispatch(getZoneTypesList(page, PageSize, "", searchString));
        return
      }
      if (paginationMode === "filter") {
        dispatch(getZoneTypesList(page, PageSize, queryString, ""));
        return
      }
      dispatch(getZoneTypesList(page, PageSize));
    }
  }

  const handleMultipleZoneTypeDelete = () => {
    const Ids = SelectedZoneType.join(",");
    dispatch(deleteSelectedZoneType(Ids));
  };

  const applyFilter = () => {
    setPaginationMode("filter")
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += '&created_by=' + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += '&customer=' + tempCustomers.join(",");
    }
    setQueryString(queryString)
    dispatch(getZoneTypesList(1, PageSize, queryString));
    setFilterModal(false);
  };

  useEffect(() => {
    if (SuccessDeleteSelectedZoneType === 204) {
      dispatch(getZoneTypesList(1, PageSize));
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone Types Deleted Successfully");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteSelectedZoneType]);

  useEffect(() => {
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    allZoneType?.results?.forEach((data) => {
      if (repeatedTempCreatedBy.indexOf(data?.created_by?.username) === -1) {
        repeatedTempCreatedBy.push(data?.created_by?.username);
        tempCreatedBy.push({
          id: data?.created_by?.id,
          name: data?.created_by?.username,
        });
      }
    });
    if (ZoneTypeCreatedByFilter.length === 0) {
      setZoneTypeCreatedByFilter(tempCreatedBy);
    }
  }, [allZoneType, ZoneTypeCreatedByFilter]);

  return (
    <LayoutContainer>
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
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control type="search" placeholder="Search" onChange={(e) => handleSearch(e.target.value)} />
                    </Form.Group>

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
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {ZoneTypeCreatedByFilter?.map((data) => (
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
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span> Selected
                        </div>
                        {CheckIsItAccessible("delete", "zone_type") && (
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
                        {CheckIsItAccessible("add", "zone_type") && (
                          <Nav.Link>
                            <Button
                              variant=""
                              className="btn btn-fill"
                              onClick={() => {
                                setFilterModal(false);
                                handleShow();
                                setCustomers([]);
                              }}
                            >
                              <img src={addIconColor} alt="" /> Add Zone Type
                            </Button>
                          </Nav.Link>
                        )}
                      </>
                    )}
                    <Modal
                      className="new-wastemgmt-model"
                      show={show}
                      onHide={handleClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Add New Zone Type</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={6}>
                              <Form.Group
                                className="zone-type-name"
                                controlId=""
                              >
                                <Form.Label>
                                  Zone Type Name
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder="Name Here"
                                  value={zoneTypesName}
                                  onChange={(e) =>
                                    setZoneTypesName(e.target.value)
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
                                    value={zoneTypesDescription}
                                    onChange={(e) =>
                                      setZoneTypesDescription(e.target.value)
                                    }
                                  />
                                </FloatingLabel>
                              </Form.Group>
                            </Col>
                            {CheckIsItAccessible(
                              "assignCustomer",
                              "zone_type"
                            ) && (
                                <Col lg={12}>
                                  <Form.Label>
                                    Assign Cutomer(s) to Zone(s)
                                  </Form.Label>
                                  <CustomMultiSelect
                                    options={CustomersOptions}
                                    displayValue="name"
                                    selectedValues={Customers}
                                    onSelect={(data) => setCustomers(data)}
                                    onRemove={(data) => setCustomers(data)}
                                  />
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
                            onClick={handleClose}
                          >
                            Cancel
                          </Button>
                        </div>
                        <div className="model-footer-right">
                          <Button
                            className="btn-outline"
                            variant=""
                            onClick={() => createZoneTypes("save&add")}
                          >
                            Save & Add Another
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            onClick={() => createZoneTypes("save")}
                          >
                            Save
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>
                  </div>
                </div>

                <div className="dashboard-table zone-table">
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
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allZoneType?.results?.length > 0 ? allZoneType?.results?.map((data, index) => {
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
                                      "zone_type"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationEdit(data.id, "View");
                                          }}
                                        >
                                          View
                                        </Dropdown.Item>
                                      )}
                                    {CheckIsItAccessible(
                                      "edit",
                                      "zone_type"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationEdit(data.id, "Edit");
                                          }}
                                        >
                                          Edit
                                        </Dropdown.Item>
                                      )}
                                    {CheckIsItAccessible(
                                      "delete",
                                      "zone_type"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationTypeDelete(data.id);
                                          }}
                                        // onClick={setshowDeleteModal}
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
                      }) : <tr>
                        <td colspan="6">
                          <div className="no-record-found">
                            <p>no record found</p>
                          </div>
                        </td>
                      </tr>}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={total}
                        pageSize={PageSize}
                        onPageChange={(page) =>
                          hanldePageChange(page)
                        }
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
          <Row>{/* <DataTable /> */}</Row>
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
            <Modal.Title>Delete Zone Type</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this Zone Type?
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={handleDeleteModalClose}
            >
              Cancel
            </Button>
            <Button variant="" className="delete" onClick={deleteLocationType}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
        <Modal
          className="new-wastemgmt-model"
          show={showEdit}
          onHide={handleEditClose}
        >
          <Modal.Header closeButton>
            {viewAction && (
              <>
                <Modal.Title>View Zone Type</Modal.Title>
              </>
              //
            )}
            {editAction && (
              <>
                <Modal.Title>Edit Zone Type</Modal.Title>
              </>
              //
            )}
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group className="zone-type-name" controlId="">
                    <Form.Label>
                      Zone Type Name <span className="require-star">*</span>{" "}
                    </Form.Label>
                    <Form.Control
                      type="name"
                      placeholder="Name Here"
                      // defaultValue={nameEdit}
                      value={nameEdit}
                      onChange={(e) => setNameEdit(e.target.value)}
                      readOnly={viewAction}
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
                        // defaultValue={
                        //   nameDescriptionEdit
                        // }
                        value={nameDescriptionEdit}
                        onChange={(e) => setDescriptionEdit(e.target.value)}
                        readOnly={viewAction}
                      />
                    </FloatingLabel>
                  </Form.Group>
                </Col>
                {CheckIsItAccessible(
                  "assignCustomer",
                  "zone_type"
                ) && (
                    <Col lg={12}>
                      <Form.Label>Assign Cutomer(s) to Zone(s)</Form.Label>
                      <CustomMultiSelect
                        options={CustomersOptions}
                        displayValue="name"
                        selectedValues={Customers}
                        onSelect={(data) => setCustomers(data)}
                        onRemove={(data) => setCustomers(data)}
                      />
                    </Col>)}
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>Created by</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Admin     23-08-2022"
                      // value={createdBy}
                      readOnly={viewAction}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left">
              <Button className="btn-null" variant="" onClick={handleEditClose}>
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">
              {!viewAction && !editAction ? (
                <Button className="btn-outline" variant="">
                  Save & Add Another
                </Button>
              ) : (
                ""
              )}
              {CheckIsItAccessible("delete", "zone_type") && (
                <Button
                  className="btn-outline"
                  variant=""
                  onClick={() => handleLocationTypeDelete(editId)}
                >
                  Delete
                </Button>
              )}
              {!viewAction ? (
                <Button className="btn-fill" variant="" onClick={editZoneType}>
                  Save
                </Button>
              ) : (
                CheckIsItAccessible("edit", "zone_type") && (
                  <Button
                    className="btn-fill"
                    variant=""
                    onClick={() => {
                      handleLocationEdit(editId, "Edit");
                    }}
                  >
                    Edit
                  </Button>
                )
              )}
            </div>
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
              onClick={handleMultipleZoneTypeDelete}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </LayoutContainer>
  );
}

export default Zones;
