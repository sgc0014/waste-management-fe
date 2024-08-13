import React, { useEffect, useMemo, useState } from 'react'
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Badge,
  Dropdown
} from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Header from '../../Components/Header'
import { CheckIsItAccessible, containsForbiddenSymbols } from '../../Helper.js'
import { MdOutlineAdd } from 'react-icons/md'
import { BiSearch } from 'react-icons/bi'
import { HiFilter } from 'react-icons/hi'
import { FiChevronRight } from 'react-icons/fi'
import { MdChevronLeft } from 'react-icons/md'
import ImportCSV from '../../assets/images/Import-CSV.svg'

import {
  getAllVehicles,
  AddVehicle,
  updateVehicle,
  deleteSingleVehicle,
  deleteSelectedVehicles,
  getAllCreatedByVehicles,
  getVehicalSchedules,
  handleDownloadCsv,
  getSingleVehicle
} from '../../Redux/Action/fleetAction.js'
import { ToastContainer, toast } from 'react-toastify'
import CustomPagination from '../../CustomPagination'
import {
  getAllCitiesByCustomer,
  getAllCitiesWithLimitedData,
  getCityDetails,
  getCityLinked
} from '../../Redux/Action/cityAction.js'
import {
  getLocationTypesList,
  getLocationByCustomer,
  getAllLocationWithLimitedData
} from '../../Redux/Action/locationAction.js'
import {
  getAllCustomerNamesList,
  getAllCustomers
} from '../../Redux/Action/userAction.js'
import {
  getZoneGroupList,
  getAllZonesWithLimitedData,
  getSingleZone,
  getLinkedZone
} from '../../Redux/Action/zoneAction.js'
import { handleShowLoader } from '../../Redux/Action/contractAction.js'
// import { getAllObjects } from "../../Redux/Action/objectAction.js";
import '../../Css/Vehicles.css'
import '../../Css/HomeScreen.css'
import { Link, useLocation } from 'react-router-dom'
import LayoutContainer from '../../Containers/LayoutContainer'
import moment from 'moment'
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect'
import useDebounce from '../../Components/useDebounce/useDebounce.js'
import { allZoneByCustomer } from './../../Redux/Action/zoneAction'
import { setInitialVal } from './../../Redux/Action/locationAction'
import {
  getLanguageBasedAlignmentTable,
} from './../../helpers/common'
import { CSVModule } from '../../Components/CSV/CSVModule'
import { getLimitedDriver } from '../../Redux/Action/driverAction'
import { CurrencyInput } from '../../Components/Currency'
import { Divider } from '@mui/material'
import {
  allRegionByCustomer,
  getAllRegionWithLimitedData,
  getRegionLinked
} from '@/Redux/Action/regionAction'
import {
  allSiteByCustomer,
  getAllSitesWithLimitedData,
  getSiteLinked
} from '@/Redux/Action/siteAction'
import { getAllVehicleTypes } from '@/Redux/Action/fleetTypeAction'
import { isEmpty } from 'lodash'
import useCityList from '@/hooks/useCityPlaces'
import useZonePlaces from '@/hooks/useZonePlaces'
import useRegionPlaces from '@/hooks/useRegionPlaces'
import useSitePlaces from '@/hooks/useSitePlaces'
import ListTab from '@/Components/ListTab'
import useDocumentGeneration from '@/hooks/useDocumentGeneration'
import { useTranslation } from 'react-i18next'

let PageSize = 10

function Vehicles () {
  const { generateDoc, pendingProcess } = useDocumentGeneration(`fleet/exportAllVehiclesCsv/`, `fleet/task_status/` ,`fleet/download_file/`);
  const {t:translate} = useTranslation()

  const isExpired = !!(localStorage.getItem('is_expired') === 'true')
  const addAssignCustomerRef = React.createRef(null)
  const dispatch = useDispatch()
  const browserLocation = useLocation()
  const { allObject } = useSelector(state => state.objectReducer)
  const { showLoader } = useSelector(state => state.contractReducer)
  const { allVehicleType } = useSelector(state => state.fleetTypeReducer)
  const isLoading = false
  const [show, setShow] = useState(false)
  const { Locations, allLocationType, allLocationByCustomer } = useSelector(
    state => state.locationReducer
  )
  const { allCustomer, allCustomerNamesList } = useSelector(
    state => state.userReducer
  )
  const { Cities,allCity } = useSelector(
    state => state.cityReducer
  )
  const { Zones ,allZone} = useSelector((state) => state.zoneReducer);
  const { Drivers } = useSelector(state => state.driverReducer)
  const {
    allVehicle,
    // singleVehicle,
    deletedSingleVehicle,
    deletedSelectedVehicles,
    addNewVehicleError,
    updateVehicleError,
    currentAction,
    createdByOfVehiclesList,
    vehicleSchedule,
    singleVehicle:storeSingleVehicle
  } = useSelector(state => state.fleetReducer)
  const { total = 0, page = 1 } = allVehicle
  const [showDeleteModal, deleteModaSetShow] = useState(false)
  const [zoneData, setZoneData] = useState([])
  const [showText, setShowText] = useState(false)
  const [CurrentPageVehicles, SetCurrentPageVehicles] = useState(1)
  const [CheckboxListCount, setCheckboxListCount] = useState(0)
  const [CheckboxList, setCheckboxList] = useState([])
  const [SelectedVehicle, setSelectedVehicle] = useState([])
  const [buttonVisible, setbuttonVisible] = useState(false)
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false)
  const [VehicleName, setVehicleName] = useState('')
  const [hourlyCost, setHourlyCost] = useState('')
  const [currency, setCurrency] = useState('')
  const [LicensePlate, setLicensePlate] = useState('')
  const [VehicleIdentiNumber, setVehicleIdentiNumber] = useState('')
  const [sensorWeightID, setSensorWeightID] = useState('')
  const [gps_id, setGpsId] = useState('')
  const [ScheduleDataId, setScheduleDataId] = useState('')
  const [VehicleCity, setVehicleCity] = useState([])
  const [VehicleDriver, setVehicleDriver] = useState([])
  const [VehicleCustomer, setVehicleCustomer] = useState([])
  const [VehicleStatus, setVehicleStatus] = useState('')
  const [VehicleObject, setVehicleObject] = useState(null)
  const [VehicleLocationType, setVehicleLocationType] = useState([])
  const [VehicleLocation, setVehicleLocation] = useState([])
  const [VehicleZone, setVehicleZone] = useState([])
  // const [VehicleDriver, setVehicleDriver] = useState("");
  const [ButtonType, setButtonType] = useState('')
  const [VehicleType, setVehicleType] = useState('')
  // const [VehicleZoneGroup, setVehicleZoneGroup] = useState([]);
  const [CheckedAll, setCheckedAll] = useState(false)
  const [AnySelectedVal, setAnySelectedVal] = useState(false)
  const [ScheduleName, setScheduleName] = useState('')
  const [CustomerOptions, setCustomerOptions] = useState([])
  const [EditableScheduleName, setEditableScheduleName] = useState(false)
  const [ActionId, setActionId] = useState('')
  const [ActionType, setActionType] = useState('')
  const [SelectedSchedule, setSelectedSchedule] = useState('')
  const [ObjectOptions, setObjectOptions] = useState([])
  const [CustomersOptions, setCustomersOptions] = useState([])
  const [CustomersFilter, setCustomersFilter] = useState([])
  const [FilterVehicleStatus, setFilterVehicleStatus] = useState('')
  const [FilterVehicleCity, setFilterVehicleCity] = useState([])
  const [showFilterModal1, setShowFilterModal1] = useState(false)
  const [CreatedByFilter, setCreatedByFilter] = useState('')
  const [paginationMode, setPaginationMode] = useState('')
  const [queryString, setQueryString] = useState('')
  const [searchString, setSearchString] = useState('')
  const debouncedSearch = useDebounce(searchString, 600)
  const [uploadCsvVisible, setUploadCsvVisible] = useState(false) 
   const [exporting, setExporting] = useState(false);
   const [selectedSiteId, setSelectedSiteId] = useState([]);
   const [selectedRegion, setSelectedRegion] = useState([]);
   const [selectedZone, setSelectedZone] = useState([]);
  const [FilterVehicleType, setFilterVehicleType] = useState('')

  const [active, setActive] = useState('all');
 

  const [singleVehicle, setSingleVehicle] = useState({})
  const [initial, setInitial] = useState(true)
  const [region, setRegion] = useState([])
  const [site, setSite] = useState([])
  const { allRegion, Region,  } = useSelector(
    state => state.regionReducer
  )
  const { allSite, Sites } = useSelector(state => state.siteReducer)

  const isCustomerAssign = CheckIsItAccessible('assignCustomer', 'customer')

  const scheValue = {
    Sunday: { split: false, Checked: false, working_hours: [] },
    Monday: { split: false, Checked: false, working_hours: [] },
    Tuesday: { split: false, Checked: false, working_hours: [] },
    Wednesday: { split: false, Checked: false, working_hours: [] },
    Thursday: { split: false, Checked: false, working_hours: [] },
    Friday: { split: false, Checked: false, working_hours: [] },
    Saturday: { split: false, Checked: false, working_hours: [] }
  }
  const DefaultscheValue = {
    Sunday: { split: false, Checked: false, working_hours: [] },
    Monday: { split: false, Checked: false, working_hours: [] },
    Tuesday: { split: false, Checked: false, working_hours: [] },
    Wednesday: { split: false, Checked: false, working_hours: [] },
    Thursday: { split: false, Checked: false, working_hours: [] },
    Friday: { split: false, Checked: false, working_hours: [] },
    Saturday: { split: false, Checked: false, working_hours: [] }
  }
  const [AddVehicleWorkingHours, setAddVehicleWorkingHours] =
    useState(scheValue)


  const memoizedZone = useMemo(() => VehicleZone || [], [VehicleZone]);
  const memoizedSite = useMemo(() => site || [], [site]);
  const memoizedRegion = useMemo(() => region || [], [region]);
  const memoizedCustomer = useMemo(
    () => VehicleCustomer || [],
    [VehicleCustomer]
  );

  const { linkedCity } = useCityList(
    memoizedZone,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );
  const { linkedZone } = useZonePlaces(
    VehicleCity,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );
  const { linkedRegion } = useRegionPlaces(
    VehicleCity,
    memoizedSite,
    memoizedZone,
    memoizedCustomer
  );
  const { linkedSite } = useSitePlaces(
    VehicleCity,
    memoizedRegion,
    memoizedZone,
    memoizedCustomer
  );

  const deleteModalHandleClose = () => deleteModaSetShow(false)
  const deleteModalhandleShow = () => deleteModaSetShow(true)
  const handleMultipleDeleteModalClose = () => setShowMultipleDeleteModal(false)

  const schedule = id => {
    setShowText(!showText)
    setScheduleDataId(id)
  }

  useEffect(() => {
    dispatch(getAllVehicles(CurrentPageVehicles, PageSize, queryString, debouncedSearch,null,active))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation, debouncedSearch,active])

  useEffect(() => {
    if (Object.keys(allVehicle).includes('results') && initial) {
      dispatch(getAllCreatedByVehicles())
      dispatch(getLocationTypesList())
      if (CheckIsItAccessible('assignCustomer', 'customer')) {
        dispatch(getAllCustomers())
        dispatch(getAllCustomerNamesList())
      }
      Drivers.length === 0 && dispatch(getLimitedDriver())
      Cities.length === 0 && dispatch(getAllCitiesWithLimitedData())
      Locations.length === 0 && dispatch(getAllLocationWithLimitedData())
      Zones.length === 0 && dispatch(getAllZonesWithLimitedData())
      dispatch(getAllRegionWithLimitedData())
      dispatch(getAllSitesWithLimitedData())
      dispatch(getAllVehicleTypes())
      setInitial(false)
    }
  }, [allVehicle])

  useEffect(() => {
    if (Zones.length > 0) {
      setZoneData(Zones)
    }
  }, [Zones])

  const handleClose = () => {
    setShow(false)
    resetForm()
  }
  const handleShow = () => setShow(true)

  const handleAddVehicle = () => {
    handleShow()
    dispatch(getVehicalSchedules())
    setActionType('add')
    setVehicleType('')
    // setVehicleDriver("");
    setVehicleZone([])
    // setVehicleZoneGroup("");
    setVehicleLocation([])
    setVehicleLocationType([])
    setVehicleObject('')
    setVehicleStatus('')
    setVehicleCustomer([])
    addAssignCustomerRef?.current?.resetSelectedValues()
    setVehicleCity([])
    setScheduleDataId('')
    setVehicleIdentiNumber('')
    setSensorWeightID('')
    setGpsId('')
    setLicensePlate('')
    setVehicleName('')
    setScheduleName('')
    setSite([])
    setRegion([])
    setScheduleName('')
  }

  useEffect(() => {
    if (allCustomerNamesList) {
      setCustomerOptions(allCustomerNamesList)
    }
  }, [allCustomerNamesList])

  const validateVehicleDetails = vehicleProps => {
    const {
      VehicleName,
      VehicleType,
      LicensePlate,
      VehicleIdentiNumber,
      VehicleCustomer,
      hourlyCost,
      currency,
      city,
      site,
      region,
      zone
    } = vehicleProps
    console.log('vehicleProps', vehicleProps)
    if (VehicleName === '') {
      toast.error('Please enter vehicle name')
      return false
    }
    if (VehicleType === '') {
      toast.error('Please select vehicle type')
      return false
    }
    if (LicensePlate === '') {
      toast.error('Please enter license plate')
      return false
    }
    // if (sensorWeightID === "") {
    //   toast.error("Please enter sensor weight id.");
    //   return false;
    // }
    if (VehicleIdentiNumber === '') {
      toast.error('Please enter Vehicle Identification Number')
      return false
    }
    if (
      CheckIsItAccessible('assignCustomer', 'customer') &&
      VehicleCustomer.length === 0
    ) {
      toast.error('Please select customer')
      return false
    }
    if (hourlyCost && !currency) {
      toast.error('Please select currency')
      return false
    }
    if (
      city.length === 0 &&
      zone.length === 0 &&
      region.length === 0 &&
      site.length === 0
    ) {
      toast.error('Please select atleast one city or zone or region or site')
      return false
    }
    return true
  }

  const handleSaveVehicle = buttonType => {
    setButtonType(buttonType)

    if (containsForbiddenSymbols(VehicleName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    const validateStatus = validateVehicleDetails({
      VehicleName,
      VehicleType,
      LicensePlate,
      VehicleIdentiNumber,
      VehicleCustomer,
      hourlyCost,
      currency,
      city: VehicleCity,
      site,
      region,
      zone: VehicleZone
    })
    let tempCities = [],
      tempCustomers = [],
      tempZones = [],
      tempZoneGroups = [],
      tempLinkLocation = [],
      tempLinkLocationType = [],
      tempLinkSite = [],
      tempLinkRegion = [],
      tempObject = []
    let tempDriver = []
    VehicleCity && VehicleCity?.forEach(data => tempCities.push(data.id))
    site && site?.forEach(data => tempLinkSite.push(data.id))
    region && region?.forEach(data => tempLinkRegion.push(data.id))
    VehicleZone && VehicleZone?.forEach(data => tempZones.push(data.id))
    VehicleCustomer &&
      VehicleCustomer?.forEach(data => tempCustomers.push(data.id))
    VehicleDriver && VehicleDriver?.forEach(data => tempDriver.push(data?.id))
    // VehicleZoneGroup &&
    //   VehicleZoneGroup?.forEach((data) => tempZoneGroups.push(data.id));
    VehicleLocation &&
      VehicleLocation?.forEach(data => tempLinkLocation.push(data.id))
    VehicleLocationType &&
      VehicleLocationType?.forEach(data => tempLinkLocationType.push(data.id))
    VehicleObject && VehicleObject?.forEach(data => tempObject.push(data.id))

    var scheduleData = {}
    Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
      if (val.Checked) {
        scheduleData[key] = {
          split: val.split,
          working_hours: val.working_hours
        }
      }
    })

    const vehicleData = {
      vehicle_name: VehicleName ? VehicleName.trim() : '',
      licence_plate: LicensePlate ? LicensePlate.trim() : '',
      vehicle_identification_number: VehicleIdentiNumber,
      sensor_weight_id: sensorWeightID,
      // status: VehicleStatus,
      // schedule_name: ScheduleName,
      // selected_schedule: SelectedSchedule.length ? SelectedSchedule : null,
      schedule: {},
      vehicle_type: VehicleType,
      link_city: tempCities,
      customer: tempCustomers,
      link_zone: tempZones,
      link_zonegroup: tempZoneGroups,
      link_location_type: tempLinkLocationType,
      link_location: tempLinkLocation,
      link_object: tempObject,
      link_site: tempLinkSite,
      link_region: tempLinkRegion,
      drivers: tempDriver,
      hourly_cost: hourlyCost,
      currency: currency,
      gps_id: gps_id
    }
    console.log('vehicleData', vehicleData, VehicleType)
    if (validateStatus) {
      dispatch(AddVehicle(vehicleData))
      SetCurrentPageVehicles(1)
    }
  }

  const resetForm = () => {
    setVehicleType('')
    setVehicleZone([])
    setVehicleLocation([])
    setVehicleLocationType([])
    setVehicleObject('')
    setVehicleStatus('')
    setVehicleCustomer([])
    addAssignCustomerRef?.current?.resetSelectedValues()
    setVehicleCity([])
    setScheduleDataId('')
    setVehicleIdentiNumber('')
    setSensorWeightID('')
    setGpsId('')
    setLicensePlate('')
    setVehicleName('')
    setScheduleName('')
    setAddVehicleWorkingHours(DefaultscheValue)
    setSelectedSchedule('')
    setVehicleDriver([])
    setSite([])
    setRegion([])
  }

  useEffect(() => {
    if (currentAction === 'ADD_NEW_VEHICLE_SUCCESS') {
      toast.success('Vehicle created successfully')
      if (ButtonType === 'save') {
        handleClose()
      }
      resetForm()
      dispatch(setInitialVal())
      dispatch(getAllVehicles(CurrentPageVehicles, PageSize,null,null,null,active))
      clearAllCheckbox()
    }
    if (currentAction === 'ADD_NEW_VEHICLE_ERROR') {
      if (addNewVehicleError?.data?.hasOwnProperty('detail')) {
        toast.error(addNewVehicleError.data.detail)
      } else if (Object.keys(addNewVehicleError?.data).length > 0) {
        Object.values(addNewVehicleError?.data).forEach(item => {
          if (Array.isArray(item)) toast.error(item.at(0))
        })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction])

  /* start checkbox */
  const handleAllChange = e => {
    let newDatas = []
    allVehicle?.results?.forEach(data => {
      if (data.disable_action === false && !data?.is_shared) {
        if (CheckboxList.length > 0) {
          newDatas = CheckboxList?.map(Checkbox => {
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
        setSelectedVehicle(selectedLocation)
        setbuttonVisible(true)
      } else {
        setbuttonVisible(false)
      }
    } else {
      setbuttonVisible(false)
    }
  }, [CheckboxList])
  /* end checkbox */


  /* start working hours checkbox */
  const handleWorkingHoursChange = (e, type) => {
    if (type === 'all') {
      setCheckedAll(e.target.checked)
      Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
        AddVehicleWorkingHours[key].Checked = e.target.checked
      })
    } else {
      setCheckedAll(false)
      AddVehicleWorkingHours[type].Checked = e.target.checked
    }
    let countChecked = 0
    Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
      if (val.Checked) {
        countChecked++
      }
    })
    if (countChecked > 0) {
      setAnySelectedVal(true)
    } else {
      setAnySelectedVal(false)
    }
    setAddVehicleWorkingHours({ ...AddVehicleWorkingHours })
  }
  /* end working hours checkbox */

  /* start working hours code */
  const handleWorkingService = (day, type) => {
    if (type === 'split') {
      AddVehicleWorkingHours[day].split = true
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours })
    } else {
      AddVehicleWorkingHours[day].split = false
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours })
    }
  }
  /* end working hours */

  /* start store time state */
  const handleTimeVal = (day, type, key, val) => {
    let workigHoursVal0 = { from: '', to: '' }
    if (type === 'from') {
      if (AddVehicleWorkingHours[day].working_hours.length > 0) {
        if (AddVehicleWorkingHours[day].working_hours[key]) {
          AddVehicleWorkingHours[day].working_hours[key].from = val
        } else {
          AddVehicleWorkingHours[day].working_hours.push(workigHoursVal0)
          AddVehicleWorkingHours[day].working_hours[key].from = val
        }
      } else {
        workigHoursVal0.from = val
        AddVehicleWorkingHours[day].working_hours[key] = workigHoursVal0
      }
    } else if (type === 'to') {
      if (AddVehicleWorkingHours[day].working_hours.length > 0) {
        if (AddVehicleWorkingHours[day].working_hours[key]) {
          AddVehicleWorkingHours[day].working_hours[key].to = val
        } else {
          AddVehicleWorkingHours[day].working_hours.push(workigHoursVal0)
          AddVehicleWorkingHours[day].working_hours[key].to = val
        }
        AddVehicleWorkingHours[day].working_hours[key].to = val
      } else {
        workigHoursVal0.to = val
        AddVehicleWorkingHours[day].working_hours[key] = workigHoursVal0
      }
    }
    setAddVehicleWorkingHours({ ...AddVehicleWorkingHours })
  }
  /* end store time state */

  const handleViewEditAction = (type, id, vehicle) => {
    dispatch(getVehicalSchedules())
    setSingleVehicle(vehicle)
    handleShow()
    setActionId(id)
    setActionType(type)
    dispatch(getSingleVehicle(id))
  }

  const handleDeleteVehicle = id => {
    deleteModalhandleShow()
    setActionId(id)
  }

  useEffect(() => {
   if(storeSingleVehicle && !isEmpty(storeSingleVehicle)){

    setSingleVehicleDetails(storeSingleVehicle)

   }
  }, [storeSingleVehicle])
  

  const setSingleVehicleDetails = singleVehicle => {
    if (singleVehicle) {
      console.log('singleVehicle', singleVehicle, Drivers)
      setVehicleType(singleVehicle?.vehicle_type?.id)
      setVehicleZone(singleVehicle?.link_zone)
      setVehicleLocation(singleVehicle?.link_location)
      setVehicleLocationType(singleVehicle?.link_location_type)
      setVehicleObject(singleVehicle?.link_object?.id)
      setVehicleStatus(singleVehicle.status)
      setVehicleCustomer(singleVehicle?.customer)
      setVehicleCity(singleVehicle?.link_city)
      setVehicleIdentiNumber(singleVehicle.vehicle_identification_number)
      setSensorWeightID(singleVehicle.sensor_weight_id)
      setGpsId(singleVehicle.gps_id)
      setLicensePlate(singleVehicle.licence_plate)
      setVehicleName(singleVehicle.vehicle_name)
      setScheduleName(singleVehicle.schedule_name)
      setHourlyCost(singleVehicle.hourly_cost)
      setCurrency(singleVehicle?.currency)
      setSite(singleVehicle?.link_site)
      setRegion(singleVehicle?.link_region)
      // const selectedDriver = []
      // Drivers?.forEach(item => {
      //   if (singleVehicle?.drivers?.filter(data => data?.id === item?.id)) {
      //     selectedDriver.push(item)
      //   }
      // })
      setVehicleDriver(singleVehicle?.drivers)
      vehicleSchedule.forEach(item => {
        if (item && item.id === singleVehicle?.schedule_id) {
          setSelectedSchedule(item?.id)
        }
      })

      AddVehicleWorkingHours &&
        Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
          singleVehicle.schedule &&
            Object.entries(singleVehicle.schedule).forEach(([key1, val1]) => {
              if (key === key1) {
                AddVehicleWorkingHours[key].Checked = true
                AddVehicleWorkingHours[key].split = val1.split
                AddVehicleWorkingHours[key].working_hours = val1.working_hours
              }
            })
        })
      let countChecked = 0
      Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
        if (val.Checked) {
          countChecked++
        }
      })
      if (countChecked > 0) {
        setAnySelectedVal(true)
      } else {
        setAnySelectedVal(false)
      }
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours })
      // if (ActionType === "edit" || ActionType === "view") {
      //   handleShow();
      // }
      dispatch(handleShowLoader(false))
    }
  }

  // START DELETE SINGLE VEHICLE
  const deleteVehicle = VehicleID => {
    deleteModalhandleShow()
    dispatch(deleteSingleVehicle(VehicleID))
  }

  useEffect(() => {
    if (deletedSingleVehicle?.status === 204) {
      toast.success('Vehicle Deleted successfully!')
      dispatch(getAllVehicles(CurrentPageVehicles, PageSize,null,null,null,active))
      dispatch(setInitialVal())
      clearAllCheckbox()
      deleteModalHandleClose()
      handleClose()
    } else {
      toast.error(deletedSingleVehicle?.data)
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deletedSingleVehicle])

  // END DELETE SINGLE VEHICLE
  // START DELETE SELECTED  VEHICLE
  const deleteSelectedVehicle = () => {
    const Ids = SelectedVehicle.join(',')
    dispatch(deleteSelectedVehicles(Ids))
  }

  useEffect(() => {
    if (deletedSelectedVehicles?.status === 204) {
      toast.success('Selected Vehicles Deleted Successfully!')
      dispatch(getAllVehicles(CurrentPageVehicles, PageSize,null,null,null,active))
      dispatch(setInitialVal())
      clearAllCheckbox()
      handleMultipleDeleteModalClose()
      handleClose()
    } else {
      toast.error(deletedSelectedVehicles?.data)
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deletedSelectedVehicles])

  //END DELETE SELECTED  VEHICLE
  /* update vehicle */
  const handleUpdateVehicle = () => {
    if (containsForbiddenSymbols(VehicleName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    const validateStatus = validateVehicleDetails({
      VehicleName,
      VehicleType,
      LicensePlate,
      VehicleIdentiNumber,
      VehicleCustomer,
      hourlyCost,
      currency,
      city: VehicleCity,
      site,
      region,
      zone: VehicleZone
    })
    let tempCities = []
    let tempCustomers = []
    let tempZones = []
    let tempZoneGroups = []
    let tempLinkLocation = []
    let tempLinkLocationType = []
    let tempObject = []
    let tempLinkSite = []
    let tempLinkRegion = []

    site && site?.forEach(data => tempLinkSite.push(data.id))
    region && region?.forEach(data => tempLinkRegion.push(data.id))
    VehicleCity && VehicleCity?.map(data => tempCities.push(data.id))
    VehicleCustomer && VehicleCustomer?.map(data => tempCustomers.push(data.id))
    VehicleZone && VehicleZone?.map(data => tempZones.push(data.id))
    // VehicleZoneGroup &&
    //   VehicleZoneGroup?.map((data) => tempZoneGroups.push(data.id));
    VehicleLocation &&
      VehicleLocation?.forEach(data => tempLinkLocation.push(data.id))
    VehicleLocationType &&
      VehicleLocationType?.forEach(data => tempLinkLocationType.push(data.id))
    VehicleObject && VehicleObject?.forEach(data => tempObject.push(data.id))
    const selectedDriversId = []
    VehicleDriver?.forEach(data => selectedDriversId.push(data?.id))

    var scheduleData = {}
    Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
      if (val.Checked) {
        scheduleData[key] = {
          split: val.split,
          working_hours: val.working_hours
        }
      }
    })

    const vehicleData = {
      vehicle_name: VehicleName ? VehicleName.trim() : '',
      licence_plate: LicensePlate ? LicensePlate.trim() : '',
      vehicle_identification_number: VehicleIdentiNumber,
      sensor_weight_id: sensorWeightID,
      // status: VehicleStatus,
      // schedule_name: ScheduleName,
      // selected_schedule: SelectedSchedule,
      schedule: {},
      vehicle_type: VehicleType,
      link_city: tempCities,
      customer: tempCustomers,
      link_zone: tempZones,
      link_zonegroup: tempZoneGroups,
      link_location_type: tempLinkLocationType,
      link_location: tempLinkLocation,
      link_region: tempLinkRegion,
      link_site: tempLinkSite,
      link_object: tempObject,
      hourly_cost: hourlyCost,
      drivers: selectedDriversId,
      currency: currency,
      gps_id: gps_id
    }
    validateStatus && dispatch(updateVehicle(vehicleData, ActionId))
  }

  useEffect(() => {
    if (currentAction === 'GET_SUCCESS_SINGLE_VEHICLE_UPDATE') {
      toast.success('Vehicle updated successfully')
      dispatch(getAllVehicles(CurrentPageVehicles, PageSize,null,null,null,active))
      dispatch(setInitialVal())
      clearAllCheckbox()
      handleClose()
    }
    if (currentAction === 'UPDATE_VEHICLE_ERROR') {
      let tempcustomer = []
      singleVehicle?.customer &&
        singleVehicle?.customer.forEach(cusdata => {
          allCustomer?.results?.forEach(data => {
            if (data.id === cusdata.id) {
              tempcustomer.push({
                id: data.id,
                name: data.customer_name
              })
            }
          })
        })
      setVehicleCustomer(tempcustomer)
      if (typeof updateVehicleError?.data?.detail === 'string') {
        toast.error(updateVehicleError.data.detail)
      } else toast.error('Something went wrong while updating vehicle details.')
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction])

  useEffect(() => {
    var tempObjects = []
    allObject?.results?.forEach(custData => {
      tempObjects.push({ id: custData.id, name: custData.name })
    })
    setObjectOptions([...tempObjects])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allObject])

  const handleSelectedSchedule = e => {
    const schedule = DefaultscheValue
    if (e.target.value === 'Select schedule') {
      setAnySelectedVal(false)
      setSelectedSchedule(null)
      setScheduleName('')
      setAddVehicleWorkingHours(schedule)
      return
    }
    var scheduleVal = Number.parseInt(e.target.value)
    setSelectedSchedule(scheduleVal)
    vehicleSchedule?.forEach(VehicleVal => {
      if (VehicleVal.id === scheduleVal) {
        schedule &&
          Object.entries(schedule).forEach(([key, val]) => {
            VehicleVal.schedule &&
              Object.entries(VehicleVal.schedule).forEach(([key1, val1]) => {
                if (key === key1) {
                  schedule[key].Checked = true
                  schedule[key].split = val1.split
                  schedule[key].working_hours = val1.working_hours
                }
              })
          })
        let countChecked = 0
        Object.entries(schedule).forEach(([key, val]) => {
          if (val.Checked) {
            countChecked++
          }
        })
        if (countChecked > 0) {
          setAnySelectedVal(true)
        } else {
          setAnySelectedVal(false)
        }
        setScheduleName(VehicleVal.name)
        setAddVehicleWorkingHours({ ...schedule })
      }
    })
  }

  const handleSearch = search => {
    let value = search.toLowerCase()
    setSearchString(value)
    setPaginationMode('search')
  }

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

  useEffect(() => {
    SetCurrentPageVehicles(page)
    dispatch(handleShowLoader(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  const applyFilter = () => {
    // dispatch(handleShowLoader(true));
    setPaginationMode('filter')
    let tempCustomers = []
    CustomersFilter && CustomersFilter?.map(data => tempCustomers.push(data.id))
    let tempCities = []
    FilterVehicleCity &&
      FilterVehicleCity?.map(data => tempCities.push(data.id))
      const siteIds = selectedSiteId.map((item) => item?.id);
      const regionIds = selectedRegion.map((item) => item?.id);
      const zoneIds = selectedZone.map((item) => item?.id);
    let queryString = ''
    if (FilterVehicleStatus !== '') {
      queryString += '&status=' + FilterVehicleStatus
    }
    if (tempCities.length > 0) {
      queryString += '&link_city=' + tempCities.join(',')
    }
    if (zoneIds.length > 0) {
      queryString += '&link_zone=' + zoneIds.join(',')
    }
    if (regionIds.length > 0) {
      queryString += '&link_region=' + regionIds.join(',')
    }
    if (siteIds.length > 0) {
      queryString += '&link_site=' + siteIds.join(',')
    }
    if (FilterVehicleType) {
      queryString += '&vehicle_type=' + FilterVehicleType
    }
    if (CreatedByFilter !== '') {
      queryString += '&created_by=' + CreatedByFilter
    }
    if (tempCustomers.length > 0) {
      queryString += '&customer=' + tempCustomers.join(',')
    }
    setQueryString(queryString)
    dispatch(getAllVehicles(CurrentPageVehicles, PageSize, queryString, searchString,null,active))
    setShowFilterModal1(false)
  }

  const hanldePageChange = page => {
    dispatch(handleShowLoader(true))
    if (page !== CurrentPageVehicles) {
      SetCurrentPageVehicles(page)
      if (paginationMode === 'search') {
        dispatch(getAllVehicles(page, PageSize, queryString, searchString,null,active))
        return
      }
      if (paginationMode === 'filter') {
        dispatch(getAllVehicles(page, PageSize, queryString, searchString,null,active))
        return
      }
      dispatch(getAllVehicles(page, PageSize,null,null,null,active))
    }
  }

  const handleAssignCustomer = (selectedCustomerList = []) => {
    const customerIds = selectedCustomerList.map(customer => customer.id)
    if (customerIds.length) {
      dispatch(getLocationByCustomer(customerIds.join(',')))
    }
    setVehicleCustomer(selectedCustomerList)
  }

  const handleAssignRegion = (selectedZoneList = []) => {
    setRegion(selectedZoneList)
    setSite([])
    setVehicleCity([])
    setVehicleZone([])
    const ZoneIds = selectedZoneList.map(
      selectedZoneDetails => selectedZoneDetails.id
    )
  }
  const handleAssignSite = (selectedZoneList = []) => {
    setSite(selectedZoneList)
    setRegion([])
    setVehicleCity([])
    setVehicleZone([])
    const ZoneIds = selectedZoneList.map(
      selectedZoneDetails => selectedZoneDetails.id
    )
  }

  useEffect(() => {
    if (VehicleCustomer && VehicleCustomer.length) {
      const customerIds = VehicleCustomer.map(customer => customer.id)
      dispatch(getAllCitiesByCustomer(customerIds))
      dispatch(allRegionByCustomer(customerIds))
      dispatch(allZoneByCustomer(customerIds))
      dispatch(allSiteByCustomer(customerIds))
    }
  }, [VehicleCustomer])





  const checkCustomerLinkedDisableField = () => {
    if (ActionType === 'view') {
      return true
    } else if (isCustomerAssign && !VehicleCustomer.length) {
      return true
    }
    return false
  }
  {
    console.log('VehicleDriver', VehicleDriver)
  }

  return (
    <LayoutContainer>
      <div className='dashboard-view'>
        {isLoading ? (
          <div className='loader-box'>
            <div className='loader'></div>
          </div>
        ) : null}
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <Modal
                className='new-wastemgmt-model new-vehicle'
                show={show}
                onHide={handleClose}
                dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {ActionType === 'view'
                      ? translate('View')
                      : ActionType === 'add'
                      ? translate('Add New')
                      : translate('Edit')}{' '}
                    {translate('Vehicle')}
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body
                  dir={
                    localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'
                  }
                >
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>
                            {translate('Vehicle_Name')}
                            <span className='require-star'>*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type='name'
                            placeholder=''
                            value={VehicleName}
                            onChange={e =>{
                              if (containsForbiddenSymbols(e.target.value)) {
                                toast.error(
                                  translate(
                                    "Forbidden symbol detected in name. Please remove it"
                                  )
                                );
                              }
                              setVehicleName(e.target.value)}}
                            readOnly={ActionType === 'view'}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>
                            {translate('Type')}{' '}
                            <span className='require-star'>*</span>{' '}
                          </Form.Label>
                          <Form.Select
                            value={VehicleType}
                            onChange={e => setVehicleType(e.target.value)}
                            disabled={ActionType === 'view'}
                          >
                            <option>{translate('Select_Type')}</option>
                            {allVehicleType?.results &&
                              allVehicleType?.results.length > 0 &&
                              allVehicleType?.results?.map(cityData => {
                                return (
                                  <>
                                    <option value={cityData.id}>
                                      {cityData.name}
                                    </option>
                                  </>
                                )
                              })}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>
                            {translate('License_Plate')}{' '}
                            <span className='require-star'>*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type='name'
                            placeholder=''
                            value={LicensePlate}
                            onChange={e => setLicensePlate(e.target.value)}
                            readOnly={ActionType === 'view'}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>
                            {translate('Vehicle_Identification_Number')} (
                            {translate('VIN')})
                            <span className='require-star'>*</span>{' '}
                          </Form.Label>
                          <Form.Control
                            type='name'
                            placeholder=''
                            value={VehicleIdentiNumber}
                            onChange={e =>
                              setVehicleIdentiNumber(e.target.value)
                            }
                            readOnly={ActionType === 'view'}
                          />
                        </Form.Group>
                      </Col>
                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link City</Form.Label>
                          <CustomMultiSelect
                            options={allCity?.results}
                            displayValue="name"
                            selectedValues={VehicleCity}
                            onSelect={(data) => setVehicleCity(data)}
                            onRemove={(data) => setVehicleCity(data)}
                            // disablePreSelectedValues={ActionType === "view"}
                            disable={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col> */}

                      {CheckIsItAccessible('assignCustomer', 'customer') && (
                        <>
                          <Col lg={6}>
                            <Form.Group className='mb-3' controlId=''>
                              <Form.Label>
                                {translate('Assign_to_Customer')}{' '}
                                <span className='require-star'>*</span>{' '}
                              </Form.Label>
                              <CustomMultiSelect
                                options={CustomerOptions}
                                displayValue='customer_name'
                                selectedValues={VehicleCustomer}
                                onSelect={data => handleAssignCustomer(data)}
                                onRemove={data => handleAssignCustomer(data)}
                                // disablePreSelectedValues={ActionType === "view"}
                                disable={ActionType === 'view'}
                              />
                            </Form.Group>
                          </Col>
                        </>
                      )}
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>{translate('Hourly_Cost')}</Form.Label>
                          <CustomMultiSelect
                            hideSelect={true}
                            options={CustomerOptions}
                            displayValue='customer_name'
                            selectedValues={VehicleCustomer}

                            // disablePreSelectedValues={ActionType === "view"}
                          />
                          <div className='d-flex'>
                            <Col lg={6}>
                              <Form.Control
                                type='number'
                                value={hourlyCost}
                                onChange={e => {
                                  setHourlyCost(
                                    Number.parseFloat(e.target.value)
                                  )
                                }}
                              />
                            </Col>
                            <Col lg={1} />
                            <Col lg={5}>
                              <CurrencyInput
                                currency={currency}
                                setCurrency={(key, value) => {
                                  setCurrency(value)
                                }}
                                disabled={ActionType === 'view'}
                              />
                            </Col>
                          </div>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>
                            {translate('Sensor Weight ID')}
                            {/* <span className="require-star">*</span>{" "} */}
                          </Form.Label>
                          <Form.Control
                            type='name'
                            placeholder='4545-4564-5646'
                            value={sensorWeightID}
                            onChange={e => setSensorWeightID(e.target.value)}
                            readOnly={ActionType === 'view'}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>{translate('GPS ID')}</Form.Label>
                          <Form.Control
                            type='name'
                            placeholder=''
                            value={gps_id}
                            onChange={e => setGpsId(e.target.value)}
                            readOnly={ActionType === 'view'}
                          />
                        </Form.Group>
                      </Col>

                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>{translate("Status")}</Form.Label>
                          <Form.Select
                            onChange={(e) => setVehicleStatus(e.target.value)}
                            value={VehicleStatus}
                            disabled={ActionType === "view"}
                          >
                            <option value="">
                              {translate("Select_status")}
                            </option>
                            <option value="Online">
                              {translate("Online")}
                            </option>
                            <option value="Offline">
                              {translate("Offline")}
                            </option>
                            <option value="Working">
                              {translate("Working")}
                            </option>
                          </Form.Select>
                        </Form.Group>
                      </Col> */}

                      <Col lg={12} className='mb-3'>
                        <Divider />
                      </Col>
                      <Col lg={12}>
                        <div className='working-schedule-text mt-3'>
                          <p>{translate('WORKING_AREA')}</p>
                        </div>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>{translate('Link_City')}</Form.Label>
                          <CustomMultiSelect
                            options={ 
                              VehicleZone.length !== 0 ||
                              site.length !== 0 ||
                              region.length !== 0
                                ? linkedCity?.results 
                              : VehicleCustomer.length === 0
                              ? Cities
                              : allCity?.results}
                            displayValue='name'
                            selectedValues={VehicleCity}
                            onSelect={data => {
                              if (
                                CheckIsItAccessible(
                                  'assignCustomer',
                                  'customer'
                                ) &&
                                VehicleCustomer.length === 0
                              ) {
                                toast.error('Please select a customer.')
                                return
                              }
                              setVehicleZone([])
                              setRegion([])
                              setSite([])
                              setVehicleCity(data)
                            }}
                            onRemove={data => {
                            
                              setVehicleCity(data)
                            }}
                            onIt={true}

                            // disablePreSelectedValues={ActionType === "view"}
                            // disabled={checkCustomerLinkedDisableField()}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>{translate('Link_Zone')}</Form.Label>
                          <CustomMultiSelect
                            options={
                              VehicleCity.length !== 0 ||
                              site.length !== 0 ||
                              region.length !== 0
                                ? linkedZone?.results
                              : VehicleCustomer.length === 0
                              ? Zones
                              : allZone?.results

                            }
                            displayValue='name'
                            selectedValues={VehicleZone}
                            onSelect={data => {
                              if (
                                CheckIsItAccessible(
                                  'assignCustomer',
                                  'customer'
                                ) &&
                                VehicleCustomer.length === 0
                              ) {
                                toast.error('Please select a customer.')
                                return
                              }
                              setVehicleZone(data)
                              setRegion([])
                              setSite([])
                              setVehicleCity([])
                              }}
                            onRemove={data => {
                              setVehicleZone(data)
                             
                            }}
                            onIt={true}

                            // disablePreSelectedValues={ActionType === "view"}
                            // disabled={checkCustomerLinkedDisableField()}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6} className='my-3'>
                        <Form.Label>{translate('Link Region')}</Form.Label>
                        <CustomMultiSelect
                          options={
                            VehicleCity.length !== 0 ||
                  site.length !== 0 ||
                  VehicleZone.length !== 0
                    ? linkedRegion?.results
                    : VehicleCustomer.length === 0
                    ? Region
                    : allRegion?.results
                          }
                          displayValue={'name'}
                          selectedValues={region}
                          onSelect={data => {
                            if (
                              CheckIsItAccessible(
                                'assignCustomer',
                                'customer'
                              ) &&
                              VehicleCustomer.length === 0
                            ) {
                              toast.error('Please select a customer.')
                              return
                            }
                            handleAssignRegion(data)
                          }}
                          onRemove={data => {
                            if (
                              CheckIsItAccessible(
                                'assignCustomer',
                                'customer'
                              ) &&
                              VehicleCustomer.length === 0
                            ) {
                              toast.error('Please select a customer.')
                              return
                            }
                            handleAssignRegion(data)
                          }}
                          onIt={true}
                        />
                      </Col>
                      <Col lg={6} className='my-3'>
                        <Form.Label>{translate('Link Site')}</Form.Label>
                        <CustomMultiSelect
                          options={
                            VehicleCity.length !== 0 ||
                  region.length !== 0 ||
                  VehicleZone.length !== 0
                    ? linkedSite?.results
                  : VehicleCustomer.length === 0
                  ? Sites
                  : allSite?.results
                          }
                          displayValue={'name'}
                          selectedValues={site}
                          onSelect={data => {
                            if (
                              CheckIsItAccessible(
                                'assignCustomer',
                                'customer'
                              ) &&
                              VehicleCustomer.length === 0
                            ) {
                              toast.error('Please select a customer.')
                              return
                            }
                            handleAssignSite(data)
                          }}
                          onRemove={data => {
                            if (
                              CheckIsItAccessible(
                                'assignCustomer',
                                'customer'
                              ) &&
                              VehicleCustomer.length === 0
                            ) {
                              toast.error('Please select a customer.')
                              return
                            }
                            handleAssignSite(data)
                          }}
                          onIt={true}
                        />
                      </Col>
                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>{translate("Link_Location")} </Form.Label>
                          <CustomMultiSelect
                            options={Locations}
                            displayValue="name"
                            selectedValues={VehicleLocation}
                            onSelect={(data) => setVehicleLocation(data)}
                            onRemove={(data) => setVehicleLocation(data)}
                            // disablePreSelectedValues={ActionType === "view"}
                            disabled={checkCustomerLinkedDisableField()}
                          />
                        </Form.Group>
                      </Col> */}
                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            {translate("Link_Location_Type")}
                          </Form.Label>
                          <CustomMultiSelect
                            options={allLocationType?.results}
                            displayValue="name"
                            selectedValues={VehicleLocationType}
                            onSelect={(data) => setVehicleLocationType(data)}
                            onRemove={(data) => setVehicleLocationType(data)}
                            // disablePreSelectedValues={ActionType === "view"}
                            disable={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col> */}

                      {/* <div className="custom-input-box">
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                {translate("Link_Object")}
                              </Form.Label>
                              <CustomMultiSelect
                                options={ObjectOptions}
                                displayValue="name"
                                selectedValues={VehicleObject}
                                onSelect={(data) => setVehicleObject(data)}
                                onRemove={(data) => setVehicleObject(data)}
                                disable={ActionType === "view"}
                              />
                            </Form.Group>
                          </Col>

                        </Row>
                      </div> */}
                      <Row>
                        <Col lg={12} className='mb-3'>
                          
                          <Divider />
                        </Col>
                        <Col lg={6}>
                          <div className='working-schedule-text mt-3'>
                            <p>{translate('Driver_Information')}</p>
                          </div>
                          <Form.Group className='mb-3' controlId=''>
                            <Form.Label>
                              {translate('Select_Driver')}
                            </Form.Label>
                            <CustomMultiSelect
                              options={Drivers}
                              displayValue='first_name'
                              selectedValues={VehicleDriver}
                              onSelect={data => {
                                setVehicleDriver(data)
                              }}
                              onRemove={data => {
                                setVehicleDriver(data)
                              }}
                              // disablePreSelectedValues={ActionType === "view"}
                              // disabled={checkCustomerLinkedDisableField()}
                            />
                          </Form.Group>
                          {/* <Form.Group
                            className="mb-3 custom-select"
                            controlId=""
                          >
                            <Form.Label>
                              {translate("Select_Driver")}
                            </Form.Label>
                            <Form.Select>
                              <option value="">
                                {translate("Select_status")}
                              </option>
                              <option value="Online">
                                {translate("Online")}
                              </option>
                              <option value="Offline">
                                {translate("Offline")}
                              </option>
                              <option value="Working">
                                {translate("Working")}
                              </option>
                            </Form.Select>
                          </Form.Group> */}
                          <Link className='mb-3 d-block model-link'>
                            + {translate('add_new_driver')}
                          </Link>
                        </Col>
                      </Row>
                      {/* <Row className="mb-3">
                        <Col lg={6}>
                          <div className="working-schedule-text mt-3">
                            <p>{translate("Schedule_-_Working_Days/_Hours")}</p>
                          </div>
                        </Col>
                        <Col lg={6}>
                          <Form.Group
                            className="mb-3 
                          "
                            controlId=""
                          >
                            <Form.Select
                              className="custom-select"
                              disabled={ActionType === "view"}
                              value={SelectedSchedule}
                              onChange={(e) => handleSelectedSchedule(e)}
                            >
                              <option>{translate("Select_schedule")}</option>
                              {vehicleSchedule.map((item) => (
                                <option value={item?.id}>{item.name}</option>
                              ))}
                              {allVehicle?.results?.map(
                                (singleVehicle) =>
                                  singleVehicle.schedule_name !== "" && (
                                    <option value={singleVehicle.id}>
                                      {singleVehicle.schedule_name}
                                    </option>
                                  )
                              )}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row> */}

                      {false && (
                        <Row>
                          <Col lg={12}>
                            <div className='schedule-sheet'>
                              <Row>
                                <Col lg={3}>
                                  <h5 className='schedule-sheet-title'>
                                    {translate('Working_Day')}
                                  </h5>
                                </Col>
                                <Col lg={9}>
                                  <h5 className='schedule-sheet-title'>
                                    {translate('Working_Hours')}
                                  </h5>
                                </Col>
                              </Row>
                              {Object.entries(AddVehicleWorkingHours).map(
                                ([key, val]) => {
                                  return (
                                    <>
                                      <Row className='align-items-center my-3'>
                                        <Col lg={3}>
                                          <div className='working-days-list'>
                                            <Form.Check
                                              aria-label='option 1'
                                              label={key}
                                              onChange={e =>
                                                handleWorkingHoursChange(e, key)
                                              }
                                              checked={val.Checked}
                                              disabled={ActionType === 'view'}
                                            />
                                          </div>
                                        </Col>
                                        <Col lg={9}>
                                          <div className='working-time-slot'>
                                            <Form.Group controlId=''>
                                              <Form.Label>
                                                {translate('From')}
                                              </Form.Label>
                                              <Form.Control
                                                type='time'
                                                placeholder=''
                                                onChange={e =>
                                                  handleTimeVal(
                                                    key,
                                                    'from',
                                                    0,
                                                    e.target.value
                                                  )
                                                }
                                                value={
                                                  val?.working_hours?.[0]
                                                    ?.from || ''
                                                }
                                                readOnly={ActionType === 'view'}
                                              />
                                            </Form.Group>
                                            <Form.Group>
                                              <Form.Label>
                                                {translate('To')}
                                              </Form.Label>
                                              <Form.Control
                                                type='time'
                                                placeholder=''
                                                onChange={e =>
                                                  handleTimeVal(
                                                    key,
                                                    'to',
                                                    0,
                                                    e.target.value
                                                  )
                                                }
                                                value={
                                                  val?.working_hours?.[0]?.to ||
                                                  ''
                                                }
                                                readOnly={ActionType === 'view'}
                                              />
                                            </Form.Group>
                                            {val.split ? (
                                              <>
                                                <Form.Group controlId=''>
                                                  <Form.Label>
                                                    {translate('From')}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type='time'
                                                    placeholder=''
                                                    onChange={e =>
                                                      handleTimeVal(
                                                        key,
                                                        'from',
                                                        1,
                                                        e.target.value
                                                      )
                                                    }
                                                    value={
                                                      val?.working_hours?.[1]
                                                        ?.from || ''
                                                    }
                                                    readOnly={
                                                      ActionType === 'view'
                                                    }
                                                  />
                                                </Form.Group>
                                                <Form.Group>
                                                  <Form.Label>
                                                    {translate('To')}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type='time'
                                                    placeholder=' '
                                                    onChange={e =>
                                                      handleTimeVal(
                                                        key,
                                                        'to',
                                                        1,
                                                        e.target.value
                                                      )
                                                    }
                                                    value={
                                                      val?.working_hours?.[1]
                                                        ?.to || ''
                                                    }
                                                    readOnly={
                                                      ActionType === 'view'
                                                    }
                                                  />
                                                </Form.Group>
                                              </>
                                            ) : (
                                              ''
                                            )}
                                            {/* {ActionType === "add" ? ( */}
                                            {ActionType !== 'view' ? (
                                              val.split ? (
                                                <Nav.Link
                                                  className='working-days-split-link'
                                                  onClick={() =>
                                                    handleWorkingService(
                                                      key,
                                                      'continuous'
                                                    )
                                                  }
                                                >
                                                  <MdChevronLeft />{' '}
                                                  {translate(
                                                    'continuous_service'
                                                  )}{' '}
                                                </Nav.Link>
                                              ) : (
                                                <Nav.Link
                                                  className='working-days-split-link'
                                                  onClick={() =>
                                                    handleWorkingService(
                                                      key,
                                                      'split'
                                                    )
                                                  }
                                                >
                                                  {translate('Split_Services')}{' '}
                                                  <FiChevronRight />{' '}
                                                </Nav.Link>
                                              )
                                            ) : (
                                              ''
                                            )}
                                            {/* ) : (
                                            ""
                                          ) */}
                                          </div>
                                        </Col>
                                      </Row>
                                    </>
                                  )
                                }
                              )}
                              {/* <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Select All"
                                    onChange={(e) =>
                                      handleWorkingHoursChange(e, "all")
                                    }
                                    checked={CheckedAll}
                                    disabled={ActionType === "view"}
                                  />
                                </div>
                              </Col>
                            </Row> */}
                              {AnySelectedVal === 'hidethissection' ? (
                                <Row>
                                  <Col lg={12}>
                                    <div className='working-schedule-selected'>
                                      <h6>{translate('Your_Selection')} :</h6>
                                      {Object.entries(
                                        AddVehicleWorkingHours
                                      ).map(([key, val]) => {
                                        if (val.Checked) {
                                          var TimeVal = ''
                                          if (
                                            val.working_hours[0]?.from &&
                                            val.working_hours[0]?.to
                                          ) {
                                            TimeVal +=
                                              val.working_hours[0]?.from +
                                              '-' +
                                              val.working_hours[0]?.to
                                          }
                                          if (
                                            val.working_hours[1] &&
                                            val.working_hours[1]?.from &&
                                            val.working_hours[1]?.to
                                          ) {
                                            TimeVal +=
                                              ' and ' +
                                              val.working_hours[1]?.from +
                                              '-' +
                                              val.working_hours[1]?.to
                                          }

                                          return (
                                            <>
                                              <p>
                                                {key}: {TimeVal}
                                              </p>
                                            </>
                                          )
                                        } else return null
                                      })}
                                      <div className='working-schedule-bottom'>
                                        {/* <Button
                                        className="btn save-dark"
                                        variant=""
                                        onClick={() =>
                                          setEditableScheduleName(true)
                                        }
                                        disabled={ActionType === "view"}
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        className="btn save-dark ms-2"
                                        variant=""
                                        onClick={() =>
                                          setEditableScheduleName(false)
                                        }
                                        disabled={ActionType === "view"}
                                      >
                                        edit
                                      </Button> */}

                                        <Form.Group
                                          className='working-schedule-name'
                                          controlId=''
                                        >
                                          <Form.Control
                                            className='custom-input'
                                            type='text'
                                            placeholder={translate('Name_here')}
                                            value={ScheduleName}
                                            onChange={e =>
                                              setScheduleName(e.target.value)
                                            }
                                            readOnly={
                                              EditableScheduleName ||
                                              ActionType === 'view'
                                            }
                                          />
                                        </Form.Group>
                                      </div>
                                    </div>
                                  </Col>
                                </Row>
                              ) : (
                                ''
                              )}
                            </div>
                          </Col>
                        </Row>
                      )}
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer
                  dir={
                    localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'
                  }
                >
                  <div className='model-footer-left'>
                    <Button
                      className='btn-null'
                      variant=''
                      onClick={handleClose}
                    >
                      {translate('Cancel')}
                    </Button>
                  </div>
                  <div className='model-footer-right'>
                    {(ActionType === 'edit' || ActionType !== 'view') &&
                    CheckIsItAccessible('delete', 'vehicle') ? (
                      <Button
                        className='btn-outline'
                        variant=''
                        onClick={() => handleDeleteVehicle(ActionId)}
                      >
                        {translate('Delete')}
                      </Button>
                    ) : (
                      ''
                    )}
                    {ActionType === 'add' ? (
                      <Button
                        className='btn-outline'
                        variant=''
                        onClick={() => handleSaveVehicle('save&add')}
                      >
                        {translate('Save_&_Add_Another')}
                      </Button>
                    ) : (
                      ''
                    )}
                    {ActionType === 'add' || ActionType === 'edit' ? (
                      <Button
                        className='btn-fill'
                        variant=''
                        onClick={() => {
                          if (ActionType === 'edit') {
                            handleUpdateVehicle()
                          } else {
                            handleSaveVehicle('save')
                          }
                        }}
                      >
                        {translate('Save')}
                      </Button>
                    ) : (
                      ''
                    )}
                    {ActionType !== 'view' &&
                      CheckIsItAccessible('change', 'vehicle') && (
                        <Button
                          className='btn-fill'
                          variant=''
                          onClick={() => {
                            handleViewEditAction('edit', ActionId)
                          }}
                        >
                          {translate('Edit')}
                        </Button>
                      )}
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
            <ListTab
                tabs={[
                  { title: "All Vehicles", value: "all" },
                  { title: "My Vehicles", value: "user" },
                  { title: "Shared Vehicles", value: "shared" },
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
                        placeholder={translate('Search')}
                        value={searchString}
                        onChange={e => handleSearch(e.target.value)}
                      />
                    </Form.Group>

                    <div className='filter-box'>
                      <Button
                        variant=''
                        className='btn btn-filter'
                        onClick={() => {
                          setShowFilterModal1(!showFilterModal1)
                        }}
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
                                <Form.Label>{translate('Cities')}</Form.Label>

                                <CustomMultiSelect
                                  options={Cities}
                                  displayValue='name'
                                  selectedValues={FilterVehicleCity}
                                  onSelect={data => setFilterVehicleCity(data)}
                                  onRemove={data => setFilterVehicleCity(data)}
                                  onIt={true}
                                />
                              </Col>
                              {
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Zone")}</Form.Label>
              <CustomMultiSelect
                options={Zones}
                displayValue="name"
                selectedValues={selectedZone}
                onSelect={(data) => setSelectedZone(data)}
                onRemove={(data) => setSelectedZone(data)}
                onIt={true}
              />
            </Col>
          }
          {
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Region")}</Form.Label>
              <CustomMultiSelect
                options={Region}
                displayValue="name"
                selectedValues={selectedRegion}
                onSelect={(data) => setSelectedRegion(data)}
                onRemove={(data) => setSelectedRegion(data)}
                onIt={true}
              />
            </Col>
          }
          {
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Site")}</Form.Label>
              <CustomMultiSelect
                options={Sites}
                displayValue="name"
                selectedValues={selectedSiteId}
                onSelect={(data) => setSelectedSiteId(data)}
                onRemove={(data) => setSelectedSiteId(data)}
              />
            </Col>
          }
            <Col lg={12}>
                        <Form.Group className='mb-3' controlId=''>
                          <Form.Label>
                            {translate('Type')}{' '}
                            <span className='require-star'>*</span>{' '}
                          </Form.Label>
                          <Form.Select
                            value={FilterVehicleType}
                            onChange={e => setFilterVehicleType(e.target.value === 'default' ? null : e.target.value)}
                            disabled={ActionType === 'view'}
                          >
                            <option value="default">{translate('Select_Type')}</option>
                            {allVehicleType?.results &&
                              allVehicleType?.results.length > 0 &&
                              allVehicleType?.results?.map(cityData => {
                                return (
                                  <>
                                    <option value={cityData.id}>
                                      {cityData.name}
                                    </option>
                                  </>
                                )
                              })}
                          </Form.Select>
                        </Form.Group>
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
                                  <option value='Online'>
                                    {translate('Online')}
                                  </option>
                                  <option value='Offline'>
                                    {translate('Offline')}
                                  </option>
                                  <option value='Working'>
                                    {translate('Working')}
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
                                  {createdByOfVehiclesList?.map(data => {
                                    return (
                                      <option value={data?.id}>
                                        {data?.created_by}
                                      </option>
                                    )
                                  })}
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
                                {translate('Apply')}
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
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
                    {buttonVisible ? (
                      <div className='delete-items'>
                        <div>
                          <span>{CheckboxListCount}</span>{' '}
                          {translate('Selected')}
                        </div>
                        {CheckIsItAccessible('delete', 'vehicle') && (
                          <Button
                            className='btn-delete'
                            variant=''
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            {translate('Delete_Selected')}
                          </Button>
                        )}
                      </div>
                    ) : (
                      <>
                          <>
                         
                          <Button
                          disabled={pendingProcess}

                                    variant=''
                                    className='btn invite-user-btn'
                                    onClick={() => {
                                      generateDoc()
                                     }}
                                  >
                                   {pendingProcess
                              ? translate("Exporting")
                              : translate("Export List")}
                                  </Button>
                         
                            {CheckIsItAccessible('add', 'vehicle') && (
                              <>
                                {!isExpired && (
                                  <Button
                                    variant=''
                                    className='btn invite-user-btn'
                                    onClick={() => {
                                      setUploadCsvVisible(true)
                                    }}
                                  >
                                    <img src={ImportCSV} alt='' />{' '}
                                    {translate('Import_from_CSV')}
                                  </Button>
                                )}
                                {!isExpired && (
                                  <Button
                                    variant=''
                                    className='btn btn-fill'
                                    onClick={handleAddVehicle}
                                  >
                                    <MdOutlineAdd /> {translate('Add_Vehicle')}
                                  </Button>
                                )}
                              </>
                            )}
                          </>
                      </>
                    )}
                  </div>
                </div>
                <div className='dashboard-table vehicles-list-table'>
                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {' '}
                          <Form.Check
                            className='table-check-box'
                            aria-label='option 1'
                            onChange={e => handleAllChange(e)}
                          />
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('Name')}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('Licence plate')}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('Type')}
                        </th>
                        {/* <th style={getLanguageBasedAlignmentTable()}>{translate("Customer")}</th> */}
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('Driver')}
                        </th>
                        {/* <th style={getLanguageBasedAlignmentTable()}>{translate("Working_Shift")}</th> */}
                        {CheckIsItAccessible('assignCustomer', 'customer') && (
                          <th style={getLanguageBasedAlignmentTable()}>
                            {translate('Customer')}
                          </th>
                        )}
                        {/* <th style={getLanguageBasedAlignmentTable()}>Driver</th> */}
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('CREATED_BY')}
                        </th>
                        {/* <th style={getLanguageBasedAlignmentTable()}>{translate("CREATED_AT")}</th> */}
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate('Action')}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {allVehicle?.results?.length > 0 &&
                        allVehicle?.results?.map((data, index) => {
                          return (
                            <>
                              <tr>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data.disable_action === false &&
                                  data?.is_shared === false &&     (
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
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <p className='name-key'>
                                    {data.vehicle_name}
                                  </p>
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <p className='name-key'>
                                    {data.licence_plate}
                                  </p>
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data?.vehicle_type?.name}
                                </td>
                                {/* <td style={getLanguageBasedAlignmentTable()}>{data?.customer && !!data?.customer.length && data?.customer[0]?.customer_name}</td> */}
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data?.drivers &&
                                    !!data?.drivers.length &&
                                    data?.drivers
                                      .map(
                                        el =>
                                          `${el?.first_name} ${el?.first_name} ${el?.last_name}`
                                      )
                                      .join(', ')}
                                </td>

                                {/* <td style={getLanguageBasedAlignmentTable()}>
                                  {data.schedule &&
                                    Object.entries(data.schedule).length > 0 ? (
                                    <div className="tableBadge">
                                      <Badge
                                        className="tableBadge-schedule"
                                        bg=""
                                        onClick={() => schedule(data.id)}
                                        // onMouseLeave={() => setShowText(false)}
                                        style={{ cursor: "pointer" }}
                                      >
                                        {translate("See_Schedule")}
                                      </Badge>
                                      {showText &&
                                        ScheduleDataId === data.id ? (
                                        <div className="schedule-box">
                                          <ul>
                                            {data.schedule &&
                                              Object.entries(data.schedule).map(
                                                ([key, val]) => {
                                                  return (
                                                    <li>
                                                      {key} :{" "}
                                                      {val.working_hours.map(
                                                        (hours) => (
                                                          <>
                                                            <span>
                                                              {hours.from}-
                                                              {hours.to}
                                                            </span>
                                                            {val.split ? (
                                                              <br />
                                                            ) : (
                                                              ""
                                                            )}
                                                          </>
                                                        )
                                                      )}
                                                    </li>
                                                  );
                                                }
                                              )}
                                          </ul>
                                        </div>
                                      ) : null}
                                    </div>
                                  ) : (
                                    ""
                                  )}
                                </td> */}
                                {CheckIsItAccessible(
                                  'assignCustomer',
                                  'customer'
                                ) && (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {data.customer.map(custData => (
                                      <div className='customer-detail'>
                                        <p>{custData?.customer_name}</p>
                                      </div>
                                    ))}
                                  </td>
                                )}
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data?.created_by?.email}
                                </td>
                                {/* <td style={getLanguageBasedAlignmentTable()}>
                                  <p className="date-data">
                                    {moment(data.updated_at).format(
                                      "DD-MM-YYYY hh:mm:ss"
                                    )}
                                  </p>
                                </td> */}
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <Dropdown className='action-dropdown'>
                                    <Dropdown.Toggle
                                      variant=''
                                      id='dropdown-basic'
                                    >
                                      {' '}
                                      {translate('Action')}{' '}
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                      {CheckIsItAccessible(
                                        'view',
                                        'vehicle'
                                      ) && (
                                        <Dropdown.Item
                                          href='#'
                                          onClick={() =>
                                            handleViewEditAction(
                                              'view',
                                              data.id,
                                              data
                                            )
                                          }
                                        >
                                          {translate('View')}{' '}
                                        </Dropdown.Item>
                                      )}
                                      {CheckIsItAccessible(
                                        'change',
                                        'vehicle'
                                      )&& data?.disable_action === false &&
                                      data?.is_shared === false &&     (
                                        <Dropdown.Item
                                          href='#'
                                          onClick={() =>
                                            handleViewEditAction(
                                              'edit',
                                              data.id,
                                              data
                                            )
                                          }
                                        >
                                          {translate('Edit')}
                                        </Dropdown.Item>
                                      )}
                                      {CheckIsItAccessible(
                                        'delete',
                                        'vehicle'
                                      )&& data?.disable_action === false &&
                                      data?.is_shared === false &&     (
                                        <Dropdown.Item
                                          href='#'
                                          onClick={() =>
                                            handleDeleteVehicle(data.id)
                                          }
                                        >
                                          {translate('Delete')}{' '}
                                        </Dropdown.Item>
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
                        currentPage={CurrentPageVehicles}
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

          <CSVModule
            visibility={uploadCsvVisible}
            setVisibility={setUploadCsvVisible}
            onSuccess={() => dispatch(getAllVehicles(CurrentPageVehicles, PageSize,null,null,null,active))}
            uploadURL={'/fleet/uploadVehicleCSV/'}
            downloadURL={'fleet/download_file/vehicle_template.csv'}
          />
          {/* Delete Single Vehicle Modal */}
          <Modal
            className='delete-location'
            show={showDeleteModal}
            onHide={deleteModalHandleClose}
            dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
          >
            <Modal.Header closeButton>
              <Modal.Title>{translate('Delete_Vehicle')}</Modal.Title>
            </Modal.Header>
            <Modal.Body
              dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
            >
              {translate('Are_you_sure_you_want_to_delete_this_Vehicle?')}
            </Modal.Body>
            <Modal.Footer
              dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
            >
              <Button
                variant=''
                className='btn-null'
                onClick={deleteModalHandleClose}
              >
                {' '}
                {translate('Cancel')}
              </Button>
              <Button
                variant=''
                className='delete'
                onClick={() => deleteVehicle(ActionId)}
              >
                {' '}
                {translate('Delete')}{' '}
              </Button>
            </Modal.Footer>
          </Modal>
          {/* Delete Multiple Vehicle Modal */}
          <Modal
            className='delete-location'
            show={ShowMultipleDeleteModal}
            onHide={handleMultipleDeleteModalClose}
            dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
          >
            <Modal.Header closeButton>
              {' '}
              <Modal.Title>{translate('Delete_Vehicles')}</Modal.Title>
            </Modal.Header>
            <Modal.Body
              dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
            >
              {' '}
              {translate(
                'Are_you_sure_you_want_to_delete_all_selected_Vehicles?'
              )}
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
                onClick={deleteSelectedVehicle}
              >
                {translate('Delete')}{' '}
              </Button>
            </Modal.Footer>
          </Modal>
        </Container>
      </div>
      <ToastContainer />
    </LayoutContainer>
  )
}

export default Vehicles
