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
  Pagination,
  Modal,
} from "react-bootstrap";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import addIconColor from "../../assets/images/add-iconColor.svg";
import Header from "../../Components/Header";
import "../../Css/ZoneTypes.css";
import { DataTable } from "../../Components";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

// const Zones = (props) => {
function Zones(props) {
  const baseURL = `http://132.145.149.69:8000/api/user/login/`;
  const allZoneTypesUrl = `http://132.145.149.69:8000/api/zone/allZoneTypes/`;
  const baseZoneTypesurl = `http://132.145.149.69:8000/api/zone/addZoneType/`;
  var Token = "";
  const [allZoneTypes, setallZoneTypes] = useState([]);
  const [getAccessTokenZoneTypes, setAccessTokenZoneTypes] = React.useState("");
  const [CurrentPageLocationTypes, setCurrentPageLocationTypes] = useState(1);
  const { show, handleClose, handleShow } = props;
  const [zoneTypes, setZoneTypes] = React.useState(null);
  const [zoneTypesName, setZoneTypesName] = useState("");
  const [zoneTypesDescription, setZoneTypesDescription] = useState("");
  const [locationTypedeleteId, setLocationTypeDeleteId] = useState("");

  const [nameEdit, setNameEdit] = useState("");
  const [nameDescriptionEdit, setDescriptionEdit] = useState("");
  const [editId, setEditId] = useState("");
  const [createdBy, setCreatedBy] = useState("");

  let PageSize = 10;

  //Start  Display Data
  useEffect(() => {
    axios
      .post(baseURL, {
        email: "admin@gmail.com",
        password: "admin@123",
      })
      .then((response) => {
        Token = response.data.token.access;

        setAccessTokenZoneTypes(Token);

        axios
          .get(`${allZoneTypesUrl}`, {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${Token}`,
            },
          })
          .then((response) => {
            console.log("Results Zone  Types : ", response.data.results);
            setallZoneTypes([...response.data.results]);
            console.log("All Lcoation", response.data);
          });
        // getLocation();
      });
  }, [zoneTypes]);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageLocationTypes - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allZoneTypes.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageLocationTypes, allZoneTypes]);

  let config = {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getAccessTokenZoneTypes}`,
    },
  };

  //End  Display Data

  // Start Add Zone Types

  const usersData = {
    name: zoneTypesName,

    description: zoneTypesDescription,
  };

  function createZoneTypes(type) {
    // if (zoneTypesName === "" || zoneTypesDescription === "") {
    //   toast.error("Enter Require Value.");
    //   // setErrors({ ...errors, nameLocationType: null });
    // } else {
    axios
      .post(baseZoneTypesurl, usersData, config)
      .then((response) => {
        console.log("Response : ", response.data);
        // notifySuccess();
        toast.success("Zone Type Successfully Added.");
        if (type == "save") {
          handleClose();
        } else {
          setZoneTypesName("");
          setZoneTypesDescription("");
        }
        setZoneTypes([response.data]);
        // setallZoneTypes(response);
      })
      .catch((error) => {
        toast.error("Enter Correct Value.");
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
    console.log("Delete Id : ", deleteId);
    setshowDeleteModal(true);
    // showDeleteModal();
  }

  function deleteLocationType() {
    console.log("Delete Button Activated : ");
    axios
      .delete(
        `http://132.145.149.69:8000/api/zone/accessSingleZoneTypes/${locationTypedeleteId}`,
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
        toast.error("Location Type Deleted Successfully.");
        handleDeleteModalClose();
      });
  }
  // ==============================End Delete Zone Type================================

  // ==============================Start Action Zone Type================================

  const [viewAction, setviewAction] = useState(false);
  const [editAction, seteditAction] = useState(false);

  function handleLocationEdit(id, name) {
    setNameEdit("");
    setDescriptionEdit("");
    seteditAction(false);
    setviewAction(false);
    // setshowEditModal(true);

    console.log("Handle Location Edit : ", id);
    if (name === "Edit") {
      seteditAction(true);
      console.log("You Are Clicked Edit Button  : ", name);
    } else {
      setviewAction(true);
      console.log("You Are Clicked View Button Button  : ", name);
    }
    handleShow();
    // getLocationType();
    // console.log("Display Location Type Display : ", getLocationType());
    setEditId(id);

    axios
      .get(
        `http://132.145.149.69:8000/api/zone/accessSingleZoneTypes/${id}`,
        config
      )
      .then((response) => {
        // setPost(response.data);
        console.log("Access Zone Types Data : ", response.data.name);
        console.log("Access Zone Types Data : ", response.data.description);
        // console.log("Data  : ", response.data.geofence_radius);
        setNameEdit(response.data.name);

        setCreatedBy(response.data.created_by.username);
        setDescriptionEdit(response.data.description);
      });
  }

  function editLocation() {
    console.log("Edit Access ID : ", editId);

    axios
      .put(
        `http://132.145.149.69:8000/api/zone/accessSingleZoneTypes/${editId}/`,
        {
          name: nameEdit,
          description: nameDescriptionEdit,
        },
        config
      )
      .then((response) => {
        // setPost(response.data);
        // setName();
        setZoneTypes([response.data]);
        toast.success("Location Updated Sucessfully.");
        console.log("Edit Data Put Requests : ", response.data);
        handleClose();
      });
  }

  return (
    <>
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
                      <Form.Control type="search" placeholder="Search" />
                    </Form.Group>
                  </div>
                  <div className="table-top-right">
                    <Nav.Link>
                      <Button
                        variant=""
                        className="btn btn-fill"
                        onClick={handleShow}
                      >
                        <img src={addIconColor} alt="" /> Add Zone Type
                      </Button>
                      <Modal
                        className="new-wastemgmt-model"
                        show={show}
                        onHide={handleClose}
                      >
                        <Modal.Header closeButton>
                          <Modal.Title>Add New Zone Types</Modal.Title>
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
                                    Zone Type Name{" "}
                                    <span className="require-star">*</span>{" "}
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
                                  <Form.Label>
                                    Description{" "}
                                    <span className="require-star">*</span>{" "}
                                  </Form.Label>
                                  <FloatingLabel controlId="floatingTextarea2">
                                    <Form.Control
                                      as="textarea"
                                      placeholder="Short Description Here (50 words)"
                                      style={{ height: "100px" }}
                                      defaultValue={zoneTypesDescription}
                                      value={zoneTypesDescription}
                                      onChange={(e) =>
                                        setZoneTypesDescription(e.target.value)
                                      }
                                    />
                                  </FloatingLabel>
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
                    </Nav.Link>
                  </div>
                </div>

                <div className="dashboard-table zone-table">
                  <Table>
                    <thead>
                      <tr>
                        <th>
                          {" "}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </th>
                        <th>ZONE Type Name</th>
                        <th>DESCRIPTION</th>
                        <th>CREATED BY</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTableData.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                />
                              </td>
                              <td>{data.name}</td>
                              <td>{data.description}</td>
                              <td>{data.created_by.username}</td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        handleLocationEdit(data.id, "View");
                                      }}
                                    >
                                      View
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      // onClick={handleShow}
                                      onClick={() => {
                                        handleLocationEdit(data.id, "Edit");
                                      }}
                                    >
                                      Edit
                                    </Dropdown.Item>
                                    <Modal
                                      className="new-wastemgmt-model"
                                      show={show}
                                      onHide={handleClose}
                                    >
                                      <Modal.Header closeButton>
                                        {viewAction && (
                                          <>
                                            <Modal.Title>
                                              View Zone Group
                                            </Modal.Title>
                                          </>
                                          //
                                        )}
                                        {editAction && (
                                          <>
                                            <Modal.Title>
                                              Edit Zone Group
                                            </Modal.Title>
                                          </>
                                          //
                                        )}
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
                                                  Zone Type Name{" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                                <Form.Control
                                                  type="name"
                                                  placeholder="Name Here"
                                                  // defaultValue={nameEdit}
                                                  value={nameEdit}
                                                  onChange={(e) =>
                                                    setNameEdit(e.target.value)
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>

                                            <Col lg={12}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Description{" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                                <FloatingLabel controlId="floatingTextarea2">
                                                  <Form.Control
                                                    as="textarea"
                                                    placeholder="Short Description Here (50 words)"
                                                    style={{ height: "100px" }}
                                                    // defaultValue={
                                                    //   nameDescriptionEdit
                                                    // }
                                                    value={nameDescriptionEdit}
                                                    onChange={(e) =>
                                                      setDescriptionEdit(
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </FloatingLabel>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Created by
                                                </Form.Label>
                                                <Form.Control
                                                  type="text"
                                                  placeholder="Supervisor 13-02-2021"
                                                  value={createdBy}
                                                />
                                              </Form.Group>
                                            </Col>
                                            {/* <Col lg={6}>
                                              <Form.Group
                                                className="mb-3 zone-type-created"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Created by
                                                </Form.Label>
                                                <Form.Control
                                                  type="text"
                                                  placeholder="Admin 24-08-2022"
                                                />
                                              </Form.Group>
                                            </Col> */}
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
                                          >
                                            Save & Add Another
                                          </Button>
                                          <Button
                                            className="btn-fill"
                                            variant=""
                                            disabled
                                            // onClick={editLocation}
                                          >
                                            Save
                                          </Button>
                                        </div>
                                      </Modal.Footer>
                                    </Modal>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        handleLocationTypeDelete(data.id);
                                      }}
                                      // onClick={setshowDeleteModal}
                                    >
                                      Delete
                                    </Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          </>
                        );
                      })}
                      {/* <tr>
                        <td>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </td>
                        <td>Zone A</td>
                        <td>
                          A description of the area can go here and of the
                          trucks that work there…
                        </td>
                        <td>22 July 2021</td>
                        <td>
                          <Dropdown className="action-dropdown">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                              Action
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item href="#">View</Dropdown.Item>
                              <Dropdown.Item href="#">Edit</Dropdown.Item>
                              <Dropdown.Item href="#">Delete</Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </td>
                      </tr> */}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <Pagination>
                        <Pagination.Item>Previous</Pagination.Item>
                        <Pagination.Item>{1}</Pagination.Item>
                        <Pagination.Item active>{2}</Pagination.Item>
                        <Pagination.Item>{3}</Pagination.Item>
                        <Pagination.Item>Next</Pagination.Item>
                      </Pagination>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
          <Row className="mt-3">{/* <DataTable /> */}</Row>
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
            <Modal.Title>Delete Location</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this Location?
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
      </div>
    </>
  );
}

export default Zones;
