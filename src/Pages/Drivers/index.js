import React, { useEffect, useState, useMemo } from 'react'
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Modal,
  Table,
  Dropdown
} from 'react-bootstrap'
import { toast, ToastContainer } from 'react-toastify'
import { BiSearch } from 'react-icons/bi'
import { HiFilter } from 'react-icons/hi'
import { MdOutlineAdd } from 'react-icons/md'
import Header from '../../Components/Header'
import addLocation from '../../assets/images/add_location.svg'
import CustomPagination from '../../CustomPagination'
import { CheckIsItAccessible, containsForbiddenSymbols } from '../../Helper.js'
import moment from 'moment'
import {
  deleteSelectedUsers,
  deleteSingleUser,
  getAllCustomers,
  getAllCustomerTypes
} from '../../Redux/Action/userAction.js'
import '../../Css/Drivers.css'
import { useDispatch, useSelector } from 'react-redux'
import {
  saveDriver,
  getDrivers,
  // setInitialVal,
  getSingleDriver,
  deleteSingleDriver,
  updateSingleDriver,
  deleteMultipleDriver,
  getAllCreatedByOfDriver,
  getAllDriverByCustomer,
  setInitialVal,
  getDeletedSingleDriver,
  getDeletedSelectedDriver,
  inviteDriver,
  handleDownloadCsv
} from '../../Redux/Action/driverAction'
import {
  getAllVehicleByCustomer,
  getAllVehicleLimited,
  getAllVehicles,
  setDriverPassword
} from '../../Redux/Action/fleetAction.js'
import { useLocation } from 'react-router-dom'
import LayoutContainer from '../../Containers/LayoutContainer'
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect'
import useDebounce from '../../Components/useDebounce/useDebounce'
import {
  dateConversion,
  getLanguageBasedAlignmentTable,
} from '../../helpers/common'
import { CSVModule } from '../../Components/CSV/CSVModule.js'
import csvUpload from '../../assets/images/csv-upload.svg'
import { CustomizedButton } from '../../Components'
import validator from 'validator'
import { Switch } from '@mui/material'
import { AddDriver } from './AddDriver'
import { CurrencyInput } from '../../Components/Currency'
import { INVITE_DRIVER, SET_DRIVER_PASSWORD } from '../../Redux/Action/types'
import ListTab from '@/Components/ListTab'
import { useTranslation } from 'react-i18next'
let PageSize = 10

function Drivers (props) {
  const {t:translate} = useTranslation()

  const isExpired = !!(localStorage.getItem('is_expired') === 'true')
  const dispatch = useDispatch()
  const browserLocation = useLocation()
  const { allCustomer } = useSelector(state => state.userReducer)
  const { AuthData, userProfile } = useSelector(state => state.authReducer)

  const [viewAction, setviewAction] = useState(false)
  const [editAction, seteditAction] = useState(false)
  const [showFilterModal, setshowFilterModal] = useState(false)
  const [CustomersOptions, setCustomersOptions] = useState([])
  const [Customers, setCustomers] = useState([])
  const [primaryInvited, setPrimaryInvited] = useState('')
  // const [EditCustomers, setEditCustomers] = useState([]);
  const handleFilterModalClose = () => setshowFilterModal(false)

  const [showFilterModal1, setShowFilterModal1] = useState(false)
  const [CreatedByFilter, setCreatedByFilter] = useState('')

  const [addDriverShow, addDriverSetShow] = useState(false)

  const addDriverHandleClose = () => addDriverSetShow(false)
  const addDriverHandleShow = () => addDriverSetShow(true)
  const [CurrentPageLocationTypes, setCurrentPageLocationTypes] = useState(1)
  // const [showDeleteModal, deleteModaSetShow] = useState(false);

  // const deleteModalHandleClose = () => deleteModaSetShow(false);
  // const deleteModalhandleShow = () => deleteModaSetShow(true);
  const [CheckboxList, setCheckboxList] = useState([])
  const [buttonVisible, setbuttonVisible] = useState(false)
  const [CheckboxListCount, setCheckboxListCount] = useState(0)
  const [EditDriverModalShow, setEditDriverModalShow] = useState(false)
  const [ViewDriverModalShow, setViewDriverModalShow] = useState(false)
  const [DeleteDriverModalShow, setDeleteDriverModalShow] = useState(false)
  const [passwordChangeModalShow, setPasswordChangeModalShow] = useState(false)
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false)
  const [SelectedLocationGroup, setSelectedLocationGroup] = useState([])
  const handleMultipleDeleteModalClose = () => setShowMultipleDeleteModal(false)
  const [DriverID, setDriverID] = useState('')
  const { InviteDriver } = useSelector(state => state.driverReducer)
  const { DriverPassword } = useSelector(state => state.fleetReducer)

  const [buttonType, setbuttonType] = useState('')
  const [DriverVehicle, setDriverVehicle] = useState([])
  const [VehicleData, setVehicleData] = useState([])
  const [EditDriverCustomer, setEditDriverCustomer] = useState([])
  // const [DriverCustomer, setDriverCustomer] = useState([]);
  const [CreatedByVal, setCreatedByVal] = useState('')

  // const [CustomersOptions, setCustomersOptions] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([])
  const [FilterVehicles, setFilterVehicles] = useState([])
  const [FilterVehicleStatus, setFilterVehicleStatus] = useState('')
  const [VehicleCreatedByFilter, setVehicleCreatedByFilter] = useState([])

  const [currentPage, setCurrentPage] = useState(1)
  const [queryString, setQueryString] = useState('')
  const [searchString, setSearchString] = useState('')
  const [paginationMode, setPaginationMode] = useState('')
  const [password, setPassword] = useState('')
  const [cnfpassword, setCnfPassword] = useState('')
  const [error, setError] = useState('')
  const debouncedSearch = useDebounce(searchString, 600)
  const [uploadCsvVisible, setUploadCsvVisible] = useState(false)
  const [exporting, setExporting] = useState(false);
  const [active, setActive] = useState('all');


  const { Vehicles } = useSelector(state => state.fleetReducer)
  const {
    allDrivers,
    singleDriver,
    deletedDriver,
    updatedDriver,
    SuccessDeleteDriver,
    addNewDriverError,
    currentAction,
    createdByOfDriverList
  } = useSelector(state => state.driverReducer)
  const { total = 0, page = 1 } = allDrivers

  useEffect(() => {
    Vehicles?.length === 0 && dispatch(getAllVehicleLimited())
    CheckIsItAccessible('assignCustomer', 'customer') &&
      dispatch(getAllCustomers())
  }, [])

  useEffect(() => {
    if (InviteDriver?.status === 200) {
      toast.success(InviteDriver?.data?.details)
      dispatch({ type: INVITE_DRIVER, payload: {} })
      setPasswordChangeModalShow(false)
    }
  }, [InviteDriver])

  useEffect(() => {
    dispatch(getDrivers(1, PageSize, '', debouncedSearch,active))
    setPaginationMode('search')
    // dispatch(getAllCustomers());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, browserLocation,active])

  const hanldePageChange = page => {
    if (page !== currentPage) {
      setCurrentPage(page)
      if (paginationMode === 'search') {
        dispatch(getDrivers(page, PageSize, '', searchString,active))
        return
      }
      if (paginationMode === 'filter') {
        dispatch(getDrivers(page, PageSize, queryString, '',active))
        return
      }
      dispatch(getDrivers(page, PageSize,null,null,active))
    }
  }

  const handleUpdatePasswordSubmit = e => {
    e.preventDefault()
    if (password === '' || !password) {
      toast.error('Please enter a password.')
      return
    }
    if (cnfpassword === '' || !cnfpassword) {
      toast.error('Please enter a confirm password.')
      return
    }
    if (
      !(
        password.match(/([a-z].*[A-Z])|([A-Z].*[a-z])/) &&
        password.match(/([0-9])/) &&
        password.match(/([!,%,&,@,#,$,^,*,?,_,~])/)
      )
    ) {
      setError(
        'Use 8 or more characters with a mix of letters, numbers & symbols.'
      )
      toast.error('Please enter a strong password.')
      return
    }
    if (password !== cnfpassword) {
      setError('')
      toast.error('The password and its confirm are not the same.')
      return
    }
    let setPasswordPayload = {
      user_email: singleDriver?.email,
      password: password,
      confirm_password: cnfpassword
    }
    dispatch(setDriverPassword(setPasswordPayload))
  }

  useEffect(() => {
    if (Object.keys(DriverPassword).length > 0) {
      toast.success('Password updated successfully!!')
      setPasswordChangeModalShow(false)
      dispatch({ type: SET_DRIVER_PASSWORD, payload: {} })
    }
  }, [DriverPassword])

  // start update driver
  const editDriver = (id, DriverData) => {
    const phoneValidation = new RegExp(/^[0-9]{10}$/)
    if (DriverData.first_name === '') {
      toast.error('Please Enter First Name!')
      return
    }
    if (DriverData.last_name === '') {
      toast.error('Please Enter Last Name!')
      return
    }
    if (DriverData.email === '') {
      toast.error('Please Enter Email!')
      return
    }
    if (DriverData.email && !validator.isEmail(DriverData.email)) {
      toast.error('Please Enter Valid Email!')
      return
    }
    if (DriverData.phone === '') {
      toast.error('Please Enter Phone!')
      return
    }

    if (DriverData.phone && !phoneValidation.test(DriverData.phone)) {
      toast.error('Please Enter valid Phone!')
      return
    }

    if (DriverData.hourly_cost && !DriverData.currency) {
      toast.error('Please select currency!')
      return
    }
    if (!DriverVehicle) {
      toast.error('Please select vehicle!')
      return
    }
    let tempVehicle = []
    DriverVehicle && DriverVehicle?.map(data => tempVehicle.push(data.id))
    DriverData.vehicles = tempVehicle

    let tempCusomer = null
    if (!CheckIsItAccessible('assignCustomer', 'customer')) {
      singleDriver?.customer
        ? (tempCusomer = singleDriver?.customer?.id)
        : (tempCusomer = null)
    } else {
      EditDriverCustomer?.map(data => tempCusomer.push(data.id))
    }
    if (tempCusomer) {
      DriverData['customer'] = tempCusomer
    }
    // if (tempCusomer.length) {
    //   DriverData.customer = tempCusomer;
    // }
    setEditDriverModalShow(false)
    setViewDriverModalShow(false)
    dispatch(updateSingleDriver(id, DriverData))
  }

  useEffect(() => {
    if (updatedDriver === 200) {
      toast.success('Driver Updated Successfully')
      setEditDriverModalShow(false)
      setDeleteDriverModalShow(false)
      setViewDriverModalShow(false)
      setDriverID('')
      dispatch(setInitialVal())
      dispatch(getDrivers(page, PageSize, '',null,active))
      setDriverData({
        email: '',
        first_name: '',
        last_name: '',
        phone: '',
        work_status: 'Off Work',
        vehicle: []
      })
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updatedDriver])
  // end update driver

  //delete driver
  const deleteDriver = id => {
    dispatch(deleteSingleDriver(id))
    dispatch(deleteSingleUser(id))
  }

  useEffect(() => {
    if (deletedDriver === 204) {
      toast.success('Driver Deleted Successfully')
      dispatch(getDrivers(page, PageSize, '',null,active))
      setEditDriverModalShow(false)
      setDeleteDriverModalShow(false)
      setViewDriverModalShow(false)
      setEditDriverModalShow(false)
      setDriverID('')
      // dispatch(setInitialVal());
      setDriverData({
        email: '',
        first_name: '',
        last_name: '',
        phone: '',
        work_status: 'Off Work',
        vehicle: []
      })
      dispatch(getDeletedSingleDriver({}))
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deletedDriver])

  // delete driver

  const EditViewGroup = (type, driver_id) => {
    seteditAction(false)
    setviewAction(false)
    setEditDriverModalShow(false)
    setViewDriverModalShow(false)
    setDeleteDriverModalShow(false)

    if (type === 'edit') {
      setEditDriverModalShow(true)
      seteditAction(true)
    }
    if (type === 'view') {
      setViewDriverModalShow(true)
      setviewAction(true)
    }
    if (type === 'delete') {
      setDeleteDriverModalShow(true)
    }

    setDriverID(driver_id)
    dispatch(getSingleDriver(driver_id))
    CheckIsItAccessible('assignCustomer', 'customer') &&
      dispatch(getAllCustomers())
  }

  useEffect(() => {
    Vehicles.length > 0 && setVehicleData(Vehicles)
  }, [Vehicles])

  useEffect(() => {
    if (singleDriver) {
      DriverData.first_name = singleDriver.first_name
      DriverData.last_name = singleDriver.last_name
      DriverData.email = singleDriver.email
      DriverData.phone = singleDriver.phone
      DriverData.login_type = singleDriver.login_type
      DriverData.work_status = singleDriver.work_status
      var createdByVal =
        singleDriver?.created_by?.username +
        ' ' +
        moment(singleDriver?.createdAt).format('DD-MM-YYYY')
      setCreatedByVal(createdByVal)
      let temp = []
      singleDriver?.vehicles &&
        singleDriver?.vehicles.forEach(vehicledata => {
          Vehicles?.forEach(data => {
            if (data.id === vehicledata.id) {
              temp.push(data)
            }
          })
        })
      DriverData.vehicles = temp
      setDriverVehicle(temp)

      DriverData.customer = singleDriver?.customer
        ? [
            {
              id: singleDriver?.customer?.id,
              name: singleDriver?.customer?.customer_name
            }
          ]
        : []
      DriverData.currency = singleDriver?.currency
      DriverData.hourly_cost = singleDriver?.hourly_cost
      DriverData.created_by = singleDriver?.created_by
      setEditDriverCustomer(
        singleDriver?.customer
          ? [
              {
                id: singleDriver?.customer?.id,
                name: singleDriver?.customer?.customer_name
              }
            ]
          : []
      )
      setDriverData({ ...DriverData })
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleDriver])

  // const handleRemoveGroupedLocation = (id) => {
  //   setDriverVehicle((locationTypeGroupLocation) =>
  //     locationTypeGroupLocation.filter((locationGroupLoc) => {
  //       return locationGroupLoc.id !== id;
  //     })
  //   );
  // };

  //Input Form Fields
  const [DriverData, setDriverData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    phone: '',
    work_status: 'Off Work',
    vehicle: [],
    customer: [],
    currency: '',
    hourly_cost: '',
    login_type:0
  })

  // const createDriver = (ButtonType) => {
  //   let requiredCheck = false;
  //   const phoneValidation = new RegExp(/^[0-9]{10}$/);
  //   if (DriverData.first_name === "" || !DriverData.first_name) {
  //     toast.error("Please Enter First Name!");
  //     return;
  //   }
  //   if (DriverData.last_name === "" || !DriverData.last_name) {
  //     toast.error("Please Enter Last Name!");
  //     return;
  //   }
  //   if (DriverData.email === "" || !DriverData.email) {
  //     toast.error("Please Enter Email!");
  //     return;
  //   }
  //   if (DriverData.email && !validator.isEmail(DriverData.email)) {
  //     toast.error("Please Enter Valid Email!");
  //     return;
  //   }
  //   if (DriverData.phone === "" || !DriverData.phone) {
  //     toast.error("Please Enter Phone!");
  //     return;
  //   }
  //   if (DriverData.phone && !phoneValidation.test(DriverData.phone)) {
  //     toast.error("Please Enter valid Phone!");
  //     return;
  //   }
  //   if (DriverData.work_status === "" || !DriverData.work_status) {
  //     toast.error("Please Select Work Status!");
  //     requiredCheck = true;
  //   }
  //   if (requiredCheck) {
  //     return false;
  //   }
  //   setbuttonType(ButtonType);
  //   let tempVehicle = [];
  //   DriverVehicle && DriverVehicle?.map((data) => tempVehicle.push(data.id));

  //   DriverData.vehicle = tempVehicle;

  //   let tempCustomers = [];
  //   Customers && Customers?.map((data) => tempCustomers.push(data.id));
  //   DriverData.customer = tempCustomers;
  //   // if (AssignVehicle === []) {
  //   //   toast.error("Please Select Assign Vehicle!");
  //   //   requiredCheck = true;
  //   // }
  //   // if (GroupVehicle === []) {work_status: "Off Work",
  //   //   toast.error("Please Select Group Vehicle!");
  //   //   requiredCheck = true;
  //   // }
  //   dispatch(saveDriver(DriverData));
  //   setCurrentPage(1);
  //   // addDriverHandleClose()
  // };

  // useEffect(() => {
  //   if (currentAction === "ADD_DRIVER_SUCCESS") {
  //     toast.success("Driver Added Sucessfully.");
  //     if (buttonType === "saveandadd") {
  //       setDriverVehicle([]);
  //       setDriverData({
  //         email: "",
  //         first_name: "",
  //         last_name: "",
  //         phone: "",
  //         work_status: "Off Work",
  //         vehicle: [],
  //         customer: [],
  //       });
  //     } else {
  //       addDriverHandleClose();
  //     }
  //     dispatch(getDrivers(page, PageSize, ""));
  //     // dispatch(setInitialVal());
  //   }
  //   if (currentAction === "ADD_DRIVER_ERROR") {
  //     if (addNewDriverError?.data?.hasOwnProperty("detail")) {
  //       toast.error(addNewDriverError.data.detail);
  //     } else if (Object.keys(addNewDriverError?.data).length > 0) {
  //       Object.values(addNewDriverError?.data).forEach((item) => {
  //         if (Array.isArray(item)) toast.error(item.at(0));
  //       });
  //     }
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [currentAction]);

  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0
      let selectedLocation = []
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedLocation.push(key)
          checkeduserList++
        }
      })
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList)
        setSelectedLocationGroup(selectedLocation)
        setbuttonVisible(true)
      } else {
        setbuttonVisible(false)
      }
    } else {
      setbuttonVisible(false)
    }
  }, [CheckboxList])

  // const handleRemoveGroupedVehicle = (id) => {
  //   setDriverVehicle((locationTypeGroupLocation) =>
  //     locationTypeGroupLocation.filter((locationGroupLoc) => {
  //       return locationGroupLoc.id !== id;
  //     })
  //   );
  // };
  // End Add Driver function

  /* start checkbox */
  const handleAllChange = e => {
    let newDatas = []
    allDrivers?.results?.forEach(data => {
      if (data.disable_action === false) {
        if (CheckboxList.length > 0) {
          newDatas = CheckboxList?.forEach(Checkbox => {
            return { ...Checkbox, [data.id]: e.target.checked }
          })
        } else {
          newDatas = { ...newDatas, [data.id]: e.target.checked }
        }
      }
    })
    setCheckboxList(newDatas)
  }

  const handleSingleChecked = (e, id) => {
       setCheckboxList({ ...CheckboxList, [id]: e.target.checked })

   }

  const clearAllCheckbox = () => {
    setCheckboxList([])
    setbuttonVisible(false)
  }

  /* end checkbox */

  // useEffect(() => { setCurrentPage(page) }, [allDrivers])

  const handleMultipleDriverDelete = () => {
    const Ids = SelectedLocationGroup.join(',')
    dispatch(deleteMultipleDriver(Ids))
    dispatch(deleteSelectedUsers(Ids))
  }

  useEffect(() => {
    if (SuccessDeleteDriver === 204) {
      dispatch(getDrivers(page, PageSize, '',null,active))
      setShowMultipleDeleteModal(false)
      // dispatch(setInitialVal());
      clearAllCheckbox()
      toast.success('Drivers Deleted Successfully')
      dispatch(getDeletedSelectedDriver({}))
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteDriver])

  useEffect(() => {
    let temp = []
    allCustomer?.results?.forEach(data => {
      temp.push({
        id: data.id,
        name: data.customer_name
      })
    })
    setCustomersOptions(temp)
  }, [allCustomer])

  const applyFilter = () => {
    setPaginationMode('filter')
    let tempCustomers = []
    CustomersFilter && CustomersFilter?.map(data => tempCustomers.push(data.id))
    let tempCities = []
    FilterVehicles && FilterVehicles?.map(data => tempCities.push(data.id))
    let queryString = ''
    if (FilterVehicleStatus !== '') {
      queryString += '&work_status=' + FilterVehicleStatus
    }
    if (tempCities.length > 0) {
      queryString += '&vehicle=' + tempCities.join(',')
    }
    if (CreatedByFilter !== '') {
      queryString += '&created_by=' + CreatedByFilter
    }
    if (tempCustomers.length > 0) {
      queryString += '&customer=' + tempCustomers.join(',')
    }
    setQueryString(queryString)
    dispatch(getDrivers(1, PageSize, queryString,null,active))
    setShowFilterModal1(false)
  }

  const handleShowFilter = () => {
    if (!showFilterModal1) {
      setShowFilterModal1(true)
      CheckIsItAccessible('assignCustomer', 'customer') &&
        dispatch(getAllCustomers())
      Vehicles?.length === 0 && dispatch(getAllVehicleLimited())
      dispatch(getAllCreatedByOfDriver())
    } else setShowFilterModal1(false)
  }

  useEffect(() => {
    if (Customers && Customers.length) {
      const customerIds = Customers.map(customer => customer.id)
      dispatch(getAllVehicleByCustomer(customerIds))
    }
  }, [Customers])

  useEffect(() => {
    if (EditDriverCustomer && EditDriverCustomer.length) {
      const customerIds = EditDriverCustomer.map(customer => customer.id)
      dispatch(getAllVehicleByCustomer(customerIds))
    }
  }, [EditDriverCustomer])
  const label = {
    inputProps: { 'aria-label': 'Size switch demo', color: '#7239EA' }
  }

  const handlePassowrdChange = event => {
    let password = event.target.value
    setPassword(password)
  }

  const primaryChoice = {
    0: 'Email',
    1: 'Phone'
  }

  return (
    <LayoutContainer>
      <div className='dashboard-view'>
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header userPageStatus={props.getChangePage} />
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
            <ListTab
                tabs={[
                  { title: "All Drivers", value: "all" },
                  { title: "My Drivers", value: "user" },
                  { title: "Shared Drivers", value: "shared" },
                ]}
                active={active}
                setActive={setActive}
              />
              <div className='dashboard-table-box'>
                <div className='table-top'>
                  <div className='table-top-left'>
                    <Form.Group
                      className='search-box'
                      controlId='formBasicEmail'
                    >
                      <BiSearch />
                      <Form.Control
                        type='search'
                        value={searchString}
                        placeholder={translate('Search_Drivers')}
                        onChange={e =>
                          setSearchString(e.target.value.toLowerCase())
                        }
                      />
                    </Form.Group>
                    {/* <Button
                      variant=""
                      className="btn btn-filter"
                      onClick={() => setshowFilterModal(true)}
                    >
                      <HiFilter /> Filter
                    </Button> */}

                    <div className='filter-box'>
                      <Button
                        variant=''
                        className='btn btn-filter'
                        onClick={handleShowFilter}
                      >
                        <HiFilter /> {translate('Filter')}
                      </Button>
                      {showFilterModal1 === true ? (
                        <div className='filter-model filter-model-detail'>
                          <div
                            className='filter-header'
                            style={getLanguageBasedAlignmentTable()}
                          >
                            <h3>{translate('Filter_Options')}</h3>
                          </div>
                          <div className='filter-body filterScroll'>
                            <Row>
                              {CheckIsItAccessible(
                                'assignCustomer',
                                'customer'
                              ) && (
                                <Col
                                  lg={12}
                                  style={getLanguageBasedAlignmentTable()}
                                >
                                  <Form.Label>
                                    {translate('Customer(s)')}
                                  </Form.Label>
                                  <CustomMultiSelect
                                    options={CustomersOptions}
                                    displayValue='name'
                                    selectedValues={CustomersFilter}
                                    onSelect={data => setCustomersFilter(data)}
                                    onRemove={data => setCustomersFilter(data)}
                                  />
                                </Col>
                              )}
                              <Col
                                lg={12}
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate('Vehicle')}</Form.Label>
                                <CustomMultiSelect
                                  options={VehicleData}
                                  displayValue='vehicle_name'
                                  selectedValues={FilterVehicles}
                                  onSelect={data => setFilterVehicles(data)}
                                  onRemove={data => setFilterVehicles(data)}
                                />
                              </Col>
                              <Col
                                lg={12}
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate('Status')}</Form.Label>
                                <Form.Select
                                  onChange={e =>
                                    setFilterVehicleStatus(e.target.value)
                                  }
                                  defaultValue={FilterVehicleStatus}
                                  value={FilterVehicleStatus}
                                >
                                  <option value=''>
                                    {translate('Select_status')}
                                  </option>
                                  <option value='On Duty'>
                                    {translate('On_Duty')}
                                  </option>
                                  <option value='Off Work'>
                                    {translate('Off_Work')}
                                  </option>
                                </Form.Select>
                              </Col>
                              <Col
                                lg={12}
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>
                                  {translate('Created_By')}
                                </Form.Label>
                                <Form.Select
                                  aria-label='Default select example'
                                  defaultValue={CreatedByFilter}
                                  onChange={e =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value=''>
                                    {translate('Select_Created_By')}
                                  </option>
                                  {createdByOfDriverList?.map(data => (
                                    <option value={data?.id}>
                                      {data?.created_by}
                                    </option>
                                  ))}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className='filter-footer modal-footer'>
                            <div
                              className='model-footer-left'
                              style={
                                localStorage.getItem('language') === 'he'
                                  ? { gap: '10px' }
                                  : {
                                      width: '100%',
                                      justifyContent: 'end',
                                      gap: '10px'
                                    }
                              }
                            >
                              <button
                                type='button'
                                className='btn-null btn'
                                onClick={() => setShowFilterModal1(false)}
                              >
                                {translate('Cancel')}
                              </button>
                              <button
                                type='button'
                                className='btn-fill btn'
                                onClick={() => applyFilter()}
                              >
                                {translate('Set Filters')}
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                    {props?.isFromUser && (
                      <>
                        {localStorage.getItem('language') === 'he' ? (
                          <>
                            {translate('Users List')}

                            <Switch
                              {...label}
                              onChange={() => props.setChange()}
                            />
                            {translate('Drivers')}
                          </>
                        ) : (
                          <>
                            {translate('Drivers')}
                            <Switch
                              {...label}
                              onChange={() => props.setChange()}
                            />
                            {translate('Users List')}
                          </>
                        )}
                      </>
                    )}
                    <Modal
                      show={showFilterModal}
                      className='new-wastemgmt-model filter'
                      onHide={handleFilterModalClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>{translate('Filter_Options')}</Modal.Title>
                      </Modal.Header>
                      <Modal.Body
                        dir={
                          localStorage.getItem('language') === 'he'
                            ? 'rtl'
                            : 'ltr'
                        }
                      >
                        <Form>
                          <Row>
                            <Col
                              lg={12}
                              style={getLanguageBasedAlignmentTable()}
                            >
                              <Form.Group className=' ' controlId=''>
                                <Form.Label>
                                  {translate('Location_Type')}
                                </Form.Label>
                                <Form.Select aria-label='Default select example'>
                                  <option>{translate('Select_Type')}</option>
                                  <option value='1'>{translate('One')}</option>
                                  <option value='2'>{translate('Two')}</option>
                                  <option value='3'>
                                    {translate('Three')}
                                  </option>
                                </Form.Select>
                              </Form.Group>
                            </Col>

                            <Col
                              lg={12}
                              style={getLanguageBasedAlignmentTable()}
                              className='my-3'
                            >
                              <Form.Label>{translate('Created_By')}</Form.Label>
                              <Form.Select>
                                <option>{translate('Select')}</option>
                                <option>1</option>
                              </Form.Select>
                            </Col>
                          </Row>
                        </Form>
                      </Modal.Body>
                      <Modal.Footer
                        dir={
                          localStorage.getItem('language') === 'he'
                            ? 'rtl'
                            : 'ltr'
                        }
                      >
                        <div className='model-footer-right'>
                          <Button
                            className='btn-null'
                            variant=''
                            onClick={() => handleFilterModalClose}
                          >
                            {translate('Reset')}
                          </Button>
                          <Button
                            className='btn-fill'
                            variant=''
                            onClick={() => {}}
                          >
                            {translate('Apply')}
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>
                  </div>
                  <div
                    className='table-top-right'
                    style={{
                      flexDirection:
                        localStorage.getItem('language') === 'he'
                          ? 'row-reverse'
                          : 'row'
                    }}
                  >
                    {buttonVisible  ? (
                      <div className='delete-items'>
                        <button>
                          <span>{CheckboxListCount}</span>
                          {translate('Selected')}
                        </button>
                        <Button
                          className='btn-delete'
                          variant=''
                          onClick={() => setShowMultipleDeleteModal(true)}
                        >
                          {translate('Delete_Selected')}
                        </Button>
                      </div>
                    ) : (
                      <>
                      
                        {!isExpired && (
                          <CustomizedButton
                            variant=''
                            className='btn btn-opacity'
                            onClick={() => {
                              setUploadCsvVisible(true)
                            }}
                            icon={csvUpload}
                            name={translate('Import_from_CSV')}
                          />
                        )}
                        {!isExpired && CheckIsItAccessible('add', 'driver') && (
                          <Button
                            variant=''
                            className='btn btn-fill'
                            onClick={() => {
                              addDriverHandleShow()
                              setDriverData({
                                email: '',
                                first_name: '',
                                last_name: '',
                                phone: '',
                                work_status: 'Off Work',
                                vehicle: []
                              })
                            }}
                          >
                            <MdOutlineAdd /> {translate('Add Driver')}
                          </Button>
                        )}
                      </>
                    )}
                    {addDriverShow && (
                      <AddDriver setShowPopup={addDriverSetShow} />
                    )}
                    {/* <Modal
                      className="new-wastemgmt-model"
                      show={addDriverShow}
                      onHide={addDriverHandleClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>{translate("Add_New_Driver")}</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  {translate("First_Name")}
                                </Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder={translate("First_Name_Here")}
                                  value={DriverData.first_name || ""}
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      first_name: e.target.value,
                                    })
                                  }
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  {translate("Last_Name")}
                                </Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder={translate("Last_Name_Here")}
                                  value={DriverData.last_name || ""}
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      last_name: e.target.value,
                                    })
                                  }
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>{translate("Email")}</Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder={translate("Email_Here")}
                                  value={DriverData.email || ""}
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      email: e.target.value,
                                    })
                                  }
                                />
                                <div
                                  className="d-flex"
                                  style={{ alignItems: "center" }}
                                >
                                  <input
                                    type="radio"
                                    name="invite"
                                    id="email_primary"
                                  />
                                  <Form.Label
                                    style={{
                                      marginLeft: "10px",
                                      marginBottom: "0px",
                                      fontSize: "12px",
                                    }}
                                    className={
                                      primaryInvited === "email"
                                        ? "primary-checked-color"
                                        : "primary-default-color"
                                    }
                                    htmlFor="email_primary"
                                    onClick={() => setPrimaryInvited("email")}
                                    defaultChecked={primaryInvited === "email"}
                                  >
                                    {" "}
                                    Primary Contact{" "}
                                  </Form.Label>
                                </div>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>{translate("Phone")}</Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder={translate("Phone_Here")}
                                  value={DriverData.phone || ""}
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      phone: e.target.value,
                                    })
                                  }
                                />
                                <div
                                  className="d-flex"
                                  style={{ alignItems: "center" }}
                                >
                                  <input
                                    type="radio"
                                    name="invite"
                                    id="phone_primary"
                                  />
                                  <Form.Label
                                    style={{
                                      marginLeft: "10px",
                                      marginBottom: "0px",
                                      fontSize: "12px",
                                    }}
                                    className={
                                      primaryInvited === "phone_no"
                                        ? "primary-checked-color"
                                        : "primary-default-color"
                                    }
                                    htmlFor="phone_primary"
                                    onClick={() =>
                                      setPrimaryInvited("phone_no")
                                    }
                                    defaultChecked={
                                      primaryInvited === "phone_no"
                                    }
                                  >
                                    {" "}
                                    Make Primary Contact{" "}
                                  </Form.Label>
                                </div>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  {translate("Work_Status")}
                                </Form.Label>
                                <Form.Select
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      work_status: e.target.value,
                                    })
                                  }
                                  value={DriverData?.work_status || ""}
                                >
                                  <option disabled value="">
                                    {translate("Select_status")}
                                  </option>
                                  <option value="Off Work">
                                    {translate("Off_Work")}
                                  </option>
                                  <option value="On Duty">
                                    {translate("On_Duty")}
                                  </option>
                                </Form.Select>
                              </Form.Group>
                            </Col>
                            <Col lg={12}>
                              {CheckIsItAccessible(
                                "assignCustomer",
                                "customer"
                              ) && (
                                <>
                                  <br />
                                  <Form.Group className="" controlId="">
                                    <Form.Label>
                                      {translate("Assign_Customer(s)")}
                                    </Form.Label>
                                    <CustomMultiSelect
                                      options={CustomersOptions}
                                      displayValue="name"
                                      selectedValues={Customers}
                                      onSelect={(data) => setCustomers(data)}
                                      onRemove={(data) => setCustomers(data)}
                                      // disable={ActionType=='view'}
                                    />
                                  </Form.Group>
                                </>
                              )}
                              <Form.Group className="" controlId="">
                                <Form.Label>
                                  {translate("Assign_Vehicle(s)")}
                                </Form.Label>
                                <div className="custom-search">
                                  <CustomMultiSelect
                                    options={VehicleData}
                                    displayValue="name"
                                    selectedValues={DriverVehicle}
                                    onSelect={(data) => setDriverVehicle(data)}
                                    onRemove={(data) => setDriverVehicle(data)}
                                  />
                                </div>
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
                            onClick={addDriverHandleClose}
                          >
                            {translate("Cancel")}
                          </Button>
                        </div>
                        <div className="model-footer-right">
                          <Button
                            className="btn-outline"
                            variant=""
                            onClick={() => createDriver("saveandadd")}
                          >
                            {translate("Save_&_Add_Another")}
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            onClick={() => createDriver("save")}
                          >
                            {translate("Create")}
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            // onClick={() => createDriver("save")}
                          >
                            Create & Invite
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal> */}
                  </div>
                </div>
                <div className='dashboard-table driver-list-table'>
                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={getLanguageBasedAlignmentTable()}>
                          <Form.Check
                            className='table-check-box'
                            aria-label='option 1'
                            onChange={e => handleAllChange(e)}
                          />
                        </th>
                        {props?.isFromUser ? (
                          <>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Driver_Name')}
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Phone')}
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Status')}
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('LAST LOGIN')}
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Joined date')}
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Action')}
                            </th>
                          </>
                        ) : (
                          <>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Driver_Name')}
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Email')}
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Phone')}
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>
                              {translate('Work_Status')}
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
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {allDrivers?.results?.map(data => {
                        return (
                          <>
                            <tr>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data.disable_action === false && (
                                  <Form.Check
                                    className='table-check-box'
                                    aria-label='option 1'
                                    onChange={e =>
                                      handleSingleChecked(e, data.id)
                                    }
                                    checked={CheckboxList[data.id]}
                                  />
                                )}
                              </td>
                              {props?.isFromUser ? (
                                <>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <p>
                                      {data?.first_name + ' ' + data?.last_name}
                                    </p>
                                    <p>{data?.email}</p>
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {data?.phone}
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <span
                                      className={
                                        data?.is_online
                                          ? 'status-active'
                                          : 'status-invited'
                                      }
                                    >
                                      {data?.is_online ? 'Active' : 'Offline'}
                                    </span>
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <p className='date-data'>
                                      {data?.dates?.last_login}
                                    </p>
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <p className='date-data'>
                                      {dateConversion(
                                        moment(data?.dates?.date_joined).format(
                                          'DD-MM-YYYY'
                                        )
                                      ) +
                                        ', ' +
                                        moment(data?.dates?.date_joined).format(
                                          'hh:mm'
                                        )}
                                    </p>
                                  </td>
                                </>
                              ) : (
                                <>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <p className='driver-name'>
                                      {data?.first_name}
                                    </p>
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {data?.email}
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {data?.phone}
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <span
                                      className={
                                        data?.work_status === 'Off Work'
                                          ? 'work-status-badge work-off'
                                          : 'work-status-badge work-on'
                                      }
                                    >
                                      {data?.work_status}
                                    </span>
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {data?.created_by?.username}
                                  </td>
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <p className='date-data'>
                                      {moment(data.updated_at).format(
                                        'DD-MM-YYYY hh:mm:ss'
                                      )}
                                    </p>
                                  </td>
                                </>
                              )}
                              <td style={getLanguageBasedAlignmentTable()}>
                                <Dropdown className='action-dropdown'>
                                  <Dropdown.Toggle
                                    variant=''
                                    id='dropdown-basic'
                                  >
                                    {translate('Action')}
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible('view', 'driver') && (
                                      <Dropdown.Item
                                        onClick={() => {
                                          EditViewGroup('view', data.id)
                                        }}
                                      >
                                        {translate('View')}
                                      </Dropdown.Item>
                                    )}
                                    {CheckIsItAccessible('change', 'driver') && data?.disable_action === false ? (
                                      <Dropdown.Item
                                        onClick={() => {
                                          EditViewGroup('edit', data.id)
                                        }}
                                      >
                                        {translate('Edit')}
                                      </Dropdown.Item>
                                    ) : (
                                      ''
                                    )}
                                    {CheckIsItAccessible('delete', 'driver') && data?.disable_action === false ? (
                                      <Dropdown.Item
                                        onClick={() => {
                                          EditViewGroup('delete', data.id)
                                        }}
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
                        )
                      })}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className='pagination-bar'
                        currentPage={currentPage}
                        totalCount={total}
                        pageSize={PageSize}
                        onPageChange={page => hanldePageChange(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <CSVModule
          visibility={uploadCsvVisible}
          setVisibility={setUploadCsvVisible}
          onSuccess={() => dispatch(getDrivers(1, PageSize,null,null,active))}
          uploadURL={'/fleet/uploadDrivercsv/'}
          downloadURL={'fleet/download_file/driver_template.csv'}
        />
        <ToastContainer />
        {/* View Modal */}
        <Modal
          className='new-wastemgmt-model model-outline'
          show={viewAction ? ViewDriverModalShow : EditDriverModalShow}
          onHide={() => {
            setEditDriverModalShow(false)
            setViewDriverModalShow(false)
          }}
        >
          <Modal.Header closeButton>
            <Modal.Title>
              {viewAction && !editAction ? 'View  Driver' : 'Edit Details'}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body
            dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
          >
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group className='mb-3' controlId=''>
                    <Form.Label>{translate('First_Name')}</Form.Label>
                    <Form.Control
                      type='name'
                      placeholder={translate('First_Name_Here')}
                      value={DriverData?.first_name}
                      readOnly={viewAction}
                      defaultValue={DriverData?.first_name}
                      onChange={e => {
                        if (containsForbiddenSymbols(e.target.value)) {
                          toast.error(
                            translate(
                              "Forbidden symbol detected in name. Please remove it"
                            )
                          );
                         
                        }
                        DriverData.first_name = e.target.value
                        setDriverData({ ...DriverData })
                      }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className='mb-3' controlId=''>
                    <Form.Label>{translate('Last_Name')}</Form.Label>
                    <Form.Control
                      type='name'
                      placeholder={'Last_Name_Here'}
                      value={DriverData?.last_name}
                      readOnly={viewAction}
                      defaultValue={DriverData?.last_name}
                      onChange={e => {
                        if (containsForbiddenSymbols(e.target.value)) {
                          toast.error(
                            translate(
                              "Forbidden symbol detected in name. Please remove it"
                            )
                          );
                        }
                        DriverData.last_name = e.target.value
                        setDriverData({ ...DriverData })
                      }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className='mb-3' controlId=''>
                    <Form.Label>{translate('Email')}</Form.Label>
                    <Form.Control
                      type='name'
                      placeholder={translate('Email_Here')}
                      value={DriverData?.email}
                      readOnly={viewAction}
                      defaultValue={DriverData?.email}
                      onChange={e => {
                        DriverData.email = e.target.value
                        setDriverData({ ...DriverData })
                      }}
                    />
                    <div className='d-flex' style={{ alignItems: 'center' }}>
                      <input type='radio' checked={primaryChoice[DriverData?.login_type] === 'Email'} name='invite' id='email_primary' />
                      <Form.Label
                        style={{
                          marginLeft: '10px',
                          marginBottom: '0px',
                          fontSize: '12px'
                        }}
                        className={
                          primaryChoice[DriverData?.login_type] === 'Email'
                            ? 'primary-checked-color'
                            : 'primary-default-color'
                        }
                        htmlFor='email_primary'
                        onClick={() =>
                          setDriverData({
                            ...DriverData,
                            login_type: 0
                          })
                        }
                        defaultChecked={
                          primaryChoice[DriverData?.login_type] === 'Email'
                        }
                        
                        
                      >
                        {primaryChoice[DriverData?.login_type] === 'Email'
                          ? 'Primary Contact'
                          : 'Make Primary Contact'}
                      </Form.Label>
                    </div>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className='mb-3' controlId=''>
                    <Form.Label>{translate('Phone')}</Form.Label>
                    <Form.Control
                      type='name'
                      placeholder={translate('Phone_Here')}
                      value={DriverData?.phone}
                      readOnly={viewAction}
                      defaultValue={DriverData?.phone}
                      onChange={e => {
                        DriverData.phone = e.target.value
                        setDriverData({ ...DriverData })
                      }}
                    />
                    <div className='d-flex' style={{ alignItems: 'center' }}>
                      <input type='radio' checked={primaryChoice[DriverData?.login_type] === 'Phone'} name='invite' id='phone_primary' />
                      
                      <Form.Label
                        style={{
                          marginLeft: '10px',
                          marginBottom: '0px',
                          fontSize: '12px'
                        }}
                        className={
                          primaryChoice[DriverData?.login_type] === 'Phone'
                            ? 'primary-checked-color'
                            : 'primary-default-color'
                        }
                        htmlFor='phone_primary'
                        onClick={() =>
                          setDriverData({
                            ...DriverData,
                            login_type: 1
                          })
                        }
                        
                        defaultChecked={
                          primaryChoice[DriverData?.login_type] === 'Phone'
                        }
                      >
                        {primaryChoice[DriverData?.login_type] === 'Phone'
                          ? 'Primary Contact'
                          : 'Make Primary Contact'}
                      </Form.Label>
                    </div>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className='mb-3' controlId=''>
                    <Form.Label>{translate('Work_Status')}</Form.Label>
                    <Form.Select
                      onChange={e => {
                        DriverData.work_status = e.target.value
                        setDriverData({ ...DriverData })
                      }}
                      value={DriverData?.work_status}
                    >
                      <option value=''>{translate('Select_status')}</option>
                      <option value='Off Work'>{translate('Off_Work')}</option>
                      <option value='On Duty'>{translate('On_Duty')}</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className='mb-3' controlId=''>
                    <Form.Label>{translate('Hourly_Cost')}</Form.Label>
                    <div className='d-flex'>
                      <Col lg={6}>
                        <Form.Control
                          type='number'
                          placeholder={translate('Hourly_Cost_Here')}
                          value={DriverData.hourly_cost || ''}
                          onChange={e => {
                            DriverData.hourly_cost = Number.parseFloat(
                              e.target.value
                            )
                            setDriverData({ ...DriverData })
                          }}
                          readOnly={viewAction}
                        />
                      </Col>
                      <Col lg={1} />
                      <Col lg={5}>
                        <CurrencyInput
                          currency={DriverData?.currency}
                          setCurrency={(key, value) => {
                            DriverData.currency = value
                            setDriverData({ ...DriverData })
                          }}
                          disabled={viewAction}
                        />
                      </Col>
                    </div>
                  </Form.Group>
                </Col>
                <Row>
                  {viewAction || editAction ? (
                    <Col lg={12} style={getLanguageBasedAlignmentTable()}>
                      {CheckIsItAccessible('assignCustomer', 'customer') && (
                        <>
                          <Form.Group className='' controlId=''>
                            <Form.Label>
                              {translate('Assign_Customer(s)')}
                            </Form.Label>
                            <CustomMultiSelect
                              options={CustomersOptions}
                              displayValue='name'
                              selectedValues={EditDriverCustomer}
                              onSelect={data => setEditDriverCustomer(data)}
                              onRemove={data => setEditDriverCustomer(data)}
                              disabled={viewAction}
                            />
                          </Form.Group>
                          <br />
                        </>
                      )}
                      <Form.Group className='' controlId=''>
                        <Form.Label>
                          {translate('Assign_Vehicle(s)')}
                        </Form.Label>
                        <div className='custom-search'>
                          <CustomMultiSelect
                            options={VehicleData}
                            displayValue='vehicle_name'
                            selectedValues={DriverVehicle}
                            onSelect={data => setDriverVehicle(data)}
                            onRemove={data => setDriverVehicle(data)}
                            disabled={viewAction}
                          />
                        </div>
                      </Form.Group>
                    </Col>
                  ) : (
                    ''
                  )}
                </Row>
                <Col lg={6}>
                  <Form.Group className='my-3' controlId=''>
                    <Form.Label>{translate('Created_by')}</Form.Label>
                    <Form.Control
                      className='custom-input'
                      type='name'
                      placeholder='Admin 23-08-2022'
                      readOnly
                      value={CreatedByVal}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer
            dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
          >
            <div className='model-footer-left'>
              <Button
                className='btn-null'
                variant=''
                onClick={() => {
                  viewAction && !editAction
                    ? setViewDriverModalShow(false)
                    : setEditDriverModalShow(false)
                }}
              >
                {translate('Cancel')}
              </Button>
            </div>
            {editAction && !viewAction && (
              <div className='model-footer-right'>
                <Button
                  className='btn-outline'
                  variant=''
                  onClick={() => {
                    setPasswordChangeModalShow(true)
                    setEditDriverModalShow(false)
                  }}
                >
                  {translate('Security')}
                </Button>
                {CheckIsItAccessible('delete', 'driver') && (
                  <Button
                    className='btn-outline'
                    variant=''
                    onClick={() => {
                      setDeleteDriverModalShow(true)
                    }}
                  >
                    {translate('Delete')}
                  </Button>
                )}
                {viewAction &&
                !editAction &&
                CheckIsItAccessible('edit', 'driver') ? (
                  <Button
                    className='btn-fill'
                    variant=''
                    onClick={() => {
                      setviewAction(false)
                      EditViewGroup('edit', DriverID)
                      setEditDriverCustomer([])
                      setCustomersOptions([])
                    }}
                  >
                    {translate('Edit')}
                  </Button>
                ) : (
                  ''
                )}
                {!viewAction && editAction ? (
                  <Button
                    className='btn-fill'
                    variant=''
                    onClick={() => {
                      if (containsForbiddenSymbols(DriverData?.first_name)) {
                        toast.error(
                          translate(
                            "Forbidden symbol detected in name. Please remove it"
                          )
                        );
                        return;
                      }
                      if (containsForbiddenSymbols(DriverData?.last_name)) {
                        toast.error(
                          translate(
                            "Forbidden symbol detected in name. Please remove it"
                          )
                        );
                        return;
                      }
                      editDriver(DriverID, DriverData)
                    }}
                  >
                    {translate('Save')}
                  </Button>
                ) : (
                  ''
                )}
              </div>
            )}
          </Modal.Footer>
        </Modal>

        {/* delete modal */}
        <Modal
          className='delete-location'
          show={DeleteDriverModalShow}
          onHide={() => setDeleteDriverModalShow(false)}
        >
          <Modal.Header closeButton>
            <Modal.Title>{translate('Delete_Driver_Details')}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {translate('Are_you_sure_you_want_to_delete_this_Driver?')}
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=''
              className='btn-null'
              onClick={() => setDeleteDriverModalShow(false)}
            >
              {translate('Cancel')}
            </Button>
            <Button
              variant=''
              className='delete'
              onClick={() => deleteDriver(DriverID)}
            >
              {translate('Delete')}
            </Button>
          </Modal.Footer>
        </Modal>

        {passwordChangeModalShow && (
          <Modal
            className='delete-location'
            show={passwordChangeModalShow}
            onHide={() => setPasswordChangeModalShow(false)}
          >
            <Modal.Header closeButton>
              <Modal.Title>{translate('Change_Password')}</Modal.Title>
            </Modal.Header>
            <Modal.Body
              dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
            >
              <Form.Group as={Col} className='mb-3'>
                <Form.Label>New Password</Form.Label>
                <Form.Control
                  type='password'
                  id='exampleInputPassword1'
                  placeholder='Password'
                  onChange={event => handlePassowrdChange(event)}
                />
                {error && (
                  <>
                    <Form.Text className='password-instruction'>
                      {error}
                    </Form.Text>
                  </>
                )}
              </Form.Group>
              <Form.Group as={Col} className='mb-3'>
                <Form.Label>Confirm New Password</Form.Label>
                <Form.Control
                  type='password'
                  className='form-control'
                  id='exampleInputPassword1'
                  placeholder='Password'
                  onChange={event => setCnfPassword(event.target.value)}
                />
              </Form.Group>
            </Modal.Body>
            <Modal.Footer
              dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
            >
              <div className='model-footer-left'>
                <Button
                  className='btn-fill'
                  variant=''
                  onClick={handleUpdatePasswordSubmit}
                  style={{ marginRight: '10px' }}
                >
                  {translate('Update')}
                </Button>
                <Button
                  className='btn-null'
                  variant=''
                  onClick={() => {
                    setPasswordChangeModalShow(false)
                  }}
                >
                  {translate('Cancel')}
                </Button>
              </div>
              {/* <div className="model-footer-right">
                <Button
                  variant=""
                  className="btn-outline"
                  onClick={() => dispatch(inviteDriver(DriverID))}
                >
                  {translate('Reset_Password')}
                </Button>
              </div> */}
            </Modal.Footer>
          </Modal>
        )}

        <Modal
          className='delete-location'
          show={ShowMultipleDeleteModal}
          onHide={handleMultipleDeleteModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>{translate('Delete_Drivers')}</Modal.Title>
          </Modal.Header>
          <Modal.Body
            dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
          >
            {translate('Are_you_sure_you_want_to_delete_all_selected_Drivers?')}
          </Modal.Body>
          <Modal.Footer
            dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
          >
            <Button
              variant=''
              className='btn-null'
              onClick={handleMultipleDeleteModalClose}
            >
              {translate('Cancel')}
            </Button>

            <Button
              variant=''
              className='delete'
              onClick={handleMultipleDriverDelete}
            >
              {translate('Delete')}
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </LayoutContainer>
  )
}

export default Drivers
