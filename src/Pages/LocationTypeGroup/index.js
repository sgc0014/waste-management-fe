import React, { useState, useEffect } from 'react';
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Table,
  Dropdown
} from 'react-bootstrap';
import { CustomizedButton } from '../../Components';
import { CheckIsItAccessible } from '../../Helper.js';
import moment from 'moment';
import CustomPagination from '../../CustomPagination';
import Header from '../../Components/Header';
import { BiSearch } from 'react-icons/bi';
import { HiFilter } from 'react-icons/hi';
import addIconColor from '../../assets/images/add-iconColor.svg';
import '../../Css/LocationTypeGroup.css';
import { AddLocation, AddType } from '../../Components';
import 'bootstrap/dist/css/bootstrap.min.css';

import {
  getLocationGroupsList,
  setInitialVal,
  getLocationDetail,
  getAllCreatedByLocationGroup,
  getLocationTypesList
} from '../../Redux/Action/locationAction.js';
import {
  getAllCustomerNamesList,
  getAllCustomers
} from '../../Redux/Action/userAction.js';
import { ToastContainer, toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import 'react-toastify/dist/ReactToastify.css';
import { useLocation } from 'react-router-dom';
import LayoutContainer from '../../Containers/LayoutContainer';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import useDebounce from '../../Components/useDebounce/useDebounce';
import EditLocationTypeGroupModal from './EditLocationTypeGroupModal';
import DeleteLocationTypeGroupModal from './DeleteLocationTypeGroupModal';
import DeleteAllLocationTypeGroupModal from './DeleteAllLocationTypeGroupModal';
import ViewLocationTypeGroupModal from './ViewLocationTypeGroupModal';
import AddLocationTypeGroupModal from './AddLocationTypeGroupModal';
import FilterLocationTypeGroupModel from './FilterLocationTypeGroupModel';
import AddLocationTypeModal from './../LocationTypes/AddLocationTypeModal';
import { getLanguageBasedAlignmentTable } from '../../helpers/common';
import ListTab from '@/Components/ListTab';
import { useTranslation } from 'react-i18next';
let PageSize = 10;

function LocationTypeGroup() {
  const dispatch = useDispatch();
  const browserLocation = useLocation();
  const {t:translate} = useTranslation()

  const { allLocationGroup, successAddLocation } = useSelector(
    (state) => state.locationReducer
  );
  const { AuthData, userProfile } = useSelector((state) => state.authReducer);

  const { total = 0, page = 1 } = allLocationGroup;

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState('');
  const [searchString, setSearchString] = useState('');
  const [typeModalStatus, setTypeModalStatus] = useState(false);
  const debouncedSearch = useDebounce(searchString, 600);

  //Start Location Type Group
  useEffect(() => {
    dispatch(getLocationGroupsList(1, PageSize, queryString, debouncedSearch,active));
    setSelectedLocationTypeGroupList({});
    setSelectedLocationTypeGroupCount(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation, debouncedSearch,active]);

  useEffect(() => {
    setCurrentPage(page);
  }, [page]);

  const [selectAllLocationTypeGroup, setSelectAllLocationTypeGroup] =
    useState(false);
  const [selectedLocationTypeGroupList, setSelectedLocationTypeGroupList] =
    useState({});
  const [selectedLocationTypeGroupCount, setSelectedLocationTypeGroupCount] =
    useState(0);

  const [
    visibilityFilterLocationTypeGroup,
    setVisibilityFilterLocationTypeGroup
  ] = useState(false);
  const [selectedFilterCustomers, setSelectedFilterCustomers] = useState([]);
  const [selectedFilterLocations, setSelectedFilterLocations] = useState([]);
  const [selectedFilterCreatedBy, setSelectedFilterCreatedBy] = useState('');

  const [visibilityAddLocationTypeGroup, setVisibilityAddLocationTypeGroup] =
    useState(false);

  const [visibilityEditLocationTypeGroup, setVisibilityEditLocationTypeGroup] =
    useState(false);
  const [editLocationTypeGroupModelBase, setEditLocationTypeGroupModelBase] =
    useState('');
  const [locationTypeGroupDetailsForEdit, setLocationTypeGroupDetailsForEdit] =
    useState({});

  const [visibilityViewLocationTypeGroup, setVisibilityViewLocationTypeGroup] =
    useState(false);
  const [locationTypeGroupDetailsForView, setLocationTypeGroupDetailsForView] =
    useState({});

  const [
    visibilityDeleteLocationTypeGroup,
    setVisibilityDeleteLocationTypeGroup
  ] = useState(false);
  const [
    deleteLocationTypeGroupModelBase,
    setDeleteLocationTypeGroupModelBase
  ] = useState('');
  const [
    locationTypeGroupDetailsForDelete,
    setLocationTypeGroupDetailsForDelete
  ] = useState({});

  const [
    visibilityDeleteAllLocationTypeGroup,
    setVisibilityDeleteAllLocationTypeGroup
  ] = useState(false);

  const [visibilityAddLocationModel, setVisibilityAddLocationModel] =
    useState(false);
  const [AddLocationBtnType, setAddLocationBtnType] = useState('');

  const [visibilityAddLocationTypeModel, setVisibilityAddLocationTypeModel] =
    useState(false);
  const [addLocationTypeModelBase, setAddLocationTypeModelBase] =
    useState(false);
  const isExpired = !!(localStorage.getItem('is_expired') === 'true');
  const [active, setActive] = useState('all');

  useEffect(() => {
    const selectedLocation = {};
    allLocationGroup?.results?.map((data) => {
      if (data.disable_action === false) {
        selectedLocation[data.id] = selectAllLocationTypeGroup;
      }
    });
    setSelectedLocationTypeGroupCount(0);
    setSelectedLocationTypeGroupList(selectedLocation);
  }, [selectAllLocationTypeGroup]);

  useEffect(() => {
    console.log({ selectedLocationTypeGroupList });
    let count = 0;
    for (let key in selectedLocationTypeGroupList) {
      if (selectedLocationTypeGroupList[key]) {
        count++;
      }
    }
    setSelectedLocationTypeGroupCount(count);
  }, [selectedLocationTypeGroupList]);

  useEffect(() => {
    if (successAddLocation.status === 201) {
      toast.success('Location_Added_Sucessfully.');
      if (!(AddLocationBtnType === 'save&add')) {
        setVisibilityAddLocationModel(false);
      }
      // dispatch(setInitialVal());
      if (!CheckIsItAccessible('assignCustomer', 'customer')) {
        dispatch(getLocationTypesList());
      }
      CheckIsItAccessible('assignCustomer', 'customer') &&
        dispatch(getAllCustomerNamesList());
      dispatch(getLocationDetail(1, PageSize, '', ''));
    } else if (
      successAddLocation.status === 409 ||
      successAddLocation.status === 404 ||
      successAddLocation.status === 400 ||
      successAddLocation.status === 500
    ) {
      toast.error(successAddLocation.data.detail);
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocation]);

  const showDeleteAllLocationTypeGroupModel = () => {
    setVisibilityDeleteAllLocationTypeGroup(true);
  };

  const showViewLocationTypeGroupModel = (locationTypeGroupDetails) => {
    setLocationTypeGroupDetailsForView(locationTypeGroupDetails);
    setVisibilityViewLocationTypeGroup(true);
  };

  const showEditLocationTypeGroupModel = (locationTypeGroupDetails, base) => {
    if (base === 'VIEW') {
      setVisibilityViewLocationTypeGroup(false);
    }
    setEditLocationTypeGroupModelBase(base);
    setLocationTypeGroupDetailsForEdit(locationTypeGroupDetails);
    setVisibilityEditLocationTypeGroup(true);
  };

  const showDeleteLocationTypeGroupModel = (
    locationTypeGroupDetails,
    base = ''
  ) => {
    if (base === 'EDIT') {
      setVisibilityEditLocationTypeGroup(false);
    }
    if (base === 'VIEW') {
      setVisibilityViewLocationTypeGroup(false);
    }
    setDeleteLocationTypeGroupModelBase(base);
    setLocationTypeGroupDetailsForDelete(locationTypeGroupDetails);
    setVisibilityDeleteLocationTypeGroup(true);
  };

  const closeDeleteAllLocationTypeGroupModal = () => {
    setVisibilityDeleteAllLocationTypeGroup(false);
  };

  const closeViewLocationTypeGroupModal = () => {
    setVisibilityViewLocationTypeGroup(false);
    setLocationTypeGroupDetailsForView({});
  };

  const closeEditLocationTypeGroupModal = () => {
    if (editLocationTypeGroupModelBase === 'VIEW') {
      setVisibilityViewLocationTypeGroup(true);
    }
    setVisibilityEditLocationTypeGroup(false);
    setLocationTypeGroupDetailsForEdit({});
  };

  const closeDeleteLocationTypeGroupModal = () => {
    if (deleteLocationTypeGroupModelBase === 'EDIT') {
      setVisibilityEditLocationTypeGroup(true);
    }
    if (deleteLocationTypeGroupModelBase === 'VIEW') {
      setVisibilityViewLocationTypeGroup(true);
    }
    setDeleteLocationTypeGroupModelBase('');
    setLocationTypeGroupDetailsForDelete({});
    setVisibilityDeleteLocationTypeGroup(false);
  };

  const handleDeleteLocationTypeGroup = () => {
    dispatch(getLocationGroupsList(1, PageSize,'','',active));
    setSelectAllLocationTypeGroup(false);
    dispatch(setInitialVal());
    setDeleteLocationTypeGroupModelBase('');
    setLocationTypeGroupDetailsForDelete({});
    setVisibilityDeleteLocationTypeGroup(false);
    setSelectedLocationTypeGroupList({});
  };

  const handleDeleteAllLocationTypeGroup = () => {
    dispatch(getLocationGroupsList(1, PageSize,'','',active));
    setSelectAllLocationTypeGroup(false);
    setSelectedLocationTypeGroupCount(0);
    dispatch(setInitialVal());
    setVisibilityDeleteAllLocationTypeGroup(false);
    setSelectedLocationTypeGroupList({});
  };

  const applyFilter = () => {
    const customerIds = selectedFilterCustomers?.map((data) => data.id);
    const locationIds = selectedFilterLocations?.map((data) => data.id);

    let queryString = '';
    if (customerIds.length > 0) {
      queryString += '&customer=' + customerIds.join(',');
    }
    if (locationIds.length > 0) {
      queryString += '&location=' + locationIds.join(',');
    }
    if (selectedFilterCreatedBy !== '') {
      queryString += '&created_by=' + selectedFilterCreatedBy;
    }
    setQueryString(queryString);

    dispatch(getLocationGroupsList(1, PageSize, queryString, searchString,active));
    setVisibilityFilterLocationTypeGroup(false);
    setSelectedLocationTypeGroupList({});
  };

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  const hanldePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      dispatch(
        getLocationGroupsList(page, PageSize, queryString, searchString,active)
      );
      setSelectedLocationTypeGroupList({});
    }
  };

  function handleCreateNewLocationTypeShow(type) {
    setAddLocationTypeModelBase(type);
    if (type === 'ADD_LOCATION') {
      setVisibilityAddLocationModel(false);
    }
    setVisibilityAddLocationTypeModel(true);
  }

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
              {visibilityAddLocationTypeGroup && (
                <AddLocationTypeGroupModal
                  visibility={visibilityAddLocationTypeGroup}
                  onHide={() => setVisibilityAddLocationTypeGroup(false)}
                  onCancel={() => setVisibilityAddLocationTypeGroup(false)}
                  onSave={() => {
                    setVisibilityAddLocationTypeGroup(false);
                    // dispatch(setInitialVal());
                    setCurrentPage(1);
                    dispatch(getLocationGroupsList(1, PageSize,'','',active));
                    setSelectedLocationTypeGroupList({});
                  }}
                  onSaveAndAdd={() => {
                    // dispatch(setInitialVal());
                  }}
                />
              )}

              {visibilityEditLocationTypeGroup && (
                <EditLocationTypeGroupModal
                  visibility={visibilityEditLocationTypeGroup}
                  onHide={closeEditLocationTypeGroupModal}
                  onCancel={closeEditLocationTypeGroupModal}
                  onSave={() => {
                    dispatch(getLocationGroupsList(1, PageSize,'','',active));
                    // dispatch(setInitialVal());
                    closeEditLocationTypeGroupModal();
                    setSelectedLocationTypeGroupList({});
                  }}
                  onDelete={showDeleteLocationTypeGroupModel}
                  locationTypeGroupDetails={locationTypeGroupDetailsForEdit}
                />
              )}
              {visibilityViewLocationTypeGroup && (
                <ViewLocationTypeGroupModal
                  visibility={visibilityViewLocationTypeGroup}
                  onHide={closeViewLocationTypeGroupModal}
                  onCancel={closeViewLocationTypeGroupModal}
                  onDelete={showDeleteLocationTypeGroupModel}
                  onEdit={showEditLocationTypeGroupModel}
                  locationTypeGroupDetails={locationTypeGroupDetailsForView}
                />
              )}
              {visibilityAddLocationModel && (
                <AddLocation
                  visibility={visibilityAddLocationModel}
                  onHide={() => setVisibilityAddLocationModel(false)}
                  createNewType={() =>
                    handleCreateNewLocationTypeShow('ADD_LOCATION')
                  }
                  onCancel={() => setVisibilityAddLocationModel(false)}
                  setAddLocationBtnType={setAddLocationBtnType}
                />
              )}
              {visibilityAddLocationTypeModel && (
                <AddLocationTypeModal
                  visibility={visibilityAddLocationTypeModel}
                  onHide={() => {
                    if (addLocationTypeModelBase === 'ADD_LOCATION') {
                      setVisibilityAddLocationModel(true);
                    }
                    setVisibilityAddLocationTypeModel(false);
                    setAddLocationTypeModelBase('');
                  }}
                  onCancel={() => {
                    if (addLocationTypeModelBase === 'ADD_LOCATION') {
                      setVisibilityAddLocationModel(true);
                    }
                    setVisibilityAddLocationTypeModel(false);
                    setAddLocationTypeModelBase('');
                  }}
                  onSave={() => {
                    setVisibilityAddLocationTypeModel(false);
                    setAddLocationTypeModelBase('');
                  }}
                />
              )}
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
            <ListTab
                tabs={[
                  { title: "All Location Groups", value: "all" },
                  { title: "My Location Groups", value: "user" },
                  { title: "Shared Location Groups", value: "shared" },
                ]}
                active={active}
                setActive={setActive}
              />
              <div className="dashboard-table-box">
                {/* <div className="loader"></div> */}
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
                      // onKeyUp={(e) => setSearchFilter(e.target.value)}
                      />
                    </Form.Group>
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={() =>
                          setVisibilityFilterLocationTypeGroup(
                            !visibilityFilterLocationTypeGroup
                          )
                        }
                      >
                        <HiFilter /> {translate('Filter')}
                      </Button>
                      {visibilityFilterLocationTypeGroup && (
                        <FilterLocationTypeGroupModel
                          visibility={visibilityFilterLocationTypeGroup}
                          selectedCustomers={selectedFilterCustomers}
                          selectedLocations={selectedFilterLocations}
                          selectedCreatedBy={selectedFilterCreatedBy}
                          onSelectCustomers={setSelectedFilterCustomers}
                          onSelectLocations={setSelectedFilterLocations}
                          onSelectCreatedBy={setSelectedFilterCreatedBy}
                          onCancel={() =>
                            setVisibilityFilterLocationTypeGroup(false)
                          }
                          onApply={applyFilter}
                        />
                      )}
                    </div>
                  </div>
                  <div className="table-top-right">
                    {selectedLocationTypeGroupCount ? (
                      <div className="delete-items">
                        <button>
                          <span>{selectedLocationTypeGroupCount}</span>{' '}
                          {translate('Selected')}
                        </button>
                        {CheckIsItAccessible('delete', 'locationgroup') && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={showDeleteAllLocationTypeGroupModel}
                          >
                            {translate('delete_selected')}
                          </Button>
                        )}
                      </div>
                    ) : (
                      <>
                        {!isExpired &&
                          CheckIsItAccessible('add', 'locationtype') && (
                            <CustomizedButton
                              variant=""
                              onClick={() => {
                                setVisibilityAddLocationTypeModel(true);
                              }}
                              icon={addIconColor}
                              name={translate('Add_Location_Type')}
                            />
                          )}
                        {!isExpired &&
                          CheckIsItAccessible('add', 'location') && (
                            <CustomizedButton
                              variant=""
                              onClick={() => {
                                setVisibilityAddLocationModel(true);
                                CheckIsItAccessible(
                                  'assignCustomer',
                                  'customer'
                                ) && dispatch(getAllCustomerNamesList());
                              }}
                              icon={addIconColor}
                              name={translate('Add_Location')}
                            />
                          )}
                        {!isExpired &&
                          CheckIsItAccessible('add', 'locationgroup') && (
                            <CustomizedButton
                              variant=""
                              className="btn btn-fill"
                              onClick={() =>
                                setVisibilityAddLocationTypeGroup(true)
                              }
                              icon={addIconColor}
                              name={translate('Add_Location_Group')}
                            />
                          )}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table location-type">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {' '}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => {
                              setSelectAllLocationTypeGroup(e.target.checked);
                            }}
                          />
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>{translate('location_Type_Group_Name')}</th>
                        <th style={getLanguageBasedAlignmentTable()}>{translate('DESCRIPTION')}</th>
                        <th style={getLanguageBasedAlignmentTable()}>{translate('grouped_LOCATION_TYPES')}</th>
                        <th style={getLanguageBasedAlignmentTable()}>{translate('CREATED_BY')}</th>
                        <th style={getLanguageBasedAlignmentTable()}>{translate('CREATED_AT')}</th>
                        <th style={getLanguageBasedAlignmentTable()}>{translate('Actions')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allLocationGroup?.results?.length > 0 ? (
                        allLocationGroup?.results?.map((data, index) => {
                          return (
                            <tr key={index}>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data.disable_action === false && (
                                  <Form.Check
                                    className="table-check-box"
                                    aria-label="option 1"
                                    onChange={(e) => {
                                      setSelectedLocationTypeGroupList({
                                        ...selectedLocationTypeGroupList,
                                        [data.id]: e.target.checked
                                      });
                                      if (e.target.checked) {
                                        setSelectedLocationTypeGroupCount(
                                          selectedLocationTypeGroupCount + 1
                                        );
                                      } else {
                                        setSelectedLocationTypeGroupCount(
                                          selectedLocationTypeGroupCount - 1
                                        );
                                      }
                                    }}
                                    checked={
                                      selectedLocationTypeGroupList[data.id]
                                    }
                                  />
                                )}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>{data.name}</td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <p className="description-data">
                                  {data.description}
                                </p>
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data.location.length > 0 ? (
                                  <span className="table-badge">
                                    {data?.location?.map(
                                      (locationdata, index) => (
                                        <span key={index}>
                                          {locationdata.name}
                                          <br />
                                        </span>
                                      )
                                    )}
                                  </span>
                                ) : (
                                  ''
                                )}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>{data?.created_by?.username}</td>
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
                                      'locationgroup'
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() =>
                                            showViewLocationTypeGroupModel(data)
                                          }
                                        >
                                          {translate('View')}
                                        </Dropdown.Item>
                                      )}
                                    {CheckIsItAccessible(
                                      'change',
                                      'locationgroup'
                                    ) && (
                                        <Dropdown.Item
                                          onClick={() =>
                                            showEditLocationTypeGroupModel(data)
                                          }
                                        >
                                          {translate('Edit')}
                                        </Dropdown.Item>
                                      )}
                                    {(roles.indexOf(AuthData?.role) !== -1 &&
                                      CheckIsItAccessible(
                                        'delete',
                                        'location'
                                      )) ||
                                      (AuthData?.role === 'customer' &&
                                        AuthData?.user_id ===
                                        data?.created_by?.id &&
                                        CheckIsItAccessible(
                                          'delete',
                                          'location'
                                        )) ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          showDeleteLocationTypeGroupModel(data)
                                        }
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
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan="7">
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
                        onPageChange={(page) => hanldePageChange(page)}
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
                    {translate('Created_by')}{' '}
                    <button>{translate('Projaix')}</button>{' '}
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>{translate('About')}</Nav.Link>
                  <Nav.Link>{translate('Support')}</Nav.Link>
                  <Nav.Link>{translate('Purchase')}</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
      </div>
      <div className="table-models">
        {visibilityDeleteLocationTypeGroup && (
          <DeleteLocationTypeGroupModal
            locationTypeGroupDetails={locationTypeGroupDetailsForDelete}
            visibility={visibilityDeleteLocationTypeGroup}
            onHide={closeDeleteLocationTypeGroupModal}
            onDelete={handleDeleteLocationTypeGroup}
            onCancel={closeDeleteLocationTypeGroupModal}
          />
        )}
        {visibilityDeleteAllLocationTypeGroup && (
          <DeleteAllLocationTypeGroupModal
            selectedLocationTypeGroup={selectedLocationTypeGroupList}
            visibility={visibilityDeleteAllLocationTypeGroup}
            onHide={closeDeleteAllLocationTypeGroupModal}
            onDelete={handleDeleteAllLocationTypeGroup}
            onCancel={closeDeleteAllLocationTypeGroupModal}
          />
        )}
      </div>
    </LayoutContainer>
  );
}

export default LocationTypeGroup;
