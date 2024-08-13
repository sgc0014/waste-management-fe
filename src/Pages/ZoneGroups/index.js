import React, { useState, useEffect } from "react";
// import axios from "axios";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
} from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper.js";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import "../../Css/LocationTypeGroup.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import {
  getZoneGroupList,
  setInitialVal,
  deleteSelectedZoneGroup,
  saveZoneGroup,
  updateZoneGroup,
  getSingleZoneGroup,
  deleteSingleZoneGroup,
  getAllCreatedByZoneGroup,
  getAllZonesWithLimitedData,
} from "../../Redux/Action/zoneAction.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { AddZoneGroupModal } from "./AddZoneGroupModal.js";
import { ViewAndEditZoneGroup } from "./ViewAndEditZoneGroup.js";
import { FilterZoneGroupModal } from "./FilterZoneGroupModal.js";
import { SingleDeleteZoneModal } from "./SingleDeleteZoneModal.js";
import { MultipleDeleteZoneModal } from "./MultipleDeleteZoneModal.js";
import { ZoneGroupList } from "./ZoneGroupList.js";
import { allZoneByCustomer } from './../../Redux/Action/zoneAction';
import { useTranslation } from "react-i18next";
let PageSize = 10;

function ZoneGroup() {
  const isExpired = !!(localStorage.getItem("is_expired") === 'true');
  const browserLocation = useLocation();
  const dispatch = useDispatch();
  const {
    allZoneGroups,
    Zones,
    SuccessDeleteSelectedZoneGroup,
    SuccessAddZoneGroup,
    SuccessUpdateZoneGroup,
    SingleZoneGroup,
    SuccessDeleteZoneGroup,
    createdByOfZoneGroupList,
  } = useSelector((state) => state.zoneReducer);
  const { total = 0, page = 1 } = allZoneGroups
  const { allCustomer } = useSelector((state) => state.userReducer);
  const [zoneGroupName, setZoneGroupName] = React.useState("");
  const [zoneGorups, setZoneGroups] = useState([]);
  const [EditZoneGroupName, setEditZoneGroupName] = React.useState("");
  const [EditZoneGroupDesc, setEditZoneGroupDesc] = useState("");
  const [EditZoneGroupedList, setEditZoneGroupedList] = useState([]);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);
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
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [ZoneGroupCreatedByFilter, setZoneGroupCreatedByFilter] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [ZonesFilter, setZonesFilter] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("")
  const [searchString, setSearchString] = useState("")
  const [paginationMode, setPaginationMode] = useState("")
  const debouncedSearch = useDebounce(searchString, 600)
  const {t:translate} = useTranslation()

  const addZoneHandleClose = () => addZonesetShow(false);
  const addZoneHandleShow = () => {
    Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
    addZonesetShow(true);
  };

  const handleViewModalClose = () => setshowViewModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  useEffect(() => {
    // let temp = [];
    // Zones?.forEach((data) => {
    //   temp.push({ id: data.id, name: data.name });
    // });
    setZoneGroups(Zones);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Zones]);

  // useEffect(() => {
  //   CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
  // }, []);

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
      setEditCustomers(SingleZoneGroup.customer);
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
      ...(tempCustomers && tempCustomers.length && { customer: tempCustomers }),
    };
    dispatch(updateZoneGroup(insertData, locationTypeGroupEditId));
  };

  useEffect(() => {
    if (SuccessUpdateZoneGroup === 200) {
      dispatch(getZoneGroupList(1, PageSize));
      handleViewModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone group updated successfully");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessUpdateZoneGroup]);
  // End Edit_Location_Type Group function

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
      dispatch(getZoneGroupList(1, PageSize));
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
    allZoneGroups?.results?.forEach((data) => {
      if (data.disable_action === false) {
      if (CheckboxList.length > 0) {
        newDatas = CheckboxList?.map((Checkbox) => {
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
    dispatch(getZoneGroupList(1, PageSize, queryString, debouncedSearch));
    setPaginationMode("search")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, browserLocation]);

  useEffect(() => {
    // setCurrentPage(page)
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    allZoneGroups?.results?.forEach((data) => {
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
  }, [allZoneGroups, ZoneGroupCreatedByFilter, page]);


  /* end checkbox */
  /* start checkbox functionality */
  const handleMultipleZoneGroupDelete = () => {
    const Ids = SelectedLocation.join(",");

    dispatch(deleteSelectedZoneGroup(Ids));
  };

  useEffect(() => {
    if (SuccessDeleteSelectedZoneGroup === 204) {
      dispatch(getZoneGroupList(1, PageSize));
      handleMultipleDeleteModalClose();
      // // dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone Group Deleted Successfully");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteSelectedZoneGroup]);
  /* end checkbox functionality */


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
    setCurrentPage(1);
  };

  const applyFilter = () => {
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let tempZones = [];
    ZonesFilter &&
      ZonesFilter?.map((data) => tempZones.push(data.id));
    let queryString = "";
    if (tempZones.length > 0) {
      queryString += '&zone=' + tempZones.join(",");
    }
    if (CreatedByFilter !== "") {
      queryString += '&created_by=' + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += '&customer=' + tempCustomers.join(",");
    }
    setQueryString(queryString)
    dispatch(getZoneGroupList(1, PageSize, queryString, searchString));
    setFilterModal(false);
  };

  useEffect(() => {
    if (SuccessAddZoneGroup?.status === 201) {
      dispatch(getZoneGroupList(1, PageSize));
      // // dispatch(setInitialVal());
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
    }
    else if (SuccessAddZoneGroup?.status === 500) {
      toast.error("Something went wrong!!");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessAddZoneGroup]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        customer_name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allCustomer]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value)
  }

  const handleFilterModal = () => {
    if (!FilterModal) {
      setFilterModal(true)
      CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers())
      Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
      dispatch(getAllCreatedByZoneGroup())
    } else setFilterModal(false)
  }

  const hanldePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page)
      dispatch(getZoneGroupList(page, PageSize, queryString, searchString));
    }
  }


  useEffect(() => {
    if (Customers && Customers.length) {
      const customerIds = Customers.map((customer) => customer.id);
      dispatch(allZoneByCustomer(customerIds));
    }
  }, [Customers, EditCustomers])

  useEffect(() => {
    if (EditCustomers && EditCustomers.length) {
      const customerIds = EditCustomers.map((customer) => customer.id);
      dispatch(allZoneByCustomer(customerIds));
    }
  }, [EditCustomers])

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <AddZoneGroupModal
                addZoneShow={addZoneShow}
                addZoneHandleClose={addZoneHandleClose}
                zoneGroupName={zoneGroupName}
                setZoneGroupName={setZoneGroupName}
                zoneGroupDescription={zoneGroupDescription}
                setZoneGroupDescription={setZoneGroupDescription}
                zoneGorups={zoneGorups}
                locationTypeGroupLocation={locationTypeGroupLocation}
                setLocationTypeGroupLocation={setLocationTypeGroupLocation}
                CustomersOptions={CustomersOptions}
                Customers={Customers}
                setCustomers={setCustomers}
                handleCreateZoneGroup={handleCreateZoneGroup}
              />

              <ViewAndEditZoneGroup
                showViewModal={showViewModal}
                handleViewModalClose={handleViewModalClose}
                ActionType={ActionType}
                EditZoneGroupName={EditZoneGroupName}
                setEditZoneGroupName={setEditZoneGroupName}
                EditZoneGroupDesc={EditZoneGroupDesc}
                setEditZoneGroupDesc={setEditZoneGroupDesc}
                zoneGorups={zoneGorups}
                EditZoneGroupedList={EditZoneGroupedList}
                setEditZoneGroupedList={setEditZoneGroupedList}
                CustomersOptions={CustomersOptions}
                EditCustomers={EditCustomers}
                setEditCustomers={setEditCustomers}
                handleLocationTypeGroupDelete={handleLocationTypeGroupDelete}
                handleUpdateZoneGroup={handleUpdateZoneGroup}
                handleZoneGroupEdit={handleZoneGroupEdit}
                locationTypeGroupEditId={locationTypeGroupEditId}
              />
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
                        placeholder={translate("Search")}
                        onChange={(e) => handleSearch(e.target.value)}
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
                        onClick={handleFilterModal}
                      >
                        <HiFilter /> {translate("Filter")}
                      </Button>
                      {FilterModal ? (
                        <FilterZoneGroupModal
                          CustomersOptions={CustomersOptions}
                          CustomersFilter={CustomersFilter}
                          setCustomersFilter={setCustomersFilter}
                          allZone={Zones}
                          ZonesFilter={ZonesFilter}
                          setZonesFilter={setZonesFilter}
                          CreatedByFilter={CreatedByFilter}
                          setCreatedByFilter={setCreatedByFilter}
                          createdByOfZoneGroupList={createdByOfZoneGroupList}
                          setFilterModal={setFilterModal}
                          applyFilter={applyFilter}
                        />
                      ) : null}
                    </div>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span>{" "}
                          {translate("Selected")}
                        </div>
                        {CheckIsItAccessible("delete", "zonegroup") && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            {translate("delete_selected")}
                          </Button>
                        )}
                      </div>
                    ) : (
                      <>
                        {!isExpired &&
                          CheckIsItAccessible("add", "zonegroup") && (
                            <Button
                              variant=""
                              className="btn btn-fill"
                              onClick={() => {
                                setFilterModal(false);
                                addZoneHandleShow();
                              }}
                              name="Add_Zone Group "
                            >
                              <img src={addIconColor} alt="" />{" "}
                              {translate("Add_Zone_Group")}
                            </Button>
                          )}
                      </>
                    )}
                  </div>
                </div>
                <ZoneGroupList
                  handleAllChange={handleAllChange}
                  allZoneGroups={allZoneGroups}
                  handleSingleChecked={handleSingleChecked}
                  CheckboxList={CheckboxList}
                  handleZoneGroupEdit={handleZoneGroupEdit}
                  handleLocationTypeGroupDelete={handleLocationTypeGroupDelete}
                  currentPage={currentPage}
                  total={total}
                  PageSize={PageSize}
                  hanldePageChange={hanldePageChange}
                />
              </div>
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    {translate("Created_by")}{" "}
                    <button>{translate("Projaix")}</button>{" "}
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>{translate("About")}</Nav.Link>
                  <Nav.Link>{translate("Support")}</Nav.Link>
                  <Nav.Link>{translate("Purchase")}</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
      </div>
      <div className="table-models">
        <SingleDeleteZoneModal
          showDeleteModal={showDeleteModal}
          handleDeleteModalClose={handleDeleteModalClose}
          deleteLocationTypeGroup={deleteLocationTypeGroup}
        />
        <MultipleDeleteZoneModal
          ShowMultipleDeleteModal={ShowMultipleDeleteModal}
          handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
          handleMultipleZoneGroupDelete={handleMultipleZoneGroupDelete}
        />
      </div>
    </LayoutContainer>
  );
}

export default ZoneGroup;
