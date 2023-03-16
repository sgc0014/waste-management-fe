import React, { useEffect, useLayoutEffect, useState } from "react";
import {
  Button,
  Col,
  Container,
  Dropdown,
  Form,
  Nav,
  Row,
  Table,
} from "react-bootstrap";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { CustomizedButton, Header } from "../../Components/index.js";

import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import CustomPagination from "../../CustomPagination.js";
import { CheckIsItAccessible } from "../../Helper.js";
import { ViewContainerDialog } from "./ViewContainerDialog.js";
import { EditContainerDialog } from "./EditContainerDialog.js";
import { AddContainerDialog } from "./AddContainerDialog.js";
import addIconColor from "../../assets/images/add-iconColor.svg";
import csvUpload from "../../assets/images/csv-upload.svg";
import {
  DeleteSelectedContainer,
  DeleteSingleContainer,
  getAllContainers,
  getAllOerationalStatus,
  getAllWasteFractions,
  getAllWorkPlan,
} from "../../API/Container/Container.js";
import { useDispatch, useSelector } from "react-redux";
import {
  Add_CONTAINER,
  DELETE_SINGLE_CONTAINER_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS,
  GET_ALL_CONTAINER_TYPE_SUCCESS,
  GET_ALL_OPERATIONAL_STATUS_SUCCESS,
  GET_ALL_WASTE_FRACTIONS_SUCCESS,
  GET_ALL_WORK_PLAN_SUCCESS,
  REMOVE_CONTAINER,
} from "../../Redux/Action/types.js";
import { ToastContainer, toast } from "react-toastify";
import { getAllContainer } from "../../API/Container/ContainerType.js";
import { getAllCities } from "../../Redux/Action/cityAction.js";
import { getZoneList } from "../../Redux/Action/zoneAction.js";
import { getLocationDetail } from "../../Redux/Action/locationAction.js";
import { getAllCustomerNamesList } from "../../Redux/Action/userAction.js";
import { getAllVehicles } from "../../Redux/Action/fleetAction.js";
import DeleteAllContainerModal from "./DeleteAllContainerModal.js";

const Test = () => {
  const dispatch = useDispatch();
  const [addContainerDialogShow, setAddContainerDialogShow] = useState(false);
  const [editContainerDialogShow, setEditContainerDialogShow] = useState(false);
  const [viewContainerDialogShow, setViewContainerDialogShow] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [selectedContainer, setSelectedContainer] = useState([]);
  const { allContainers } = useSelector((state) => state.containerReducer);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [singleContainer, setSingleContainer] = useState({});
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  useEffect(() => {
    getAllContainers(1, 10)
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
    getAllContainer(1, 10)
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_TYPE_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
    dispatch(getAllCities());
    dispatch(getZoneList());
    dispatch(getLocationDetail());
    getAllWasteFractions()
      .then((response) => {
        dispatch({
          type: GET_ALL_WASTE_FRACTIONS_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
    getAllOerationalStatus()
      .then((response) => {
        dispatch({
          type: GET_ALL_OPERATIONAL_STATUS_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
    getAllWorkPlan()
      .then((response) => {
        dispatch({
          type: GET_ALL_WORK_PLAN_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
    dispatch(getAllCustomerNamesList());
    dispatch(getAllVehicles());
  }, []);
  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedContainer = [];
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedContainer.push(parseInt(key));
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedContainer(selectedContainer);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);
  const onSingleDelete = (id) => {
    const deletedData = allContainers?.find((item) => item?.id === id);
    dispatch({ type: REMOVE_CONTAINER, payload: id });
    DeleteSingleContainer(id)
      .then((response) => {
        dispatch({
          type: DELETE_SINGLE_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
        toast.success("Container delete successfully!!");
      })
      .catch((error) => {
        console.log("error--->", error);
        dispatch({
          type: Add_CONTAINER,
          payload: deletedData,
        });
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };
  const handleAllChange = (e) => {
    let newDatas = [];
    allContainers?.forEach((data) => {
      if (data.disable_action === false) {
        if (CheckboxList.length > 0) {
          newDatas = CheckboxList?.forEach((Checkbox) => {
            return { ...Checkbox, [data.id]: e.target.checked };
          });
        } else {
          newDatas = { ...newDatas, [data.id]: e.target.checked };
        }
      }
    });
    setCheckboxList(newDatas);
  };
  const handleMultipleLocationDelete = () => {
    const Ids = selectedContainer.join(",");
    dispatch({ type: REMOVE_CONTAINER, payload: selectedContainer });
    setShowMultipleDeleteModal(false);
    setbuttonVisible(false);
    setCheckboxList([]);
    DeleteSelectedContainer(Ids)
      .then((response) => {
        dispatch({
          type: DELETE_SINGLE_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });

        toast.success("Container delete successfully!!");
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER,
          payload: allContainers?.filter((item) =>
            selectedContainer?.includes(item?.id)
          ),
        });
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const openEditContainerModal = (data) => {
    setSingleContainer(data);
    setEditContainerDialogShow(true);
  };
  return (
    <LayoutContainer>
      <div className="cls dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>
          <ToastContainer />
          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <div className="search-box">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        stroke-width="0"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M10 18a7.952 7.952 0 0 0 4.897-1.688l4.396 4.396 1.414-1.414-4.396-4.396A7.952 7.952 0 0 0 18 10c0-4.411-3.589-8-8-8s-8 3.589-8 8 3.589 8 8 8zm0-14c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6z"></path>
                      </svg>
                      <input
                        placeholder="Search"
                        type="search"
                        className="form-control"
                        value=""
                      />
                    </div>
                    <div className="filter-box">
                      <button type="button" className="btn btn-filter btn">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
                          viewBox="0 0 20 20"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>{" "}
                        Filter
                      </button>
                    </div>
                  </div>
                  {buttonVisible ? (
                    <div className="delete-items">
                      <div>
                        <span>{CheckboxListCount}</span> {"Selected"}
                      </div>
                      {CheckIsItAccessible("delete", "location") && (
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
                    <div className="table-top-right">
                      <CustomizedButton
                        variant=""
                        className="btn btn-opacity"
                        onClick={() => {
                          setAddContainerDialogShow(true);
                        }}
                        icon={csvUpload}
                        name={"Import from CSV"}
                      />
                      <CustomizedButton
                        variant=""
                        className="btn btn-opacity"
                        onClick={() => {
                          setAddContainerDialogShow(true);
                        }}
                        icon={addIconColor}
                        name={"Add Container"}
                      />
                    </div>
                  )}
                </div>
                <div className="dashboard-table location-table">
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                                onChange={(e) => handleAllChange(e)}
                              />
                            </div>
                          </th>
                          <th>location Name</th>
                          <th>TYPE</th>
                          <th>ADDRESS</th>
                          <th className="w-2">SENSOR ID</th>
                          <th>LAST COLLECTION</th>
                          <th>status</th>
                          <th>LAST UPDATE</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allContainers?.map((item) => (
                          <tr>
                            <td>
                              <div className="table-check-box">
                                <input
                                  aria-label="option 1"
                                  type="checkbox"
                                  className="form-check-input"
                                  onChange={(e) =>
                                    handleSingleChecked(e, item.id)
                                  }
                                  checked={CheckboxList[item.id]}
                                />
                              </div>
                            </td>
                            <td>{item?.location?.name}</td>
                            <td>{item?.container_type?.name}</td>
                            <td>
                              <p className="address-data">{item?.address}</p>
                              <span className="tabel-zone">
                                {item?.zone?.name}, {item?.city?.name}
                              </span>
                            </td>
                            <td>{item?.sensor_id}</td>
                            <td>
                              <div className="tableBadge">
                                <span className="tableBadge-schedule badge">
                                  See update
                                </span>
                                {/* <div className="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div> */}
                              </div>
                            </td>
                            <td>
                              <div className="progress">
                                <div
                                  className="progress-bar bg-success "
                                  role="progressbar"
                                  aria-valuenow="100"
                                  aria-valuemin="0"
                                  aria-valuemax="100"
                                ></div>
                              </div>
                              <span className="tabel-zone">100%</span>
                            </td>
                            <td>{item?.updated_at}</td>
                            <td>
                              <Dropdown className="action-dropdown">
                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                  {" "}
                                  Action{" "}
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  {CheckIsItAccessible("view", "location") ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() =>
                                        setViewContainerDialogShow(true)
                                      }
                                    >
                                      View
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                  {CheckIsItAccessible("change", "location") ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() =>
                                        openEditContainerModal(item)
                                      }
                                    >
                                      Edit{" "}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                  {CheckIsItAccessible("delete", "location") ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        onSingleDelete(item?.id);
                                        // getAllContainerTypeList();
                                      }}
                                    >
                                      {" "}
                                      Delete
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                </Dropdown.Menu>
                              </Dropdown>
                            </td>
                          </tr>
                        ))}
                        {/* <tr>
                          <td>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p className="address-data">Adress 41</p>
                            <span className="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td>
                            <div className="tableBadge">
                              <span className="tableBadge-schedule badge">
                                See update
                              </span>
                              {/* <div className="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="progress">
                              <div
                                className="progress-bar  bg-danger"
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <span className="tabel-zone">100%</span>
                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p className="address-data">Adress 41</p>
                            <span className="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td className="customer-list mb-1">
                            <div className="tableBadge">
                              <span className="tableBadge-schedule badge">
                                See update
                              </span>
                              {/* <div className="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="progress">
                              <div
                                className="progress-bar bg-warning"
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <span className="tabel-zone">100%</span>
                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p className="address-data">Adress 41</p>
                            <span className="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td>
                            <div className="tableBadge">
                              <span className="tableBadge-schedule badge">
                                See update
                              </span>
                              {/* <div className="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="progress">
                              <div
                                className="progress-bar bg-danger "
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <span className="tabel-zone">100%</span>
                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p className="address-data">Adress 41</p>
                            <span className="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td>
                            <div className="tableBadge">
                              <span className="tableBadge-schedule badge">
                                See update
                              </span>
                              {/* <div className="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="progress">
                              <div
                                className="progress-bar  bg-success"
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <span className="tabel-zone">100%</span>
                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr> */}

                        {/* <tr>
                          <td colspan="9">
                            <div className="no-record-found">
                              <p>no record found</p>
                            </div>
                          </td>
                        </tr> */}
                      </tbody>
                    </table>
                  </div>
                  {/* <div className="row">
                    <div className="col-lg-12">
                      <ul className="pagination">
                        <li className="page-item disabled">
                          <span className="page-link">Previous</span>
                        </li>
                        <li className="page-item active">
                          <span className="page-link">
                            1<span className="visually-hidden">(current)</span>
                          </span>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            2
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            3
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            4
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            5
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            …
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            7
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            Next
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div> */}
                </div>
              </div>
              {/* =============================== */}
              {/* View Container start*/}
              {viewContainerDialogShow && (
                <ViewContainerDialog
                  onHide={() => setViewContainerDialogShow(false)}
                />
              )}
              {/* View Container  end*/}
              {/* =================================================== */}
              {/* Edit Container start */}
              {editContainerDialogShow && (
                <EditContainerDialog
                  form={singleContainer}
                  onHide={() => setEditContainerDialogShow(false)}
                />
              )}
              {/* Edit Container end */}
              {/* =================================================== */}
              {/* Add New Container  start */}
              {addContainerDialogShow && (
                <AddContainerDialog
                  onHide={() => setAddContainerDialogShow(false)}
                />
              )}
              {/* Add New Container end */}
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    Created by <button>Projaix</button>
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
      </div>
      <DeleteAllContainerModal
        ShowMultipleDeleteModal={ShowMultipleDeleteModal}
        handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
        handleMultipleLocationDelete={handleMultipleLocationDelete}
      />
    </LayoutContainer>
  );
};

export default Test;
