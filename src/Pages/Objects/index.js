import React, { useEffect, useMemo } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Modal,
  Table,
  Dropdown,
} from "react-bootstrap";

import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import closeIcon from "../../assets/images/close.svg";
import { HiFilter } from "react-icons/hi";
import "../../Css/Objects.css";
import { useState } from "react";
import { getAllObjects } from "../../Redux/Action/objectAction.js";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomPagination from "../../CustomPagination";
import { useTranslation } from "react-i18next";

let PageSize = 10;
function Objects() {
  const dispatch = useDispatch();
  const browserLocation = useLocation();
  const { allObject } = useSelector((state) => state.objectReducer);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [showDeleteModal, deleteModelSetShow] = useState(false);
  const [objectViewShow, objectViewSetShow] = useState(false);
  const [objectEditShow, objectEditSetShow] = useState(false);
  const [currentPage] = useState(1);
  const {t:translate} = useTranslation()


  const deleteModelHandleClose = () => deleteModelSetShow(false);
  const deleteModelHandleShow = () => deleteModelSetShow(true);
  const objectViewHandleClose = () => objectViewSetShow(false);
  const objectViewHandleShow = () => objectViewSetShow(true);
  const objectEditHandleClose = () => objectEditSetShow(false);
  const objectEditHandleShow = () => objectEditSetShow(true);

  useEffect(() => {
    dispatch(getAllObjects());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allObject?.results?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, allObject?.results]);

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
                className="new-wastemgmt-model new-object"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Add New Object</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-4" controlId="">
                          <Form.Label>
                            Object Name<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-4" controlId="">
                          <Form.Label>Object Type</Form.Label>
                          <Form.Select className="custom-select">
                            <option>Search Object Type</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <p className="model-fields-title">
                        select object type first to show property type selection
                        accoridinly
                      </p>
                      <Col lg={12}>
                        <Form.Group className="mb-4" controlId="">
                          <Form.Label>Property Type 1 </Form.Label>
                          <div className="two-field-model">
                            <Form.Control
                              type="name"
                              placeholder="Select_Type"
                            />
                            <Form.Control
                              className="custom-input"
                              type="name"
                              placeholder="Type Value"
                            />
                          </div>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-4" controlId="">
                          <Form.Label>Property Type 2 </Form.Label>
                          <div className="two-field-model">
                            <Form.Control
                              type="name"
                              placeholder="Select_Type"
                            />
                            <Form.Select className="mb-0 custom-input">
                              <option>Default select</option>
                            </Form.Select>
                          </div>
                        </Form.Group>
                      </Col>
                      <p className="model-fields-title">CUSTODY</p>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link to Vehicle(s){" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Select Vehicle</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Assign to Customer(s){" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Select Customer</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link to Location(s)</Form.Label>
                          <Form.Select>
                            <option>Select Location</option>
                          </Form.Select>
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
                    <Button className="btn-outline" variant="">
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={handleClose}
                    >
                      Save Place
                    </Button>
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
                    <Form.Group className="search-box" controlId="">
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder={translate("Search")}
                      />
                    </Form.Group>
                    <Button variant="" className="btn btn-filter btn">
                      <HiFilter /> Filter
                    </Button>
                  </div>
                  <div className="table-top-right">
                    <Button
                      variant=""
                      className="btn btn-opacity"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Object Type
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Object
                    </Button>
                  </div>
                </div>
                <div className="dashboard-table vehicles-list-table">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>
                          {" "}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </th>
                        <th>Name</th>
                        <th>OBJECT TYPE</th>
                        <th>Serial Number</th>
                        <th>linked vehicle</th>
                        <th>status</th>
                        <th>CREATED BY</th>
                        <th>Action</th>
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
                                />
                              </td>
                              <td>
                                <p className="name-key">{data.name}</p>
                              </td>
                              <td>Bin</td>
                              <td>000.000.000</td>
                              <td>
                                <span className="table-badge">Vehicle 1</span>
                              </td>
                              <td>
                                <span className="work-status-badge work-off">
                                  Out of Service
                                </span>
                              </td>
                              <td>Supervisor</td>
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
                                      onClick={objectViewHandleShow}
                                    >
                                      View
                                    </Dropdown.Item>
                                    <Modal
                                      className="new-wastemgmt-model view-object-model"
                                      show={objectViewShow}
                                      onHide={objectViewHandleClose}
                                    >
                                      <Modal.Header closeButton>
                                        <Modal.Title>View Object</Modal.Title>
                                      </Modal.Header>
                                      <Modal.Body>
                                        <Form>
                                          <Row>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-4"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Object Name
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                                <Form.Control
                                                  className="custom-input"
                                                  type="name"
                                                  placeholder=""
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Object Type
                                                </Form.Label>
                                                <Form.Select className="custom-select">
                                                  <option>
                                                    Search Object Type
                                                  </option>
                                                </Form.Select>
                                              </Form.Group>
                                            </Col>
                                            <p className="model-fields-title">
                                              select object type first to show
                                              property type selection
                                              accoridinly
                                            </p>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="mb-4"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Property Type 1{" "}
                                                </Form.Label>
                                                <div className="two-field-model">
                                                  <Form.Control
                                                    type="name"
                                                    placeholder="Select_Type"
                                                  />
                                                  <Form.Control
                                                    className="custom-input"
                                                    type="name"
                                                    placeholder="Type Value"
                                                  />
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="mb-4"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Property Type 2{" "}
                                                </Form.Label>
                                                <div className="two-field-model">
                                                  <Form.Control
                                                    type="name"
                                                    placeholder="Select_Type"
                                                  />
                                                  <Form.Control
                                                    className="custom-input"
                                                    type="name"
                                                    placeholder="Type Value"
                                                  />
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <p className="model-fields-title">
                                              CUSTODY
                                            </p>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Link to Vehicle(s){" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                                <div className="view-object-input-box">
                                                  <ul>
                                                    <li>
                                                      <span>45-34557</span>
                                                    </li>
                                                  </ul>
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Assign to Customer(s){" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                                <div className="view-object-input-box">
                                                  <ul>
                                                    <li>
                                                      <span>Customer 2</span>
                                                    </li>
                                                    <li>
                                                      <span>Customer 2</span>
                                                    </li>
                                                  </ul>
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Link to Location(s)
                                                </Form.Label>
                                                <div className="view-object-input-box">
                                                  <ul>
                                                    <li>
                                                      <span>Location 1</span>
                                                    </li>
                                                    <li>
                                                      <span>Location 2</span>
                                                    </li>
                                                    <li>
                                                      <span>Location 3</span>
                                                    </li>
                                                  </ul>
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Row>
                                              <Col lg={6}>
                                                <Form.Group
                                                  className="mb-3"
                                                  controlId=""
                                                >
                                                  <Form.Label>
                                                    Created by
                                                  </Form.Label>
                                                  <Form.Control
                                                    className="custom-input"
                                                    type="name"
                                                    placeholder="Type Value"
                                                  />
                                                </Form.Group>
                                              </Col>
                                            </Row>
                                          </Row>
                                        </Form>
                                      </Modal.Body>
                                      <Modal.Footer>
                                        <div className="model-footer-left">
                                          <Button
                                            className="btn-null"
                                            variant=""
                                            onClick={objectViewHandleClose}
                                          >
                                            Cancel
                                          </Button>
                                        </div>
                                        <div className="model-footer-right">
                                          <Button
                                            className="btn-outline"
                                            variant=""
                                          >
                                            Delete
                                          </Button>
                                          <Button
                                            className="btn-fill"
                                            variant=""
                                            onClick={objectViewHandleClose}
                                          >
                                            Edit
                                          </Button>
                                        </div>
                                      </Modal.Footer>
                                    </Modal>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={objectEditHandleShow}
                                    >
                                      Edit
                                    </Dropdown.Item>
                                    <Modal
                                      className="new-wastemgmt-model view-object-model"
                                      show={objectEditShow}
                                      onHide={objectEditHandleClose}
                                    >
                                      <Modal.Header closeButton>
                                        <Modal.Title>Edit Object</Modal.Title>
                                      </Modal.Header>
                                      <Modal.Body>
                                        <Form>
                                          <Row>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Object Name
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                                <Form.Control
                                                  className="custom-input"
                                                  type="name"
                                                  placeholder=""
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Object Type
                                                </Form.Label>
                                                <Form.Select className="custom-select">
                                                  <option>
                                                    Search Object Type
                                                  </option>
                                                </Form.Select>
                                              </Form.Group>
                                            </Col>
                                            <p className="model-fields-title">
                                              select object type first to show
                                              property type selection
                                              accoridinly
                                            </p>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="mb-4"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Property Type 1{" "}
                                                </Form.Label>
                                                <div className="two-field-model">
                                                  <Form.Control
                                                    type="name"
                                                    placeholder="Select_Type"
                                                  />
                                                  <Form.Control
                                                    className="custom-input"
                                                    type="name"
                                                    placeholder="Type Value"
                                                  />
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="mb-4"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Property Type 2{" "}
                                                </Form.Label>
                                                <div className="two-field-model">
                                                  <Form.Control
                                                    type="name"
                                                    placeholder="Select_Type"
                                                  />
                                                  <Form.Control
                                                    className="custom-input"
                                                    type="name"
                                                    placeholder="Type Value"
                                                  />
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <p className="model-fields-title">
                                              CUSTODY
                                            </p>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Link to Vehicle(s){" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                                <div className="view-object-input-box">
                                                  <ul>
                                                    <li>
                                                      <span>
                                                        45-34557{" "}
                                                        <img
                                                          src={closeIcon}
                                                          alt=""
                                                        />{" "}
                                                      </span>
                                                    </li>
                                                  </ul>
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Assign to Customer(s){" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>{" "}
                                                </Form.Label>
                                                <div className="view-object-input-box">
                                                  <ul>
                                                    <li>
                                                      <span>
                                                        Customer 2{" "}
                                                        <img
                                                          src={closeIcon}
                                                          alt=""
                                                        />
                                                      </span>
                                                    </li>
                                                    <li>
                                                      <span>
                                                        Customer 2{" "}
                                                        <img
                                                          src={closeIcon}
                                                          alt=""
                                                        />
                                                      </span>
                                                    </li>
                                                  </ul>
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  Link to Location(s)
                                                </Form.Label>
                                                <div className="view-object-input-box">
                                                  <ul>
                                                    <li>
                                                      <span>
                                                        Location 1{" "}
                                                        <img
                                                          src={closeIcon}
                                                          alt=""
                                                        />
                                                      </span>
                                                    </li>
                                                    <li>
                                                      <span>
                                                        Location 2{" "}
                                                        <img
                                                          src={closeIcon}
                                                          alt=""
                                                        />
                                                      </span>
                                                    </li>
                                                    <li>
                                                      <span>
                                                        Location 3{" "}
                                                        <img
                                                          src={closeIcon}
                                                          alt=""
                                                        />
                                                      </span>
                                                    </li>
                                                  </ul>
                                                </div>
                                              </Form.Group>
                                            </Col>
                                            <Row>
                                              <Col lg={6}>
                                                <Form.Group
                                                  className="mb-3"
                                                  controlId=""
                                                >
                                                  <Form.Label>
                                                    Created by
                                                  </Form.Label>
                                                  <Form.Control
                                                    className="custom-input"
                                                    type="name"
                                                    placeholder="Type Value"
                                                  />
                                                </Form.Group>
                                              </Col>
                                            </Row>
                                          </Row>
                                        </Form>
                                      </Modal.Body>
                                      <Modal.Footer>
                                        <div className="model-footer-left">
                                          <Button
                                            className="btn-null"
                                            variant=""
                                            onClick={objectEditHandleClose}
                                          >
                                            Cancel
                                          </Button>
                                        </div>
                                        <div className="model-footer-right">
                                          <Button
                                            className="btn-outline"
                                            variant=""
                                          >
                                            Delete
                                          </Button>
                                          <Button
                                            className="btn-fill"
                                            variant=""
                                            onClick={objectEditHandleClose}
                                          >
                                            Edit
                                          </Button>
                                        </div>
                                      </Modal.Footer>
                                    </Modal>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={deleteModelHandleShow}
                                    >
                                      Delete
                                    </Dropdown.Item>
                                    <Modal
                                      className="delete-location"
                                      show={showDeleteModal}
                                      onHide={deleteModelHandleClose}
                                    >
                                      <Modal.Header closeButton>
                                        <Modal.Title>
                                          Delete Customer Type
                                        </Modal.Title>
                                      </Modal.Header>
                                      <Modal.Body>
                                        Are you sure you want to delete this
                                        Location?
                                      </Modal.Body>
                                      <Modal.Footer>
                                        <Button
                                          variant=""
                                          className="btn-null"
                                          onClick={deleteModelHandleClose}
                                        >
                                          Cancel
                                        </Button>

                                        <Button
                                          variant=""
                                          className="delete"
                                          onClick={deleteModelHandleClose}
                                        >
                                          Delete
                                        </Button>
                                      </Modal.Footer>
                                    </Modal>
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
                      <CustomPagination className="pagination-bar" />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </LayoutContainer>
  );
}

export default Objects;
