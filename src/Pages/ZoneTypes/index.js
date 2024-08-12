import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Table,
  Nav,
  Dropdown,
  Modal
} from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { BiSearch } from 'react-icons/bi';
import { HiFilter } from 'react-icons/hi';
import moment from 'moment';
import addIconColor from '../../assets/images/add-iconColor.svg';
import Header from '../../Components/Header';
import '../../Css/ZoneTypes.css';
import 'react-toastify/dist/ReactToastify.css';
import { CheckIsItAccessible } from '../../Helper.js';
import { ToastContainer, toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import {
  getZoneTypesList,
  setInitialVal,
  deleteSelectedZoneType,
  getAllCreatedByZoneType
} from '../../Redux/Action/zoneAction.js';
import CustomPagination from '../../CustomPagination';
import {
  getAllCustomerNamesList,
  getAllCustomers
  // getAllCustomerTypes,
} from '../../Redux/Action/userAction';
import { useLocation } from 'react-router-dom';
import LayoutContainer from '../../Containers/LayoutContainer';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import useDebounce from '../../Components/useDebounce/useDebounce';
import AddZoneTypeModel from './AddZoneTypeModal';
import DeleteZoneTypeModal from './DeleteZoneTypeModal';
import ViewZoneTypeModal from './ViewZoneType';
import DeleteAllZoneTypeModal from './DeleteAllZoneTypeModal';
import FilterZoneTypeModal from './FilterZoneTypeModal';
import {
  getLanguageBasedAlignmentTable,
} from './../../helpers/common';
import ListTab from '@/Components/ListTab';
import { useTranslation } from 'react-i18next';

let PageSize = 10;

function Zones() {
  const {t:translate} = useTranslation()

  const isExpired = !!(localStorage.getItem('is_expired') === 'true');
  const browserLocation = useLocation();
  const baseZoneTypesurl =
    process.env.REACT_APP_BASE_API_URL + `zone/addZoneType/`;
  const dispatch = useDispatch();
  const {
    allZoneType,
    SuccessDeleteSelectedZoneType,
    createdByOfZoneTypeList
  } = useSelector((state) => state.zoneReducer);
  const { total = 0, page = 1 } = allZoneType;
  const { allCustomer, allCustomerNamesList } = useSelector(
    (state) => state.userReducer
  );
  const { AuthData, userProfile } = useSelector((state) => state.authReducer);
  const authState = useSelector((state) => state.authReducer);

  const [getAccessTokenZoneTypes, setAccessTokenZoneTypes] = React.useState('');
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [zoneTypes, setZoneTypes] = React.useState(null);
  const [zoneTypesName, setZoneTypesName] = React.useState('');
  const [zoneTypesDescription, setZoneTypesDescription] = useState('');
  const [locationTypedeleteId, setLocationTypeDeleteId] = useState('');
  const [viewAction, setviewAction] = useState(false);
  const [editAction, seteditAction] = useState(false);
  const [nameEdit, setNameEdit] = useState('');
  const [nameDescriptionEdit, setDescriptionEdit] = useState('');
  const [editId, setEditId] = useState('');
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
  const [CreatedByFilter, setCreatedByFilter] = useState('');
  const [FilterModal, setFilterModal] = useState(false);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [ZoneTypeCreatedByFilter, setZoneTypeCreatedByFilter] = useState('');
  const [CustomersFilter, setCustomersFilter] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState('');
  const [searchString, setSearchString] = useState('');
  const [paginationMode, setPaginationMode] = useState('');
  const debouncedSearch = useDebounce(searchString, 600);
  const [active, setActive] = useState('all');

  //Start  Display Data
  useEffect(() => {
    setAccessTokenZoneTypes(localStorage.getItem('token'));
  }, [zoneTypes]);

  useEffect(() => {
    CheckIsItAccessible('assignCustomer', 'customer') &&
      dispatch(getAllCustomerNamesList());
    dispatch(getAllCreatedByZoneType());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // dispatch(getZoneTypesList());
    return () => {
      // dispatch(setInitialVal());
    }; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

  let config = {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${getAccessTokenZoneTypes}`
    }
  };

  useEffect(() => {
    setCustomersOptions(allCustomerNamesList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allCustomerNamesList]);
  //End  Display Data

  // Start Add_Zone Types

  function createZoneTypes(type) {
    let requiredCheck = false;
    if (zoneTypesName === '') {
      toast.error('Please enter zone type name.');
      requiredCheck = true;
    }
    if (
      CheckIsItAccessible('assignCustomer', 'customer') &&
      Customers.length === 0
    ) {
      toast.error('Please select customer');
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
      customer:  authState?.userProfile?.view_by_customer_id  ?  [...tempCustomers,authState?.userProfile?.view_by_customer_id ] :tempCustomers,

    };
    axios
      .post(baseZoneTypesurl, usersData, config)
      .then((response) => {
        // notifySuccess();
        toast.success('Zone Type Successfully Added.');
        setCurrentPage(1);
        if (type === 'save') {
          handleClose();
          setZoneTypesName('');
          setZoneTypesDescription('');
        }
        setZoneTypes([response.data]);
        // setallZoneTypes(response);
        dispatch(getZoneTypesList(currentPage, PageSize,'','',active));
      })
      .catch((error) => {
        toast.error(error?.response?.data?.detail);
        // notifyError();
      });
  }

  // Edit Add_Zone Types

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
          `zone/deleteSingleZoneType/${locationTypedeleteId}`,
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
        toast.success('Zone Type Deleted Successfully.');
        handleDeleteModalClose();
        handleEditClose();
        dispatch(getZoneTypesList(currentPage, PageSize,'','',active));
        clearAllCheckbox();
      });
  }
  // ==============================End Delete Zone Type================================

  // ==============================Start Action Zone Type================================

  function handleLocationEdit(id, name) {
    setNameEdit('');
    setDescriptionEdit('');
    setCustomers([]);
    seteditAction(false);
    setviewAction(false);
    // setshowEditModal(true);

    if (name === 'Edit') {
      seteditAction(true);
    } else {
      setviewAction(true);
    }
    setshowEdit(true);
    setEditId(id);

    axios
      .get(
        process.env.REACT_APP_BASE_API_URL + `zone/accessSingleZoneType/${id}/`,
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
    if (nameEdit === '') {
      toast.error('Please enter zone type name.');
      requiredCheck = true;
    }
    if (
      CheckIsItAccessible('assignCustomer', 'customer') &&
      Customers.length === 0
    ) {
      toast.error('Please select customer');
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
          `zone/updateSingleZoneType/${editId}/`,
        {
          name: nameEdit,
          description: nameDescriptionEdit,
      customer:  authState?.userProfile?.view_by_customer_id  ?  [...tempCustomers,authState?.userProfile?.view_by_customer_id ] :tempCustomers,

        },
        config
      )
      .then((response) => {
        setZoneTypes([response.data]);
        dispatch(getZoneTypesList(currentPage, PageSize,'','',active));
        toast.success('Zone Type Updated Successfully.');
        handleEditClose();
      });
  };

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allZoneType?.results?.forEach((data) => {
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
    setSearchString(value);
  };

  useEffect(() => {
    dispatch(getZoneTypesList(currentPage, PageSize, queryString, debouncedSearch,active));
    setPaginationMode('search');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, browserLocation,active]);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      dispatch(getZoneTypesList(page, PageSize, queryString, searchString,active));
    }
  };

  const handleMultipleZoneTypeDelete = () => {
    const Ids = SelectedZoneType.join(',');
    dispatch(deleteSelectedZoneType(Ids));
  };

  const applyFilter = () => {
    setPaginationMode('filter');
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let queryString = '';
    if (CreatedByFilter !== '') {
      queryString += '&created_by=' + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += '&customer=' + tempCustomers.join(',');
    }
    setQueryString(queryString);
    dispatch(getZoneTypesList(currentPage, PageSize, queryString, searchString));
    setFilterModal(false);
  };

  useEffect(() => {
    if (SuccessDeleteSelectedZoneType === 204) {
      dispatch(getZoneTypesList(currentPage, PageSize, '', '',active));
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success('Zone Types Deleted Successfully');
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
          name: data?.created_by?.username
        });
      }
    });
    if (ZoneTypeCreatedByFilter.length === 0) {
      setZoneTypeCreatedByFilter(tempCreatedBy);
    }
  }, [allZoneType]);

  useEffect(() => {
    setCurrentPage(page);
  }, [page]);

  const roles = ['admin', 'serviceProvider', 'serviceProviderAdmin'];

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
            <ListTab
                tabs={[
                  { title: "All Zone Types", value: "all" },
                  { title: "My Zone Types", value: "user" },
                  { title: "Shared Zone Types", value: "shared" },
                ]}
                active={active}
                setActive={setActive}
              />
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
                        placeholder={translate('Search')}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </Form.Group>

                    <FilterZoneTypeModal
                      setFilterModal={setFilterModal}
                      FilterModal={FilterModal}
                      CustomersOptions={CustomersOptions}
                      CustomersFilter={CustomersFilter}
                      setCustomersFilter={setCustomersFilter}
                      CreatedByFilter={CreatedByFilter}
                      setCreatedByFilter={setCreatedByFilter}
                      createdByOfZoneTypeList={createdByOfZoneTypeList}
                      applyFilter={applyFilter}
                    />
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span>
                          {translate('Selected')}
                        </div>
                        {CheckIsItAccessible('delete', 'zonetype') && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            {translate('Delete_Selected')}
                          </Button>
                        )}
                      </div>
                    ) : (
                      <>
                        {!isExpired &&
                          CheckIsItAccessible('add', 'zonetype') && (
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
                                <img src={addIconColor} alt="" />
                                {translate('Add_Zone_Type')}
                              </Button>
                            </Nav.Link>
                          )}
                      </>
                    )}
                    <AddZoneTypeModel
                      show={show}
                      handleClose={handleClose}
                      zoneTypesName={zoneTypesName}
                      setZoneTypesName={setZoneTypesName}
                      zoneTypesDescription={zoneTypesDescription}
                      setZoneTypesDescription={setZoneTypesDescription}
                      CustomersOptions={CustomersOptions}
                      Customers={Customers}
                      setCustomers={setCustomers}
                      createZoneTypes={createZoneTypes}
                    />
                  </div>
                </div>

                <div className="dashboard-table zone-table">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={getLanguageBasedAlignmentTable()}>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('Zone_Type_Name')}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('DESCRIPTION')}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('CREATED_BY')}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('CREATED_AT')}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('Action')}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {allZoneType?.results?.length > 0 ? (
                        allZoneType?.results?.map((data, index) => {
                          return (
                            <>
                              <tr key={index}>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data.disable_action === false && (
                                    <Form.Check
                                      className="table-check-box"
                                      aria-label="option 1"
                                      onChange={(e) =>
                                        handleSingleChecked(e, data.id)
                                      }
                                      checked={CheckboxList[data.id]}
                                    />
                                  )}
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data.name}
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <p className="description-data">
                                    {data.description}
                                  </p>
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data?.created_by?.username}
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <p className="date-data">
                                    {moment(data.created_at).format(
                                      'DD-MM-YYYY hh:mm:ss'
                                    )}
                                  </p>
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <Dropdown className="action-dropdown">
                                    <Dropdown.Toggle
                                      variant=""
                                      id="dropdown-basic"
                                    >
                                      {translate('Action')}
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                      {CheckIsItAccessible(
                                        'view',
                                        'zonetype'
                                      ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationEdit(data.id, 'View');
                                          }}
                                        >
                                          {translate('View')}
                                        </Dropdown.Item>
                                      )}
                                      {CheckIsItAccessible(
                                        'change',
                                        'zonetype'
                                      ) && data.disable_action === false && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationEdit(data.id, 'Edit');
                                          }}
                                        >
                                          {translate('Edit')}
                                        </Dropdown.Item>
                                      )}
                                      {data.disable_action === false && ((
                                        CheckIsItAccessible(
                                          'delete',
                                          'zonetype'
                                        )) ||
                                      ((AuthData?.role === 'customer' &&
                                        AuthData?.user_id ===
                                          data?.created_by?.id) &&
                                        CheckIsItAccessible(
                                          'delete',
                                          'zonetype'
                                        )))  ? (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationTypeDelete(data.id);
                                          }}
                                          // onClick={setshowDeleteModal}
                                        >
                                          {translate('Delete')}
                                        </Dropdown.Item>
                                      ) : (
                                        ''
                                      )}
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </td>
                              </tr>
                            </>
                          );
                        })
                      ) : (
                        <tr>
                          <td
                            style={getLanguageBasedAlignmentTable()}
                            colSpan="6"
                          >
                            <div className="no-record-found">
                              <p>{translate('no_record_found')}</p>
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
                        onPageChange={(page) => handlePageChange(page)}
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
        <DeleteZoneTypeModal
          showDeleteModal={showDeleteModal}
          handleDeleteModalClose={handleDeleteModalClose}
          deleteLocationType={deleteLocationType}
        />
        <ViewZoneTypeModal
          showEdit={showEdit}
          handleEditClose={handleEditClose}
          viewAction={viewAction}
          editAction={editAction}
          nameEdit={nameEdit}
          setNameEdit={setNameEdit}
          nameDescriptionEdit={nameDescriptionEdit}
          setDescriptionEdit={setDescriptionEdit}
          allCustomerNamesList={allCustomerNamesList}
          Customers={Customers}
          setCustomers={setCustomers}
          handleLocationTypeDelete={handleLocationTypeDelete}
          editId={editId}
          editZoneType={editZoneType}
          handleLocationEdit={handleLocationEdit}
        />
        <DeleteAllZoneTypeModal
          ShowMultipleDeleteModal={ShowMultipleDeleteModal}
          handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
          handleMultipleZoneTypeDelete={handleMultipleZoneTypeDelete}
        />
      </div>
    </LayoutContainer>
  );
}

export default Zones;
