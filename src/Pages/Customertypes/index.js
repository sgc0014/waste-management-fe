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

import FloatingLabel from "react-bootstrap/FloatingLabel";
import {
  getAllCustomerTypes,
  AddCustomerType,
  setInitialVal,
  deleteSelectedCustomerTypes,
  deleteCustomerTypes,
  getSingleCustomerType,
  updateSingleCustomerType,
} from "../../Redux/Action/userAction.js";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { MdOutlineAdd } from "react-icons/md";
import addIconColor from "../../assets/images/add-iconColor.svg";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import CustomPagination from "../../CustomPagination";
import "../../Css/Customertypes.css";
import { ToastContainer, toast } from "react-toastify";

let PageSize = 10;
function Customertypes(props) {
  const { show, handleClose, handleShow } = props;
  const dispatch = useDispatch();
  const {
    allCustomerType,
    successAddCustomerType,
    successDeleteSelectedCustomerType,
    successDeleteCustomerType,
    SingleCustomerType,
    successUpdatedCustomerType,
  } = useSelector((state) => state.userReducer);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [CustomerTypeName, setCustomerTypeName] = useState("");
  const [CustomerTypeDesc, setCustomerTypeDesc] = useState("");
  const [ActionType, setActionType] = useState("");
  const [ActionId, setActionId] = useState("");
  const [AddButtonType, setAddButtonType] = useState("");
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedCustomer, setSelectedCustomer] = useState([]);
  const [TypeCreatedBy, setTypeCreatedBy] = useState("");

  const handleFilterModalClose = () => setshowFilterModal(false);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  const actionCustomerOpen = (id, type) => {
    setCustomerTypeName("");
    setCustomerTypeDesc("");
    handleShow();
    setActionId(id);
    setActionType(type);
    dispatch(getSingleCustomerType(id));
  };

  useEffect(() => {
    if (SingleCustomerType?.id) {
      setCustomerTypeName(SingleCustomerType.name);
      setCustomerTypeDesc(
        SingleCustomerType.description != null
          ? SingleCustomerType.description
          : ""
      );
      setTypeCreatedBy(SingleCustomerType.created_by.email);
    }
  }, [SingleCustomerType]);

  const handleAddCustomer = () => {
    setCustomerTypeName("");
    setCustomerTypeDesc("");
    setActionType("add");
    handleShow();
  };

  useEffect(() => {
    dispatch(getAllCustomerTypes());
  }, []);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allCustomerType?.results?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, allCustomerType?.results]);

  const handleAddSave = (type) => {
    setAddButtonType(type);
    let requiredCheck = false;
    if (CustomerTypeName === "") {
      toast.error("Please enter customer type name");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const customerData = {
      name: CustomerTypeName,
      description: CustomerTypeDesc,
    };
    dispatch(AddCustomerType(customerData));
  };

  useEffect(() => {
    if (successAddCustomerType === 201) {
      toast.success("Customer type create successfully");
      dispatch(getAllCustomerTypes());
      dispatch(setInitialVal());
      if (AddButtonType == "save") {
        handleClose();
      }
      setCustomerTypeName("");
      setCustomerTypeDesc("");
    }
  }, [successAddCustomerType]);

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    currentTableData?.map((data) => {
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
      Object.keys(CheckboxList).map((key, i) => {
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
    }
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
    }
  }, [successDeleteCustomerType]);

  /* update custome type start */
  const handleEditSave = (type) => {
    setAddButtonType(type);
    let requiredCheck = false;
    if (CustomerTypeName === "") {
      toast.error("Please enter customer type name");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const customerData = {
      name: CustomerTypeName,
      description: CustomerTypeDesc,
    };
    dispatch(updateSingleCustomerType(ActionId, customerData));
  };

  useEffect(() => {
    if (successUpdatedCustomerType === 200) {
      toast.success("Customer type updated successfully");
      dispatch(getAllCustomerTypes());
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    }
  }, [successUpdatedCustomerType]);
  /* update custome type end */

  return (
    <>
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
                    {ActionType == "edit"
                      ? "Edit"
                      : ActionType == "add"
                      ? "Add New"
                      : "View"}{" "}
                    Customer Type
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Customer Type Name
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={CustomerTypeName}
                            onChange={(e) =>
                              setCustomerTypeName(e.target.value)
                            }
                            readOnly={ActionType == "view"}
                          />
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Label>Description</Form.Label>
                        <FloatingLabel controlId="floatingTextarea2">
                          <Form.Control
                            as="textarea"
                            placeholder="Short Description Here (50 words)"
                            style={{ height: "150px" }}
                            value={CustomerTypeDesc}
                            onChange={(e) =>
                              setCustomerTypeDesc(e.target.value)
                            }
                            readOnly={ActionType == "view"}
                          />
                        </FloatingLabel>
                      </Col>
                      {ActionType == "view" ? (
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>Created by</Form.Label>
                            <Form.Control
                              className="custom-input"
                              type="name"
                              placeholder="Admin 23-08-2022"
                              readOnly={ActionType == "view"}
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
                    {ActionType == "view" || ActionType == "edit" ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleDeleteCustomerType(ActionId)}
                      >
                        Delete
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType == "add" ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleAddSave("save&add")}
                      >
                        Save & Add Another
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType == "add" || ActionType == "edit" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() =>
                          ActionType == "add"
                            ? handleAddSave("save")
                            : handleEditSave()
                        }
                      >
                        Save
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType == "view" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => actionCustomerOpen(ActionId, "edit")}
                      >
                        Edit
                      </Button>
                    ) : (
                      ""
                    )}
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control type="search" placeholder="Search" />
                    </Form.Group>
                    <Button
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
                    </Modal>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <a href="#">
                          <span>{CheckboxListCount}</span> Selected
                        </a>
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => setShowMultipleDeleteModal(true)}
                        >
                          Delete Selected
                        </Button>
                      </div>
                    ) : (
                      <>
                        <Button
                          variant=""
                          className="btn btn-fill"
                          // onClick={handleShow}
                        >
                          <img src={addIconColor} alt="" /> Add Customer
                        </Button>
                        <Button
                          variant=""
                          className="btn btn-opacity"
                          onClick={handleAddCustomer}
                        >
                          <img src={addIconColor} alt="" /> Add Customer Type
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table customers-type-list-table">
                  <Table>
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
                            <td>{data.description}</td>
                            <td>{data.created_by.email}</td>
                            <td>
                              <Dropdown className="action-dropdown">
                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                  Action
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      actionCustomerOpen(data.id, "view")
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      actionCustomerOpen(data.id, "edit")
                                    }
                                  >
                                    Edit
                                  </Dropdown.Item>
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      handleDeleteCustomerType(data.id)
                                    }
                                  >
                                    Delete
                                  </Dropdown.Item>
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
      <ToastContainer />
    </>
  );
}

export default Customertypes;
