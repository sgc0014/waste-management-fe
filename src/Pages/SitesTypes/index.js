import axios from 'axios';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import {
  Button,
  Col,
  Container,
  Dropdown,
  Form,
  Nav,
  Row,
  Table
} from 'react-bootstrap';
import { BiSearch } from 'react-icons/bi';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from '../../Components/Header';
import useDebounce from '../../Components/useDebounce/useDebounce';
import LayoutContainer from '../../Containers/LayoutContainer';
import '../../Css/ZoneTypes.css';
import CustomPagination from '../../CustomPagination';
import { CheckIsItAccessible } from '../../Helper.js';
import {
  deleteSelectedSiteType,
  getSiteTypesList,
  setInitialVal
} from '../../Redux/Action/siteAction';
import { getAllCustomerNamesList } from '../../Redux/Action/userAction';
import addIconColor from '../../assets/images/add-iconColor.svg';
import {
  getLanguageBasedAlignmentTable,
} from '../../helpers/common';
import AddSiteTypeModal from './AddSiteTypeModal';
import DeleteAllSiteTypeModal from './DeleteAllSiteTypeModal';
import DeleteSiteTypeModal from './DeleteSiteTypeModal';
import FilterSiteTypeModal from './FilterSiteTypeModal';
import ViewSiteTypeModal from './ViewSiteTypeModal';
import ListTab from '@/Components/ListTab';
import { useTranslation } from 'react-i18next';

let PageSize = 10;

function Zones() {
  const {t:translate} = useTranslation()

  const isExpired = !!(localStorage.getItem('is_expired') === 'true');
  const browserLocation = useLocation();
  const baseSiteTypesurl =
    process.env.REACT_APP_BASE_API_URL + `site_area/addSiteType/`;
  const dispatch = useDispatch();
  const {
    allSiteType,
    SuccessDeleteSelectedSiteType,
    createdByOfSiteTypeList
  } = useSelector((state) => state.siteReducer);
  const authState = useSelector((state) => state.authReducer);

  const { total = 0, page = 1 } = allSiteType;
  const { allCustomer, allCustomerNamesList } = useSelector(
    (state) => state.userReducer
  );
  const { AuthData, userProfile } = useSelector((state) => state.authReducer);
  const [getAccessTokenZoneTypes, setAccessTokenZoneTypes] = React.useState('');
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [siteTypes, setSiteTypes] = React.useState(null);
  const [siteTypesName, setSiteTypesName] = React.useState('');
  const [siteTypesDescription, setSiteTypesDescription] = useState('');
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
  const [active, setActive] = useState('all');
  const debouncedSearch = useDebounce(searchString, 600);

  //Start  Display Data
  useEffect(() => {
    setAccessTokenZoneTypes(localStorage.getItem('token'));
  }, [siteTypes]);

  useEffect(() => {
    CheckIsItAccessible('assignCustomer', 'customer') &&
      dispatch(getAllCustomerNamesList());
    dispatch(deleteSelectedSiteType());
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

  function createSiteTypes(type) {
    let requiredCheck = false;
    if (siteTypesName === '') {
      toast.error('Please enter site type name.');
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
      name: siteTypesName,
      description: siteTypesDescription,
      customer:  authState?.userProfile?.view_by_customer_id  ?  [...tempCustomers,authState?.userProfile?.view_by_customer_id ] :tempCustomers,

    };
    axios
      .post(baseSiteTypesurl, usersData, config)
      .then((response) => {
        // notifySuccess();
        toast.success('Site Type Successfully Added.');
        setCurrentPage(1);
        if (type === 'save') {
          handleClose();
          setSiteTypesName('');
          setSiteTypesDescription('');
        }
        setSiteTypes([response.data]);
        // setallSiteTypes(response);
        dispatch(getSiteTypesList(currentPage, PageSize,'','',active));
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
          `site_area/deleteSingleSiteType/${locationTypedeleteId}`,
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
        setSiteTypes(response.data);
        toast.success('Site Type Deleted Successfully.');
        handleDeleteModalClose();
        handleEditClose();
        dispatch(getSiteTypesList(currentPage, PageSize,'','',active));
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
        process.env.REACT_APP_BASE_API_URL +
          `site_area/accessSingleSiteType/${id}/`,
        config
      )
      .then((response) => {
        setNameEdit(response.data.name);
        // setCreatedBy(response.data.created_by.username);
        setDescriptionEdit(response.data.description);
        setCustomers(response.data.customer);
      });
  }

  const editSiteType = () => {
    let requiredCheck = false;
    if (nameEdit === '') {
      toast.error('Please enter site type name.');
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
          `site_area/updateSingleSiteType/${editId}/`,
        {
          name: nameEdit,
          description: nameDescriptionEdit,
      customer:  authState?.userProfile?.view_by_customer_id  ?  [...tempCustomers,authState?.userProfile?.view_by_customer_id ] :tempCustomers,

        },
        config
      )
      .then((response) => {
        setSiteTypes([response.data]);
        dispatch(getSiteTypesList(currentPage, PageSize,'','',active));
        toast.success('Site Type Updated Successfully.');
        handleEditClose();
      });
  };

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allSiteType?.results?.forEach((data) => {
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
    dispatch(getSiteTypesList(currentPage, PageSize, queryString, debouncedSearch,active));
    setPaginationMode('search');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, browserLocation,active]);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      dispatch(getSiteTypesList(page, PageSize, queryString, searchString,active));
    }
  };

  const handleMultipleZoneTypeDelete = () => {
    const Ids = SelectedZoneType.join(',');
    dispatch(deleteSelectedSiteType(Ids));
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
    dispatch(getSiteTypesList(currentPage, PageSize, queryString, searchString,active));
    setFilterModal(false);
  };

  useEffect(() => {
    if (SuccessDeleteSelectedSiteType === 204) {
      dispatch(getSiteTypesList(currentPage, PageSize,'','',active));
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success('Site Types Deleted Successfully');
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteSelectedSiteType]);

  useEffect(() => {
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    allSiteType?.results?.forEach((data) => {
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
  }, [allSiteType]);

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
                  { title: "All Site Types", value: "all" },
                  { title: "My Site Types", value: "user" },
                  { title: "Shared Site Types", value: "shared" },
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

                    <FilterSiteTypeModal
                      setFilterModal={setFilterModal}
                      FilterModal={FilterModal}
                      CustomersOptions={CustomersOptions}
                      CustomersFilter={CustomersFilter}
                      setCustomersFilter={setCustomersFilter}
                      CreatedByFilter={CreatedByFilter}
                      setCreatedByFilter={setCreatedByFilter}
                      createdByOfSiteTypeList={createdByOfSiteTypeList}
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
                        {CheckIsItAccessible('delete', 'sitetype') && (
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
                        {!isExpired && CheckIsItAccessible('add', 'site') && (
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
                              {translate('Add_Site_Type')}
                            </Button>
                          </Nav.Link>
                        )}
                      </>
                    )}
                    <AddSiteTypeModal
                      show={show}
                      handleClose={handleClose}
                      siteTypesName={siteTypesName}
                      setSiteTypesName={setSiteTypesName}
                      siteTypesDescription={siteTypesDescription}
                      setSiteTypesDescription={setSiteTypesDescription}
                      CustomersOptions={CustomersOptions}
                      Customers={Customers}
                      setCustomers={setCustomers}
                      createSiteTypes={createSiteTypes}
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
                          {translate('Site_Type_Name')}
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
                      {allSiteType?.results?.length > 0 ? (
                        allSiteType?.results?.map((data, index) => {
                          return (
                            <>
                              <tr key={index}>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {(data.disable_action === false || (AuthData?.role === 'customer' &&
                                        AuthData?.user_id ===
                                          data?.created_by?.id ))&& (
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
                                      {data.disable_action === false &&CheckIsItAccessible(
                                        'change',
                                        'sitetype'
                                      ) && data?.disable_action === false &&(
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            handleLocationEdit(data.id, 'Edit');
                                          }}
                                        >
                                          {translate('Edit')}
                                        </Dropdown.Item>
                                      )}
                                      {((
                                        CheckIsItAccessible(
                                          'delete',
                                          'sitetype'
                                        )) ||
                                      (AuthData?.role === 'customer' &&
                                        AuthData?.user_id ===
                                          data?.created_by?.id &&
                                        CheckIsItAccessible(
                                          'delete',
                                          'sitetype'
                                        ))) && data?.disable_action === false ? (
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
                          <td colSpan="6">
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
        <DeleteSiteTypeModal
          showDeleteModal={showDeleteModal}
          handleDeleteModalClose={handleDeleteModalClose}
          deleteLocationType={deleteLocationType}
        />
        <ViewSiteTypeModal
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
          editSiteType={editSiteType}
          handleLocationEdit={handleLocationEdit}
        />
        <DeleteAllSiteTypeModal
          ShowMultipleDeleteModal={ShowMultipleDeleteModal}
          handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
          handleMultipleZoneTypeDelete={handleMultipleZoneTypeDelete}
        />
      </div>
    </LayoutContainer>
  );
}

export default Zones;
