import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Alert,
  Dropdown,
} from "react-bootstrap";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import moment from "moment";
import { useLocation, useNavigate } from "react-router-dom";
import addIcon from "../../../src/assets/images/add.svg";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
// import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import Header from "../../Components/Header";
import { RiBarChartLine } from "react-icons/ri";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import GoogleCityPolygonMap from "../../Components/Map/GoogleCityPolygonMap";
import { HiFilter } from "react-icons/hi";
import alertImage from "../../assets/images/alert.png";
import mapImage from "../../assets/images/map.png";
import closeIcon from "../../assets/images/close.svg";
import serviceIcon from "../../assets/images/service.svg";
import "../../Css/Contracts.css";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import {
  getAllContracts,
  AddContract,
  InviteContractMember,
  setInitialVal,
  AddContractGeneralSetting,
  AddNewContract,
  GetServiceLevel,
  GetServices,
  AddContractMapCoverage,
  GetInvitedCustomerAdmin,
  GetInvitedCustomerUser,
  GetContractGeneralSetting,
  GetContractMapCoverage,
  UpdateContract,
  UpdateContractGeneralSetting,
  UpdateContractMapCoverage,
  getCountryInfo,
  ShowCurrentContract
} from "../../Redux/Action/contractAction.js";
import { getAllRoles, logout } from "../../Redux/Action/userAction.js";

function Contracts(props) {
  // const { show, handleClose, handleShow } = props;
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const { allRoles } = useSelector((state) => state.userReducer);
  const { successAddedContract, allContracts, successInvitedContract, showAddNewContract,
    contractActionType, successContractGeneralSetting, currentlySelectedContract, ServiceLevelAgreements, AllServices,
    successContractMapCoverage, allInvitedCustomerUser = [], allInvitedCustomerAdmin, GeneralSettingByContract, MapCoverageByContract,
    successUpdateContract, currentAction, countryData, loadingSingleCotnract, loadingDeleteSingleCotnract } = useSelector((state) => state.contractReducer);
  const [path, setPath] = useState("");
  const [ContractName, setContractName] = useState("");
  const [ContractType, setContractType] = useState("");
  const [ContractStartDate, setContractStartDate] = useState("");
  const [ContractEndDate, setContractEndDate] = useState("");
  const [NumberOfZones, setNumberOfZones] = useState("");
  const [NumberOfCities, setNumberOfCities] = useState("");
  const [NumberOfVehicles, setNumberOfVehicles] = useState("");
  const [Services, setServices] = useState([]);
  const [ServiceLever, setServiceLever] = useState("");
  const [contractTab, setcontractTab] = useState("accountInfo");
  const [ContractId, setContractId] = useState("");
  const [CustomerId, setCustomerId] = useState("");
  const [TotalContactMembersInvited, setTotalContactMembersInvited] = useState(0);
  const [Country, setCountry] = useState("");
  const [Currency, setCurrency] = useState("");
  const [Volume, setVolume] = useState("");
  const [Weight, setWeight] = useState("");
  const [Distance, setDistance] = useState("");
  const [HourFormat, setHourFormat] = useState("");
  const [TimeZone, setTimeZone] = useState("");
  const [ContactMembers, setContactMembers] = useState([
    // { email: "", role: "", invited: false, added: false }
  ]);
  const [CurrentIndex, setCurrentIndex] = useState(0);
  const [Address, setAddress] = useState("");
  const [AutocompleteList, setAutocompleteList] = useState([]);
  const [geofenceRadius, setgeofenceRadius] = useState(500);
  const [coords, setcoords] = useState({ lat: "", lng: "" });
  const [hideBottomSection, sethideBottomSection] = useState(true);
  const [GeneralSettingId, setGeneralSettingId] = useState("");
  const [MapCoverageId, setMapCoverageId] = useState("");
  const [CountInvitedMembers, setCountInvitedMembers] = useState(0);
  const [countryOptions, setCountryOptions] = useState([]);
  const [timezoneOptions, setTimezoneOptions] = useState([]);
  const [currencyOptions, setCurrencyOptions] = useState([]);
  const [CityRegion, setCityRegion] = useState("");
  const [CitiesAutocompleteList, setCitiesAutocompleteList] = useState([]);
  const [selectedOption, setselectedOption] = useState({});
  const [PolygonCoordinates, setPolygonCoordinates] = useState([]);
  const [SeviceLevelChecked, setSeviceLevelChecked] = useState(false);
  const [ContractCreatedAt, setContractCreatedAt] = useState("");
  const isLoading = loadingDeleteSingleCotnract || loadingSingleCotnract
  let ContractReadOnly = contractActionType === "view"

  useEffect(() => {
    setPath(location?.pathname);
    setgeofenceRadius(500);
    dispatch(getAllContracts());
    dispatch(ShowCurrentContract(false))
  }, []);

  useEffect(() => {
    if (currentAction === "SHOW_ADD_NEW_CONTRACT") {
      setContractName("");
      setContractEndDate("");
      setContractStartDate("");
      setContractType("");
      setgeofenceRadius("");
      setAutocompleteList([]);
      setAddress("");
      setCurrentIndex("");
      setContactMembers([
        { email: "", role: "", invited: false, added: false }
      ]);
      setTimeZone("");
      setHourFormat("");
      setDistance("");
      setWeight("");
      setVolume("");
      setCurrency("");
      setTotalContactMembersInvited(0);
      setCustomerId("");
      setContractId("");
      setcontractTab("accountInfo");
      setServiceLever("");
      setServices([]);
      setNumberOfVehicles("");
      setNumberOfCities("");
      setNumberOfZones("");
    }

    if (currentAction === "SHOW_CURRENT_CONTRACT") {
      setContactMembers([]);
    }
  }, [currentAction]);

  useEffect(() => {
    dispatch(getCountryInfo())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    setCountryOptions(countryData)
  }, [countryData])

  useEffect(() => {
    let selectedCity = countryData?.find((x) => x.name === Country)
    if (selectedCity) {
      setTimezoneOptions(selectedCity?.timezones)
      setCurrencyOptions(selectedCity?.currencies)
    }
  }, [Country])

  useEffect(() => {
    var totalInvitedMembers = 0;
    ContactMembers?.map((data, index) => {
      if (data.invited) {
        totalInvitedMembers += 1;
      }
    });
    setCountInvitedMembers(totalInvitedMembers);
  }, [ContactMembers]);

  useEffect(() => {
    dispatch(getAllRoles());
    dispatch(GetServiceLevel());
    dispatch(GetServices());
  }, [location]);

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setServices([...Services, parseInt(value)]);
    }
    else {
      var newval = Services.filter((e) => e !== parseInt(value));
      setServices(newval);
    }
  };

  const InviteAnotherMember = () => {
    var newmember = ContactMembers;
    newmember.push({ email: "", role: "", invited: false, added: false });
    setContactMembers([...newmember]);
  }

  const RemoveInviteAnotherMember = () => {
    var newcount = TotalContactMembersInvited - 1;
    setTotalContactMembersInvited(newcount);
  }

  const handleSaveContract = (type) => {
    // setcontractTab(type);
    if (type === 'accountInfo') {
      let requiredCheck = false;
      if (ContractName === "") {
        toast.error("Please enter contract name");
        requiredCheck = true;
      }
      if (ContractType === "") {
        toast.error("Please select contract type");
        requiredCheck = true;
      }
      if (ContractStartDate === "") {
        toast.error("Please enter contract start date");
        requiredCheck = true;
      }
      if (ContractEndDate === "") {
        toast.error("Please enter contract end date");
        requiredCheck = true;
      }
      if (NumberOfCities === "") {
        toast.error("Please enter number of cities");
        requiredCheck = true;
      }
      if (NumberOfZones === "") {
        toast.error("Please enter number of zones");
        requiredCheck = true;
      }
      if (NumberOfVehicles === "") {
        toast.error("Please enter number of vehicles");
        requiredCheck = true;
      }
      if (Services.length === 0) {
        toast.error("Please select any services");
        requiredCheck = true;
      }
      if (requiredCheck) {
        return false;
      }
      setcontractTab('contractMembers');
    }
    else if (type === "contractMembers") {
      let requiredCheck = false;
      var invitedMembers = ContactMembers[0]?.invited;
      if (!invitedMembers && contractActionType === 'add') {
        toast.error("Please invite atleast one contract member");
        requiredCheck = true;
      }
      if (requiredCheck) {
        return false;
      }
      setcontractTab('generalSettings');
    }
    else if (type === "generalSettings") {
      let requiredCheck = false;
      if (Currency === "") {
        toast.error("Please select currency");
        requiredCheck = true;
      }
      if (Volume === "") {
        toast.error("Please select volume");
        requiredCheck = true;
      }
      if (Weight === "") {
        toast.error("Please select weight");
        requiredCheck = true;
      }
      if (Distance === "") {
        toast.error("Please select distance");
        requiredCheck = true;
      }
      if (HourFormat === "") {
        toast.error("Please select hour format");
        requiredCheck = true;
      }
      if (TimeZone === "") {
        toast.error("Please select time zone");
        requiredCheck = true;
      }
      if (requiredCheck) {
        return false;
      }
      setcontractTab('contractMapCoverage');
    }
    else if (type === "contractMapCoverage") {
      let requiredCheck = false;
      if (Address === "") {
        toast.error("Please enter address");
        requiredCheck = true;
      }
      if (CityRegion === "") {
        toast.error("Please enter cities and zone coverage");
        requiredCheck = true;
      }
      if (requiredCheck) {
        return false;
      }
      setcontractTab('review');
    }
    else if (type === "save") {
      const contractData = {
        "contract_name": ContractName,
        "contract_type": ContractType,
        "start_date": ContractStartDate,
        "end_date": ContractEndDate,
        "number_of_zones": NumberOfZones,
        "number_of_cities": NumberOfCities,
        "vehicles": Number(NumberOfVehicles),
        "service_level_agreement": ServiceLever,
        "services": Services
      };
      if (contractActionType === 'edit') {
        console.log("edit method ==> ");
        dispatch(UpdateContract(ContractId, contractData));
      }
      else {
        dispatch(AddContract(contractData));
      }
    }
  }

  useEffect(() => {
    if (successAddedContract?.status === 201) {
      if (successAddedContract?.data?.id) {
        setContractId(successAddedContract?.data?.id);
        setCustomerId(successAddedContract?.data?.customer?.id);
      }

      /* second step */
      var newVal = ContactMembers;
      newVal?.map((row, inx) => {
        if (row.invited && row.added === false) {
          var InviteData = {
            email: row.email,
            contract: successAddedContract?.data?.id,
            customer: successAddedContract?.data?.customer?.id
          };
          if (inx > 0) {
            InviteData.role = row.role
          }
          dispatch(InviteContractMember(InviteData, inx));
        }
      });

      /* third step */
      const contractData = {
        "country": Country,
        "timezone": TimeZone,
        "hour_format": HourFormat,
        "distance": Distance,
        "weight": Weight,
        "volume": Volume,
        "currency": Currency,
        "contract": successAddedContract?.data?.id
      };
      dispatch(AddContractGeneralSetting(contractData));

      /* fourth step */
      const mapData = {
        "address": Address,
        "geofence_radius": geofenceRadius,
        "contract": successAddedContract?.data?.id,
        "coordinates": { address: coords, polygon: PolygonCoordinates },
        "city": CityRegion
      };
      dispatch(AddContractMapCoverage(mapData));
      dispatch(setInitialVal());
      toast.success("Contract created successfully");
      printDocument();
      dispatch(getAllContracts());
      dispatch(AddNewContract(false));
    } else if (successAddedContract?.status === 400) {
      if (successAddedContract?.data?.detail) {
        toast.error(successAddedContract?.data?.detail)
        return
      }
    }
  }, [successAddedContract]);

  useEffect(() => {
    if (successUpdateContract?.status === 200) {
      /* second step */
      var newVal = ContactMembers;
      newVal?.map((row, inx) => {
        if (row.invited && row.added === false) {
          var InviteData = {
            email: row.email,
            contract: ContractId,
            customer: CustomerId
          };
          if (inx > 0) {
            InviteData.role = row.role
          }
          dispatch(InviteContractMember(InviteData, inx));
        }
      });

      /* third step */
      const contractData = {
        "country": Country,
        "timezone": TimeZone,
        "hour_format": HourFormat,
        "distance": Distance,
        "weight": Weight,
        "volume": Volume,
        "currency": Currency,
        "contract": ContractId
      };
      dispatch(UpdateContractGeneralSetting(GeneralSettingId, contractData));

      /* fourth step */
      const mapData = {
        "address": Address,
        "geofence_radius": geofenceRadius,
        "contract": ContractId
      };
      dispatch(UpdateContractMapCoverage(MapCoverageId, mapData));
      dispatch(setInitialVal());
      toast.success("Contract updated successfully");
      dispatch(getAllContracts());
      dispatch(AddNewContract(false));
    } else if (successUpdateContract?.status === 400) {
      if (successUpdateContract?.data?.detail) {
        toast.error(successUpdateContract?.data?.detail)
        return
      }
    }
  }, [successUpdateContract]);

  const handleMemberInvitation = (indx) => {
    setCurrentIndex(indx);
    var newVal = ContactMembers;
    var role = newVal[indx].role;
    var email = newVal[indx].email;
    let requiredCheck = false;
    if (role === "" && indx > 0) {
      toast.error("Please select role");
      requiredCheck = true;
    }
    if (email === "") {
      toast.error("Please enter email");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    newVal[indx].invited = true;
    newVal[indx].added = false;
    setContactMembers([...newVal]);
  }

  // useEffect(() => {
  //   if (successInvitedContract === 200) {
  //     toast.success("User invited successfully");
  //     var newVal = ContactMembers;
  //     newVal[CurrentIndex].invited = true;
  //     setContactMembers([...newVal]);
  //   }
  // }, [successInvitedContract]);
  // console.log("contract_type", currentlySelectedContract.contract_type)
  useEffect(() => {
    if (currentlySelectedContract && (contractActionType === "view" || contractActionType === 'edit')) {
      let { id, contract_name,
        contract_type,
        start_date,
        end_date,
        number_of_zones,
        number_of_cities,
        vehicles,
        service_level_agreement,
        services, customer, createdAt } = currentlySelectedContract || {}
      setContractName(contract_name)
      setContractCreatedAt(createdAt);
      setContractType(contract_type.toLowerCase() === "customer" ? "customer" : "service_provider")
      setContractStartDate(start_date)
      setContractEndDate(end_date)
      setNumberOfZones(number_of_zones)
      setNumberOfCities(number_of_cities)
      setNumberOfVehicles(vehicles)
      setServiceLever(service_level_agreement?.id);
      var serviceLevelChecked = false;
      if (service_level_agreement?.id) {
        serviceLevelChecked = true;
        setSeviceLevelChecked(serviceLevelChecked);
      }
      let tempServs = [];
      services.forEach((service) => tempServs.push(service.id));
      setServices(tempServs);
      setContractId(id);
      setCustomerId(customer?.id);
      dispatch(GetContractGeneralSetting(id));
      dispatch(GetContractMapCoverage(id));
      dispatch(GetInvitedCustomerAdmin(id));
      dispatch(GetInvitedCustomerUser(id));
    }
  }, [currentlySelectedContract]);

  // useEffect(() => {
  //   console.count("we are in useeff")
  //   var contractMemberArray = [...ContactMembers];
  //   if (allInvitedCustomerAdmin && contractActionType == 'edit') {
  //     var newVal = {};
  //     newVal.role = "";
  //     newVal.email = allInvitedCustomerAdmin?.user?.email;
  //     newVal.invited = true;
  //     newVal.added = true;
  //     console.log("new val ===> ", newVal);
  //     if (!contractMemberArray.includes(newVal)) {
  //       contractMemberArray.push(newVal);
  //     }
  //   }
  //   setContactMembers([...contractMemberArray]);
  // }, [allInvitedCustomerAdmin]);

  // useEffect(() => {
  //   if (allInvitedCustomerUser.length > 0) {
  //     // if (ContactMembers.length > 0) {
  //     //   var contractMemberArray = ContactMembers;
  //     // }
  //     // else {
  //     // }
  //     var contractMemberArray = [...ContactMembers];
  //     allInvitedCustomerUser && allInvitedCustomerUser.map((data) => {
  //       var newVall = {};
  //       newVall.email = data?.email;
  //       newVall.role = data?.role?.id;
  //       newVall.invited = true;
  //       newVall.added = true;
  //       if (!contractMemberArray.includes(newVall)) {
  //         contractMemberArray.push(newVall);
  //       }
  //     });
  //     setContactMembers([...contractMemberArray]);
  //     dispatch(setInitialVal());
  //   }
  // }, [allInvitedCustomerUser]);

  console.log('ContactMembers', ContactMembers)
  console.log('allInvitedCustomerAdmin', allInvitedCustomerAdmin)
  console.log('allInvitedCustomerUser', allInvitedCustomerUser)

  useEffect(() => {
    if (GeneralSettingByContract && contractActionType == 'edit') {
      setGeneralSettingId(GeneralSettingByContract.id);
      setCountry(GeneralSettingByContract.country);
      setTimeZone(GeneralSettingByContract.timezone);
      setHourFormat(GeneralSettingByContract.hour_format);
      setDistance(GeneralSettingByContract.distance);
      setWeight(GeneralSettingByContract.weight);
      setVolume(GeneralSettingByContract.volume);
      setCurrency(GeneralSettingByContract.currency);
    }
  }, [GeneralSettingByContract]);

  useEffect(() => {
    if (MapCoverageByContract && contractActionType == 'edit') {
      setMapCoverageId(MapCoverageByContract.id);
      setAddress(MapCoverageByContract.address);
      setgeofenceRadius(MapCoverageByContract.geofence_radius);
      // autosuggest(MapCoverageByContract.address);
    }
  }, [MapCoverageByContract]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const autosuggest = (val) => {
    const APIkey = "Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4";
    let searchString = val;
    setAddress(searchString);
    if (searchString != "") {
      fetch(
        `https://autosuggest.search.hereapi.com/v1/autosuggest?apiKey=${APIkey}&at=33.738045,73.084488&limit=5&resultType=city&q=${searchString}&lang=en-US`
      )
        .then((res) => res.json())
        .then((json) => {
          var innerHTML = [];
          var innerHTMLEdit = [];
          if (json.length != 0) {
            let dropData = json?.items?.map((item) => {
              if ((item.position != undefined) & (item.position != ""))
                innerHTML.push({
                  lat: item.position.lat,
                  lng: item.position.lng,
                  title: item.title,
                });
              // innerHTMLEdit.push({
              //   lat: item.position.lat,
              //   lng: item.position.lng,
              //   title: item.title,
              // });
            });
          }
          setAutocompleteList([...innerHTML]);
          // setAutocompleteListEdit([...innerHTMLEdit]);
        });
    }
  };

  const addMarkerToMap = (lat, lng, title) => {
    setAddress(title);
    setAutocompleteList([]);
    // setAutocompleteListEdit([]);

    let updatedValue = {};
    updatedValue = { lat: lat, lng: lng };
    // setCoordsEdit((coords) => ({
    //   ...coords,
    //   ...updatedValue,
    // }));
    setcoords((coords) => ({
      ...coords,
      ...updatedValue,
    }));
  };

  const printDocument = () => {
    const input = document.getElementById('printSection');
    html2canvas(input)
      .then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF("p", "mm", "a4");
        var width = pdf.internal.pageSize.getWidth();
        var height = pdf.internal.pageSize.getHeight();
        pdf.addImage(imgData, 'JPEG', 0, 0, width - 30, height - 20);
        // pdf.output('dataurlnewwindow');
        pdf.save("download.pdf");
      });
  }

  const [showCancelContract, setShow] = useState(false);
  const handleCloseCancelContract = () => setShow(false);
  const handleShowCancelContract = () => setShow(true);

  const handleSearchCityRegion = (event) => {
    const cityVal = event.target.value;
    setCityRegion(cityVal);
    if (cityVal != "") {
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
          setCitiesAutocompleteList([...filterGeoJsonType]);
        });
    }
  }

  const addCitiesMarkerToMap = (data) => {
    setCityRegion(data.display_name);
    setCitiesAutocompleteList([]);
    // setCityCoords(coords);
    console.log("check sleected option val ==> ", data);
    setselectedOption(data);
  };

  const handleCordinateVal = (coords) => {
    setPolygonCoordinates(coords);
  };

  const handleChangeNumberOfZones = (value) => {
    if (ContractReadOnly) return
    setNumberOfZones(value)
  }
  const handleChangeNumberOfCities = (value) => {
    if (ContractReadOnly) return
    setNumberOfCities(value)
  }

  return (
    <>
      <div className="getting-started-wrp">
        {isLoading ?
          <div className="loader-box">
            <div className="loader"></div>
          </div> : null
        }
        <div className="dashboard-view">
          <Container fluid>
            <Row>
              <Col lg={12}>
                <div className="dashboard-top-header">
                  <div className="header-left-items">
                    <div className="header-page-location">
                      <h3>Getting Started</h3>
                    </div>
                  </div>
                  <div className="header-right-items">
                    <div className="right-icons">
                      {/* <Nav.Link>
                        <RiBarChartLine />
                      </Nav.Link>
                      <Nav.Link>
                        <IoNotificationsSharp />{" "}
                      </Nav.Link> */}
                      {/* <Button variant="" className="add-btn">
                        <MdOutlineAdd />{" "}
                      </Button> */}

                      <Dropdown className="header-logout add">
                        <Dropdown.Toggle variant="" id="dropdown-basic">
                          <img src={addIcon} atl="" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item onClick={handleLogout}>
                            <span>LOGOUT</span>
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
            <Row>
              <Col lg={12}>
                <div className="welcome-user-alert">
                  <Alert className="alert-box mt-3" variant="">
                    <div className="alert-image">
                      <img src={alertImage} alt="" />
                    </div>
                    <div className="alert-text">
                      <Alert.Heading>
                        Welcome <span>{localStorage.getItem("first_name")}</span>
                      </Alert.Heading>
                      <p>
                        Start by adding all the details and preferences for
                        your contract
                      </p>
                    </div>
                    <div className="close-icon">
                      <a href="#"><img src={closeIcon} alt="" /></a>
                    </div>
                  </Alert>
                </div>
              </Col>
              {showAddNewContract &&
                <Col md={12}>
                  <div className="contract-data" style={{ height: (!showAddNewContract ? '500px' : '') }}>
                    <Tabs
                      activeKey={contractTab}
                      defaultActiveKey={contractTab}
                      id="uncontrolled-tab-example"
                      className="mb-3"
                      onSelect={(e) => setcontractTab(e)}
                    >
                      <Tab
                        eventKey="accountInfo"
                        title="Account Info">
                        <div className="tab-view p-4">
                          {showAddNewContract &&
                            <Row className="justify-content-center">
                              <Col lg={10}>
                                <div className="account-info">
                                  <h3>Contract Details</h3>
                                  <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                                </div>
                              </Col>
                              <Col lg={10}>
                                <Form>
                                  <Row>
                                    <Col lg={12}>
                                      <Form.Group
                                        className="mb-3 align-items-center"
                                        controlId="">
                                        <Form.Label column sm="5">
                                          Contract Name
                                          <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Control readOnly={ContractReadOnly}
                                          type="name"
                                          placeholder="Name Here" value={ContractName} onChange={(e) => setContractName(e.target.value)} />
                                        {/* <span className="error-msg">
                                    This field is require
                                  </span> */}
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-3">
                                        <Form.Label column sm="5" >
                                          Contract Type
                                          <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Select aria-label="Default select example" disabled={ContractReadOnly} value={ContractType} onChange={(e) => setContractType(e.target.value)}>
                                          <option value="">Select Type</option>
                                          {localStorage.getItem("role") != 'serviceProvider' &&
                                            <option value="service_provider">Service Provider</option>}
                                          <option value="customer">Customer</option>
                                        </Form.Select>
                                      </Form.Group>
                                    </Col>
                                    <Col lg={6}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Contract Start Date <span className="require-star">*</span></Form.Label>
                                        <Form.Control readOnly={ContractReadOnly} type="date" placeholder="Set Start Date" value={ContractStartDate} onChange={(e) => setContractStartDate(e.target.value)} />
                                      </Form.Group>
                                    </Col>
                                    <Col lg={6}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Contract End Date <span className="require-star">*</span></Form.Label>
                                        <Form.Control readOnly={ContractReadOnly} type="date" placeholder="Set End Date" value={ContractEndDate} onChange={(e) => setContractEndDate(e.target.value)} />
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-3">
                                        <Form.Label column sm="5" >
                                          Subscription
                                          <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Select aria-label="Default select example" >
                                          <option value="">Select Type</option>
                                        </Form.Select>
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-5">
                                        <Form.Label column sm="5" >
                                          Contract Rate
                                          <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Select aria-label="Default select example">
                                          <option value="">Select Type</option>

                                          <option value="service_provider">Service Provider</option>
                                          <option value="customer">Customer</option>
                                        </Form.Select>
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Select Number of Zones<span className="require-star">*</span></Form.Label>
                                        <div className="select-zone-number">
                                          <button type="button" onClick={() => handleChangeNumberOfZones("1-3")}>
                                            <div className={NumberOfZones === '1-3' ? "zone-number-box active" : "zone-number-box"}>
                                              <p>1-3</p>
                                            </div>
                                          </button>
                                          <button type="button" onClick={() => handleChangeNumberOfZones("3-10")}>
                                            <div className={NumberOfZones === '3-10' ? "zone-number-box active" : "zone-number-box"}>
                                              <p>3-10</p>
                                            </div>
                                          </button>
                                          <button type="button" onClick={() => handleChangeNumberOfZones("10-50")}>
                                            <div className={NumberOfZones === '10-50' ? "zone-number-box active" : "zone-number-box"}>
                                              <p>10-50</p>
                                            </div>
                                          </button>
                                          <button type="button" onClick={() => handleChangeNumberOfZones("50+")}>
                                            <div className={NumberOfZones === '50+' ? "zone-number-box active" : "zone-number-box"}>
                                              <p>50+</p>
                                            </div>
                                          </button>
                                        </div>
                                        <p className="form-sub-text">Customers will see this shortened version of your statement descriptor</p>
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Select Number of Cities<span className="require-star">*</span></Form.Label>
                                        <div className="select-zone-number">
                                          <button type="button" onClick={() => handleChangeNumberOfCities("1-3")}>
                                            <div className={NumberOfCities === '1-3' ? "zone-number-box active" : "zone-number-box"}>
                                              <p>1-3</p>
                                            </div>
                                          </button>
                                          <button type="button" onClick={() => handleChangeNumberOfCities("3-10")}>
                                            <div className={NumberOfCities === '3-10' ? "zone-number-box active" : "zone-number-box"}>
                                              <p>3-10</p>
                                            </div>
                                          </button>
                                          <button type="button" onClick={() => handleChangeNumberOfCities("10-50")}>
                                            <div className={NumberOfCities === '10-50' ? "zone-number-box active" : "zone-number-box"}>
                                              <p>10-50</p>
                                            </div>
                                          </button>
                                          <button type="button" onClick={() => handleChangeNumberOfCities("50+")}>
                                            <div className={NumberOfCities === '50+' ? "zone-number-box active" : "zone-number-box"}>
                                              <p>50+</p>
                                            </div>
                                          </button>
                                        </div>
                                        <p className="form-sub-text">Customers will see this shortened version of your statement descriptor</p>
                                      </Form.Group>
                                    </Col >
                                    <Col lg={8}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Number of Vehicles<span className="require-star">*</span></Form.Label>
                                        <Form.Control readOnly={ContractReadOnly} className="custom-input vehicles-number" type="number" placeholder="" value={NumberOfVehicles} onChange={(e) => setNumberOfVehicles(e.target.value)} />
                                      </Form.Group>
                                      <p className="form-sub-text">Set the accurate number of vehicles</p>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-5 services-box" controlId="">
                                        <Form.Label>Service Level AGREEMENT (Single selection)<span className="require-star">*</span></Form.Label>
                                        {ServiceLevelAgreements?.results?.map((data) => (
                                          <div className="services-agreement-box">
                                            <div className="services-agreement-box-left">
                                              <div className="services-image">
                                                <img src={serviceIcon} alt="" />
                                              </div>
                                              <div className="services-text">
                                                <h3 className="active" >{data.name}</h3>
                                                <p>Use images to enhance your post flow</p>
                                              </div>
                                            </div>
                                            <div className="services-agreement-box-right single single-selection-radio">
                                              <Form.Check
                                                name="group1"
                                                type="checkbox"
                                                id="service"
                                                value={data.id}
                                                onChange={(e) => { setServiceLever(e.target.value); setSeviceLevelChecked(!SeviceLevelChecked); }}
                                                checked={parseInt(ServiceLever) === parseInt(data.id) && SeviceLevelChecked}
                                                disabled={ContractReadOnly}
                                              />
                                            </div>
                                          </div>))}
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Select Services (multiple selection)<span className="require-star">*</span></Form.Label>
                                        {AllServices?.results?.map((data) => (
                                          <div className="services-agreement-box">
                                            <div className="services-agreement-box-left">
                                              <div className="services-image">
                                                <img src={serviceIcon} alt="" />
                                              </div>
                                              <div className="services-text">
                                                <h3 className="active">{data.name}</h3>
                                                <p>Use images to enhance your post flow</p>
                                              </div>
                                            </div>
                                            <div className="services-agreement-box-right single single-selection-radio">
                                              <Form.Check
                                                name="group1"
                                                type="checkbox"
                                                id="service"
                                                value={data.id}
                                                disabled={ContractReadOnly}
                                                onChange={(e) => handleCheckboxChange(e)}
                                                checked={Services.indexOf(data.id) !== -1}
                                              />
                                            </div>
                                          </div>))}
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <div className="tab-bottom-btn">

                                        <Button className="btn-null btn invisible" variant="">
                                          Cancel
                                        </Button>
                                        <Button className="btn-fill btn" variant="" onClick={() => handleSaveContract('accountInfo')}>
                                          Continue {">"}
                                        </Button>
                                      </div>
                                    </Col>
                                  </Row >
                                </Form >
                              </Col >
                            </Row >}
                        </div>
                      </Tab >
                      <Tab eventKey="contractMembers" title="Contract Members">
                        <div className="contract-members-tab p-4">
                          {showAddNewContract &&
                            <Row className="justify-content-center">
                              <Col lg={10}>
                                <div className="account-info">
                                  <h3>Invite Contract Members {CountInvitedMembers > 0 && <a style={{ color: "#7239EA", textDecoration: "none" }}>({CountInvitedMembers} invited)</a>}</h3>
                                  <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                                </div>
                              </Col>
                              <Col lg={10}>
                                <Form>
                                  <Row>
                                    <Col lg={12}>
                                      <Form.Label column sm="4">
                                        Contact Member Email
                                      </Form.Label>
                                    </Col>
                                  </Row>
                                  {((contractActionType === 'edit' || contractActionType === 'view') && allInvitedCustomerAdmin?.id) &&
                                    <>
                                      <Row style={{ marginBottom: "8px" }}>
                                        <Col lg={5}>
                                          <Form.Group
                                            className=" align-items-center"
                                            controlId="">
                                            <Form.Control disabled={ContractReadOnly}
                                              type="email"
                                              placeholder="email"
                                              value={allInvitedCustomerAdmin?.user?.email}
                                              readOnly
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={3}>
                                          <Form.Control disabled={ContractReadOnly}
                                            type="role"
                                            placeholder="role"
                                            value="Admin"
                                            readOnly={true}
                                          />
                                        </Col>
                                        <Col lg={4}>
                                          <div className="password-btn-box">
                                            <Button className="btn resent" variant="" disabled> Resend </Button>
                                            <Button className="btn reset-password" variant="" disabled> Reset Password </Button>
                                          </div>
                                        </Col>

                                      </Row>
                                    </>
                                  }
                                  {(contractActionType === 'edit' || contractActionType === 'view') && allInvitedCustomerUser?.map((data, index) => {
                                    return (
                                      <Row style={{ marginBottom: "8px" }}>
                                        <Col lg={5}>
                                          <Form.Group
                                            className="align-items-center"
                                            controlId="">
                                            <Form.Control disabled={ContractReadOnly}
                                              type="email"
                                              placeholder="email"
                                              value={data.email}
                                              readOnly
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={3}>
                                          {
                                            <Form.Select className="members-role-select" aria-label="Default select example" value={data.role.id} disabled >
                                              <option value="">Select Role</option>
                                              {allRoles?.results?.map((val) => (
                                                <option value={val.id}>{val.name}</option>
                                              ))}
                                            </Form.Select>
                                          }
                                        </Col>
                                        <Col lg={4}>
                                          <div className="password-btn-box">
                                            <Button className="btn resent" variant="" disabled> Resend </Button>
                                            <Button className="btn reset-password" variant="" disabled> Reset Password </Button>
                                          </div>
                                        </Col>
                                      </Row>
                                    );
                                  })}
                                  {ContactMembers?.map((data, index) => {
                                    return (
                                      <Row style={{ marginBottom: "8px" }}>
                                        <Col lg={5}>
                                          <Form.Group
                                            className=" align-items-center"
                                            controlId="">
                                            <Form.Control disabled={ContractReadOnly}
                                              type="email"
                                              placeholder="email"
                                              value={data.email}
                                              readOnly={data.invited}
                                              onChange={(e) => {
                                                var newVal = ContactMembers;
                                                newVal[index].email = e.target.value;
                                                setContactMembers([...newVal]);
                                              }}
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={3}>
                                          {index === 0 && contractActionType === 'add' ?
                                            <Form.Control disabled={ContractReadOnly}
                                              type="role"
                                              placeholder="role"
                                              value="Admin"
                                              readOnly={true}
                                            />
                                            :
                                            <Form.Select className="members-role-select" aria-label="Default select example" value={data.role} disabled={data.invited} onChange={(e) => {
                                              var newVal = ContactMembers;
                                              newVal[index].role = e.target.value;
                                              setContactMembers([...newVal]);
                                            }}>
                                              <option value="">Select Role</option>
                                              {allRoles?.results?.map((val) => (
                                                <option value={val.id}>{val.name}</option>
                                              ))}
                                            </Form.Select>}
                                        </Col>
                                        <Col lg={2}>
                                          <div className="invite-btn">
                                            <Button className="btn" variant="" disabled={data.invited} onClick={() => handleMemberInvitation(index)}>{data.invited ? 'Invited' : 'Invite'}</Button>
                                          </div>
                                        </Col>
                                      </Row>
                                    );
                                  })}
                                  {ContactMembers[0]?.invited &&
                                    <Col lg={12}>
                                      <Form.Text className="text-muted my-2 d-block">
                                        <Nav.Link onClick={() => InviteAnotherMember()} >+invite another member</Nav.Link>
                                      </Form.Text>
                                    </Col>
                                  }
                                  <Row>
                                    <Col lg={12}>
                                      <div className="tab-bottom-btn">

                                        {/* <Button className="btn-null btn" variant="" onClick={() => setcontractTab("accountInfo")}> */}
                                        <Button className="btn-null btn" variant="" onClick={handleShowCancelContract}>
                                          Cancel
                                        </Button>
                                        <Button className="btn-fill btn" variant="" onClick={() => handleSaveContract("contractMembers")}>
                                          Continue {">"}
                                        </Button>
                                      </div>
                                    </Col>
                                  </Row>
                                </Form>
                              </Col>
                            </Row>}
                        </div>
                      </Tab>
                      <Tab
                        eventKey="generalSettings"
                        title="General Settings">
                        <div className="general-settings-tab p-4">
                          {showAddNewContract &&
                            <Row className="justify-content-center">
                              <Col lg={10}>
                                <div className="account-info">
                                  <h3>General Settings</h3>
                                  <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                                </div>
                              </Col>
                              <Col lg={9}>
                                <Form>
                                  <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                    <Form.Label column sm={4}>
                                      Country <span className="require-star">*</span>
                                    </Form.Label>
                                    <Col sm={6}>
                                      <Form.Select aria-label="Default select example"
                                        disabled={ContractReadOnly}
                                        value={Country} onChange={(e) => setCountry(e.target.value)}
                                      >
                                        <option value="">Open this select menu</option>
                                        {
                                          countryOptions?.map((country) => (
                                            <option value={country?.name}>{country?.name} ({country?.alpha2Code})</option>
                                          ))
                                        }
                                        {/* <option>American Samoa(AS)</option>
                                        <option>Australia (AU)</option>
                                        <option>Greece (GR)</option>
                                        <option>India (IN)</option> */}
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>

                                  <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                    <Form.Label column sm={4}>
                                      Timezone <span className="require-star">*</span>
                                    </Form.Label>
                                    <Col sm={6}>
                                      <Form.Select disabled={ContractReadOnly} aria-label="Default select example" value={TimeZone} onChange={(e) => setTimeZone(e.target.value)}>
                                        <option value="">Open this select menu</option>
                                        {timezoneOptions?.map((timezone) => (
                                          <option value={timezone}>{timezone}</option>
                                        ))}
                                        {/* <option>(GMT+2:00) Athens</option>
                                        <option>(UTC-04:00) Atlantic</option>
                                        <option>(UTC−08:00) Pacific</option> */}
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                    <Form.Label column sm={4}>
                                      Hour Format <span className="require-star">*</span>
                                    </Form.Label>
                                    <Col sm={6}>
                                      <Form.Select disabled={ContractReadOnly} aria-label="Default select example" value={HourFormat} onChange={(e) => setHourFormat(e.target.value)}>
                                        <option value="">Open this select menu</option>
                                        <option>24-hour clock</option>
                                        <option>12-hour clock</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                    <Form.Label column sm={4}>
                                      Distance <span className="require-star">*</span>
                                    </Form.Label>
                                    <Col sm={6}>
                                      <Form.Select disabled={ContractReadOnly} aria-label="Default select example" value={Distance} onChange={(e) => setDistance(e.target.value)}>
                                        <option value="">Open this select menu</option>
                                        <option>Meters (m)</option>
                                        <option>Millimeters (mm)</option>
                                        <option>Kilometers (km)</option>
                                        <option>Centimeters (cm)</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                    <Form.Label column sm={4}>
                                      Weight <span className="require-star">*</span>
                                    </Form.Label>
                                    <Col sm={6}>
                                      <Form.Select disabled={ContractReadOnly} aria-label="Default select example" value={Weight} onChange={(e) => setWeight(e.target.value)}>
                                        <option value="">Open this select menu</option>
                                        <option>Kilograms (Kg)</option>
                                        <option>Milligram(mg)</option>
                                        <option>Centigram(cg)</option>
                                        <option>Gram(g)</option>
                                        <option>Dekagram (dag)</option>
                                        <option>Hectogram (hg)</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                    <Form.Label column sm={4}>
                                      Volume <span className="require-star">*</span>
                                    </Form.Label>
                                    <Col sm={6}>
                                      <Form.Select disabled={ContractReadOnly} aria-label="Default select example" value={Volume} onChange={(e) => setVolume(e.target.value)}>
                                        <option value="">Open this select menu</option>
                                        <option>Liter (L)</option>
                                        <option>Gallon (gal)</option>
                                        <option>Quart (qt)</option>
                                        <option>Pint (pt)</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                    <Form.Label column sm={4}>
                                      Currency<span className="require-star">*</span>
                                    </Form.Label>
                                    <Col sm={6}>
                                      <Form.Select disabled={ContractReadOnly} aria-label="Default select example" value={Currency} onChange={(e) => setCurrency(e.target.value)}>
                                        <option value="">Open this select menu</option>
                                        {currencyOptions?.map((currency) => (
                                          <option value={currency.name}>{currency?.name} ({currency?.symbol})</option>
                                        ))}
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Row>
                                    <Col lg={12}>
                                      <div className="tab-bottom-btn">
                                        {/* <Button className="btn-null btn" variant="" onClick={() => setcontractTab("contractMembers")}> */}
                                        <Button className="btn-null btn" variant="" onClick={handleShowCancelContract}>
                                          Cancel
                                        </Button>
                                        <Button className="btn-fill btn" variant="" onClick={() => handleSaveContract("generalSettings")}>
                                          Continue {">"}
                                        </Button>
                                      </div>
                                    </Col>
                                  </Row>
                                </Form>
                              </Col>
                            </Row>}
                        </div>
                      </Tab>
                      <Tab
                        eventKey="contractMapCoverage"
                        title="Contract Map Coverage"
                      >
                        <div className="contract-map-coverage tab-view p-4">
                          {showAddNewContract &&
                            <Row className="justify-content-center">
                              <Col lg={10}>
                                <Form className="contract-map-coverage-form">
                                  <Col lg={12}>
                                    <Form.Group
                                      className="mb-4 align-items-center"
                                      controlId="">
                                      <Form.Label column sm="4">
                                        Enter Adress
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Form.Control readOnly={ContractReadOnly}
                                        type="name"
                                        placeholder="Address 01, Area" value={Address} onChange={(e) => autosuggest(e.target.value)} />
                                      {AutocompleteList.length > 0 ? (
                                        <div class="dropdowndiv">
                                          <ul className="dropdowndivul" style={{ width: "100%" }}>
                                            {AutocompleteList?.map((todo) => {
                                              return (<li onClick={() => addMarkerToMap(todo.lat, todo.lng, `${todo.title}`)}>{todo.title}</li>)
                                            })}
                                          </ul>
                                        </div>
                                      ) : (
                                        ""
                                      )}
                                    </Form.Group>
                                  </Col>
                                  <Col lg={12}>
                                    <Form.Group className="mb-3" controlId="">
                                      <Form.Label>
                                        Cities and zone coverage <span className="require-star">*</span>{" "}
                                      </Form.Label>
                                      <Form.Control readOnly={ContractReadOnly}
                                        type="name"
                                        placeholder="Seach city or region"
                                        onChange={(e) => handleSearchCityRegion(e)}
                                        value={CityRegion}
                                      />
                                      {CitiesAutocompleteList.length > 0 ? (
                                        <div class="dropdowndiv">
                                          <ul className="dropdowndivul" style={{ width: "100%" }}>
                                            {CitiesAutocompleteList?.map((todo) => {
                                              return (
                                                <li onClick={() => addCitiesMarkerToMap(todo)}>
                                                  {todo.display_name}
                                                </li>
                                              );
                                            })}
                                          </ul>
                                        </div>
                                      ) : (
                                        ""
                                      )}
                                    </Form.Group>
                                  </Col>
                                  <Col lg={12}>
                                    <Form.Group
                                      className="align-items-center"
                                      controlId="">
                                      <Form.Label column sm="3">
                                        Location on Map
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                    </Form.Group>
                                  </Col>

                                  <Form.Group
                                    as={Row}
                                    className="mb-2"
                                    controlId=""
                                  >
                                    <Col sm="12">
                                      <div className="map-box">
                                        {/* Here  Map Component */}
                                        <div className="map-view">
                                          <div className="map-control" style={{ height: "350px" }}>
                                            {/* <GoogleCustomMap type="location" coords={coords} address={Address} geofenceRadius={geofenceRadius} /> */}
                                            <GoogleCityPolygonMap
                                              option={selectedOption}
                                              handleCordinateVal={handleCordinateVal}
                                              coords={coords}
                                              address={Address}
                                              geofenceRadius={geofenceRadius}
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    </Col>
                                  </Form.Group>
                                  <Row>
                                    <Col lg={8}>
                                      <Form.Group
                                        className="mb-4 align-items-center"
                                        controlId="">
                                        <Form.Label column sm="4">
                                          Address
                                        </Form.Label>
                                        <Form.Control readOnly={ContractReadOnly}
                                          type="name"
                                          placeholder="Adress here" value={Address} onChange={(e) => autosuggest(e.target.value)} />
                                        {AutocompleteList.length > 0 ? (
                                          <div class="dropdowndiv">
                                            <ul className="dropdowndivul" style={{ width: "100%" }}>
                                              {AutocompleteList?.map((todo) => {
                                                return (<li onClick={() => addMarkerToMap(todo.lat, todo.lng, `${todo.title}`)}>{todo.title}</li>)
                                              })}
                                            </ul>
                                          </div>
                                        ) : (
                                          ""
                                        )}
                                        {/* <span className="error-msg">
                                    This field is require
                                  </span> */}
                                      </Form.Group>
                                    </Col>
                                    <Col lg={4}>
                                      <p class="form-sub-text">Please enter the point of interest</p>

                                    </Col>
                                    <Col lg={8}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>
                                          Coverage
                                        </Form.Label>
                                        <Form.Control readOnly={ContractReadOnly}
                                          type="name"
                                          placeholder="enter coverage area"
                                          onChange={(e) => handleSearchCityRegion(e)}
                                          value={CityRegion}
                                        />
                                        {CitiesAutocompleteList.length > 0 ? (
                                          <div class="dropdowndiv">
                                            <ul className="dropdowndivul" style={{ width: "100%" }}>
                                              {CitiesAutocompleteList?.map((todo) => {
                                                return (
                                                  <li onClick={() => addCitiesMarkerToMap(todo)}>
                                                    {todo.display_name}
                                                  </li>
                                                );
                                              })}
                                            </ul>
                                          </div>
                                        ) : (
                                          ""
                                        )}
                                      </Form.Group>
                                    </Col>
                                    <Col lg={4}>
                                      <p class="form-sub-text">Olease enter the  area you would like to cover under this contract</p>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group
                                        className="align-items-center"
                                        controlId="">
                                        <Form.Label column sm="3">
                                          Location on Map
                                          <span className="require-star">*</span>
                                        </Form.Label>
                                      </Form.Group>
                                    </Col>
                                    <Form.Group
                                      as={Row}
                                      className="mb-2"
                                      controlId=""
                                    >
                                      <Col sm="12">
                                        <div className="map-box">
                                          {/* Here  Map Component */}
                                          <div className="map-view">
                                            <div className="map-control" style={{ height: "350px" }}>
                                              {/* <GoogleCustomMap type="location" coords={coords} address={Address} geofenceRadius={geofenceRadius} /> */}
                                              <GoogleCityPolygonMap
                                                option={selectedOption}
                                                handleCordinateVal={handleCordinateVal}
                                                coords={coords}
                                                address={Address}
                                                geofenceRadius={geofenceRadius}
                                              />
                                            </div>
                                          </div>
                                        </div>
                                      </Col>
                                    </Form.Group>
                                    <Row>
                                      <Col lg={4}>
                                        <Form.Group
                                          className="mb-4 align-items-center"
                                          controlId="">
                                          <Form.Label column sm="4" className="w-100">
                                            Geofence Radius
                                            <span className="require-star">*</span>
                                          </Form.Label>
                                          <Form.Select disabled={ContractReadOnly} aria-label="Default select example" value={geofenceRadius} onChange={(e) => setgeofenceRadius(parseInt(e.target.value))}>
                                            <option value={500} selected>500 meters</option>
                                            <option value={1000}>1000 meters</option>
                                            <option value={1500}>1500 meters</option>
                                          </Form.Select>
                                        </Form.Group>
                                      </Col>
                                      <Col lg={5}>
                                        <p className="form-sub-text">The geofence radius is used to determine the location entries that are associated to this place.</p>
                                      </Col>
                                    </Row>
                                    <Col lg={12}>
                                      <div className="tab-bottom-btn">

                                        {/* <Button className="btn-null btn" variant="" onClick={() => setcontractTab("generalSettings")}> */}
                                        <Button className="btn-null btn" variant="" onClick={handleShowCancelContract}>
                                          Cancel
                                        </Button>
                                        <Modal
                                          className="delete-location"
                                          show={showCancelContract}
                                          onHide={handleCloseCancelContract}
                                        >
                                          <Modal.Header closeButton>
                                            <Modal.Title>Cancel Customer Contract Creation</Modal.Title>
                                          </Modal.Header>
                                          <Modal.Body>Do you want to cancel Customer Contract Creation?</Modal.Body>
                                          <Modal.Footer>
                                            <Button
                                              variant=""
                                              className="btn-null"
                                              onClick={handleCloseCancelContract}
                                            >
                                              No
                                            </Button>
                                            <Button variant="" className="btn-fill btn" onClick={handleCloseCancelContract}>
                                              Yes
                                            </Button>
                                          </Modal.Footer>
                                        </Modal>
                                        <Button className="btn-fill btn" variant="" onClick={() => handleSaveContract("contractMapCoverage")}>
                                          Continue {">"}
                                        </Button>
                                      </div>
                                    </Col>
                                  </Row>
                                </Form>
                              </Col>

                            </Row>}
                        </div>
                      </Tab>
                      <Tab
                        eventKey="review"
                        title="Review">
                        {showAddNewContract &&
                          <div className="tab-view Review">
                            <Row className="justify-content-center" id="printSection">
                              <Col lg={10}>
                                <div className="account-info d-flex flex-wrap align-items-baseline justify-content-between">
                                  <h3>Contract Details</h3>
                                  <p className="date-add">Date : {contractActionType === 'edit' || contractActionType === 'view' ? moment(ContractCreatedAt).format("DD/MM/YYYY") : moment().format("DD/MM/YYYY")}</p>
                                </div>
                              </Col>
                              <Col lg={10}>
                                <Form>
                                  <Row>
                                    <Col lg={12}>
                                      <Form.Group
                                        className="mb-3 align-items-center"
                                        controlId="">
                                        <Form.Label column sm="5">
                                          Contract Name
                                          <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Control
                                          type="name"
                                          placeholder="Bill"
                                          value={ContractName}
                                          disabled
                                        />
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-3">
                                        <Form.Label column sm="5" >
                                          Contract Type
                                          <span className="require-star">*</span>
                                        </Form.Label>
                                        <Form.Control
                                          type="name"
                                          value={ContractType}
                                          placeholder="Service Provider"
                                          disabled
                                        />
                                      </Form.Group>
                                    </Col>
                                    <Col lg={4}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Contract Start Date <span className="require-star">*</span></Form.Label>
                                        <Form.Control type="date" placeholder="Set Start Date" disabled value={ContractStartDate} />
                                      </Form.Group>
                                    </Col>
                                    <Col lg={4}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Contract End Date <span className="require-star">*</span></Form.Label>
                                        <Form.Control type="date" placeholder="Set End Date" disabled value={ContractEndDate} />
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Select Number of Zones<span className="require-star">*</span></Form.Label>
                                        <div className="select-zone-number">
                                          <button type="button">
                                            <div className="zone-number-box active">
                                              <p>{NumberOfZones}</p>
                                            </div>
                                          </button>
                                        </div>
                                        <p className="form-sub-text">Customers will see this shortened version of your statement descriptor</p>
                                      </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                      <Form.Group className="mb-5" controlId="">
                                        <Form.Label>Select Number of Cities<span className="require-star">*</span></Form.Label>
                                        <div className="select-zone-number">
                                          <button type="button">
                                            <div className="zone-number-box active">
                                              <p>{NumberOfCities}</p>
                                            </div>
                                          </button>
                                        </div>

                                      </Form.Group>
                                    </Col >
                                    <Col lg={12}>
                                      <Form.Group className="mb-5" controlId="">
                                        <Form.Label>Number of Vehicles<span className="require-star">*</span></Form.Label>
                                        <div className="select-zone-number">
                                          <button type="button">
                                            <div className="zone-number-box active">
                                              <p>{NumberOfVehicles}</p>
                                            </div>
                                          </button>
                                        </div>

                                      </Form.Group>
                                    </Col >
                                    <Col lg={8}>
                                      <Form.Group className="mb-5 services-box" controlId="">
                                        <Form.Label>Service Level AGREEMENT (Single selection)<span className="require-star">*</span></Form.Label>
                                        {ServiceLevelAgreements?.results?.map((data) => {
                                          if (data.id === ServiceLever) {
                                            return (<div className="services-agreement-box">
                                              <div className="services-agreement-box-left">
                                                <div className="services-image">
                                                  <img src={serviceIcon} alt="" />
                                                </div>
                                                <div className="services-text">
                                                  <h3 className="active" >{data.name}</h3>
                                                  <p>Use images to enhance your post flow</p>
                                                </div>
                                              </div>
                                              <div className="services-agreement-box-right single-selection-radio">
                                                <Form.Check
                                                  name="group1"
                                                  type="radio"
                                                  id="service"
                                                  checked={ServiceLever === data.id}
                                                  disabled
                                                />
                                              </div>
                                            </div>)
                                          }
                                        })}
                                      </Form.Group>
                                    </Col>
                                    <Col lg={8}>
                                      <Form.Group className="mb-3" controlId="">
                                        <Form.Label>Select Services (multiple selection)<span className="require-star">*</span></Form.Label>
                                        {AllServices?.results?.map((data) => {
                                          if (Services.indexOf(data.id) !== -1) {
                                            return (<div className="services-agreement-box">
                                              <div className="services-agreement-box-left">
                                                <div className="services-image">
                                                  <img src={serviceIcon} alt="" />
                                                </div>
                                                <div className="services-text">
                                                  <h3 className="active">{data.name}</h3>
                                                  <p>Use images to enhance your post flow</p>
                                                </div>
                                              </div>
                                              <div className="services-agreement-box-right single single-selection-radio">
                                                <Form.Check
                                                  name="group1"
                                                  type="checkbox"
                                                  id="service"
                                                  checked={Services.indexOf(data.id) !== -1}
                                                  disabled
                                                />
                                              </div>
                                            </div>)
                                          }
                                        })}
                                      </Form.Group>
                                    </Col>
                                    <Col lg={10}>
                                      <Form className="review-contact-form">
                                        <Row>
                                          <Col lg={12}>
                                            <Form.Label column sm="4">
                                              Contact Member Email
                                            </Form.Label>
                                          </Col>
                                        </Row>
                                        {((contractActionType === 'edit' || contractActionType === 'view') && allInvitedCustomerAdmin?.id) &&
                                          <>
                                            <Row style={{ marginBottom: "8px" }}>
                                              <Col lg={5}>
                                                <Form.Group
                                                  className=" align-items-center"
                                                  controlId="">
                                                  <Form.Control disabled={ContractReadOnly}
                                                    type="email"
                                                    placeholder="email"
                                                    value={allInvitedCustomerAdmin?.user?.email}
                                                    readOnly
                                                  />
                                                </Form.Group>
                                              </Col>
                                              <Col lg={3}>
                                                <Form.Control disabled={ContractReadOnly}
                                                  type="role"
                                                  placeholder="role"
                                                  value="Admin"
                                                  readOnly={true}
                                                />
                                              </Col>
                                              <Col lg={2}>
                                                <div className="invite-btn">
                                                  <Button className="btn" variant="" disabled> Invited </Button>
                                                </div>
                                              </Col>

                                            </Row>
                                          </>
                                        }
                                        {(contractActionType === 'edit' || contractActionType === 'view') && allInvitedCustomerUser?.map((data, index) => {
                                          return (
                                            <Row style={{ marginBottom: "8px" }}>
                                              <Col lg={5}>
                                                <Form.Group
                                                  className="align-items-center"
                                                  controlId="">
                                                  <Form.Control disabled={ContractReadOnly}
                                                    type="email"
                                                    placeholder="email"
                                                    value={data.email}
                                                    readOnly
                                                  />
                                                </Form.Group>
                                              </Col>
                                              <Col lg={3}>
                                                {
                                                  <Form.Select className="members-role-select" aria-label="Default select example" value={data.role.id} disabled >
                                                    <option value="">Select Role</option>
                                                    {allRoles?.results?.map((val) => (
                                                      <option value={val.id}>{val.name}</option>
                                                    ))}
                                                  </Form.Select>
                                                }
                                              </Col>
                                              <Col lg={2}>
                                                <div className="invite-btn">
                                                  <Button className="btn" variant="" disabled>{'Invited'}</Button>
                                                </div>
                                              </Col>
                                            </Row>
                                          );
                                        })}
                                        {ContactMembers?.map((data, index) => {
                                          return (
                                            <Row style={{ marginBottom: "8px" }}>
                                              <Col lg={5}>
                                                <Form.Group
                                                  className=" align-items-center"
                                                  controlId="">
                                                  <Form.Control disabled={ContractReadOnly}
                                                    type="email"
                                                    placeholder="email"
                                                    value={data.email}
                                                    readOnly={data.invited}
                                                    onChange={(e) => {
                                                      var newVal = ContactMembers;
                                                      newVal[index].email = e.target.value;
                                                      setContactMembers([...newVal]);
                                                    }}
                                                  />
                                                </Form.Group>
                                              </Col>
                                              <Col lg={5}>
                                                {index > 0 ?
                                                  <Form.Select className="members-role-select" aria-label="Default select example" value={data.role} disabled={data.invited} onChange={(e) => {
                                                    var newVal = ContactMembers;
                                                    newVal[index].role = e.target.value;
                                                    setContactMembers([...newVal]);
                                                  }}>
                                                    <option value="">Select Role</option>
                                                    {allRoles?.results?.map((val) => (
                                                      <option value={val.id}>{val.name}</option>
                                                    ))}
                                                  </Form.Select> : <Form.Control disabled={ContractReadOnly}
                                                    type="role"
                                                    placeholder="role"
                                                    value="Admin"
                                                    readOnly={true}
                                                  />}
                                              </Col>
                                              <Col lg={2}>
                                                <div className="invite-btn">
                                                  <Button className="btn" variant="" disabled={data.invited} onClick={() => handleMemberInvitation(index)}>{data.invited ? 'Invited' : 'Invite'}</Button>
                                                </div>
                                              </Col>
                                            </Row>
                                          );
                                        })}
                                        <Row>
                                          <Col lg={12}>
                                            <Form.Text className="text-muted my-2 d-block">
                                              <Nav.Link onClick={() => setcontractTab("contractMembers")}>+invite another member</Nav.Link>
                                            </Form.Text>
                                          </Col>
                                        </Row>
                                      </Form>
                                    </Col>
                                    <Col lg={7}>
                                      <div className="account-info">
                                        <h3>General Settings</h3>
                                      </div>
                                    </Col>
                                    <Col lg={12}>
                                      <Form>
                                        <Row className="general-border">
                                          <Col lg={6}>
                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                              <Form.Label column sm={4}>
                                                Country <span className="require-star">*</span>
                                              </Form.Label>
                                              <Col sm={8}>
                                                <Form.Select aria-label="Default select example" value={Country} onChange={(e) => setCountry(e.target.value)} disabled>
                                                  <option value="">Country</option>
                                                  <option>American Samoa(AS)</option>
                                                  <option>Australia (AU)</option>
                                                  <option>Greece (GR)</option>
                                                  <option>India (IN)</option>
                                                </Form.Select>
                                              </Col>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                              <Form.Label column sm={4}>
                                                Timezone <span className="require-star">*</span>
                                              </Form.Label>
                                              <Col sm={8}>
                                                <Form.Select aria-label="Default select example" value={TimeZone} onChange={(e) => setTimeZone(e.target.value)} disabled>
                                                  <option value="">(GMT+2:00) Athens</option>
                                                  <option>(GMT+2:00) Athens</option>
                                                  <option>(UTC-04:00) Atlantic</option>
                                                  <option>(UTC−08:00) Pacific</option>
                                                </Form.Select>
                                              </Col>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                              <Form.Label column sm={4}>
                                                Hour Format <span className="require-star">*</span>
                                              </Form.Label>
                                              <Col sm={8}>
                                                <Form.Select aria-label="Default select example" value={HourFormat} onChange={(e) => setHourFormat(e.target.value)} disabled>
                                                  <option value="">24- hour clock</option>
                                                  <option>24-hour clock</option>
                                                  <option>12-hour clock</option>
                                                </Form.Select>
                                              </Col>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                              <Form.Label column sm={4}>
                                                Distance <span className="require-star">*</span>
                                              </Form.Label>
                                              <Col sm={8}>
                                                <Form.Select aria-label="Default select example" value={Distance} onChange={(e) => setDistance(e.target.value)} disabled>
                                                  <option value="">Meters (m)</option>
                                                  <option>Meters (m)</option>
                                                  <option>Millimeters (mm)</option>
                                                  <option>Kilometers (km)</option>
                                                  <option>Centimeters (cm)</option>
                                                </Form.Select>
                                              </Col>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                              <Form.Label column sm={4}>
                                                Weight <span className="require-star">*</span>
                                              </Form.Label>
                                              <Col sm={8}>
                                                <Form.Select aria-label="Default select example" value={Weight} onChange={(e) => setWeight(e.target.value)} disabled>
                                                  <option value="">Kilograms (Kg)</option>
                                                  <option>Kilograms (Kg)</option>
                                                  <option>Milligram(mg)</option>
                                                  <option>Centigram(cg)</option>
                                                  <option>Gram(g)</option>
                                                  <option>Dekagram (dag)</option>
                                                  <option>Hectogram (hg)</option>
                                                </Form.Select>
                                              </Col>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                              <Form.Label column sm={4}>
                                                Volume <span className="require-star">*</span>
                                              </Form.Label>
                                              <Col sm={8}>
                                                <Form.Select aria-label="Default select example" value={Volume} onChange={(e) => setVolume(e.target.value)} disabled>
                                                  <option value="">Liter (L)</option>
                                                  <option>Liter (L)</option>
                                                  <option>Gallon (gal)</option>
                                                  <option>Quart (qt)</option>
                                                  <option>Pint (pt)</option>
                                                </Form.Select>
                                              </Col>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                              <Form.Label column sm={4}>
                                                Currency<span className="require-star">*</span>
                                              </Form.Label>
                                              <Col sm={8}>
                                                <Form.Select aria-label="Default select example" value={Currency} onChange={(e) => setCurrency(e.target.value)} disabled>
                                                  <option value="">Dollars ($)</option>
                                                  <option>Dollars ($)</option>
                                                </Form.Select>
                                              </Col>
                                            </Form.Group>
                                          </Col>
                                        </Row>
                                      </Form>
                                    </Col>
                                    <Col lg={10}>
                                      <Col lg={7}>
                                        <div className="account-info">
                                          <h3>Geofence Radius</h3>
                                        </div>
                                      </Col>
                                      <Form className="contract-map-coverage-form">
                                        <Col lg={12}>
                                          <Form.Group
                                            className="mb-4 align-items-center"
                                            controlId="">
                                            <Form.Label column sm="4">
                                              Enter Adress
                                              <span className="require-star">*</span>
                                            </Form.Label>
                                            <Form.Control
                                              type="name"
                                              placeholder="Address 01, Area, City" disabled value={Address} />
                                            {/* <span className="error-msg">
                                            This field is require
                                          </span> */}
                                          </Form.Group>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group
                                            className="align-items-center"
                                            controlId="">
                                            <Form.Label column sm="3">
                                              Location on Map
                                              <span className="require-star">*</span>
                                            </Form.Label>
                                          </Form.Group>
                                        </Col>

                                        <Form.Group
                                          as={Row}
                                          className="mb-2"
                                          controlId=""
                                        >
                                          <Col sm="12">
                                            <div className="map-box">
                                              {/* Here  Map Component */}
                                              <div className="map-view">
                                                <div className="map-control" style={{ height: "350px" }}>
                                                  {selectedOption && <GoogleCityPolygonMap
                                                    option={selectedOption}
                                                    handleCordinateVal={handleCordinateVal}
                                                    coords={coords}
                                                    address={Address}
                                                    geofenceRadius={geofenceRadius}
                                                    id="2"
                                                  />}
                                                </div>
                                              </div>
                                            </div>
                                          </Col>
                                        </Form.Group>
                                        <Row>
                                          <Col lg={5}>
                                            <Form.Group
                                              className="mb-4 align-items-center"
                                              controlId="">
                                              <Form.Label column sm="4" className="w-100">
                                                Geofence Radius
                                                <span className="require-star">*</span>
                                              </Form.Label>
                                              <Form.Select aria-label="Default select example" value={geofenceRadius} disabled>
                                                <option value={500}>500 meters</option>
                                                <option value={1000}>1000 meters</option>
                                                <option value={1500}>1500 meters</option>
                                              </Form.Select>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={7}>
                                            <p className="form-sub-text">The geofence radius is used to determine the location entries that are associated to this place.</p>
                                          </Col>
                                        </Row>
                                      </Form>
                                    </Col>
                                    <Col lg={12} data-html2canvas-ignore="true">
                                      <div className="tab-bottom-btn justify-content-end">
                                        <Button className="btn-null btn " variant="" onClick={() => setcontractTab("contractMapCoverage")}>
                                          Back
                                        </Button>
                                        <Button className="btn-null btn pdf-btn mx-3" variant="" style={{ color: "white" }} onClick={() => printDocument()} disabled={contractActionType === 'view'}>
                                          Download as PDF
                                        </Button>
                                        <Button className="btn-fill btn save-btn" variant="" onClick={() => handleSaveContract('save')} disabled={contractActionType === 'view'} >
                                          Save
                                        </Button>
                                      </div>
                                    </Col>
                                  </Row>
                                </Form>
                              </Col>
                            </Row>
                          </div>
                        }
                      </Tab>

                    </Tabs>
                  </div >
                </Col >
              }
            </Row >
          </Container >
        </div >

      </div >
      <ToastContainer />
    </>
  );
}

export default Contracts;
