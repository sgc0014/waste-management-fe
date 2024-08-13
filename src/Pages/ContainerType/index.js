import React, { useEffect, useState } from "react";
import { Button, Col, Container, Dropdown, Nav, Row } from "react-bootstrap";
import { CustomizedButton, Header } from "../../Components/index.js";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import { CheckIsItAccessible } from "../../Helper.js";
import { EditContainerTypeDialog } from "./EditContainerTypeDialog.js";
import { ViewContainerTypeDialog } from "./ViewContainerTypeDialog.js";
import addIconColor from "../../assets/images/add-iconColor.svg";
import {
  DeleteSelectedContainerType,
  DeleteSingleContainerType,
  getAllContainer,
  getContainerCategory,
  getContainerTypeLimited,
  getSingleContainerTypeDetail,
} from "../../API/Container/ContainerType.js";
import { useDispatch, useSelector } from "react-redux";
import CustomPagination from "../../CustomPagination.js";
import {
  Add_CONTAINER_TYPE,
  DELETE_SINGLE_CONTAINER_TYPE_SUCCESS,
  GET_ALL_CONTAINER_POSITION,
  GET_ALL_CONTAINER_TYPE_SUCCESS,
  REMOVE_CONTAINER_TYPE,
  ALL_CONTAINER_TYPE,
  ALL_CONTAINER_USER,
  GET_ALL_OPERATIONAL_STATUS_SUCCESS,
  GET_ALL_WASTE_FRACTIONS_SUCCESS,
  GET_ALL_CONTAINER_CATEGORY_SUCCESS,
} from "../../Redux/Action/types.js";
import { ToastContainer, toast } from "react-toastify";
import {
  allCustomersList,
  getAllCustomerNamesList,
} from "../../Redux/Action/userAction.js";
import { getAllCitiesWithLimitedData } from "../../Redux/Action/cityAction.js";
import { getAllZonesWithLimitedData } from "../../Redux/Action/zoneAction.js";
import { getAllLocationWithLimitedData } from "../../Redux/Action/locationAction.js";
import { AddContainerTypeDialog } from "./AddContainerTypeDialog.js";
import DeleteAllContainerModal from "./DeleteAllContainerModal.js";
import {
  getAllContainerUser,
  getAllOerationalStatus,
  getAllWasteFractions,
  getContainerLimited,
} from "../../API/Container/Container.js";
import {
  AddContainerType,
  getAllContainerPostion,
} from "../../API/Container/ContainerType";
import {
  getAllVehicleLimited,
  getAllVehicles,
} from "../../Redux/Action/fleetAction.js";
import { AddContainerDialog } from "../Container/AddContainerDialog.js";
import { FilterContainerTypeDialog } from "./FilterContainerTypeDialog.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { getLanguageBasedAlignmentTable } from "../../helpers/common.js";
import ListTab from "@/Components/ListTab.js";
import { useTranslation } from "react-i18next";

const Test = () => {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [addContainerDialogShow, setAddContainerDialogShow] = useState(false);
  const [addContainerTypeDialogShow, setAddContainerTypeDialogShow] =
    useState(false);
  const [editContainerTypeDialogShow, setEditContainerTypeDialogShow] =
    useState(false);
  const [viewContainerTypeDialogShow, setViewContainerTypeDialogShow] =
    useState(false);
  const [filterContainerTypeDialogShow, setFilterContainerTypeDialogShow] =
    useState(false);
  const [singleContainerType, setSingleContainerType] = useState({});
  const {
    allContainerType,
    allContainerUser,
    allOperationalStatus,
    allWorkPlan,
    allWasteFractions,
    allContainersLimited,
    getAllContainerType,
    allContainerCategory
  } = useSelector((state) => state.containerReducer);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [SelectedLocation, setSelectedContainer] = useState([]);
  const [totalLengthContainer, setTotalLengthContainer] = useState(0);
  const [deleteSelectedId, setDeleteSelectedId] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState([]);
  const [createdBy, setCreatedBy] = useState();
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Locations } = useSelector((state) => state.locationReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const [position, setPosition] = useState([]);
  const [shape, setShape] = useState([]);
  const [manufacture, setManufacture] = useState([]);
  const [searchString, setSearchString] = useState("");
  const debouncedSearch = useDebounce(searchString, 600);
  const [active, setActive] = useState('all');


  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  const handleAllChange = (e) => {
    let newDatas = [];
    getAllContainerType?.forEach((data) => {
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
  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };
  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedLocation = [];
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedLocation.push(parseInt(key));
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedContainer(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  useEffect(() => {
    const customerIds = selectedCustomer.map(
      (selectedWasteFractionsDetails) => selectedWasteFractionsDetails.id
    );
    const positionId = position.length > 0 ? position[0]?.id : "";
    const shapeId = shape.length > 0 ? shape[0]?.id : "";
    const manufactureId = manufacture.length > 0 ? manufacture[0]?.id : "";
    getAllContainerTypeList(
      1,
      customerIds.join(","),
      positionId,
      shapeId,
      manufactureId,
      createdBy,
      debouncedSearch
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch,active]);

  useEffect(() => {
    if(allContainerCategory.length === 0){

    getContainerCategory().then((response) => {
      dispatch({
        type: GET_ALL_CONTAINER_CATEGORY_SUCCESS,
        payload: response?.data?.results,
      });
    })
    .catch((error) => {
      toast.error("Something went wrong. Please try again!!");
    });;
  }

    !Object.keys(AllCustomer)?.includes("results") &&
      dispatch(allCustomersList());
  }, []);

  const getAllContainerTypeList = (
    page,
    customerIds,
    positionId,
    shapeId,
    manufactureId,
    createdBy,
    debouncedSearch
  ) => {
    getAllContainer(
      page ?? currentPage,
      10,
      customerIds,
      positionId,
      shapeId,
      manufactureId,
      createdBy,
      debouncedSearch,
      active
    )
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_TYPE_SUCCESS,
          payload: response?.data?.results,
        });
        setTotalLengthContainer(response?.data?.total);
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };

  const setALLContainerPosition = async () => {
    try {
      const response = await getAllContainerPostion();
      dispatch({
        type: GET_ALL_CONTAINER_POSITION,
        payload: response?.data?.results,
      });
    } catch (error) {
      toast.error(error?.detail || "Something went wrong. Please try again!!");
    }
  };
  const singlDeleteContainerType = () => {
    let id = deleteSelectedId;
    const deletedData = getAllContainerType?.find((item) => item?.id === id);
    dispatch({ type: REMOVE_CONTAINER_TYPE, payload: id });
    DeleteSingleContainerType(id)
      .then((response) => {
        dispatch({
          type: DELETE_SINGLE_CONTAINER_TYPE_SUCCESS,
          payload: response?.data?.results,
        });
        toast.success("Container delete successfully!!");
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER_TYPE,
          payload: deletedData,
        });
        toast.error("Something went wrong. Please try again!!");
      });
    setDeleteSelectedId(null);
    setShowMultipleDeleteModal(false);
  };
  const onSingleDelete = (id) => {
    setShowMultipleDeleteModal(true);
    setDeleteSelectedId(id);
  };
  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      getAllContainerTypeList(page);
    }
  };
  const handleMultipleLocationDelete = () => {
    if (deleteSelectedId != null) {
      singlDeleteContainerType();
      return;
    }
    const Ids = SelectedLocation.join(",");
    dispatch({ type: REMOVE_CONTAINER_TYPE, payload: SelectedLocation });
    setShowMultipleDeleteModal(false);
    setbuttonVisible(false);
    setCheckboxList([]);
    DeleteSelectedContainerType(Ids)
      .then((response) => {
        dispatch({
          type: DELETE_SINGLE_CONTAINER_TYPE_SUCCESS,
          payload: response?.data?.results,
        });

        toast.success("Container delete successfully!!");
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER_TYPE,
          payload: getAllContainerType?.filter((item) =>
            SelectedLocation?.includes(item?.id)
          ),
        });
        toast.error("Something went wrong. Please try again!!");
      });
  };

  const openEditContainerTypeModal = (data) => {
    setALLContainerPosition();
    getSingleContainerTypeDetail(data?.id).then(res=>{
      setSingleContainerType(res?.data);
      setEditContainerTypeDialogShow(true);
    })
    
  };
  const handleApply = () => {
    const positionId = position.length > 0 ? position[0]?.id : "";
    const shapeId = shape.length > 0 ? shape[0]?.id : "";
    const manufactureId = manufacture.length > 0 ? manufacture[0]?.id : "";
    const customerIds = selectedCustomer.map(
      (selectedWasteFractionsDetails) => selectedWasteFractionsDetails.id
    );
    getAllContainer(
      1,
      10,
      customerIds.join(","),
      positionId,
      shapeId,
      manufactureId,
      createdBy,
      debouncedSearch,
      active
    )
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_TYPE_SUCCESS,
          payload: response?.data?.results,
        });
        setFilterContainerTypeDialogShow(false);
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const onHandleAddContainerModalShow = () => {
    setAddContainerDialogShow(true);
    !Object.keys(allContainerType)?.includes("results") &&
      getContainerTypeLimited()
        .then((response) => {
          dispatch({
            type: ALL_CONTAINER_TYPE,
            payload: response?.data,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
    allContainerUser.length === 0 &&
      getAllContainerUser()
        .then((response) => {
          dispatch({
            type: ALL_CONTAINER_USER,
            payload: response?.data?.results,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
    Cities.length === 0 && dispatch(getAllCitiesWithLimitedData());
    Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
    Locations.length === 0 && dispatch(getAllLocationWithLimitedData());
    allWasteFractions?.length === 0 &&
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
    allOperationalStatus?.length === 0 &&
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
    Vehicles?.length === 0 && dispatch(getAllVehicleLimited());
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
          <Row>
            <Col lg={12}>
            <ListTab
                tabs={[
                  { title: "All Container Types", value: "all" },
                  { title: "My Container Types", value: "user" },
                  { title: "Shared Container Types", value: "shared" },
                ]}
                active={active}
                setActive={setActive}
              
              />
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <div className="search-box">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M10 18a7.952 7.952 0 0 0 4.897-1.688l4.396 4.396 1.414-1.414-4.396-4.396A7.952 7.952 0 0 0 18 10c0-4.411-3.589-8-8-8s-8 3.589-8 8 3.589 8 8 8zm0-14c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6z"></path>
                      </svg>
                      <input
                        placeholder={translate("Search")}
                        type="search"
                        className="form-control"
                        value={searchString}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </div>
                    <div className="filter-box">
                      <button
                        type="button"
                        className="btn btn-filter btn"
                        onClick={() => {
                          setFilterContainerTypeDialogShow(true);
                          setALLContainerPosition();
                        }}
                      >
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 20 20"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                            clipRule="evenodd"
                          ></path>
                        </svg>{" "}
                        {translate("Filter")}
                      </button>
                      {filterContainerTypeDialogShow && (
                        <FilterContainerTypeDialog
                          onHide={() => setFilterContainerTypeDialogShow(false)}
                          selectedCustomer={selectedCustomer}
                          setSelectedCustomer={setSelectedCustomer}
                          createdBy={createdBy}
                          setCreatedBy={setCreatedBy}
                          handleApply={handleApply}
                          position={position}
                          setPosition={setPosition}
                          shape={shape}
                          setShape={setShape}
                          manufacture={manufacture}
                          setManufacture={setManufacture}
                        />
                      )}
                    </div>
                  </div>
                  {buttonVisible ? (
                    <div className="delete-items">
                      <div>
                        <span>{CheckboxListCount}</span> {"Selected"}
                      </div>
                      {CheckIsItAccessible("delete", "containertype") && (
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => setShowMultipleDeleteModal(true)}
                        >
                          {translate("Delete_Selected")}
                        </Button>
                      )}
                    </div>
                  ) : (
                    <div className="table-top-right">
                      {CheckIsItAccessible("add", "container") && (
                        <CustomizedButton
                          variant=""
                          className="btn btn-opacity"
                          onClick={() => {
                            onHandleAddContainerModalShow();
                          }}
                          icon={addIconColor}
                          name={translate("Add_Container")}
                        />
                      )}
                      {CheckIsItAccessible("add", "containertype") && (
                        <CustomizedButton
                          variant=""
                          className="btn btn-opacity"
                          onClick={() => {
                            setAddContainerTypeDialogShow(true);
                            setALLContainerPosition();
                          }}
                          icon={addIconColor}
                          name={translate("Add Container Type")}
                        />
                      )}
                    </div>
                  )}
                </div>
                <div className="dashboard-table location-table">
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th style={getLanguageBasedAlignmentTable()}>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                                onChange={(e) => handleAllChange(e)}
                              />
                            </div>
                          </th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("Container Type Name")}</th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("POSITION")}</th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("VOLUME")}</th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("Description")}</th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("Created_by")}</th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("Actions")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {getAllContainerType?.map((item, index) => (
                          <tr key={index}>
                            <td style={getLanguageBasedAlignmentTable()}>
                              <div className="table-check-box">
{item?.is_shared === false &&    
item?.disable_action === false &&                            <input
                                  aria-label="option 1"
                                  type="checkbox"
                                  className="form-check-input"
                                  onChange={(e) =>
                                    handleSingleChecked(e, item.id)
                                  }
                                  checked={CheckboxList[item.id]}
                                />}
                              </div>
                            </td>
                            <td style={getLanguageBasedAlignmentTable()}>{item?.name}</td>
                            <td style={getLanguageBasedAlignmentTable()}>{item?.position?.title}</td>
                            <td style={getLanguageBasedAlignmentTable()}>{item?.container_volume} L</td>
                            <td style={getLanguageBasedAlignmentTable()}>
                              {item?.description ? item?.description : "-"}
                            </td>
                            <td style={getLanguageBasedAlignmentTable()}>{item?.created_by?.username}</td>

                            <td style={getLanguageBasedAlignmentTable()}>
                              <Dropdown className="action-dropdown">
                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                  {" "}
                                  {translate("Action")}{" "}
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  {CheckIsItAccessible(
                                    "view",
                                    "containertype"
                                  ) ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        
                                        getSingleContainerTypeDetail(item?.id).then(res=>{
                                          setSingleContainerType(res?.data);
                                          setViewContainerTypeDialogShow(true);

                                        })
                                      }}
                                    >
                                      {translate("View")}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                  {item?.disable_action === false &&
                                   item?.is_shared === false && CheckIsItAccessible(
                                    "change",
                                    "containertype"
                                  ) ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() =>
                                        openEditContainerTypeModal(item)
                                      }
                                    >
                                      {translate("Edit")}{" "}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                  {item?.disable_action === false &&
                          item?.is_shared === false &&
                                  CheckIsItAccessible(
                                    "delete",
                                    "containertype"
                                  ) ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        onSingleDelete(item?.id);
                                        // getAllContainerTypeList();
                                      }}
                                    >
                                      {" "}
                                      {translate("Delete")}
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
                          <td colspan="9">
                            <div className="no-record-found">
                              <p>no record found</p>
                            </div>
                          </td>
                        </tr> */}
                      </tbody>
                    </table>
                  </div>
                  <Row style={{ display: "flex-end" }}>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={totalLengthContainer}
                        pageSize={10}
                        onPageChange={(page) => handlePageChange(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
              {/* ============================== */}
              {/* Add New Container Type start */}
              {addContainerTypeDialogShow && (
                <AddContainerTypeDialog
                  onHide={() => setAddContainerTypeDialogShow(false)}
                  setCurrentPage={setCurrentPage}
                />
              )}
              <ToastContainer />
              {/* Add New Container Type end */}
              {/* ==================================== */}
              {/* Edit Container Type start */}
              {editContainerTypeDialogShow && (
                <EditContainerTypeDialog
                  form={singleContainerType}
                  onHide={() => setEditContainerTypeDialogShow(false)}
                />
              )}
              {/* Edit Container Type end */}
              {/* ================================ */}
              {/* View Container Type start */}
              {viewContainerTypeDialogShow && (
                <ViewContainerTypeDialog
                  onHide={() => setViewContainerTypeDialogShow(false)}
                  singleContainerType={singleContainerType}
                  openEdit={() => setAddContainerTypeDialogShow(true)}
                />
              )}
              {/* View Container Type end */}
              {addContainerDialogShow && (
                <AddContainerDialog
                  onHide={() => setAddContainerDialogShow(false)}
                  setCurrentPage={setCurrentPage}
                />
              )}
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    {translate("Created_by")}{" "}
                    <button>{translate("Projaix")}</button>
                  </p>
                </div>
                {/* <div className="footer-right">
                  <Nav.Link>About</Nav.Link>
                  <Nav.Link>Support</Nav.Link>
                  <Nav.Link>Purchase</Nav.Link>
                </div> */}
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
