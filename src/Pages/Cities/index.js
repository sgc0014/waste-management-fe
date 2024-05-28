import React, { useState, useEffect, useMemo } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Tab,
} from "react-bootstrap";
import deleteicon from "../../assets/images/delete.svg";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CheckIsItAccessible } from "../../Helper.js";
import locationIcon from "../../assets/images/location-icon.svg";
import mapicon from "../../assets/images/activity_zone.png";
import delete_icon from "../../assets/images/delete.svg";
import settings_icon from "../../assets/images/settings.svg";
import addicon from "../../assets/images/add-icon.svg";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addLocation from "../../assets/images/add_location.svg";
import deletec from "../../assets/images/deletec.png";
import CustomPagination from "../../CustomPagination";
import {
  getAllCities,
  getCityDetails,
  getCityContacts,
  addCity,
  setInitialVal,
  deleteCity,
  getCityVehicles,
  postAddCityContact,
  putUpdateCityContact,
  deleteCityContact,
  postAddCustomerToCity,
  postAddVehicleToCity,
  updateCityDetails,
  getAllCreatedByCity,
  getAllCityOperators,
} from "../../Redux/Action/cityAction.js";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import GoogleCityPolygonMap from "../../Components/Map/GoogleCityPolygonMap";
import {
  getAllCustomerNamesList,
  getAllCustomers,
} from "../../Redux/Action/userAction.js";
import "../../Css/Cities.css";
import { useLocation } from "react-router-dom";
import ConfrimModal from "../../Components/ConfirmModal/ConfirmModal";
import { getAllVehicles } from "../../Redux/Action/fleetAction";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { handleShowLoader } from "../../Redux/Action/contractAction.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { AddCityModal } from "./AddCityModal";
import { FilterCityModal } from "./FilterCityModal";
import { DeleteCityModal } from "./DeleteCityModal";
import { EditCityModal } from "./EditCityModal";
import { postAddOperatorToCity } from "./../../Redux/Action/cityAction";
import { translate } from "../../helpers/common";
import DeleteAllCityModal from "./DeleteAllCityModal";
import { getAllVehicleByCustomer } from "@/Redux/Action/fleetTypeAction";

let PageSize = 10;

function Cities() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const browserLocation = useLocation();
  const dispatch = useDispatch();
  const {
    allCity,
    successAddedCities,
    successDeletedCity,
    selectedCityDetails,
    selectedCityContacts: cityContacts,
    selectedCityVehicles,
    addedContactResponse,
    updatedContactResponse,
    deletedContactResponse,
    addCustomerToCityResponse,
    addOperatorToCityResponse,
    //addVehicleToCityResponse,
    currentAction,
    // successUpdatedCity,
    singleCityLoading,
    updateCityDetailsError,
    addCustomerToCityError,
    addOperatorToCityError,
    createdByOfCityList,
    allCityOperators,
  } = useSelector((state) => state.cityReducer);
  const { showLoader } = useSelector((state) => state.contractReducer);
  const { total = 0, page = 1 } = allCity;
  const isLoading = showLoader;
  const { allCustomer, allCustomerNamesList } = useSelector(
    (state) => state.userReducer
  );
  const { allVehicle,Vehicles } = useSelector((state) => state.fleetReducer);
  const [addCityshow, setaddCityshow] = useState(false);
  const [editCityshow, seteditCityshow] = useState(false);
  const [addCityContactshow, setaddCityContactshow] = useState(false);
  const [cityDetailsForEdit, setCityDetailsForEdit] = useState({
    CityName: "",
    CityLocation: "",
    AutocompleteList: [],
    selectedOption: {},
    CityCustomer: [],
  });
  const [CityName, setCityName] = useState("");
  const [AutocompleteList, setAutocompleteList] = useState([]);
  const [PolygonCoordinates, setPolygonCoordinates] = useState([]);
  const [selectedOption, setselectedOption] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [ActionId, setActionId] = useState("");
  const [cityId, setCityId] = useState();
  const [ActionType, setActionType] = useState("");
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showVehicleModal, setshowVehicleModal] = useState(false);
  const [editCityContactshow, seteditCityContactshow] = useState(false);
  const [CityCustomer, setCityCustomer] = useState([]);
  const [CityLocation, setCityLocation] = useState("");
  const [VehiclesCount, setVehilesCount] = useState(0);
  const [LocationTypeFilter, setLocationTypeFilter] = useState("");
  const [LocationTypeAndCreatedByFilter] = useState([]);
  const [FilterModal, setFilterModal] = useState(false);
  const [CityFilterModal, setCityFilterModal] = useState(false);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [CustomersFilter, setCustomersFilter] = useState([]);

  // New/Edit City Contact States
  const [cityContactName, setCityContactName] = useState("");
  const [cityContactPosition, setCityContactPosition] = useState("");
  const [cityContactEmail, setCityContactEmail] = useState("");
  const [cityContactPhone, setCityContactPhone] = useState("");
  const [cityContactMobile, setCityContactMobile] = useState("");
  const [cityContactEditID, setCityContactEditID] = useState(null);
  // Confirm Modal States
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confrimModalTitle, setConfirmModalTitle] = useState("");
  const [confrimModalMsg, setConfirmModalMsg] = useState("");
  const [paginationMode, setPaginationMode] = useState("");
  const [searchString, setSearchString] = useState("");
  const [queryString, setQueryString] = useState("");
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [selectedVehicles, setSelectedVehicles] = useState([]);
  const [cityCustomerID, setCityCustomerID] = useState([]);
  const [cityOperatorId, setCityOperatorId] = useState([]);
  const [cityVehicleID, setCityVehicleID] = useState(null);
  const [FilteredCities, setFilteredCities] = useState([]);
  const [selectedCityContacts, setSelectedCityContacts] = useState({});
  const [currentContactsPage, setCurrentContactsPage] = useState(1);
  const debouncedSearch = useDebounce(searchString, 600);
  const [initial, setInitial] = useState(true);
  const [visibilityAddCityOperatorModal, setVisibilityAddCityOperatorModal] =
    useState(false);
  const [selectedCityOperatorList, setSelectedCityOperatorList] = useState([]);
  const [isAllCityOperatorSelected, setAllCityOperatorSelected] =
    useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);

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
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  useEffect(() => {
    setSelectedCityContacts(cityContacts);
    setCurrentContactsPage(cityContacts?.page);
  }, [cityContacts]);

  useEffect(() => {
    // dispatch(setInitialVal());
    dispatch(getAllCities(currentPage, PageSize, "", debouncedSearch));
  }, [browserLocation, debouncedSearch]);

  useEffect(() => {
    if (Object.keys(allCity).includes("results") && initial) {
      CheckIsItAccessible("assignCustomer", "customer") &&
        dispatch(getAllCustomers());
      dispatch(getAllCustomerNamesList());
      dispatch(getAllCreatedByCity());
      dispatch(getAllCityOperators());
      setInitial(false);
    }
  }, [allCity]);

  const editCityHandleClose = () => seteditCityshow(false);
  const addCityHandleShow = () => {
    setCityName("");
    setCityLocation("");
    setAutocompleteList([]);
    setCityCustomer([]);
    setaddCityshow(true);
  };
  const addCityContactHandleClose = () => setaddCityContactshow(false);
  const editCityContactHandleClose = () => seteditCityContactshow(false);
  const addCityContactHandleShow = () => {
    resetCityContactFields();
    setaddCityContactshow(true);
    setCityContactEditID(null);
    // setCityName("");
    // setPolygonCoordinates([]);
    // dispatch(getAllCustomers());
  };
  const handleVehicleModalClose = () => setshowVehicleModal(false);

  const addMarkerToMap = (data) => {
    setCityLocation(data?.display_name);
    setAutocompleteList([]);
    // setCityCoords(coords);
    setselectedOption(data);
  };

  const handleCordinateVal = (coords) => {
    setPolygonCoordinates(coords);
  };

  useEffect(() => {
    if (selectedCityDetails) {
      setCityName(selectedCityDetails.name);
      addMarkerToMap(selectedCityDetails?.city_coordinates);
      let temp = [];
      selectedCityDetails.customer &&
        selectedCityDetails.customer.forEach((custdata) => {
          if (CheckIsItAccessible("assignCustomer", "customer")) {
            allCustomer?.results?.forEach((data) => {
              if (data.id === custdata.id) {
                temp.push({
                  id: data.id,
                  name: data.customer_name,
                });
              }
            });
          } else {
            temp.push({
              id: custdata?.id,
              name: custdata?.name,
            });
          }
        });
      setCityDetailsForEdit({
        CityName: selectedCityDetails.name,
        CityLocation: selectedCityDetails?.city_coordinates?.display_name,
        AutocompleteList: [],
        selectedOption: selectedCityDetails?.city_coordinates,
        CityCustomer: temp,
      });
      setCityCustomer(temp);
    }
  }, [selectedCityDetails, allCustomer]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  useEffect(() => {
    if (successAddedCities.status === 201) {
      toast.success("City created successfully");
      setCurrentPage(1);
      dispatch(getAllCities(currentPage, PageSize, "", ""));
      dispatch(setInitialVal());
      setaddCityshow(false);
    } else if (successAddedCities?.data?.detail) {
      toast.error(successAddedCities?.data?.detail);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddedCities]);

  useEffect(() => {
    if (currentAction === "GET_UPDATED_CITY_DETAILS") {
      toast.success("City updated successfully");
      dispatch(getAllCities(currentPage, PageSize, "", ""));
      dispatch(getCityDetails(ActionId));
      dispatch(setInitialVal());
      editCityHandleClose();
    }
    if (currentAction === "GET_UPDATED_CITY_DETAILS_ERROR") {
      if (typeof updateCityDetailsError.data.detail === "string") {
        toast.error(updateCityDetailsError.data.detail);
      } else toast.error("Something went wrong while updating city details.");

      let temp = [];
      selectedCityDetails.customer &&
        selectedCityDetails.customer.forEach((custdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data.id === custdata.id) {
              temp.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setCityCustomer(temp);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);

  let vehiclesList =!!CityCustomer.length ? Vehicles : allVehicle?.results
  useEffect(() => {
    if (showVehicleModal) {
      if (!!CityCustomer.length) {
        dispatch(getAllVehicleByCustomer(CityCustomer.map((d) => d?.id)));
      } else {
        dispatch(getAllVehicles(1, 99999));
      }
    }
  }, [showVehicleModal]);

  useEffect(() => {
    let vehicles = 0;
    selectedCityVehicles?.results.forEach((item) => {
      item?.vehicle?.forEach((vehicle) => {
        vehicles += 1;
      });
    });

    setVehilesCount(vehicles);
  }, [selectedCityVehicles]);

  const handleCityName = (event) => {
    const cityVal = event.target.value;
    setCityLocation(cityVal);
    if (cityVal !== "") {
      fetch(
        `https://nominatim.openstreetmap.org/search.php?q=${cityVal}&polygon_geojson=1&format=json`
      )
        .then((res) => res.json())
        .then((json) => {
          let filterGeoJsonType = json.filter(function (data) {
            return (
              data.geojson.type === "MultiPolygon" ||
              data.geojson.type === "Polygon"
            );
          });
          setAutocompleteList(filterGeoJsonType);
        });
    }
  };

  const handleDeleteCity = (id) => {
    setActionId(id);
    setshowDeleteModal(true);
  };

  const handleGetCityChange = (id) => {
    setCityId(id);
    setActionId(id);
    dispatch(getCityDetails(id));
    dispatch(getCityContacts(id, 1, PageSize));
    // dispatch(getCityCustomers(id))
    dispatch(getCityVehicles(id));
  };

  useEffect(() => {
    if (successDeletedCity === 204) {
      toast.success("City deleted successfully");
      dispatch(getAllCities(currentPage, PageSize, "", ""));
      setshowDeleteModal(false);
      dispatch(setInitialVal());
      // clearAllCheckbox();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeletedCity]);

  const resetCityContactFields = () => {
    setCityContactName("");
    setCityContactPosition("");
    setCityContactEmail("");
    setCityContactPhone("");
    setCityContactMobile("");
  };

  const handleSaveCityContact = () => {
    if (cityContactName === "") {
      toast.error("Please_Enter_Name");
      return;
    }
    if (cityContactPosition === "") {
      toast.error("Please Enter Position");
      return;
    }
    if (cityContactEmail === "") {
      toast.error("Please Enter Email");
      return;
    }
    if (cityContactPhone === "") {
      toast.error("Please Enter Phone");
      return;
    }
    if (cityContactMobile === "") {
      toast.error("Please Enter Mobile");
      return;
    }
    let apiPayload = {
      name: cityContactName,
      email: cityContactPosition,
      position: cityContactEmail,
      phone: cityContactPhone,
      mobile: cityContactMobile,
      city: cityId,
    };

    if (editCityContactshow && cityContactEditID) {
      dispatch(putUpdateCityContact(cityContactEditID, apiPayload));
      return;
    }
    dispatch(postAddCityContact(apiPayload));
  };

  const handleEditCityContact = (contact) => {
    seteditCityContactshow(true);
    let { name, email, position, phone, mobile, id } = contact;
    setCityContactEditID(id);
    setCityContactName(name);
    setCityContactPosition(position);
    setCityContactEmail(email);
    setCityContactPhone(phone);
    setCityContactMobile(mobile);
  };

  const handleDeleteCityContact = (id) => {
    setConfirmModalTitle("Delete City Contact");
    setConfirmModalMsg("Are you sure you want to delete this Contact?");
    setShowConfirmModal(true);
    setCityContactEditID(id);
  };

  const handleDeleteCityOperator = (id) => {
    if (ActionType === "view") {
      return;
    }
    setConfirmModalTitle("Delete City Operator");
    setConfirmModalMsg("Are you sure you want to delete this city operator?");
    setShowConfirmModal(true);
    setCityCustomerID(id);
  };

  const handleDeleteCityCustomer = (id) => {
    if (ActionType === "view") {
      return;
    }
    setConfirmModalTitle("Delete City Customer");
    setConfirmModalMsg("Are you sure you want to delete this Customer?");
    setShowConfirmModal(true);
    setCityOperatorId(id);
  };

  const handleDeleteCityVehicle = (id) => {
    if (ActionType === "view") {
      return;
    }
    setConfirmModalTitle("Delete City Vehicle");
    setConfirmModalMsg("Are you sure you want to delete this Vehicle?");
    setShowConfirmModal(true);
    setCityVehicleID(id);
  };

  useEffect(() => {
    if (currentAction === "POST_ADD_CITY_CONTACT") {
      if (
        addedContactResponse.status === 200 ||
        addedContactResponse.status === 201
      ) {
        setaddCityContactshow(false);
        resetCityContactFields();
        toast.success("New City Contact Added Successfully");
        if (currentContactsPage === 1) {
          let tempCityContacts = { ...selectedCityContacts };
          if (tempCityContacts?.results?.length >= 10) {
            tempCityContacts["results"].pop();
          }
          tempCityContacts["results"].unshift(addedContactResponse.data);
          tempCityContacts["total"] = tempCityContacts?.total
            ? tempCityContacts?.total + 1
            : 1;
          setSelectedCityContacts(tempCityContacts);
        } else dispatch(getCityContacts(ActionId, 1, PageSize));
      }
    }
    if (currentAction === "PUT_UPDATE_CITY_CONTACT") {
      if (updatedContactResponse.status === 200) {
        seteditCityContactshow(false);
        toast.success("City Contact Updated Successfully");
        let tempCityContacts = { ...selectedCityContacts };
        let currentContacts = [...selectedCityContacts["results"]];
        let editedIndex = currentContacts.findIndex(
          (x) => x.id === updatedContactResponse.data.id
        );
        if (editedIndex > -1) {
          currentContacts[editedIndex] = updatedContactResponse.data;
          tempCityContacts["results"] = currentContacts;
          setSelectedCityContacts(tempCityContacts);
        }
      }
    }
    if (currentAction === "DELETE_CITY_CONTACT") {
      if (
        deletedContactResponse.status === 200 ||
        deletedContactResponse.status === 204
      ) {
        seteditCityContactshow(false);
        setShowConfirmModal(false);
        if (
          selectedCityContacts?.results.length === 1 &&
          currentContactsPage !== 1
        ) {
          dispatch(
            getCityContacts(ActionId, currentContactsPage - 1, PageSize)
          );
          toast.success("City Contact Deleted Successfully");
          return;
        } else if (selectedCityContacts?.results.length < 10) {
          let tempCityContacts = { ...selectedCityContacts };
          let currentContacts = [...selectedCityContacts["results"]];
          let deletedIndex = currentContacts.findIndex(
            (x) => x.id === cityContactEditID
          );
          if (deletedIndex > -1) {
            currentContacts.splice(deletedIndex, 1);
            tempCityContacts["results"] = currentContacts;
            tempCityContacts["total"] = tempCityContacts?.total
              ? tempCityContacts?.total - 1
              : 0;
            setCityContactEditID(null);
            setSelectedCityContacts(tempCityContacts);
          }
        } else
          dispatch(getCityContacts(ActionId, currentContactsPage, PageSize));
        toast.success("City Contact Deleted Successfully");
      }
      //let currentContacts = [...selectedCityContacts['results']]
      //let editedIndex = currentContacts.findIndex((x) => x.id === deletedContactResponse.data.id)
    }

    if (currentAction === "ADD_CUSTOMER_TO_CITY_SUCCESS") {
      setSelectedCustomers([]);
      handleClose();
      toast.success("Customers list updated successfully");
      selectedCityDetails["customer"] = addCustomerToCityResponse["customer"];
      onConfrimModalCancel();
    }
    if (currentAction === "ADD_OPERATOR_TO_CITY_SUCCESS") {
      setSelectedCityOperatorList([]);
      setVisibilityAddCityOperatorModal(false);
      toast.success("Operator list updated successfully");
      selectedCityDetails["city_operators"] =
        addOperatorToCityResponse["city_operators"];
      onConfrimModalCancel();
    }
    if (currentAction === "ADD_VEHICLE_TO_CITY_SUCCESS") {
      setSelectedVehicles([]);
      handleClose();
      toast.success("Vehicles list updated successfully");
      // need to update data here
      dispatch(getCityVehicles(selectedCityDetails.id));
      onConfrimModalCancel();
    }
    if (currentAction === "ADD_CUSTOMER_TO_CITY_ERROR") {
      if (typeof addCustomerToCityError.data.detail === "string") {
        toast.error(addCustomerToCityError.data.detail);
      } else toast.error("Something went wrong while updating customer list.");
    }
    if (currentAction === "ADD_OPERATOR_TO_CITY_ERROR") {
      if (typeof addOperatorToCityError.data.detail === "string") {
        toast.error(addOperatorToCityError.data.detail);
      } else toast.error("Something went wrong while updating operator list.");
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);

  useEffect(() => {
    let currentCustomerIDs = [];
    selectedCityDetails?.customer?.forEach((customer) => {
      if (!currentCustomerIDs.includes(customer.id)) {
        currentCustomerIDs.push(customer.id);
      }
      setSelectedCustomers(currentCustomerIDs);
    });
  }, [selectedCityDetails?.customer]);

  useEffect(() => {
    let currentOperatorIDs = [];
    selectedCityDetails?.city_operators?.forEach((operator) => {
      if (!currentOperatorIDs.includes(operator.id)) {
        currentOperatorIDs.push(operator.id);
      }
      setSelectedCityOperatorList(currentOperatorIDs);
    });
  }, [selectedCityDetails?.city_operators]);

  useEffect(() => {
    let currentVehicleIDs = [];
    selectedCityVehicles?.results?.forEach((result) => {
      result?.vehicle?.forEach((vehicle) => {
        if (!currentVehicleIDs.includes(vehicle.id)) {
          currentVehicleIDs.push(vehicle.id);
        }
      });
      setSelectedVehicles(currentVehicleIDs);
    });
  }, [selectedCityVehicles]);

  const onConfrimModalCancel = () => {
    setShowConfirmModal(false);
  };
  const onConfrimModalOkay = () => {
    if (confrimModalTitle === "Delete City Contact") {
      dispatch(deleteCityContact(cityContactEditID));
    }
    if (confrimModalTitle === "Delete City Customer") {
      let allCurrentCustomer = [...selectedCustomers];
      let index = allCurrentCustomer.findIndex((x) => x === cityCustomerID);
      if (index > -1) {
        allCurrentCustomer.splice(index, 1);
        let payload = {
          city: selectedCityDetails.id,
          customer: allCurrentCustomer,
        };
        dispatch(postAddCustomerToCity(payload));
      }
    }
    if (confrimModalTitle === "Delete City Operator") {
      let allCurrentCityOperator = [...selectedCityOperatorList];
      let index = allCurrentCityOperator.findIndex((x) => x === cityOperatorId);
      if (index > -1) {
        allCurrentCityOperator.splice(index, 1);
        let payload = {
          city: selectedCityDetails.id,
          city_operators: allCurrentCityOperator,
        };
        dispatch(postAddOperatorToCity(payload));
      }
    }

    if (confrimModalTitle === "Delete City Vehicle") {
      let allCurrentVehicle = [...selectedVehicles];
      let index = allCurrentVehicle.findIndex((x) => x === cityVehicleID);
      if (index > -1) {
        allCurrentVehicle.splice(index, 1);
        let payload = {
          city: selectedCityDetails.id,
          vehicle: allCurrentVehicle,
        };
        dispatch(postAddVehicleToCity(payload));
      }
    } else onConfrimModalCancel();
  };

  function handleChecked(e, selectedValues, allValues, setState) {
    let check = selectedValues;
    let idCheck = e.target.value;

    if (idCheck === "all") {
      if (check.length === allValues.length) {
        check = [];
      } else {
        check = [];
        allValues.map((member) => check.push(member.id));
      }
    } else if (check.includes(Number(idCheck))) {
      var index = selectedValues.indexOf(Number(idCheck));
      if (index > -1) {
        check.splice(index, 1);
      }
    } else {
      check.push(Number(idCheck));
    }
    setState([...check]);
  }

  const handleAddCustomerToCity = () => {
    let payload = {
      city: selectedCityDetails.id,
      customer: selectedCustomers,
    };
    dispatch(postAddCustomerToCity(payload));
  };

  const handleAddOperatorToCity = () => {
    let payload = {
      city: selectedCityDetails.id,
      city_operators: selectedCityOperatorList,
    };
    dispatch(postAddOperatorToCity(payload));
  };

  const handleAddVehicleToCity = () => {
    let payload = {
      city: selectedCityDetails.id,
      vehicle: selectedVehicles,
    };
    dispatch(postAddVehicleToCity(payload));
  };

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
    setPaginationMode("search");
  };

  useEffect(() => {
    dispatch(handleShowLoader(false));
    // setCurrentPage(page);
  }, [allCity]);

  const hanldePageChange = (page) => {
    dispatch(handleShowLoader(true));
    if (page !== currentPage) {
      setCurrentPage(page);
      if (paginationMode === "search") {
        dispatch(getAllCities(page, PageSize, "", searchString));
        return;
      }
      if (paginationMode === "filter") {
        dispatch(getAllCities(page, PageSize, queryString, ""));
        return;
      }
      dispatch(getAllCities(page, PageSize));
    }
  };

  const handleContactsPageChange = (page) => {
    if (page !== selectedCityContacts.page) {
      setCurrentContactsPage(page);
      dispatch(getCityContacts(ActionId, page, PageSize));
    }
  };

  const handleCityFilterModal = () => {
    if (!CityFilterModal) {
      setCityFilterModal(true);
    } else setCityFilterModal(false);
  };

  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };

  const handleAllChange = (e) => {
    let newDatas = [];

    allCity?.results?.forEach((data) => {
      if (CheckboxList.length > 0) {
        newDatas = CheckboxList?.forEach((Checkbox) => {
          return { ...Checkbox, [data.id]: e.target.checked };
        });
      } else {
        newDatas = { ...newDatas, [data.id]: e.target.checked };
      }
    });
    setCheckboxList(newDatas);
  };

  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  const handleMultipleLocationDelete = () => {
    console.log("CheckboxList", CheckboxList);
    const Ids =
      Object.keys(CheckboxList) &&
      Object.keys(CheckboxList)
        .map((el) => el)
        .join(",");
    dispatch(deleteCity(Ids));

    setShowMultipleDeleteModal(false);
    setbuttonVisible(false);
    setCheckboxList([]);
  };
  return (
    <LayoutContainer>
      <ConfrimModal
        show={showConfirmModal}
        onCancel={onConfrimModalCancel}
        onOkay={onConfrimModalOkay}
        title={confrimModalTitle}
        message={confrimModalMsg}
        okButtonTitle="Delete"
      />
      <DeleteAllCityModal
        ShowMultipleDeleteModal={ShowMultipleDeleteModal}
        handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
        handleMultipleLocationDelete={handleMultipleLocationDelete}
      />
      <div className="dashboard-view">
        {singleCityLoading || isLoading ? (
          <div className="loader-box">
            <div className="loader"></div>
          </div>
        ) : null}
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <Modal
                className="new-wastemgmt-model add-customer-model"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {translate("Add_Customer(s)_to")}{" "}
                    <span>{selectedCityDetails?.name}</span>
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <div className="dashboard-table-box">
                    <div className="dashboard-table customers-list-table">
                      <Table responsive>
                        <thead>
                          <tr>
                            <th>
                              <Form.Check
                                className="table-check-box"
                                aria-label="option 1"
                                value="all"
                                checked={
                                  allCustomer?.results?.length ===
                                    selectedCustomers.length &&
                                  selectedCustomers.length > 0
                                }
                                onChange={(e) =>
                                  handleChecked(
                                    e,
                                    selectedCustomers,
                                    allCustomer?.results,
                                    setSelectedCustomers
                                  )
                                }
                              />
                            </th>
                            <th>{translate("CUSTOMER_Name")}</th>
                            <th>{translate("TYPE")}</th>
                            <th>{translate("City")}</th>
                            <th>{translate("Zone")}</th>
                            {/* <th>CONTACT INFORMATION</th> */}
                            <th>{translate("CREATED_BY")}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {allCustomer?.results?.map((customer, index) => {
                            return (
                              <tr key={index}>
                                <td>
                                  <Form.Check
                                    className="table-check-box"
                                    aria-label="option 1"
                                    value={customer.id}
                                    checked={selectedCustomers.includes(
                                      customer.id
                                    )}
                                    onChange={(e) =>
                                      handleChecked(
                                        e,
                                        selectedCustomers,
                                        allCustomer?.results,
                                        setSelectedCustomers
                                      )
                                    }
                                  />
                                </td>
                                <td>{customer?.customer_name}</td>
                                <td>{customer?.customer_type?.name}</td>
                                <td>
                                  {customer?.city?.map((item, index) => (
                                    <>
                                      <span key={index}>{item?.name}</span>
                                      <br />
                                    </>
                                  ))}
                                </td>
                                <td>
                                  {customer?.zones?.map((item, index) => (
                                    <span className="table-badge" key={index}>
                                      {item?.name}
                                    </span>
                                  ))}
                                </td>
                                {/* <td></td> */}
                                <td>{customer?.created_by?.username}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </Table>
                    </div>
                  </div>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="london-btn btn-null me-3"
                      variant="#fff"
                      onClick={() => handleAddCustomerToCity()}
                      disabled={selectedCustomers?.length === 0}
                    >
                      <img src={addicon} alt="" />
                      {translate("Add_Selected")} ({selectedCustomers?.length})
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
            <Col lg={12}>
              <Modal
                className="new-wastemgmt-model add-customer-model"
                show={visibilityAddCityOperatorModal}
                onHide={() => setVisibilityAddCityOperatorModal(false)}
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {translate("Add_City_Operator(s)_to")}
                    <span>{selectedCityDetails?.name}</span>
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <div className="dashboard-table-box">
                    <div className="dashboard-table customers-list-table">
                      <Table responsive>
                        <thead>
                          <tr>
                            <th>
                              <Form.Check
                                className="table-check-box"
                                aria-label="option 1"
                                value="all"
                                checked={
                                  allCityOperators?.results?.length ===
                                    selectedCityOperatorList.length &&
                                  selectedCityOperatorList.length > 0
                                }
                                onChange={(e) =>
                                  handleChecked(
                                    e,
                                    selectedCityOperatorList,
                                    allCityOperators?.results,
                                    setSelectedCityOperatorList
                                  )
                                }
                              />
                            </th>
                            <th>{translate("First_Name")}</th>
                            <th>{translate("Last_Name")}</th>
                            <th>{translate("Email")}</th>
                            <th>{translate("Created_By")}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {allCityOperators?.results?.map(
                            (cityOperator, index) => {
                              return (
                                <tr key={index}>
                                  {selectedCityOperatorList.includes(
                                    cityOperator.id
                                  )}
                                  <td>
                                    <Form.Check
                                      className="table-check-box"
                                      aria-label="option 1"
                                      value={cityOperator.id}
                                      checked={selectedCityOperatorList.includes(
                                        cityOperator.id
                                      )}
                                      onChange={(e) => {
                                        handleChecked(
                                          e,
                                          selectedCityOperatorList,
                                          allCityOperators?.results,
                                          setSelectedCityOperatorList
                                        );
                                      }}
                                    />
                                  </td>
                                  <td>{cityOperator?.first_name}</td>
                                  <td>{cityOperator?.last_name}</td>
                                  <td>{cityOperator?.email}</td>
                                  <td>{cityOperator?.created_by?.email}</td>
                                </tr>
                              );
                            }
                          )}
                        </tbody>
                      </Table>
                    </div>
                  </div>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="london-btn btn-null me-3"
                      variant="#fff"
                      onClick={() => handleAddOperatorToCity()}
                      disabled={selectedCityOperatorList?.length === 0}
                    >
                      <img src={addicon} alt="" />
                      {translate("Add_Selected")} (
                      {selectedCityOperatorList?.length})
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>

            <Col lg={12}>
              <Modal
                className="new-wastemgmt-model add-customer-model"
                show={showVehicleModal}
                onHide={handleVehicleModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {translate("Add_Vehicle(s)_to")}{" "}
                    <span>{selectedCityDetails?.name}</span>
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <div className="dashboard-table-box">
                    <div className="dashboard-table customers-list-table ">
                      <Table responsive>
                        <thead>
                          <tr>
                            <th>
                              <Form.Check
                                className="table-check-box"
                                aria-label="option 1"
                                value="all"
                                checked={
                                  vehiclesList?.length ===
                                    selectedVehicles.length &&
                                  selectedVehicles.length > 0
                                }
                                onChange={(e) =>
                                  handleChecked(
                                    e,
                                    selectedVehicles,
                                    vehiclesList,
                                    setSelectedVehicles
                                  )
                                }
                              />
                            </th>
                            <th>{translate("Name")}</th>
                            <th>{translate("TYPE")}</th>
                            <th>{translate("CUSTOMER")}</th>
                            <th>{translate("WORKING_shift")}</th>
                            <th>{translate("DRIVER")}</th>
                            <th>{translate("CREATED_BY")}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {vehiclesList?.map((vehicle, index) => {
                            return (
                              <tr key={index}>
                                <td>
                                  <Form.Check
                                    className="table-check-box"
                                    aria-label="option 1"
                                    value={vehicle.id}
                                    checked={selectedVehicles.includes(
                                      vehicle.id
                                    )}
                                    onChange={(e) =>
                                      handleChecked(
                                        e,
                                        selectedVehicles,
                                        vehiclesList,
                                        setSelectedVehicles
                                      )
                                    }
                                  />
                                </td>
                                <td className="add-vechicle-active">
                                  {vehicle?.vehicle_name}
                                </td>
                                <td>{vehicle?.vehicle_type?.name}</td>
                                <td>
                                  {vehicle?.customer?.map((customer, key) => (
                                    <span key={key}>{customer?.name}</span>
                                  ))}
                                </td>
                                <td>
                                  <span className="table-badge city-badge">
                                    See Schedule{" "}
                                  </span>
                                </td>
                                <td>
                                  {vehicle?.driver?.map((driver, key) => (
                                    <span className="driver-name" key={key}>
                                      {driver?.name}
                                    </span>
                                  ))}
                                </td>
                                <td>{vehicle?.created_by?.email}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </Table>
                    </div>
                  </div>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      onClick={() => handleAddVehicleToCity()}
                      className="london-btn btn-null"
                      variant="#fff"
                    >
                      <img src={addicon} alt="" />
                      {translate("Add_Selected")}
                    </Button>
                    <Button className="add-new-customer-modal-in">
                      {translate("Αdd_New_Customer")}
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

          <EditCityModal
            visibility={editCityshow}
            onHide={() => seteditCityshow(false)}
            ActionId={ActionId}
            cityDetailsForEdit={cityDetailsForEdit}
          />

          <Row>
            <Col xl={4} lg={12} md={4}>
              <div className="zone-list-wrp cities-list-wrp">
                <div className="zone-top">
                  {CheckIsItAccessible("add", "city") && (
                    <Button className="zone-btn" onClick={addCityHandleShow}>
                      + {translate("Add_City")}
                    </Button>
                  )}
                  {addCityshow && (
                    <AddCityModal
                      visibility={addCityshow}
                      onHide={() => setaddCityshow(false)}
                    />
                  )}

                  <div className="zone-list-search-filter">
                    <Form.Group className="search-box" controlId="">
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder={translate("Search")}
                        value={searchString}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </Form.Group>
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="filter-icon"
                        onClick={handleCityFilterModal}
                      >
                        <HiFilter />
                      </Button>
                      {CityFilterModal && (
                        <FilterCityModal
                          PageSize={PageSize}
                          onHide={() => setCityFilterModal(false)}
                          setPaginationMode={setPaginationMode}
                          CustomersOptions={CustomersOptions}
                          setCustomersOptions={setCustomersOptions}
                          CustomersFilter={CustomersFilter}
                          setCustomersFilter={setCustomersFilter}
                          CreatedByFilter={CreatedByFilter}
                          setCreatedByFilter={setCreatedByFilter}
                        />
                      )}
                    </div>
                  </div>
                </div>
                <div className="zone-list">
                  <ul className="zone-list-data">
                    <li style={{ alignItems: "center" }}>
                      <div className="table-check-box">
                        <input
                          aria-label="option 1"
                          type="checkbox"
                          className="form-check-input"
                          onChange={(e) => handleAllChange(e)}
                        />
                      </div>
                      <div className="left-items">
                        <p>{translate("CITY_Name")}</p>
                      </div>
                      {
                        <div
                          className="delete-items"
                          style={{ opacity: buttonVisible ? 1 : 0 }}
                        >
                          {CheckIsItAccessible("delete", "container") && (
                            <Button
                              className="btn-delete"
                              variant=""
                              onClick={() => setShowMultipleDeleteModal(true)}
                              disabled={!buttonVisible}
                            >
                              <RiDeleteBin6Line />
                            </Button>
                          )}
                        </div>
                      }
                    </li>
                    {allCity?.results?.length > 0 &&
                      allCity?.results?.map((data, index) => {
                        return (
                          <>
                            <li>
                              <div className="table-check-box">
                                <input
                                  aria-label="option 1"
                                  type="checkbox"
                                  className="form-check-input"
                                  onChange={(e) =>
                                    handleSingleChecked(e, data.id)
                                  }
                                  checked={CheckboxList[data.id]}
                                />
                              </div>
                              <div
                                role="button"
                                className="left-items"
                                onClick={() => {
                                  handleGetCityChange(data.id);
                                  setActionType("view");
                                }}
                              >
                                <p>{data.name}</p>
                              </div>
                              <div className="right-items">
                                {data.disable_action === false &&
                                  CheckIsItAccessible("edit", "city") && (
                                    <Nav.Link
                                      onClick={() => {
                                        handleGetCityChange(data.id);
                                        setActionType("edit");
                                      }}
                                    >
                                      <AiOutlineSetting />
                                    </Nav.Link>
                                  )}
                                {data.disable_action === false &&
                                  CheckIsItAccessible("delete", "city") && (
                                    <Nav.Link
                                      onClick={() => handleDeleteCity(data.id)}
                                    >
                                      <RiDeleteBin6Line />
                                    </Nav.Link>
                                  )}
                              </div>
                            </li>
                          </>
                        );
                      })}
                  </ul>
                </div>
                <div className="zone-pagination">
                  <div className="pagination-left">
                    <p className="total-zone"></p>
                  </div>
                  <div className="pagination-right">
                    <CustomPagination
                      className="pagination-bar"
                      currentPage={currentPage}
                      totalCount={total}
                      pageSize={PageSize}
                      onPageChange={(page) => hanldePageChange(page)}
                    />
                  </div>
                </div>
              </div>
            </Col>
            <Col xl={8} lg={12} md={8}>
              <Row>
                <Col lg={12}>
                  {selectedCityDetails && (
                    <div className="city-details-box">
                      <div className="city-details-wrp">
                        <div className="city-image">
                          {/* <img src={mapImage} className="img-fluid" alt="" /> */}
                          <GoogleCityPolygonMap
                            option={selectedOption}
                            type="view"
                            id="3"
                          />
                        </div>
                        <div className="city-details-text">
                          <div className="city-location align-items-center">
                            <div className="city-location-left">
                              <h3>{selectedCityDetails?.name}</h3>
                              <p>
                                <img src={locationIcon} alt="" />{" "}
                                {
                                  selectedCityDetails?.city_coordinates
                                    ?.display_name
                                }
                              </p>
                            </div>
                            <div className="city-location-right mb-2">
                              <Button
                                className="city-location-btn-delete"
                                variant=""
                                onClick={() => {
                                  seteditCityshow(true);
                                }}
                                disabled={ActionType === "view"}
                              >
                                {translate("Edit")}
                              </Button>
                            </div>
                          </div>
                          <div className="city-data-box">
                            <div className="data-box">
                              <h5>{selectedCityContacts?.total ?? 0}</h5>
                              <p>{translate("Contacts")}</p>
                            </div>
                            {CheckIsItAccessible(
                              "assignCustomer",
                              "customer"
                            ) && (
                              <div className="data-box">
                                <h5>
                                  {selectedCityDetails?.customer?.length ?? 0}
                                </h5>
                                <p>{translate("Customers")}</p>
                              </div>
                            )}
                            <div className="data-box">
                              <h5>{VehiclesCount ?? 0}</h5>
                              <p>{translate("Vehicles")}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="city-details-tabs">
                        <Tab.Container
                          id="left-tabs-example"
                          defaultActiveKey="overview"
                        >
                          <Row>
                            <Col sm={12}>
                              <Nav
                                variant="pills"
                                activeKey="overview"
                                className="city-details-tabs-list"
                              >
                                <Nav.Item>
                                  <Nav.Link eventKey="overview">
                                    {translate("Overview")}
                                  </Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                  <Nav.Link eventKey="contacts">
                                    {translate("Contacts")}
                                  </Nav.Link>
                                </Nav.Item>
                                {CheckIsItAccessible(
                                  "assignCustomer",
                                  "customer"
                                ) && (
                                  <Nav.Item>
                                    <Nav.Link eventKey="customers">
                                      {translate("Customers")}
                                    </Nav.Link>
                                  </Nav.Item>
                                )}
                                <Nav.Item>
                                  <Nav.Link eventKey="vehicles">
                                    {translate("Vehicles")}
                                  </Nav.Link>
                                </Nav.Item>
                                {localStorage.getItem(
                                  "can_assgin_city_to_operator"
                                ) === "true" && (
                                  <Nav.Item>
                                    <Nav.Link eventKey="cityOperator">
                                      {translate("City Operator")}
                                    </Nav.Link>
                                  </Nav.Item>
                                )}
                              </Nav>
                            </Col>
                          </Row>

                          <Row>
                            <Col sm={12}>
                              <Tab.Content className="city-details-tabs-data">
                                <Tab.Pane eventKey="overview" id="overview">
                                  <Row className="overview-row">
                                    <Col sm={6}>
                                      <h3 className="tab-title">
                                        {translate("Show_on_Map")}
                                      </h3>
                                    </Col>
                                    <Col
                                      sm={6}
                                      className="justify-content-end d-flex"
                                    >
                                      <Button
                                        variant="light"
                                        className="city-location-btn-Show btn"
                                        disabled={ActionType === "view"}
                                      >
                                        {translate("Show")}
                                      </Button>
                                      <Button
                                        variant="light"
                                        className="city-location-btn-clear btn"
                                        disabled={ActionType === "view"}
                                      >
                                        {translate("Clear_Map")}
                                      </Button>
                                    </Col>
                                  </Row>
                                  <Row>
                                    <Col lg={4} md={4}>
                                      <ul className="show-location-list">
                                        <li>
                                          <span className="blue"></span>{" "}
                                          <h5>{translate("Locations_(5)")}</h5>
                                          <Form.Check
                                            type="switch"
                                            className=""
                                            id="custom-switch"
                                            disabled={ActionType === "view"}
                                            checked
                                          />
                                        </li>
                                        <li>
                                          <span className="purple"></span>{" "}
                                          <h5>
                                            {translate("Location")} <br></br>
                                            {translate("Groups_(5)")}
                                          </h5>
                                          <Form.Check
                                            type="switch"
                                            className=""
                                            id="custom-switch"
                                            disabled={ActionType === "view"}
                                            checked
                                          />
                                        </li>
                                        <li>
                                          <span className="grey"></span>{" "}
                                          <h5>{translate("Zone_(5)")}</h5>
                                          <Form.Check
                                            type="switch"
                                            className=""
                                            id="custom-switch"
                                            disabled={ActionType === "view"}
                                          />
                                        </li>
                                        <li>
                                          <span className="light-orange"></span>{" "}
                                          <h5>
                                            {translate("Zone")} <br></br>
                                            {translate("Groups_(5)")}
                                          </h5>
                                          <Form.Check
                                            type="switch"
                                            className=""
                                            id="custom-switch"
                                            disabled={ActionType === "view"}
                                          />
                                        </li>
                                      </ul>
                                    </Col>
                                    <Col lg={8} md={8}>
                                      <div
                                        className="city-map-box"
                                        style={{ height: "440px" }}
                                      >
                                        {/* <img
                                          src={mapImage}
                                          alt=""
                                          className="img-fluid"
                                        /> */}
                                        <GoogleCityPolygonMap
                                          option={selectedOption}
                                          handleCordinateVal={
                                            handleCordinateVal
                                          }
                                          id="5"
                                        />
                                      </div>
                                    </Col>
                                  </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="contacts" id="contacts">
                                  <Row>
                                    <Col lg={12}>
                                      <div className="add-contact">
                                        <p>{translate("City_Contacts")}</p>
                                        <Button
                                          className="btn-add-contact btn"
                                          variant=""
                                          onClick={addCityContactHandleShow}
                                          disabled={ActionType === "view"}
                                        >
                                          + {translate("Add_Contact")}
                                        </Button>

                                        <Modal
                                          show={addCityContactshow}
                                          onHide={addCityContactHandleClose}
                                          className="add-new-city"
                                        >
                                          <Modal.Header closeButton>
                                            <Modal.Title>
                                              {translate(
                                                "Add_New_City_Contact"
                                              )}
                                            </Modal.Title>
                                          </Modal.Header>
                                          <Modal.Body>
                                            <div className=".new-wastemgmt-model">
                                              <Row>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-3"
                                                    controlId="formBasicEmail"
                                                  >
                                                    <Form.Label>
                                                      {translate("Name")}
                                                      <span className="require-star">
                                                        *
                                                      </span>{" "}
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="Text"
                                                      placeholder={translate(
                                                        "Name_Here"
                                                      )}
                                                      value={cityContactName}
                                                      onChange={(e) =>
                                                        setCityContactName(
                                                          e.target.value
                                                        )
                                                      }
                                                      disabled={
                                                        ActionType === "view"
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-3"
                                                    controlId="formBasicEmail"
                                                  >
                                                    <Form.Label>
                                                      {translate("Position")}
                                                      <span className="require-star">
                                                        *
                                                      </span>{" "}
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="Text"
                                                      placeholder={translate(
                                                        "Position_Here"
                                                      )}
                                                      value={
                                                        cityContactPosition
                                                      }
                                                      onChange={(e) =>
                                                        setCityContactPosition(
                                                          e.target.value
                                                        )
                                                      }
                                                      disabled={
                                                        ActionType === "view"
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-3"
                                                    controlId="formBasicEmail"
                                                  >
                                                    <Form.Label>
                                                      {" "}
                                                      {translate("Email")}
                                                      <span className="require-star">
                                                        *
                                                      </span>{" "}
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="Text"
                                                      placeholder={translate(
                                                        "Email_Here"
                                                      )}
                                                      value={cityContactEmail}
                                                      onChange={(e) =>
                                                        setCityContactEmail(
                                                          e.target.value
                                                        )
                                                      }
                                                      disabled={
                                                        ActionType === "view"
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-3"
                                                    controlId="formBasicEmail"
                                                  >
                                                    <Form.Label>
                                                      {translate("Phone")}
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="tel"
                                                      placeholder={translate(
                                                        "Phone_Here"
                                                      )}
                                                      value={cityContactPhone}
                                                      onChange={(e) =>
                                                        setCityContactPhone(
                                                          e.target.value
                                                        )
                                                      }
                                                      disabled={
                                                        ActionType === "view"
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-3"
                                                    controlId="formBasicEmail"
                                                  >
                                                    <Form.Label>
                                                      {translate("Mobile")}{" "}
                                                      <span className="require-star">
                                                        *
                                                      </span>{" "}
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="number"
                                                      placeholder={translate(
                                                        "Mobile Here"
                                                      )}
                                                      value={cityContactMobile}
                                                      onChange={(e) =>
                                                        setCityContactMobile(
                                                          e.target.value
                                                        )
                                                      }
                                                      disabled={
                                                        ActionType === "view"
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                              </Row>
                                            </div>
                                          </Modal.Body>
                                          <Modal.Footer>
                                            <div className="model-footer-left">
                                              <Button
                                                className="btn-null"
                                                variant=""
                                                onClick={
                                                  addCityContactHandleClose
                                                }
                                              >
                                                {translate("Close")}
                                              </Button>
                                            </div>
                                            <div className="model-footer-right">
                                              {/* <Button
                                              className="btn-fill"
                                              variant=""
                                              onClick={
                                                addCityContactHandleClose
                                              }
                                            >
                                              Delete
                                            </Button> */}
                                              <Button
                                                className="btn-fill"
                                                variant=""
                                                onClick={handleSaveCityContact}
                                                disabled={ActionType === "view"}
                                              >
                                                {translate("Save")}
                                              </Button>
                                            </div>
                                          </Modal.Footer>
                                        </Modal>
                                      </div>
                                    </Col>
                                    <Row>
                                      {selectedCityContacts?.results &&
                                        selectedCityContacts?.results?.map(
                                          (customer, index) => (
                                            <Col lg={6} key={index}>
                                              <div className="contact-box">
                                                <div className="contact-profile-image">
                                                  <img alt="" />
                                                </div>
                                                <div className="contact-profile-details">
                                                  <h3>{customer.name}</h3>
                                                  <p>{customer.email}</p>
                                                  <p className="contact-email-id">
                                                    {customer.phone}
                                                  </p>

                                                  <Button
                                                    className="btn-edit"
                                                    variant=""
                                                    onClick={() => {
                                                      handleEditCityContact(
                                                        customer
                                                      );
                                                    }}
                                                    disabled={
                                                      ActionType === "view"
                                                    }
                                                  >
                                                    <img
                                                      src={settings_icon}
                                                      alt=""
                                                      className="me-2"
                                                    />
                                                    {translate("Edit")}
                                                  </Button>

                                                  <Button
                                                    className="btn-remove"
                                                    variant=""
                                                    onClick={() =>
                                                      handleDeleteCityContact(
                                                        customer.id
                                                      )
                                                    }
                                                    disabled={
                                                      ActionType === "view"
                                                    }
                                                  >
                                                    <img
                                                      src={deletec}
                                                      alt=""
                                                      className="me-2"
                                                    />{" "}
                                                    {translate("Remove")}
                                                  </Button>
                                                </div>
                                              </div>
                                            </Col>
                                          )
                                        )}
                                      <Modal
                                        show={editCityContactshow}
                                        onHide={editCityContactHandleClose}
                                        className="add-new-city"
                                      >
                                        <Modal.Header closeButton>
                                          <Modal.Title>
                                            {translate("Edit_City_Contact")}
                                          </Modal.Title>
                                        </Modal.Header>
                                        <Modal.Body>
                                          <div className=".new-wastemgmt-model">
                                            <Row>
                                              <Col lg={12}>
                                                <Form.Group
                                                  className="mb-3"
                                                  controlId="formBasicEmail"
                                                >
                                                  <Form.Label>
                                                    {translate("Name")}{" "}
                                                    <span className="require-star">
                                                      *
                                                    </span>{" "}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type="Text"
                                                    placeholder={translate(
                                                      "Name"
                                                    )}
                                                    value={cityContactName}
                                                    onChange={(e) =>
                                                      setCityContactName(
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Form.Group>
                                              </Col>
                                              <Col lg={12}>
                                                <Form.Group
                                                  className="mb-3"
                                                  controlId="formBasicEmail"
                                                >
                                                  <Form.Label>
                                                    {translate("Position")}{" "}
                                                    <span className="require-star">
                                                      *
                                                    </span>{" "}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type="Text"
                                                    placeholder={translate(
                                                      "Position_Here"
                                                    )}
                                                    value={cityContactPosition}
                                                    onChange={(e) =>
                                                      setCityContactPosition(
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Form.Group>
                                              </Col>
                                              <Col lg={12}>
                                                <Form.Group
                                                  className="mb-3"
                                                  controlId="formBasicEmail"
                                                >
                                                  <Form.Label>
                                                    {" "}
                                                    {translate("Email")}
                                                    <span className="require-star">
                                                      *
                                                    </span>{" "}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type="Text"
                                                    placeholder={translate(
                                                      "Email"
                                                    )}
                                                    value={cityContactEmail}
                                                    onChange={(e) =>
                                                      setCityContactEmail(
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Form.Group>
                                              </Col>
                                              <Col lg={12}>
                                                <Form.Group
                                                  className="mb-3"
                                                  controlId="formBasicEmail"
                                                >
                                                  <Form.Label>
                                                    {translate("Phone")}
                                                    <span className="require-star">
                                                      *
                                                    </span>{" "}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type="Text"
                                                    placeholder="Phone Number"
                                                    value={cityContactPhone}
                                                    onChange={(e) =>
                                                      setCityContactPhone(
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Form.Group>
                                              </Col>
                                              <Col lg={12}>
                                                <Form.Group
                                                  className="mb-3"
                                                  controlId="formBasicEmail"
                                                >
                                                  <Form.Label>
                                                    {translate("Mobile")}{" "}
                                                    <span className="require-star">
                                                      *
                                                    </span>{" "}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type="Text"
                                                    placeholder={translate(
                                                      "Mobile_Number"
                                                    )}
                                                    value={cityContactMobile}
                                                    onChange={(e) =>
                                                      setCityContactMobile(
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Form.Group>
                                              </Col>
                                            </Row>
                                          </div>
                                        </Modal.Body>
                                        <Modal.Footer>
                                          <div className="model-footer-left">
                                            <Button
                                              className="btn-null"
                                              variant=""
                                              onClick={
                                                editCityContactHandleClose
                                              }
                                            >
                                              {translate("Close")}
                                            </Button>
                                          </div>
                                          <div className="model-footer-right">
                                            <Button
                                              className="btn-outline"
                                              variant=""
                                              onClick={() =>
                                                handleDeleteCityContact(
                                                  cityContactEditID
                                                )
                                              }
                                            >
                                              {translate("Delete")}
                                            </Button>
                                            <Button
                                              className="btn-fill"
                                              variant=""
                                              onClick={handleSaveCityContact}
                                            >
                                              {translate("Save")}
                                            </Button>
                                          </div>
                                        </Modal.Footer>
                                      </Modal>
                                      <div className="pagination-right">
                                        <CustomPagination
                                          className="pagination-bar"
                                          currentPage={
                                            selectedCityContacts?.page
                                          }
                                          totalCount={
                                            selectedCityContacts?.total
                                          }
                                          pageSize={PageSize}
                                          onPageChange={(page) =>
                                            handleContactsPageChange(page)
                                          }
                                        />
                                      </div>
                                    </Row>
                                  </Row>
                                </Tab.Pane>
                                {CheckIsItAccessible(
                                  "assignCustomer",
                                  "customer"
                                ) && (
                                  <Tab.Pane eventKey="customers" id="customers">
                                    <Row>
                                      <Col lg={6}>
                                        <p className="tab-title">
                                          {translate("Customers")}
                                        </p>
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
                                                  placeholder={translate(
                                                    "Search"
                                                  )}
                                                />
                                              </Form.Group>
                                              <Button
                                                variant=""
                                                className="btn btn-filter"
                                              >
                                                <HiFilter />{" "}
                                                {translate("Filter")}
                                              </Button>
                                            </div>
                                            <div className="table-top-right">
                                              <Button
                                                variant=""
                                                className="btn btn-fill"
                                                onClick={handleShow}
                                                disabled={ActionType === "view"}
                                              >
                                                <img
                                                  src={addIconColor}
                                                  alt=""
                                                />{" "}
                                                {translate("Add_Customer")}
                                              </Button>
                                            </div>
                                          </div>
                                          <div className="dashboard-table location-type">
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
                                                  <th>
                                                    {translate("CUSTOMER_Name")}
                                                  </th>
                                                  <th>{translate("TYPE")}</th>
                                                  <th>{translate("Zone")}</th>
                                                  <th>
                                                    {translate("Created_by")}
                                                  </th>
                                                  <th>
                                                    {translate("Actions")}
                                                  </th>
                                                </tr>
                                              </thead>
                                              <tbody>
                                                {selectedCityDetails?.customer
                                                  ?.length > 0 &&
                                                  selectedCityDetails?.customer?.map(
                                                    (customer, index) => (
                                                      <tr key={index}>
                                                        <td>
                                                          <Form.Check
                                                            className="table-check-box"
                                                            aria-label="option 1"
                                                          />
                                                        </td>
                                                        <td>
                                                          {customer?.name}
                                                        </td>
                                                        <td>
                                                          {customer?.type}
                                                        </td>
                                                        <td>
                                                          {customer?.zone
                                                            ?.length > 0 &&
                                                            customer?.zone?.map(
                                                              (zone, index) => (
                                                                <span
                                                                  key={index}
                                                                  className="table-badge"
                                                                >
                                                                  {zone?.name}
                                                                </span>
                                                              )
                                                            )}
                                                        </td>
                                                        <td>
                                                          {customer?.created_by}
                                                        </td>
                                                        <td>
                                                          <div className="deleteAction">
                                                            <a
                                                              onClick={() =>
                                                                handleDeleteCityCustomer(
                                                                  customer.id
                                                                )
                                                              }
                                                            >
                                                              <img
                                                                src={deleteicon}
                                                                alt="deleteIcon"
                                                              />
                                                            </a>
                                                          </div>
                                                        </td>
                                                      </tr>
                                                    )
                                                  )}
                                              </tbody>
                                            </Table>
                                          </div>
                                        </div>
                                      </Col>
                                    </Row>
                                  </Tab.Pane>
                                )}
                                <Tab.Pane eventKey="vehicles" id="vehicles">
                                  <Row>
                                    <Col lg={6}>
                                      <p className="tab-title">
                                        {translate("Vehicles")}
                                      </p>
                                    </Col>
                                  </Row>
                                  <Row className="mt-1">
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
                                                placeholder={translate(
                                                  "Search"
                                                )}
                                              />
                                            </Form.Group>

                                            {/* <Button
                                              variant=""
                                              className="btn btn-filter"
                                            >
                                              <HiFilter /> Filter
                                            </Button> */}

                                            <div className="filter-box">
                                              <Button
                                                variant=""
                                                className="btn btn-filter"
                                                onClick={() =>
                                                  setFilterModal(!FilterModal)
                                                }
                                              >
                                                <HiFilter />{" "}
                                                {translate("Filter")}
                                              </Button>

                                              {FilterModal ? (
                                                <div
                                                  className="filter-model filter-model-detail"
                                                  show={FilterModal}
                                                >
                                                  <div className="filter-header">
                                                    <h3>
                                                      {translate(
                                                        "Filter_Options"
                                                      )}
                                                    </h3>
                                                  </div>
                                                  <div className="filter-body">
                                                    <Row>
                                                      <Col lg={12}>
                                                        <Form.Label>
                                                          {translate(
                                                            "Vehicles_Type"
                                                          )}
                                                        </Form.Label>
                                                        <Form.Select
                                                          aria-label="Default select example"
                                                          defaultValue={
                                                            LocationTypeFilter
                                                          }
                                                          onChange={(e) =>
                                                            setLocationTypeFilter(
                                                              e.target.value
                                                            )
                                                          }
                                                        >
                                                          <option value="">
                                                            {translate(
                                                              "Select_Type"
                                                            )}
                                                          </option>
                                                          {LocationTypeAndCreatedByFilter?.results?.map(
                                                            (data) => (
                                                              <option
                                                                value={
                                                                  data?.type?.id
                                                                }
                                                              >
                                                                {
                                                                  data?.type
                                                                    ?.name
                                                                }
                                                              </option>
                                                            )
                                                          )}
                                                        </Form.Select>
                                                      </Col>
                                                      <Col lg={12} className="">
                                                        <Form.Label>
                                                          {translate(
                                                            "Created_By"
                                                          )}
                                                        </Form.Label>
                                                        <Form.Select
                                                          aria-label="Default select example"
                                                          defaultValue={
                                                            CreatedByFilter
                                                          }
                                                          onChange={(e) =>
                                                            setCreatedByFilter(
                                                              e.target.value
                                                            )
                                                          }
                                                        >
                                                          <option value="">
                                                            {translate(
                                                              "Select_Created_By"
                                                            )}
                                                          </option>
                                                          {allCustomer?.results?.map(
                                                            (data) => (
                                                              <option
                                                                value={
                                                                  data
                                                                    ?.created_by
                                                                    ?.id
                                                                }
                                                              >
                                                                {
                                                                  data
                                                                    ?.created_by
                                                                    ?.email
                                                                }
                                                              </option>
                                                            )
                                                          )}
                                                        </Form.Select>
                                                      </Col>
                                                    </Row>
                                                  </div>
                                                  <div className="filter-footer modal-footer">
                                                    <div className="model-footer-left"></div>
                                                    <div className="model-footer-right">
                                                      <button
                                                        type="button"
                                                        className="btn-null btn"
                                                        onClick={() =>
                                                          setFilterModal(false)
                                                        }
                                                      >
                                                        {" "}
                                                        {translate(
                                                          "Cancel"
                                                        )}{" "}
                                                      </button>
                                                      <button
                                                        type="button"
                                                        className="btn-fill btn"
                                                        onClick={() =>
                                                          setFilterModal(false)
                                                        }
                                                      >
                                                        {translate(
                                                          "Save_Place"
                                                        )}
                                                      </button>
                                                    </div>
                                                  </div>
                                                </div>
                                              ) : null}
                                            </div>
                                          </div>
                                          <div className="table-top-right">
                                            <Button
                                              variant=""
                                              className="btn btn-fill"
                                              onClick={() => {
                                                setshowVehicleModal(true);
                                              }}
                                              disabled={ActionType === "view"}
                                            >
                                              <img src={addIconColor} alt="" />{" "}
                                              {translate("Add_Vehicles")}
                                            </Button>
                                          </div>
                                        </div>
                                        <div className="dashboard-table location-type">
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
                                                <th>
                                                  {translate("Vehicle_Name")}
                                                </th>
                                                <th>{translate("TYPE")}</th>
                                                <th>{translate("DRIVER")}</th>
                                                <th>
                                                  {translate("Created_by")}
                                                </th>
                                                <th>{translate("Actions")}</th>
                                              </tr>
                                            </thead>
                                            <tbody>
                                              {selectedCityVehicles &&
                                                selectedCityVehicles?.results.map(
                                                  (item) =>
                                                    item?.vehicle?.map(
                                                      (vehicle) => (
                                                        <tr>
                                                          <td>
                                                            <Form.Check
                                                              className="table-check-box"
                                                              aria-label="option 1"
                                                            />
                                                          </td>
                                                          <td>
                                                            <p className="name-key">
                                                              {
                                                                vehicle?.vehicle_name
                                                              }
                                                            </p>
                                                          </td>
                                                          <td>
                                                            {vehicle?.type}
                                                          </td>
                                                          <td>
                                                            <span className="table-badge">
                                                              {vehicle?.driver ||
                                                                "-"}
                                                            </span>
                                                          </td>
                                                          <td>
                                                            {
                                                              item?.created_by
                                                                ?.username
                                                            }
                                                          </td>
                                                          <td>
                                                            <div className="deleteAction">
                                                              <a
                                                                onClick={() =>
                                                                  handleDeleteCityVehicle(
                                                                    vehicle.id
                                                                  )
                                                                }
                                                              >
                                                                <img
                                                                  src={
                                                                    deleteicon
                                                                  }
                                                                  alt="deleteIcon"
                                                                />
                                                              </a>
                                                            </div>
                                                          </td>
                                                        </tr>
                                                      )
                                                    )
                                                )}
                                            </tbody>
                                          </Table>
                                        </div>
                                      </div>
                                    </Col>
                                  </Row>
                                </Tab.Pane>
                                <Tab.Pane
                                  eventKey="cityOperator"
                                  id="cityOperator"
                                >
                                  <Row>
                                    <Col lg={6}>
                                      <p className="tab-title">
                                        {translate("City_Operator")}
                                      </p>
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
                                                placeholder={translate(
                                                  "Search"
                                                )}
                                              />
                                            </Form.Group>
                                            <Button
                                              variant=""
                                              className="btn btn-filter"
                                            >
                                              <HiFilter /> {translate("Filter")}
                                            </Button>
                                          </div>
                                          <div className="table-top-right">
                                            <Button
                                              variant=""
                                              className="btn btn-fill"
                                              onClick={() =>
                                                setVisibilityAddCityOperatorModal(
                                                  true
                                                )
                                              }
                                              disabled={ActionType === "view"}
                                            >
                                              <img src={addIconColor} alt="" />
                                              {translate("Add_City_Operator")}
                                            </Button>
                                          </div>
                                        </div>
                                        <div className="dashboard-table location-type">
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
                                                <th>
                                                  {translate("First_Name")}
                                                </th>
                                                <th>
                                                  {translate("Last_Name")}
                                                </th>
                                                <th>{translate("Email")}</th>
                                                <th>
                                                  {translate("Created_by")}
                                                </th>
                                                <th>{translate("Actions")}</th>
                                              </tr>
                                            </thead>
                                            <tbody>
                                              {selectedCityDetails?.city_operators?.map(
                                                (cityOperator, index) => (
                                                  <tr key={index}>
                                                    <td>
                                                      <Form.Check
                                                        className="table-check-box"
                                                        aria-label="option 1"
                                                      />
                                                    </td>
                                                    <td>
                                                      {cityOperator?.first_name}
                                                    </td>
                                                    <td>
                                                      {cityOperator?.last_name}
                                                    </td>
                                                    <td>
                                                      {cityOperator?.email}
                                                    </td>
                                                    <td>
                                                      {
                                                        cityOperator?.created_by
                                                          ?.email
                                                      }
                                                    </td>
                                                    <td>
                                                      <div className="deleteAction">
                                                        <a
                                                          onClick={() =>
                                                            handleDeleteCityOperator(
                                                              cityOperator.id
                                                            )
                                                          }
                                                        >
                                                          <img
                                                            src={deleteicon}
                                                            alt="deleteIcon"
                                                          />
                                                        </a>
                                                      </div>
                                                    </td>
                                                  </tr>
                                                )
                                              )}
                                            </tbody>
                                          </Table>
                                        </div>
                                      </div>
                                    </Col>
                                  </Row>
                                </Tab.Pane>
                              </Tab.Content>
                            </Col>
                          </Row>
                        </Tab.Container>
                      </div>
                    </div>
                  )}
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
        <DeleteCityModal
          visibility={showDeleteModal}
          onHide={() => setshowDeleteModal(false)}
          ActionId={ActionId}
        />

        <ToastContainer />
      </div>
    </LayoutContainer>
  );
}

export default Cities;
