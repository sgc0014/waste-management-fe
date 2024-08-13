import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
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
import GoogleCityPolygonMap from "../../Components/Map/GoogleCityPolygonMap";
import alertImage from "../../assets/images/alert.png";
import closeIcon from "../../assets/images/close.svg";
import serviceIcon from "../../assets/images/service.svg";
import navigationBar from "../../../src/assets/images/global-navigation-bar.svg";
import "../../Css/Contracts.css";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import {
  accountInfoValidation,
  contactMemberValidation,
  contractMapCoverageValidation,
  generalSettingValidation,
} from "../../helpers/Validation";
import {
  getAllContracts,
  AddContract,
  InviteContractUserMember,
  setInitialVal,
  AddContractGeneralSetting,
  AddNewContract,
  GetServiceLevel,
  GetServices,
  AddContractMapCoverage,
  GetInvitedCustomerUser,
  GetContractGeneralSetting,
  GetContractMapCoverage,
  UpdateContract,
  UpdateContractGeneralSetting,
  UpdateContractMapCoverage,
  getCountryInfo,
  ShowCurrentContract,
  handleShowLoader,
  InviteContractAdmin,
  GetInvitedServiceProvider,
  GetInvitedServiceProviderAdmin,
  InviteServiceProvider,
  InvitedServiceProviderAdmin,
  ValidateDuplicateEmail,
  handleResetPassword,
} from "../../Redux/Action/contractAction.js";
import { getAllRoles } from "../../Redux/Action/userAction.js";
import LayoutContainer from "../../Containers/LayoutContainer";
import { logout } from "../../Redux/Action/authAction";
import trashsolid from "../../assets/images/trash-solid.svg";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";
import { getLanguageBasedAlignmentTable } from "@/helpers/common";
import { useTranslation } from "react-i18next";
function Contracts() {
  const {t:translate} = useTranslation()

  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { allRoles } = useSelector((state) => state.userReducer);
  const {
    successAddedContract,
    successInvitedContract,
    showAddNewContract,
    contractActionType,
    currentlySelectedContract,
    ServiceLevelAgreements,
    AllServices,
    allInvitedCustomerUser = [],
    allInvitedCustomerAdmin,
    GeneralSettingByContract,
    MapCoverageByContract,
    successUpdateContract,
    currentAction,
    countryData,
    loadingSingleCotnract,
    loadingDeleteSingleCotnract,
    showLoader,
    singleInvitedServicreProvider,
    singleInvitedServiceProviderAdmin,
    successInviteServiceProviderAdmin,
    successInviteServiceProvider,
    successInvitedContractAdmin,
    successValidateEmail,
    successResetPassword,
  } = useSelector((state) => state.contractReducer);

  const [ContractName, setContractName] = useState("");
  const [ContractType, setContractType] = useState("");
  const [ContractStartDate, setContractStartDate] = useState("");
  const [ContractEndDate, setContractEndDate] = useState("");
  const [NumberOfZones, setNumberOfZones] = useState("");
  const [NumberOfSites, setNumberOfSites] = useState("");
  const [NumberOfRegions, setNumberOfRegions] = useState("");
  const [NumberOfCities, setNumberOfCities] = useState("");
  const [NumberOfVehicles, setNumberOfVehicles] = useState("");
  const [Services, setServices] = useState([]);
  const [ServiceLever, setServiceLever] = useState("");
  const [contractTab, setcontractTab] = useState("accountInfo");
  const [ContractId, setContractId] = useState("");
  const [CustomerId, setCustomerId] = useState("");
  const [ContractUserId, setContractUserId] = useState("");
  // const [TotalContactMembersInvited, setTotalContactMembersInvited] =
  //   useState(0);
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
  const [GeneralSettingId, setGeneralSettingId] = useState("");
  const [MapCoverageId, setMapCoverageId] = useState("");
  const [CountInvitedMembers, setCountInvitedMembers] = useState(0);
  const [countryOptions, setCountryOptions] = useState([]);
  const [timezoneOptions, setTimezoneOptions] = useState([]);
  const [currencyOptions, setCurrencyOptions] = useState([]);
  const [CityRegion, setCityRegion] = useState("");
  const [CitiesAutocompleteList, setCitiesAutocompleteList] = useState([]);
  const [selectedOption, setselectedOption] = useState({});
  // const [PolygonCoordinates, setPolygonCoordinates] = useState([]);
  const [SeviceLevelChecked, setSeviceLevelChecked] = useState(false);
  const [ContractCreatedAt, setContractCreatedAt] = useState("");
  const [disableCutomerAdminResend, setdisableCutomerAdminResend] =
    useState(true);
  const [disableCutomerResend, setdisableCutomerResend] = useState(true);
  const [ContractAdminEmail, setContractAdminEmail] = useState("");
  const [ContractAdminInvitation, setContractAdminInvitation] = useState({});
  const [ContractCustomerInvitation, setContractCustomerInvitation] = useState(
    {}
  );
  const [ContractCustomerEmail, setContractCustomerEmail] = useState("");
  const [existContactActionType, setexistContactActionType] = useState("");
  const [CurrentClickRole, setCurrentClickRole] = useState("");
  const [oldEmail, setoldEmail] = useState("");
  const [oldContractCustomerEmail, setoldContractCustomerEmail] = useState("");
  const [oldContractAdminEmail, setoldContractAdminEmail] = useState("");
  const isLoading =
    loadingDeleteSingleCotnract || loadingSingleCotnract || showLoader;
  let ContractReadOnly = contractActionType === "view";

  useEffect(() => {
    setgeofenceRadius(500);
    dispatch(getAllContracts());
    dispatch(ShowCurrentContract(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (
      currentAction === "SHOW_ADD_NEW_CONTRACT" ||
      currentAction === "SHOW_CURRENT_CONTRACT"
    ) {
      setContractName("");
      setContractEndDate("");
      setContractStartDate("");
      setContractType("");
      setgeofenceRadius("");
      setAutocompleteList([]);
      setAddress("");
      setCurrentIndex(0);
      setContactMembers([
        // { email: "", role: "", invited: false, added: false },
      ]);
      setTimeZone("");
      setHourFormat("");
      setDistance("");
      setWeight("");
      setVolume("");
      setCurrency("");
      // setTotalContactMembersInvited(0);
      setCustomerId("");
      setContractId("");
      setcontractTab("accountInfo");
      setServiceLever("");
      setServices([]);
      setNumberOfVehicles("");
      setNumberOfCities("");
      setNumberOfZones("");
      setNumberOfRegions("");
      setNumberOfSites("");
      setContractAdminInvitation({});
      setContractCustomerInvitation({});
      setContractAdminEmail("");
      setContractCustomerEmail("");
      setoldContractCustomerEmail("");
      setoldContractAdminEmail("");
      setCurrentClickRole("");
    }

    if (currentAction === "SHOW_CURRENT_CONTRACT") {
      setContactMembers([]);
    }
  }, [currentAction]);

  useEffect(() => {
    if (showAddNewContract) {
      dispatch(getCountryInfo());
      dispatch(getAllRoles());
      dispatch(GetServiceLevel());
      dispatch(GetServices());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showAddNewContract]);

  useEffect(() => {
    setCountryOptions(countryData);
  }, [countryData]);

  useEffect(() => {
    let selectedCity = countryData?.find((x) => x.name === Country);
    if (selectedCity) {
      setTimezoneOptions(selectedCity?.timezones);
      setCurrencyOptions(selectedCity?.currencies);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Country]);

  useEffect(() => {
    var totalInvitedMembers = 0;
    ContactMembers?.forEach((data, index) => {
      if (data.invited) {
        totalInvitedMembers += 1;
      }
    });
    setCountInvitedMembers(totalInvitedMembers);
  }, [ContactMembers]);

  useEffect(() => {
    // dispatch(getAllRoles());
    // dispatch(GetServiceLevel());
    // dispatch(GetServices());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setServices([...Services, parseInt(value)]);
    } else {
      var newval = Services.filter((e) => e !== parseInt(value));
      setServices(newval);
    }
  };

  const InviteAnotherMember = () => {
    var newmember = ContactMembers;
    newmember.push({
      email: "",
      oldemail: "",
      role: "",
      invited: false,
      added: false,
    });
    setContactMembers([...newmember]);
  };

  // const RemoveInviteAnotherMember = () => {
  //   var newcount = TotalContactMembersInvited - 1;
  //   setTotalContactMembersInvited(newcount);
  // };

  // setcontractTab(type);

  // var invitedMembers = ContactMembers[0]?.invited;

  // if (ContractCustomerEmail != "" && contractActionType === "add") {
  //   dispatch(ValidateDuplicateEmail({ email: ContractCustomerEmail }));
  // }
  // if (ContractAdminEmail != "" && contractActionType === "add") {
  //   dispatch(ValidateDuplicateEmail({ email: ContractAdminEmail }));
  // }
  // var newVal = ContactMembers;
  // newVal?.forEach((row, inx) => {
  //   if (row.invited && row.added === false) {
  //     dispatch(ValidateDuplicateEmail({ email: row.email }));
  //   }
  // });
  const handleSaveContract = () => {
    const contractData = {
      contract_name: ContractName,
      contract_type: ContractType,
      start_date: ContractStartDate,
      end_date: ContractEndDate,
      number_of_zones: NumberOfZones,
      number_of_cities: NumberOfCities,
      number_of_sites: NumberOfSites,
      number_of_regions: NumberOfRegions,
      vehicles: Number(NumberOfVehicles),
      service_level_agreement: ServiceLever,
      services: Services,
      owner: ContractCustomerEmail,
      administrator: ContractAdminEmail,
      address: Address,
      country: Country,
      timezone: TimeZone,
    };
    if (contractActionType === "edit") {
      dispatch(UpdateContract(ContractId, contractData));
    } else {
      dispatch(AddContract(contractData));
    }
  };

  useEffect(() => {
    if (successValidateEmail) {
      if (successValidateEmail.status === 400) {
        toast.error(successValidateEmail?.data?.detail);
        // dispatch(setInitialVal());
      } else if (successValidateEmail.status === 200) {
        if (CurrentClickRole === "customer") {
          let customerInvitation = {
            email: ContractCustomerEmail,
            contract: ContractId,
            process: "add",
          };

          setContractCustomerInvitation(customerInvitation);
        } else if (CurrentClickRole === "admin") {
          let adminInvitation = {
            email: ContractAdminEmail,
            contract: ContractId,
            process: "add",
          };

          setContractAdminInvitation(adminInvitation);
        } else if (CurrentClickRole === "customerUser") {
          var newVal = ContactMembers;
          newVal[CurrentIndex].invited = true;
          setContactMembers([...newVal]);
        }
      }
    }
  }, [successValidateEmail]);

  useEffect(() => {
    if (successAddedContract?.status === 201) {
      if (successAddedContract?.data?.id) {
        setContractId(successAddedContract?.data?.id);
        if (successAddedContract?.data?.customer) {
          setCustomerId(successAddedContract.data.customer.id);
        } else {
          setCustomerId(successAddedContract.data.service_provider.id);
        }
      }

      /* second step */
      /* invite customer */
      // dispatch(
      //   InviteServiceProvider(
      //     {
      //       ...ContractCustomerInvitation,
      //       contract: successAddedContract?.data?.id,
      //     },
      //     ContractType
      //   )
      // );

      // /* invite customer admin */
      // dispatch(
      //   InvitedServiceProviderAdmin(
      //     {
      //       ...ContractAdminInvitation,
      //       contract: successAddedContract?.data?.id,
      //     },
      //     ContractType
      //   )
      // );

      var newVal = ContactMembers;
      newVal?.forEach((row, inx) => {
        if (row.invited && row.added === false) {
          var InviteData = {
            email: row.email,
            contract: successAddedContract?.data?.id,
            process: "add",
            role: row.role,
          };
          if (
            successAddedContract?.data?.contract_type === "service_provider"
          ) {
            InviteData.service_provider =
              successAddedContract?.data?.service_provider?.id;
          } else {
            InviteData.customer = successAddedContract?.data?.customer?.id;
          }
          dispatch(InviteContractUserMember(InviteData));
        }
      });

      /* third step */
      const contractData = {
        country: Country,
        timezone: TimeZone,
        hour_format: HourFormat,
        distance: Distance,
        weight: Weight,
        volume: Volume,
        currency: Currency,
        contract: successAddedContract?.data?.id,
      };
      dispatch(AddContractGeneralSetting(contractData));

      /* fourth step */
      const mapData = {
        address: Address,
        geofence_radius: geofenceRadius,
        contract: successAddedContract?.data?.id,
        coordinates: { address: coords, polygon: selectedOption },
        city: CityRegion,
      };
      dispatch(AddContractMapCoverage(mapData));
      // dispatch(setInitialVal());
      toast.success("Contract created successfully");
      printDocument();
      dispatch(getAllContracts());
      dispatch(AddNewContract(false));
    } else if (successAddedContract?.status === 400) {
      if (successAddedContract?.data?.detail) {
        toast.error(successAddedContract?.data?.detail);
        return;
      }
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddedContract]);

  useEffect(() => {
    if (successUpdateContract?.status === 200) {
      /* second step */
      /* invite customer */
      // dispatch(
      //   InviteServiceProvider(
      //     {
      //       ...ContractCustomerInvitation,
      //       contract: ContractId,
      //     },
      //     ContractType,
      //   )
      // );

      // /* invite customer admin */
      // dispatch(
      //   InvitedServiceProviderAdmin(
      //     {
      //       ...ContractAdminInvitation,
      //       contract: ContractId,
      //     },
      //     ContractType,
      //   )
      // );

      var newVal = ContactMembers;
      newVal?.forEach((row, inx) => {
        if (row.invited && !row.added) {
          var InviteData = {
            email: row.email,
            contract: ContractId,
            // customer: CustomerId,
            role: row.role,
            // process: "add"
          };
          if (
            successUpdateContract?.data?.contract_type === "service_provider"
          ) {
            InviteData.service_provider =
              successUpdateContract?.data?.service_provider?.id;
          } else {
            InviteData.customer = successUpdateContract?.data?.customer?.id;
          }
          // if (row.added) {
          //   InviteData.process = "update";
          //   InviteData.user_id = row.user_id;
          // } else {
          InviteData.process = "add";
          // }
          dispatch(InviteContractUserMember(InviteData));
        }
      });

      /* third step */
      const contractData = {
        country: Country,
        timezone: TimeZone,
        hour_format: HourFormat,
        distance: Distance,
        weight: Weight,
        volume: Volume,
        currency: Currency,
        contract: ContractId,
      };
      dispatch(UpdateContractGeneralSetting(GeneralSettingId, contractData));

      /* fourth step */
      const mapData = {
        address: Address,
        geofence_radius: geofenceRadius,
        contract: ContractId,
        coordinates: { address: coords, polygon: selectedOption },
        city: CityRegion,
      };
      dispatch(UpdateContractMapCoverage(MapCoverageId, mapData));
      // dispatch(setInitialVal());
      toast.success("Contract updated successfully");
      dispatch(getAllContracts());
      dispatch(AddNewContract(false));
    } else if (successUpdateContract?.status === 400) {
      if (successUpdateContract?.data?.detail) {
        toast.error(successUpdateContract?.data?.detail);
        return;
      }
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdateContract]);

  useEffect(() => {
    if (allInvitedCustomerUser?.length > 0) {
      var newmember = [];
      allInvitedCustomerUser.map((customerData) => {
        newmember.push({
          email: customerData?.user?.email,
          oldemail: customerData?.user?.email,
          role: customerData?.role?.id,
          invited: true,
          added: true,
          user_id: customerData?.id,
          resend: false,
        });
      });
      setContactMembers([...newmember]);
    }
  }, [allInvitedCustomerUser]);

  const handleAdminInvitation = () => {
    setCurrentClickRole("admin");
    if (ContractAdminEmail === "" || !ContractAdminEmail) {
      toast.error(`Please Enter Email`);
      return;
    }
    if (ContractAdminEmail != "") {
      dispatch(ValidateDuplicateEmail({ email: ContractAdminEmail }));
    }

    // let adminInvitation = {
    //   email: ContractAdminEmail,
    //   contract: ContractId,
    //   process: "add",
    // };

    // setContractAdminInvitation(adminInvitation);
  };

  const handleCustomerInvitation = () => {
    setCurrentClickRole("customer");
    if (ContractCustomerEmail === "" || !ContractCustomerEmail) {
      toast.error(`Please Enter Email`);
      return;
    }
    if (ContractCustomerEmail != "") {
      dispatch(ValidateDuplicateEmail({ email: ContractCustomerEmail }));
    }
    // let customerInvitation = {
    //   email: ContractCustomerEmail,
    //   contract: ContractId,
    //   process: "add",
    // };

    // setContractCustomerInvitation(customerInvitation);
  };

  const handleMemberInvitation = (indx) => {
    setCurrentIndex(indx);
    setCurrentClickRole("customerUser");
    var newVal = ContactMembers;
    var role = newVal[indx].role;
    var email = newVal[indx].email;
    let requiredCheck = false;
    if (role === "" && indx >= 0) {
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
    newVal[indx].invited = false;
    newVal[indx].added = false;
    setContactMembers([...newVal]);
    dispatch(ValidateDuplicateEmail({ email: email }));
  };

  const handleResendMemberInvitation = (
    email,
    oldemail,
    role,
    type,
    user_id = ""
  ) => {
    if (contractActionType === "edit") {
      let requiredCheck = false;
      let inx = 0;
      if (email === "") {
        toast.error("Please enter email");
        requiredCheck = true;
      }
      if (requiredCheck) {
        return false;
      }
      var InviteData = {
        old_email: oldemail,
        email: email,
        contract: ContractId,
        // customer: CustomerId,
      };
      if (type === "customerUser") {
        InviteData.customer = CustomerId;
        InviteData.user_id = user_id;
        if (role !== "") {
          InviteData.role = role;
          inx++;
        }
      }
      InviteData.process = oldemail === email ? "resend" : "update";
      setexistContactActionType("resend");
      dispatch(handleShowLoader(true));
      if (type === "customerUser") {
        dispatch(InviteContractUserMember(InviteData));
      } else {
        if (type === "admin")
          dispatch(InvitedServiceProviderAdmin(InviteData, ContractType));
        else dispatch(InviteServiceProvider(InviteData, ContractType));
      }
    }
  };

  const handleResetPasswordMemberInvitation = (email) => {
    if (contractActionType === "edit") {
      let requiredCheck = false;
      if (email === "") {
        toast.error("Please enter email");
        requiredCheck = true;
      }
      if (requiredCheck) {
        return false;
      }
      var InviteData = {
        email: email,
      };
      setexistContactActionType("resetPassword");
      dispatch(handleShowLoader(true));
      dispatch(handleResetPassword(InviteData));
    }
  };

  useEffect(() => {
    if (
      successResetPassword.status === 200 &&
      contractActionType === "edit" &&
      existContactActionType === "resetPassword"
    ) {
      toast.success(successResetPassword.data.success);
      // dispatch(setInitialVal());
      dispatch(handleShowLoader(false));
      setexistContactActionType("");
    } else if (successResetPassword?.status === 400) {
      toast.error(successResetPassword?.data?.detail);
      // dispatch(setInitialVal());
      dispatch(handleShowLoader(false));
      setexistContactActionType("");
    }
  }, [successResetPassword]);

  useEffect(() => {
    if (
      (successInviteServiceProvider === 200 ||
        successInviteServiceProviderAdmin === 200) &&
      contractActionType === "edit" &&
      existContactActionType === "resend"
    ) {
      toast.success("Invitation resend successfully to contact member");
      // dispatch(setInitialVal());
      dispatch(handleShowLoader(false));
      setexistContactActionType("");
    }
  }, [successInviteServiceProvider, successInviteServiceProviderAdmin]);

  useEffect(() => {
    if (successInvitedContract && existContactActionType === "resend") {
      if (
        successInvitedContract?.status === 200 &&
        contractActionType === "edit"
      ) {
        toast.success("Invitation resend successfully to contact member");
        // dispatch(setInitialVal());
        dispatch(handleShowLoader(false));
        setexistContactActionType("");
      } else if (successInvitedContract?.status === 400) {
        toast.error(successInvitedContract?.data?.detail);
        // dispatch(setInitialVal());
        dispatch(handleShowLoader(false));
        setexistContactActionType("");
      }
    }
  }, [successInvitedContract]);

  useEffect(() => {
    if (successInvitedContractAdmin && existContactActionType === "resend") {
      if (
        successInvitedContractAdmin?.status === 200 &&
        contractActionType === "edit"
      ) {
        toast.success("Invitation resend successfully to contact member");
        // dispatch(setInitialVal());
        dispatch(handleShowLoader(false));
      } else if (successInvitedContractAdmin?.status === 400) {
        toast.error(successInvitedContractAdmin?.data?.detail);
        // dispatch(setInitialVal());
        dispatch(handleShowLoader(false));
      }
    }
  }, [successInvitedContractAdmin]);

  useEffect(() => {
    if (
      currentlySelectedContract &&
      (contractActionType === "view" || contractActionType === "edit")
    ) {
      let {
        id,
        contract_name,
        contract_type,
        start_date,
        end_date,
        number_of_zones,
        number_of_cities,
        number_of_sites,
        number_of_regions,
        vehicles,
        service_level_agreement,
        services,
        customer,
        service_provider,
        createdAt,
      } = currentlySelectedContract || {};
      setContractName(contract_name);
      setContractCreatedAt(createdAt);
      setContractType(
        contract_type.toLowerCase() === "customer"
          ? "customer"
          : "service_provider"
      );
      setContractStartDate(start_date);
      setContractEndDate(end_date);
      setNumberOfZones(number_of_zones);
      setNumberOfCities(number_of_cities);
      setNumberOfRegions(number_of_regions);
      setNumberOfSites(number_of_sites);
      setNumberOfVehicles(vehicles);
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
      if (contract_type === "customer") {
        setCustomerId(customer?.id);
      } else {
        setCustomerId(service_provider?.id);
      }
      dispatch(GetContractGeneralSetting(id));
      dispatch(GetContractMapCoverage(id));
      dispatch(GetInvitedCustomerUser(id));
      dispatch(GetInvitedServiceProvider(id, contract_type));
      dispatch(GetInvitedServiceProviderAdmin(id, contract_type));
    }
  }, [currentlySelectedContract]);

  useEffect(() => {
    if (
      GeneralSettingByContract &&
      (contractActionType === "edit" || contractActionType === "view")
    ) {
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
    if (
      MapCoverageByContract &&
      (contractActionType === "edit" || contractActionType === "view")
    ) {
      setMapCoverageId(MapCoverageByContract.id);
      setAddress(MapCoverageByContract.address);
      setgeofenceRadius(MapCoverageByContract.geofence_radius);
      addCitiesMarkerToMap(MapCoverageByContract?.coordinates?.polygon);
      setcoords(MapCoverageByContract?.coordinates?.address);
      // setPolygonCoordinates(MapCoverageByContract?.coordinates?.polygon);
      // setCityRegion(MapCoverageByContract.city);
    }
  }, [MapCoverageByContract]);

  useEffect(() => {
    if (singleInvitedServicreProvider) {
      setContractCustomerEmail(singleInvitedServicreProvider?.user?.email);
      setoldContractCustomerEmail(singleInvitedServicreProvider?.user?.email);
      let customerInvitation = {
        email: singleInvitedServicreProvider?.user?.email,
        contract: ContractId,
        process: "update",
      };

      setContractCustomerInvitation(customerInvitation);
    }
  }, [singleInvitedServicreProvider]);

  useEffect(() => {
    if (singleInvitedServiceProviderAdmin) {
      let emailVal = "";
      if (
        ContractType === "service_provider" &&
        singleInvitedServiceProviderAdmin.length > 0
      ) {
        emailVal = singleInvitedServiceProviderAdmin[0]?.user?.email;
      } else {
        emailVal = singleInvitedServiceProviderAdmin?.user?.email;
      }
      setContractAdminEmail(emailVal);
      setoldContractAdminEmail(emailVal);
      let customerInvitation = {
        email: emailVal,
        contract: ContractId,
        process: "update",
      };

      setContractAdminInvitation(customerInvitation);
    }
  }, [singleInvitedServiceProviderAdmin]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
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
    const input = document.getElementById("printSection");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      var width = pdf.internal.pageSize.getWidth();
      var height = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, "JPEG", 0, 0, width - 30, height - 20);
      // pdf.output('dataurlnewwindow');
      pdf.save("download.pdf");
    });
  };

  const [showCancelContract, setShow] = useState(false);
  const handleCloseCancelContract = () => setShow(false);
  // const handleShowCancelContract = () => setShow(true);

  const handleSearchCityRegion = (event) => {
    const cityVal = event.target.value;
    setCityRegion(cityVal);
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
          setCitiesAutocompleteList([...filterGeoJsonType]);
        });
    }
  };

  const handleAddressCoords = (data) => {
    setAddress(data.address);
    setcoords({ lat: data.lat, lng: data.lng });
  };

  const addCitiesMarkerToMap = (data) => {
    setCityRegion(data?.display_name);
    setCitiesAutocompleteList([]);
    // setCityCoords(coords);
    setselectedOption(data);
  };

  // const handleCordinateVal = (coords) => {
  //   setPolygonCoordinates(coords);
  // };

  const handleChangeNumberOfZones = (value) => {
    if (ContractReadOnly) return;
    setNumberOfZones(value);
  };
  const handleChangeNumberOfCities = (value) => {
    if (ContractReadOnly) return;
    setNumberOfCities(value);
  };
  const handleChangeNumberOfRegions = (value) => {
    if (ContractReadOnly) return;
    setNumberOfRegions(value);
  };
  const handleChangeNumberOfSites = (value) => {
    if (ContractReadOnly) return;
    setNumberOfSites(value);
  };

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <div className="getting-started-wrp">
          {isLoading ? (
            <div className="loader-box">
              <div className="loader"></div>
            </div>
          ) : null}
          <div className="dashboard-view">
            <Container fluid>
              <Row>
                <Col lg={12}>
                  <div className="dashboard-top-header">
                    <div className="header-left-items">
                      <div className="header-page-location">
                        <Button
                          variant=""
                          className="d-lg-none navigation-btn"
                          onClick={(e) =>
                            document.querySelector("#sidebar-resp-btn").click()
                          }
                        >
                          <img src={navigationBar} alt="" />
                        </Button>
                        <h3>{translate("Getting Started")}</h3>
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
                            <img src={addIcon} alt="addIcon" />
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item onClick={handleLogout}>
                              <span>{translate("LOGOUT")}</span>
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
                          {translate("Welcome")}{" "}
                          <span>{localStorage.getItem("first_name")}</span>
                        </Alert.Heading>
                        <p>
                          {translate(
                            "Start by adding all the details and preferences for your contract"
                          )}
                        </p>
                      </div>
                      <div className="close-icon">
                        <button>
                          <img src={closeIcon} alt="" />
                        </button>
                      </div>
                    </Alert>
                  </div>
                </Col>
                {showAddNewContract && (
                  <Col md={12}>
                    <div
                      className="contract-data"
                      style={{ height: !showAddNewContract ? "500px" : "" }}
                    >
                      <Tabs
                        activeKey={contractTab}
                        defaultActiveKey={contractTab}
                        id="uncontrolled-tab-example"
                        className="mb-3"
                        onSelect={(e) => setcontractTab(e)}
                      >
                        <Tab eventKey="accountInfo" title={translate("Account Info")}>
                          <div className="tab-view">
                            {showAddNewContract && (
                              <Form>
                                <Row className="justify-content-center">
                                  <Col lg={10}>
                                    <div className="account-info" style={getLanguageBasedAlignmentTable()}>
                                      <h3>{translate("Contract Details")}</h3>
                                      <p>
                                        {translate(
                                          "If you need more info, please check out"
                                        )}{" "}
                                        <button>
                                          {translate("Help Page")}
                                        </button>{" "}
                                      </p>
                                    </div>
                                  </Col>
                                  <Row className="justify-content-center contract-account-info-top">
                                    <Col lg={10}>
                                      <Row>
                                        <Col lg={12}>
                                          <Form.Group
                                            className="mb-3 align-items-center"
                                            controlId=""
                                          >
                                            <Form.Label style={getLanguageBasedAlignmentTable()} column sm={localStorage.getItem('language') === 'he' ? '12' : "5"}>
                                              {translate("Contract Name")}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Control
                                              readOnly={ContractReadOnly}
                                              type="name"
                                              placeholder={translate("Name_Here")}
                                              value={ContractName}
                                              onChange={(e) =>
                                                setContractName(e.target.value)
                                              }
                                            />
                                            {/* <span className="error-msg">
                                    This field is require
                                  </span> */}
                                          </Form.Group>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group className="mb-3">
                                            <Form.Label style={getLanguageBasedAlignmentTable()} column sm={localStorage.getItem('language') === 'he' ? '12' : "5"}>
                                              {translate("Contract Type")}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Select
                                              aria-label="Default select example"
                                              disabled={ContractReadOnly}
                                              value={ContractType}
                                              onChange={(e) =>
                                                setContractType(e.target.value)
                                              }
                                            >
                                              <option value="">
                                                {translate("Select Type")}
                                              </option>
                                              {localStorage.getItem("role") !==
                                                "serviceProvider" && (
                                                  <option value="service_provider">
                                                    {translate(
                                                      "Service Provider"
                                                    )}
                                                  </option>
                                                )}
                                              <option value="customer">
                                                {translate("Customer")}
                                              </option>
                                            </Form.Select>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label
                                              column
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate("Contract Start Date")}{" "}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Control
                                              readOnly={ContractReadOnly}
                                              type="date"
                                              placeholder="Set Start Date"
                                              value={ContractStartDate}
                                              onChange={(e) =>
                                                setContractStartDate(
                                                  e.target.value
                                                )
                                              }
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                              column
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate("Contract End Date")}{" "}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Control
                                              readOnly={ContractReadOnly}
                                              type="date"
                                              placeholder="Set End Date"
                                              value={ContractEndDate}
                                              onChange={(e) =>
                                                setContractEndDate(
                                                  e.target.value
                                                )
                                              }
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group className="mb-3">
                                            <Form.Label style={getLanguageBasedAlignmentTable()} column
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                            >
                                              {translate("Subscription")}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Select aria-label="Default select example">
                                              <option value="">
                                                {translate("Select Type")}
                                              </option>
                                            </Form.Select>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group className="mb-5">
                                            <Form.Label style={getLanguageBasedAlignmentTable()} column
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                            >
                                              {translate("Contract Rate")}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Select aria-label="Default select example">
                                              <option value="">
                                                {translate("Select Type")}
                                              </option>

                                              <option value="service_provider">
                                                {translate("Service Provider")}
                                              </option>
                                              <option value="customer">
                                                {translate("Customer")}
                                              </option>
                                            </Form.Select>
                                          </Form.Group>
                                        </Col>
                                      </Row>
                                    </Col>
                                  </Row>
                                  <Row className="justify-content-center contract-account-info-bottom">
                                    <Col lg={10}>
                                      <Row>
                                        <Col lg={12}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                              column
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate(
                                                "Select Number of Zones"
                                              )}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <div className="select-zone-number">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfZones(
                                                    "1-3"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfZones === "1-3"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>1-3</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfZones(
                                                    "3-10"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfZones === "3-10"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>3-10</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfZones(
                                                    "10-50"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfZones === "10-50"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>10-50</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfZones(
                                                    "50+"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfZones === "50+"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>50+</p>
                                                </div>
                                              </button>
                                            </div>
                                            <p className="form-sub-text" style={getLanguageBasedAlignmentTable()}
                                            >
                                              {translate(
                                                "Customers will see this shortened version of your statement descriptor"
                                              )}
                                            </p>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                              column
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate(
                                                "Select Number of Cities"
                                              )}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <div className="select-zone-number">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfCities(
                                                    "1-3"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfCities === "1-3"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>1-3</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfCities(
                                                    "3-10"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfCities === "3-10"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>3-10</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfCities(
                                                    "10-50"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfCities === "10-50"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>10-50</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfCities(
                                                    "50+"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfCities === "50+"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>50+</p>
                                                </div>
                                              </button>
                                            </div>
                                            <p className="form-sub-text"
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate(
                                                "Customers will see this shortened version of your statement descriptor"
                                              )}
                                            </p>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                              column
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate(
                                                "Select Number of Sites"
                                              )}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <div className="select-zone-number">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfSites(
                                                    "1-3"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfSites === "1-3"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>1-3</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfSites(
                                                    "3-10"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfSites === "3-10"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>3-10</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfSites(
                                                    "10-50"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfSites === "10-50"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>10-50</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfSites(
                                                    "50+"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfSites === "50+"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>50+</p>
                                                </div>
                                              </button>
                                            </div>
                                            <p className="form-sub-text"
                                              style={getLanguageBasedAlignmentTable()}
                                            >
                                              {translate(
                                                "Customers will see this shortened version of your statement descriptor"
                                              )}
                                            </p>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                              column
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate(
                                                "Select Number of Regions"
                                              )}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <div className="select-zone-number">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfRegions(
                                                    "1-3"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfRegions === "1-3"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>1-3</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfRegions(
                                                    "3-10"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfRegions === "3-10"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>3-10</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfRegions(
                                                    "10-50"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfRegions === "10-50"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>10-50</p>
                                                </div>
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleChangeNumberOfRegions(
                                                    "50+"
                                                  )
                                                }
                                              >
                                                <div
                                                  className={
                                                    NumberOfRegions === "50+"
                                                      ? "zone-number-box active"
                                                      : "zone-number-box"
                                                  }
                                                >
                                                  <p>50+</p>
                                                </div>
                                              </button>
                                            </div>
                                            <p className="form-sub-text"
                                              style={getLanguageBasedAlignmentTable()}
                                            >
                                              {translate(
                                                "Customers will see this shortened version of your statement descriptor"
                                              )}
                                            </p>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                              column
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate("Number of Vehicles")}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Control
                                              readOnly={ContractReadOnly}
                                              className="custom-input vehicles-number"
                                              type="number"
                                              placeholder=""
                                              value={NumberOfVehicles}
                                              onChange={(e) =>
                                                setNumberOfVehicles(
                                                  e.target.value
                                                )
                                              }
                                            />
                                          </Form.Group>
                                          <p className="form-sub-text" style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Set the accurate number of vehicles"
                                            )}
                                          </p>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group
                                            className="mb-5 services-box"
                                            controlId=""
                                          >
                                            <Form.Label
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                              column
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate(
                                                "Service Level AGREEMENT (Single selection)"
                                              )}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            {ServiceLevelAgreements?.results?.map(
                                              (data) => (
                                                <div className="services-agreement-box">
                                                  <div className="services-agreement-box-left">
                                                    <div className="services-image">
                                                      <img
                                                        src={serviceIcon}
                                                        alt=""
                                                      />
                                                    </div>
                                                    <div className="services-text" style={getLanguageBasedAlignmentTable()}>
                                                      <h3 className="active">
                                                        {data.name}
                                                      </h3>
                                                      <p>
                                                        {translate(
                                                          "Use images to enhance your post flow"
                                                        )}
                                                      </p>
                                                    </div>
                                                  </div>
                                                  <div className="services-agreement-box-right single single-selection-radio">
                                                    <Form.Check
                                                      name="group1"
                                                      type="checkbox"
                                                      id="service"
                                                      value={data.id}
                                                      onChange={(e) => {
                                                        setServiceLever(
                                                          e.target.value
                                                        );
                                                        setSeviceLevelChecked(
                                                          !SeviceLevelChecked
                                                        );
                                                      }}
                                                      checked={
                                                        parseInt(
                                                          ServiceLever
                                                        ) ===
                                                        parseInt(data.id) &&
                                                        SeviceLevelChecked
                                                      }
                                                      disabled={
                                                        ContractReadOnly
                                                      }
                                                    />
                                                  </div>
                                                </div>
                                              )
                                            )}
                                          </Form.Group>
                                        </Col>
                                        <Col lg={12}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                              column
                                              style={getLanguageBasedAlignmentTable()}>
                                              {translate(
                                                "Select Services (multiple selection)"
                                              )}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            {AllServices?.results?.map(
                                              (data) => (
                                                <div className="services-agreement-box">
                                                  <div className="services-agreement-box-left">
                                                    <div className="services-image">
                                                      <img
                                                        src={serviceIcon}
                                                        alt=""
                                                      />
                                                    </div>
                                                    <div className="services-text" style={getLanguageBasedAlignmentTable()}>
                                                      <h3 className="active">
                                                        {data.name}
                                                      </h3>
                                                      <p>
                                                        {translate(
                                                          "Use images to enhance your post flow"
                                                        )}
                                                      </p>
                                                    </div>
                                                  </div>
                                                  <div className="services-agreement-box-right single single-selection-radio">
                                                    <Form.Check
                                                      name="group1"
                                                      type="checkbox"
                                                      id="service"
                                                      value={data.id}
                                                      disabled={
                                                        ContractReadOnly
                                                      }
                                                      onChange={(e) =>
                                                        handleCheckboxChange(e)
                                                      }
                                                      checked={
                                                        Services.indexOf(
                                                          data.id
                                                        ) !== -1
                                                      }
                                                    />
                                                  </div>
                                                </div>
                                              )
                                            )}
                                          </Form.Group>
                                        </Col>
                                      </Row>
                                      <Row>
                                        <Col lg={12}>
                                          <div className="tab-bottom-btn">
                                            <Button
                                              className="btn-null btn"
                                              variant=""
                                              onClick={() => {
                                                dispatch(AddNewContract(false));
                                              }}
                                            >
                                              {translate("Cancel")}
                                            </Button>
                                            <Button
                                              className="btn-fill btn"
                                              variant=""
                                              onClick={() => {
                                                const validateStatus =
                                                  accountInfoValidation({
                                                    ContractName,
                                                    ContractType,
                                                    ContractStartDate,
                                                    ContractEndDate,
                                                    NumberOfCities,
                                                    NumberOfZones,
                                                    NumberOfSites,
                                                    NumberOfRegions,
                                                    NumberOfVehicles,
                                                    Services,
                                                  });
                                                validateStatus &&
                                                  setcontractTab(
                                                    "contractMembers"
                                                  );
                                              }}
                                            >
                                              {translate("Continue")} {">"}
                                            </Button>
                                          </div>
                                        </Col>
                                      </Row>
                                    </Col>
                                  </Row>
                                </Row>
                              </Form>
                            )}
                          </div>
                        </Tab>
                        <Tab
                          eventKey="contractMembers"
                          title={translate("Contract Members")}
                        >
                          <div className="contract-members-tab p-4">
                            {showAddNewContract && (
                              <Row className="justify-content-center">
                                <Col lg={10}>
                                  <div className="account-info" style={getLanguageBasedAlignmentTable()}>
                                    <h3>
                                      {translate("Invite Contract Members")}{" "}
                                      {CountInvitedMembers > 0 && (
                                        <span
                                          style={{
                                            color: "#7239EA",
                                            textDecoration: "none",
                                          }}
                                        >
                                          ({CountInvitedMembers}{" "}
                                          {translate("invited")})
                                        </span>
                                      )}
                                    </h3>
                                    <p>
                                      {translate(
                                        "If you need more info, please check out"
                                      )}{" "}
                                      <button>{translate("Help Page")}</button>{" "}
                                    </p>
                                  </div>
                                </Col>

                                <Col lg={10}>
                                  <Form>
                                    <Row>
                                      <Col lg={12}>
                                        <Form.Label
                                          sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                          column
                                          style={getLanguageBasedAlignmentTable()} >
                                          {ContractType === "customer"
                                            ? translate("Customer Contract Owner Email")
                                            : translate("Service Provider Contract Owner Email")}
                                        </Form.Label>
                                      </Col>
                                    </Row>
                                    {
                                      <>
                                        <Row style={{ marginBottom: "8px" }}>
                                          <Col lg={4} className="mb-3 mb-lg-0">
                                            <Form.Group
                                              className=" align-items-center"
                                              controlId=""
                                            >
                                              <Form.Control
                                                type="email"
                                                placeholder="email"
                                                readOnly={
                                                  contractActionType ===
                                                  "view" ||
                                                  ContractReadOnly ||
                                                  (ContractCustomerInvitation?.email &&
                                                    contractActionType ===
                                                    "add")
                                                }
                                                value={ContractCustomerEmail}
                                                onChange={(e) => {
                                                  setContractCustomerEmail(
                                                    e.target.value
                                                  );
                                                  setdisableCutomerResend(
                                                    false
                                                  );
                                                }}
                                              />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={3} className="mb-3 mb-lg-0">
                                            <Form.Control
                                              disabled={ContractReadOnly}
                                              type="role"
                                              placeholder="role"
                                              value={translate("Contract Owner")}
                                              readOnly={true}
                                            />
                                          </Col>
                                          {contractActionType === "add" ? (
                                            <Col lg={2}>
                                              <div className="invite-btn">
                                                <Button
                                                  className="btn"
                                                  variant=""
                                                  onClick={() =>
                                                    handleCustomerInvitation()
                                                  }
                                                  disabled={
                                                    ContractCustomerInvitation?.email
                                                  }
                                                >
                                                  {ContractCustomerInvitation?.email
                                                    ? "Invited"
                                                    : "Invite"}
                                                </Button>
                                              </div>
                                            </Col>
                                          ) : (
                                            <>
                                              <Col lg={5}>
                                                <div className="password-btn-box ">
                                                  <Button
                                                    className="btn resent"
                                                    variant=""
                                                    disabled={
                                                      contractActionType ===
                                                      "view"
                                                    }
                                                    onClick={() =>
                                                      handleResendMemberInvitation(
                                                        ContractCustomerEmail,
                                                        oldContractCustomerEmail,
                                                        "",
                                                        "customer"
                                                      )
                                                    }
                                                  >
                                                    {translate("Resend")}
                                                  </Button>
                                                  <Button
                                                    className="btn reset-password"
                                                    variant=""
                                                    disabled={
                                                      contractActionType ===
                                                      "view"
                                                    }
                                                    onClick={() =>
                                                      handleResetPasswordMemberInvitation(
                                                        ContractCustomerEmail
                                                      )
                                                    }
                                                  >
                                                    {" "}
                                                    {translate(
                                                      "Reset Password"
                                                    )}{" "}
                                                  </Button>
                                                </div>
                                              </Col>
                                            </>
                                          )}
                                        </Row>
                                      </>
                                    }
                                  </Form>
                                </Col>

                                <Col lg={10}>
                                  <Form>
                                    <Row>
                                      <Col lg={12}>
                                        <Form.Label style={getLanguageBasedAlignmentTable()}
                                          sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                          column>
                                          {ContractType === "customer"
                                            ? translate("Customer Administrator")
                                            : translate("Service Provider Administrator")}
                                        </Form.Label>
                                      </Col>
                                    </Row>
                                    <Row style={{ marginBottom: "8px" }}>
                                      <Col lg={4} className="mb-3 mb-lg-0">
                                        <Form.Group
                                          className=" align-items-center"
                                          controlId=""
                                        >
                                          <Form.Control
                                            type="email"
                                            placeholder="email"
                                            readOnly={
                                              contractActionType === "view" ||
                                              ContractReadOnly ||
                                              (ContractAdminInvitation?.email &&
                                                contractActionType === "add")
                                            }
                                            value={ContractAdminEmail}
                                            onChange={(e) => {
                                              setContractAdminEmail(
                                                e.target.value
                                              );
                                              setdisableCutomerAdminResend(
                                                false
                                              );
                                            }}
                                          />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={3} className="mb-3 mb-lg-0">
                                        <Form.Control
                                          disabled={ContractReadOnly}
                                          type="role"
                                          placeholder="role"
                                          value={translate("Account Administrator")}
                                          readOnly={true}
                                        />
                                      </Col>
                                      {contractActionType === "add" ? (
                                        <Col lg={2}>
                                          <div className="invite-btn">
                                            <Button
                                              className="btn"
                                              variant=""
                                              onClick={() =>
                                                handleAdminInvitation()
                                              }
                                              disabled={
                                                ContractAdminInvitation?.email
                                              }
                                            >
                                              {ContractAdminInvitation?.email
                                                ? "Invited"
                                                : "Invite"}
                                            </Button>
                                          </div>
                                        </Col>
                                      ) : (
                                        <>
                                          <Col lg={5}>
                                            <div className="password-btn-box ">
                                              <Button
                                                className="btn resent"
                                                variant=""
                                                disabled={
                                                  contractActionType === "view"
                                                }
                                                onClick={() =>
                                                  handleResendMemberInvitation(
                                                    ContractAdminEmail,
                                                    oldContractAdminEmail,
                                                    "",
                                                    "admin"
                                                  )
                                                }
                                              >
                                                {translate("Resend")}
                                              </Button>
                                              <Button
                                                className="btn reset-password"
                                                variant=""
                                                disabled={
                                                  contractActionType === "view"
                                                }
                                                onClick={() =>
                                                  handleResetPasswordMemberInvitation(
                                                    ContractAdminEmail
                                                  )
                                                }
                                              >
                                                {" "}
                                                {translate(
                                                  "Reset Password"
                                                )}{" "}
                                              </Button>
                                            </div>
                                          </Col>
                                        </>
                                      )}
                                    </Row>
                                    {ContactMembers.length > 0 &&
                                      ContactMembers?.map((data, index) => {
                                        return (
                                          <Row style={{ marginBottom: "8px" }}>
                                            <Col xl={4} lg={6} md={6}>
                                              <Form.Group
                                                className=" align-items-center"
                                                controlId=""
                                              >
                                                <Form.Control
                                                  disabled={ContractReadOnly}
                                                  type="email"
                                                  placeholder="email"
                                                  value={data.email}
                                                  readOnly={
                                                    contractActionType ===
                                                    "view" ||
                                                    (data.invited &&
                                                      contractActionType ===
                                                      "add")
                                                  }
                                                  onChange={(e) => {
                                                    var newVal = ContactMembers;
                                                    newVal[index].email =
                                                      e.target.value;
                                                    newVal[index].resend = true;
                                                    setContactMembers([
                                                      ...newVal,
                                                    ]);
                                                  }}
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col xl={3} lg={6} md={6}>
                                              <Form.Select
                                                className="members-role-select"
                                                aria-label="Default select example"
                                                value={data.role}
                                                disabled={
                                                  contractActionType ===
                                                  "view" ||
                                                  (data.invited &&
                                                    contractActionType ===
                                                    "add")
                                                }
                                                onChange={(e) => {
                                                  var newVal = ContactMembers;
                                                  newVal[index].role =
                                                    e.target.value;
                                                  setContactMembers([
                                                    ...newVal,
                                                  ]);
                                                }}
                                              >
                                                <option value="">
                                                  {translate("Select Role")}
                                                </option>
                                                {allRoles?.results?.map(
                                                  (val) => (
                                                    <option value={val.id}>
                                                      {translate(val.name)}
                                                    </option>
                                                  )
                                                )}
                                              </Form.Select>
                                            </Col>
                                            <Col xl={5} lg={12}>
                                              {!data.added ? (
                                                <div className="invite-btn">
                                                  <Button
                                                    className="btn"
                                                    variant=""
                                                    disabled={data.invited}
                                                    onClick={() =>
                                                      handleMemberInvitation(
                                                        index
                                                      )
                                                    }
                                                  >
                                                    {data.invited
                                                      ? translate("Invited")
                                                      : translate("Invite")}
                                                  </Button>
                                                  {/* <Button className="delete-invite">
                                                    <img src={trashsolid} className="img-fluid" alt="" />
                                                  </Button> */}
                                                </div>
                                              ) : (
                                                <>
                                                  <div className="password-btn-box ">
                                                    <Button
                                                      className="btn resent"
                                                      variant=""
                                                      disabled={
                                                        contractActionType ===
                                                        "view"
                                                      }
                                                      onClick={() =>
                                                        handleResendMemberInvitation(
                                                          data.email,
                                                          data.oldemail,
                                                          data.role,
                                                          "customerUser",
                                                          data?.user_id
                                                        )
                                                      }
                                                    >
                                                      {translate("Resend")}
                                                    </Button>
                                                    <Button
                                                      className="btn reset-password"
                                                      variant=""
                                                      disabled={
                                                        contractActionType ===
                                                        "view"
                                                      }
                                                      onClick={() =>
                                                        handleResetPasswordMemberInvitation(
                                                          data.email
                                                        )
                                                      }
                                                    >
                                                      {" "}
                                                      {translate(
                                                        "Reset Password"
                                                      )}{" "}
                                                    </Button>
                                                  </div>
                                                </>
                                              )}
                                            </Col>
                                          </Row>
                                        );
                                      })}
                                    {((ContractAdminInvitation?.email &&
                                      ContractCustomerInvitation?.email &&
                                      contractActionType === "add") ||
                                      contractActionType === "edit") && (
                                        <Col lg={12}>
                                          <Form.Text className="text-muted my-2 d-block">
                                            <Nav.Link
                                              onClick={() =>
                                                InviteAnotherMember()
                                              }
                                            >
                                              +
                                              {translate("invite another member")}
                                            </Nav.Link>
                                          </Form.Text>
                                        </Col>
                                      )}
                                    <Row>
                                      <Col lg={12}>
                                        <div className="tab-bottom-btn">
                                          <Button
                                            className="btn-null btn"
                                            variant=""
                                            onClick={() =>
                                              setcontractTab("accountInfo")
                                            }
                                          >
                                            {translate("Back")}
                                          </Button>
                                          <Button
                                            className="btn-fill btn"
                                            variant=""
                                            onClick={() => {
                                              const validateStatus =
                                                contactMemberValidation({
                                                  ContractCustomerInvitation,
                                                  contractActionType,
                                                });
                                              validateStatus &&
                                                setcontractTab(
                                                  "generalSettings"
                                                );
                                            }}
                                          >
                                            {translate("Continue")} {">"}
                                          </Button>
                                        </div>
                                      </Col>
                                    </Row>
                                  </Form>
                                </Col>
                              </Row>
                            )}
                          </div>
                        </Tab>
                        <Tab
                          eventKey="generalSettings"
                          title={translate("General Settings")}
                        >
                          <div className="general-settings-tab p-4">
                            {showAddNewContract && (
                              <Row className="justify-content-center">
                                <Col lg={10}>
                                  <div className="account-info" style={getLanguageBasedAlignmentTable()}>
                                    <h3>{translate("General Settings")}</h3>
                                    <p>
                                      {translate(
                                        "If you need more info, please check out"
                                      )}
                                      <button>{translate("Help Page")}</button>
                                    </p>
                                  </div>
                                </Col>
                                <Col lg={10}>
                                  <Form>
                                    <Form.Group
                                      as={Row}
                                      className="mb-3"
                                      controlId="formHorizontalEmail"
                                    >
                                      <Form.Label style={getLanguageBasedAlignmentTable()}
                                        sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                        column>
                                        {translate("Country")}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Col xl={6} lg={8} sm={6}>
                                        <Form.Select
                                          aria-label="Default select example"
                                          disabled={ContractReadOnly}
                                          value={Country}
                                          onChange={(e) =>
                                            setCountry(e.target.value)
                                          }
                                        >
                                          <option value="">
                                            {translate("Open this select menu")}
                                          </option>
                                          {countryOptions?.map((country) => (
                                            <option value={country?.name}>
                                              {country?.name} (
                                              {country?.alpha2Code})
                                            </option>
                                          ))}
                                        </Form.Select>
                                      </Col>
                                    </Form.Group>
                                    <Form.Group
                                      as={Row}
                                      className="mb-3"
                                      controlId="formHorizontalPassword"
                                    >
                                      <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                        column>
                                        {translate("Timezone")}{" "}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Col xl={6} lg={8} sm={6}>
                                        <Form.Select
                                          disabled={ContractReadOnly}
                                          aria-label="Default select example"
                                          value={TimeZone}
                                          onChange={(e) =>
                                            setTimeZone(e.target.value)
                                          }
                                        >
                                          <option value="">
                                            {translate("Open this select menu")}
                                          </option>
                                          {timezoneOptions?.map((timezone) => (
                                            <option value={timezone}>
                                              {timezone}
                                            </option>
                                          ))}
                                        </Form.Select>
                                      </Col>
                                    </Form.Group>
                                    <Form.Group
                                      as={Row}
                                      className="mb-3"
                                      controlId="formHorizontalPassword"
                                    >
                                      <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                        column>
                                        {translate("Hour Format")}{" "}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Col xl={6} lg={8} sm={6}>
                                        <Form.Select
                                          disabled={ContractReadOnly}
                                          aria-label="Default select example"
                                          value={HourFormat}
                                          onChange={(e) =>
                                            setHourFormat(e.target.value)
                                          }
                                        >
                                          <option value="">
                                            {translate("Open this select menu")}
                                          </option>
                                          <option>
                                            {translate("24-hour clock")}
                                          </option>
                                          <option>
                                            {translate("12-hour clock")}
                                          </option>
                                        </Form.Select>
                                      </Col>
                                    </Form.Group>
                                    <Form.Group
                                      as={Row}
                                      className="mb-3"
                                      controlId="formHorizontalPassword"
                                    >
                                      <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                        column>
                                        {translate("Distance")}{" "}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Col xl={6} lg={8} sm={6}>
                                        <Form.Select
                                          disabled={ContractReadOnly}
                                          aria-label="Default select example"
                                          value={Distance}
                                          onChange={(e) =>
                                            setDistance(e.target.value)
                                          }
                                        >
                                          <option value="">
                                            {translate("Open this select menu")}
                                          </option>
                                          <option>
                                            {translate("Meters (m)")}
                                          </option>
                                          <option>
                                            {translate("Millimeters (mm)")}
                                          </option>
                                          <option>
                                            {translate("Kilometers (km)")}
                                          </option>
                                          <option>
                                            {translate("Centimeters (cm)")}
                                          </option>
                                        </Form.Select>
                                      </Col>
                                    </Form.Group>
                                    <Form.Group
                                      as={Row}
                                      className="mb-3"
                                      controlId="formHorizontalPassword"
                                    >
                                      <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                        column>
                                        {translate("Weight")}{" "}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Col xl={6} lg={8} sm={6}>
                                        <Form.Select
                                          disabled={ContractReadOnly}
                                          aria-label="Default select example"
                                          value={Weight}
                                          onChange={(e) =>
                                            setWeight(e.target.value)
                                          }
                                        >
                                          <option value="">
                                            {translate("Open this select menu")}
                                          </option>
                                          <option>
                                            {translate("Kilograms (Kg)")}
                                          </option>
                                          <option>
                                            {translate("Milligram(mg)")}
                                          </option>
                                          <option>
                                            {translate("Centigram(cg)")}
                                          </option>
                                          <option>
                                            {translate("Gram(g)")}
                                          </option>
                                          <option>
                                            {translate("Dekagram (dag)")}
                                          </option>
                                          <option>
                                            {translate("Hectogram (hg)")}
                                          </option>
                                        </Form.Select>
                                      </Col>
                                    </Form.Group>
                                    <Form.Group
                                      as={Row}
                                      className="mb-3"
                                      controlId="formHorizontalPassword"
                                    >
                                      <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                        column>
                                        {translate("Volume")}{" "}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Col xl={6} lg={8} sm={6}>
                                        <Form.Select
                                          disabled={ContractReadOnly}
                                          aria-label="Default select example"
                                          value={Volume}
                                          onChange={(e) =>
                                            setVolume(e.target.value)
                                          }
                                        >
                                          <option value="">
                                            {translate("Open this select menu")}
                                          </option>
                                          <option>
                                            {translate("Liter (L)")}
                                          </option>
                                          <option>
                                            {translate("Gallon (gal)")}
                                          </option>
                                          <option>
                                            {translate("Quart (qt)")}
                                          </option>
                                          <option>
                                            {translate("Pint (pt)")}
                                          </option>
                                        </Form.Select>
                                      </Col>
                                    </Form.Group>
                                    <Form.Group
                                      as={Row}
                                      className="mb-3"
                                      controlId="formHorizontalPassword"
                                    >
                                      <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                        column>
                                        {translate("Currency")}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Col xl={6} lg={8} sm={6}>
                                        <Form.Select
                                          disabled={ContractReadOnly}
                                          aria-label="Default select example"
                                          value={Currency}
                                          onChange={(e) =>
                                            setCurrency(e.target.value)
                                          }
                                        >
                                          <option value="">
                                            {translate("Open this select menu")}
                                          </option>
                                          {currencyOptions?.map((currency) => (
                                            <option value={currency.name}>
                                              {currency?.name} (
                                              {currency?.symbol})
                                            </option>
                                          ))}
                                        </Form.Select>
                                      </Col>
                                    </Form.Group>
                                    <Row>
                                      <Col lg={10}>
                                        <div className="tab-bottom-btn">
                                          <Button
                                            className="btn-null btn"
                                            variant=""
                                            onClick={() =>
                                              setcontractTab("contractMembers")
                                            }
                                          >
                                            {translate("Back")}
                                          </Button>
                                          <Button
                                            className="btn-fill btn"
                                            variant=""
                                            onClick={() => {
                                              const validateStatus =
                                                generalSettingValidation({
                                                  Currency,
                                                  Volume,
                                                  Weight,
                                                  Distance,
                                                  HourFormat,
                                                  TimeZone,
                                                });
                                              validateStatus &&
                                                setcontractTab(
                                                  "contractMapCoverage"
                                                );
                                            }}
                                          >
                                            {translate("Continue")} {">"}
                                          </Button>
                                        </div>
                                      </Col>
                                    </Row>
                                  </Form>
                                </Col>
                              </Row>
                            )}
                          </div>
                        </Tab>
                        <Tab
                          eventKey="contractMapCoverage"
                          title={translate("Contract Map Coverage")}
                        >
                          <div className="contract-map-coverage tab-view p-4">
                            {showAddNewContract && (
                              <Row className="justify-content-center">
                                <Col lg={10}>
                                  <Form className="contract-map-coverage-form">
                                    <Row>
                                      <Col lg={8}>
                                        <Form.Group
                                          className="mb-lg-3 align-items-center"
                                          controlId=""
                                        >
                                          <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                            column>
                                            {translate("Address")}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          <GoogleSearchBox
                                            handleAddressCoords={
                                              handleAddressCoords
                                            }
                                            address={Address}
                                            setAddress={setAddress}
                                          />
                                          {AutocompleteList.length > 0 ? (
                                            <div className="dropdowndiv">
                                              <ul
                                                className="dropdowndivul"
                                                style={{ width: "100%" }}
                                              >
                                                {AutocompleteList?.map(
                                                  (todo) => {
                                                    return (
                                                      <li
                                                        onClick={() =>
                                                          addMarkerToMap(
                                                            todo.lat,
                                                            todo.lng,
                                                            `${todo.title}`
                                                          )
                                                        }
                                                      >
                                                        {todo.title}
                                                      </li>
                                                    );
                                                  }
                                                )}
                                              </ul>
                                            </div>
                                          ) : (
                                            ""
                                          )}
                                        </Form.Group>
                                      </Col>
                                      <Col xl={4} lg={4}>
                                        <p className="form-sub-text" style={getLanguageBasedAlignmentTable()}>
                                          {translate(
                                            "Please enter the point of interest"
                                          )}
                                        </p>
                                      </Col>
                                      <Col xl={8} lg={8}>
                                        <Form.Group
                                          className="mb-lg-3"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate("Coverage")}{" "}
                                            <span className="require-star">
                                              *
                                            </span>{" "}
                                          </Form.Label>
                                          <Form.Control
                                            readOnly={ContractReadOnly}
                                            type="name"
                                            placeholder="Seach city or region"
                                            onChange={(e) =>
                                              handleSearchCityRegion(e)
                                            }
                                            value={CityRegion}
                                          />
                                          {CitiesAutocompleteList.length > 0 ? (
                                            <div className="dropdowndiv">
                                              <ul
                                                className="dropdowndivul"
                                                style={{ width: "100%" }}
                                              >
                                                {CitiesAutocompleteList?.map(
                                                  (todo) => {
                                                    return (
                                                      <li
                                                        onClick={() =>
                                                          addCitiesMarkerToMap(
                                                            todo
                                                          )
                                                        }
                                                      >
                                                        {todo.display_name}
                                                      </li>
                                                    );
                                                  }
                                                )}
                                              </ul>
                                            </div>
                                          ) : (
                                            ""
                                          )}
                                        </Form.Group>
                                      </Col>
                                      <Col lg={4}>
                                        <p className="form-sub-text" style={getLanguageBasedAlignmentTable()}>
                                          {translate(
                                            "Please enter the area you would like to cover under this contract"
                                          )}
                                        </p>
                                      </Col>
                                      <Col lg={12}>
                                        <Form.Group
                                          className="align-items-center"
                                          controlId=""
                                        >
                                          <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                            column>
                                            {translate("Location on Map")}
                                            <span className="require-star">
                                              *
                                            </span>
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
                                              <div
                                                className="map-control"
                                                style={{ height: "350px" }}
                                              >
                                                {/* <GoogleCustomMap type="location" coords={coords} address={Address} geofenceRadius={geofenceRadius} /> */}
                                                <GoogleCityPolygonMap
                                                  option={selectedOption}
                                                  coords={coords}
                                                  address={Address}
                                                  geofenceRadius={
                                                    geofenceRadius
                                                  }
                                                />
                                              </div>
                                            </div>
                                          </div>
                                        </Col>
                                      </Form.Group>

                                      <Row>
                                        <Col lg={4}>
                                          <Form.Group
                                            className="mb-lg-3 align-items-center"
                                            controlId=""
                                          >
                                            <Form.Label style={getLanguageBasedAlignmentTable()}
                                              sm={localStorage.getItem('language') === 'he' ? '12' : "4"}
                                              column
                                              className="w-100"
                                            >
                                              {translate("Geofence Radius")}
                                            </Form.Label>
                                            <Form.Select
                                              disabled={ContractReadOnly}
                                              aria-label="Default select example"
                                              value={geofenceRadius}
                                              onChange={(e) =>
                                                setgeofenceRadius(
                                                  parseInt(e.target.value)
                                                )
                                              }
                                            >
                                              <option value="">
                                                {translate("Select radius")}
                                              </option>
                                              <option value={500}>
                                                {translate("500 meters")}
                                              </option>
                                              <option value={1000}>
                                                {translate("1000 meters")}
                                              </option>
                                              <option value={1500}>
                                                {translate("1500 meters")}
                                              </option>
                                            </Form.Select>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={5}>
                                          <p className="form-sub-text" style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "The geofence radius is used to determine the location entries that are associated to this place."
                                            )}
                                          </p>
                                        </Col>
                                      </Row>
                                      <Col lg={12}>
                                        <div className="tab-bottom-btn">
                                          <Button
                                            className="btn-null btn"
                                            variant=""
                                            onClick={() =>
                                              setcontractTab("generalSettings")
                                            }
                                          >
                                            {translate("Back")}
                                          </Button>
                                          <Modal
                                            className="delete-location"
                                            show={showCancelContract}
                                            onHide={handleCloseCancelContract}
                                            dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

                                          >
                                            <Modal.Header closeButton>
                                              <Modal.Title>
                                                {translate(
                                                  "Cancel Customer Contract Creation"
                                                )}
                                              </Modal.Title>
                                            </Modal.Header>
                                            <Modal.Body>
                                              {translate(
                                                "Do you want to cancel Customer Contract Creation?"
                                              )}
                                            </Modal.Body>
                                            <Modal.Footer>
                                              <Button
                                                variant=""
                                                className="btn-null"
                                                onClick={
                                                  handleCloseCancelContract
                                                }
                                              >
                                                {translate("No")}
                                              </Button>
                                              <Button
                                                variant=""
                                                className="btn-fill btn"
                                                onClick={
                                                  handleCloseCancelContract
                                                }
                                              >
                                                {translate("Yes")}
                                              </Button>
                                            </Modal.Footer>
                                          </Modal>
                                          <Button
                                            className="btn-fill btn"
                                            variant=""
                                            onClick={() => {
                                              const validateStatus =
                                                contractMapCoverageValidation({
                                                  Address,
                                                  CityRegion,
                                                  geofenceRadius,
                                                });
                                              validateStatus &&
                                                setcontractTab("review");
                                            }}
                                          >
                                            {translate("Continue")} {">"}
                                          </Button>
                                        </div>
                                      </Col>
                                    </Row>
                                  </Form>
                                </Col>
                              </Row>
                            )}
                          </div>
                        </Tab>
                        <Tab eventKey="review" title={translate("Review")}>
                          {showAddNewContract && (
                            <div className="tab-view Review">
                              <Row
                                className="justify-content-center"
                                id="printSection"
                              >
                                <Col lg={10}>
                                  <div className="account-info d-flex flex-wrap align-items-baseline justify-content-between" style={getLanguageBasedAlignmentTable()}>
                                    <h3>{translate("Contract Details")}</h3>
                                    <p className="date-add">
                                      Date :{" "}
                                      {contractActionType === "edit" ||
                                        contractActionType === "view"
                                        ? moment(ContractCreatedAt).format(
                                          "DD/MM/YYYY"
                                        )
                                        : moment().format("DD/MM/YYYY")}
                                    </p>
                                  </div>
                                </Col>
                                <Col lg={10}>
                                  <Form>
                                    <Row>
                                      <Col lg={12}>
                                        <Form.Group
                                          className="mb-3 align-items-center"
                                          controlId=""
                                        >
                                          <Form.Label style={getLanguageBasedAlignmentTable()} sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                            column>
                                            {translate("Contract Name")}
                                            <span className="require-star">
                                              *
                                            </span>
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
                                          <Form.Label style={getLanguageBasedAlignmentTable()} column sm={localStorage.getItem('language') === 'he' ? '12' : "5"}>
                                            {translate("Contract Type")}
                                            <span className="require-star">
                                              *
                                            </span>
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
                                        <Form.Group
                                          className="mb-3"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate("Contract Start Date")}{" "}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          <Form.Control
                                            type="date"
                                            placeholder="Set Start Date"
                                            disabled
                                            value={ContractStartDate}
                                          />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={4}>
                                        <Form.Group
                                          className="mb-3"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "5"}
                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate("Contract End Date")}{" "}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          <Form.Control
                                            type="date"
                                            placeholder="Set End Date"
                                            disabled
                                            value={ContractEndDate}
                                          />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={12}>
                                        <Form.Group
                                          className="mb-3"
                                          controlId=""
                                        >
                                          <Form.Label style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Select Number of Zones"
                                            )}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          <div className="select-zone-number">
                                            <button type="button">
                                              <div className="zone-number-box active">
                                                <p>{NumberOfZones}</p>
                                              </div>
                                            </button>
                                          </div>
                                          <p className="form-sub-text" style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Customers will see this shortened version of your statement descriptor"
                                            )}
                                          </p>
                                        </Form.Group>
                                      </Col>
                                      <Col lg={12}>
                                        <Form.Group
                                          className="mb-5"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Select Number of Cities"
                                            )}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          <div className="select-zone-number">
                                            <button type="button">
                                              <div className="zone-number-box active">
                                                <p>{NumberOfCities}</p>
                                              </div>
                                            </button>
                                          </div>
                                        </Form.Group>
                                      </Col>
                                      <Col lg={12}>
                                        <Form.Group
                                          className="mb-3"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Select Number of Regions"
                                            )}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          <div className="select-zone-number">
                                            <button type="button">
                                              <div className="zone-number-box active">
                                                <p>{NumberOfRegions}</p>
                                              </div>
                                            </button>
                                          </div>
                                          <p className="form-sub-text" style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Customers will see this shortened version of your statement descriptor"
                                            )}
                                          </p>
                                        </Form.Group>
                                      </Col>
                                      <Col lg={12}>
                                        <Form.Group
                                          className="mb-5"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Select Number of Sites"
                                            )}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          <div className="select-zone-number">
                                            <button type="button">
                                              <div className="zone-number-box active">
                                                <p>{NumberOfSites}</p>
                                              </div>
                                            </button>
                                          </div>
                                        </Form.Group>
                                      </Col>
                                      <Col lg={12}>
                                        <Form.Group
                                          className="mb-5"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate("Number of Vehicles")}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          <div className="select-zone-number">
                                            <button type="button">
                                              <div className="zone-number-box active">
                                                <p>{NumberOfVehicles}</p>
                                              </div>
                                            </button>
                                          </div>
                                        </Form.Group>
                                      </Col>
                                      <Col lg={8}>
                                        <Form.Group
                                          className="mb-5 services-box"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Service Level AGREEMENT (Single selection)"
                                            )}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          {ServiceLevelAgreements?.results?.map(
                                            (data) => {
                                              if (
                                                data.id ===
                                                parseInt(ServiceLever)
                                              ) {
                                                return (
                                                  <div className="services-agreement-box">
                                                    <div className="services-agreement-box-left">
                                                      <div className="services-image">
                                                        <img
                                                          src={serviceIcon}
                                                          alt=""
                                                        />
                                                      </div>
                                                      <div className="services-text" style={getLanguageBasedAlignmentTable()}>
                                                        <h3 className="active">
                                                          {data.name}
                                                        </h3>
                                                        <p>
                                                          {translate(
                                                            "Use images to enhance your post flow"
                                                          )}
                                                        </p>
                                                      </div>
                                                    </div>
                                                    <div className="services-agreement-box-right single-selection-radio">
                                                      <Form.Check
                                                        name="group1"
                                                        type="radio"
                                                        id="service"
                                                        checked={
                                                          parseInt(
                                                            ServiceLever
                                                          ) === data.id
                                                        }
                                                        disabled
                                                      />
                                                    </div>
                                                  </div>
                                                );
                                              } else return null;
                                            }
                                          )}
                                        </Form.Group>
                                      </Col>
                                      <Col lg={8}>
                                        <Form.Group
                                          className="mb-5"
                                          controlId=""
                                        >
                                          <Form.Label
                                            sm={localStorage.getItem('language') === 'he' ? '12' : "5"}

                                            column
                                            style={getLanguageBasedAlignmentTable()}>
                                            {translate(
                                              "Select Services (multiple selection)"
                                            )}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </Form.Label>
                                          {AllServices?.results?.map((data) => {
                                            if (
                                              Services.indexOf(data.id) !== -1
                                            ) {
                                              return (
                                                <div className="services-agreement-box">
                                                  <div className="services-agreement-box-left">
                                                    <div className="services-image">
                                                      <img
                                                        src={serviceIcon}
                                                        alt=""
                                                      />
                                                    </div>
                                                    <div className="services-text" style={getLanguageBasedAlignmentTable()}>
                                                      <h3 className="active">
                                                        {data.name}
                                                      </h3>
                                                      <p>
                                                        {translate(
                                                          "Use images to enhance your post flow"
                                                        )}
                                                      </p>
                                                    </div>
                                                  </div>
                                                  <div className="services-agreement-box-right single single-selection-radio">
                                                    <Form.Check
                                                      name="group1"
                                                      type="checkbox"
                                                      id="service"
                                                      checked={
                                                        Services.indexOf(
                                                          data.id
                                                        ) !== -1
                                                      }
                                                      disabled
                                                    />
                                                  </div>
                                                </div>
                                              );
                                            } else return null;
                                          })}
                                        </Form.Group>
                                      </Col>
                                      <Col lg={10}>
                                        <Form>
                                          <Row>
                                            <Col lg={12}>
                                              <Form.Label
                                                sm={localStorage.getItem('language') === 'he' ? '12' : "4"}

                                                column
                                                style={getLanguageBasedAlignmentTable()} >
                                                {ContractType === "customer"
                                                  ? translate("Customer")
                                                  : translate("Service Provider")}
                                                {translate(
                                                  "Contract Owner Email"
                                                )}
                                              </Form.Label>
                                            </Col>
                                          </Row>
                                          {
                                            <>
                                              <Row
                                                style={{ marginBottom: "8px" }}
                                              >
                                                <Col
                                                  lg={5}
                                                  className="mb-3 mb-lg-0"
                                                >
                                                  <Form.Group
                                                    className=" align-items-center"
                                                    controlId=""
                                                  >
                                                    <Form.Control
                                                      type="email"
                                                      placeholder="email"
                                                      readOnly={
                                                        contractActionType ===
                                                        "view" ||
                                                        ContractReadOnly ||
                                                        ContractAdminInvitation?.email
                                                      }
                                                      value={
                                                        ContractCustomerEmail
                                                      }
                                                      onChange={(e) =>
                                                        setContractCustomerEmail(
                                                          e.target.value
                                                        )
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col
                                                  lg={5}
                                                  className="mb-3 mb-lg-0"
                                                >
                                                  <Form.Control
                                                    disabled={ContractReadOnly}
                                                    type="role"
                                                    placeholder="role"
                                                    value={translate("Contract Owner")}
                                                    readOnly={true}
                                                  />
                                                </Col>
                                                <Col lg={2}>
                                                  <div className="invite-btn">
                                                    <Button
                                                      className="btn"
                                                      variant=""
                                                      onClick={() =>
                                                        handleCustomerInvitation()
                                                      }
                                                      disabled={
                                                        ContractCustomerInvitation?.email
                                                      }
                                                    >
                                                      {ContractCustomerInvitation?.email
                                                        ? "Invited"
                                                        : "Invite"}
                                                    </Button>
                                                  </div>
                                                </Col>
                                              </Row>
                                            </>
                                          }
                                        </Form>
                                      </Col>

                                      <Col lg={10}>
                                        <Form>
                                          <Row>
                                            <Col lg={12}>
                                              <Form.Label
                                                sm={localStorage.getItem('language') === 'he' ? '12' : "4"}

                                                column
                                                style={getLanguageBasedAlignmentTable()}>
                                                {ContractType === "customer"
                                                  ? translate("Customer Administrator")
                                                  : translate(
                                                    "Service Provider Administrator"
                                                  )}{" "}

                                              </Form.Label>
                                            </Col>
                                          </Row>
                                          <Row style={{ marginBottom: "8px" }}>
                                            <Col
                                              lg={5}
                                              className="mb-3 mb-lg-0"
                                            >
                                              <Form.Group
                                                className=" align-items-center"
                                                controlId=""
                                              >
                                                <Form.Control
                                                  type="email"
                                                  placeholder="email"
                                                  readOnly={
                                                    contractActionType ===
                                                    "view" ||
                                                    ContractReadOnly ||
                                                    ContractAdminInvitation?.email
                                                  }
                                                  value={ContractAdminEmail}
                                                  onChange={(e) =>
                                                    setContractAdminEmail(
                                                      e.target.value
                                                    )
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col
                                              lg={5}
                                              className="mb-3 mb-lg-0"
                                            >
                                              <Form.Control
                                                disabled={ContractReadOnly}
                                                type="role"
                                                placeholder="role"
                                                value={translate("Account Administrator")}
                                                readOnly={true}
                                              />
                                            </Col>
                                            <Col lg={2}>
                                              <div className="invite-btn">
                                                <Button
                                                  className="btn"
                                                  variant=""
                                                  onClick={() =>
                                                    handleAdminInvitation()
                                                  }
                                                  disabled={
                                                    ContractAdminInvitation?.email
                                                  }
                                                >
                                                  {ContractAdminInvitation?.email
                                                    ? translate("Invited")
                                                    : translate("Invite")}
                                                </Button>
                                              </div>
                                            </Col>
                                          </Row>
                                        </Form>
                                      </Col>
                                      <Col lg={10}>
                                        <Form>
                                          {ContactMembers?.map(
                                            (data, index) => {
                                              return (
                                                <Row
                                                  style={{
                                                    marginBottom: "8px",
                                                  }}
                                                >
                                                  <Col lg={5}>
                                                    <Form.Group
                                                      className="mb-3 align-items-center"
                                                      controlId=""
                                                    >
                                                      <Form.Control
                                                        disabled={
                                                          ContractReadOnly
                                                        }
                                                        type="email"
                                                        placeholder="email"
                                                        value={data.email}
                                                        readOnly={data.invited}
                                                        onChange={(e) => {
                                                          var newVal =
                                                            ContactMembers;
                                                          newVal[index].email =
                                                            e.target.value;
                                                          setContactMembers([
                                                            ...newVal,
                                                          ]);
                                                        }}
                                                      />
                                                    </Form.Group>
                                                  </Col>
                                                  <Col lg={5}>
                                                    <Form.Select
                                                      className="mb-3 members-role-select"
                                                      aria-label="Default select example"
                                                      value={data.role}
                                                      disabled={data.invited}
                                                      onChange={(e) => {
                                                        var newVal =
                                                          ContactMembers;
                                                        newVal[index].role =
                                                          e.target.value;
                                                        setContactMembers([
                                                          ...newVal,
                                                        ]);
                                                      }}
                                                    >
                                                      <option value="">
                                                        {translate(
                                                          "Select Role"
                                                        )}
                                                      </option>
                                                      {allRoles?.results?.map(
                                                        (val) => (
                                                          <option
                                                            value={val.id}
                                                          >
                                                            {val.name}
                                                          </option>
                                                        )
                                                      )}
                                                    </Form.Select>
                                                  </Col>
                                                  <Col lg={2}>
                                                    <div className="invite-btn">
                                                      <Button
                                                        className="btn mb-3"
                                                        variant=""
                                                        disabled={data.invited}
                                                        onClick={() =>
                                                          handleMemberInvitation(
                                                            index
                                                          )
                                                        }
                                                      >
                                                        {data.invited
                                                          ? translate("Invited")
                                                          : translate("Invite")}
                                                      </Button>
                                                    </div>
                                                  </Col>
                                                </Row>
                                              );
                                            }
                                          )}
                                          <Row>
                                            <Col lg={12}>
                                              <Form.Text className="text-muted my-2 d-block">
                                                <Nav.Link
                                                  onClick={() =>
                                                    setcontractTab(
                                                      "contractMembers"
                                                    )
                                                  }
                                                >
                                                  +
                                                  {translate(
                                                    "invite another member"
                                                  )}
                                                </Nav.Link>
                                              </Form.Text>
                                            </Col>
                                          </Row>
                                        </Form>
                                      </Col>
                                      <Col lg={7}>
                                        <div className="account-info" style={getLanguageBasedAlignmentTable()}>
                                          <h3>
                                            {translate("General Settings")}
                                          </h3>
                                        </div>
                                      </Col>
                                      <Col lg={12}>
                                        <Form>
                                          <Row className="general-border">
                                            <Col lg={6}>
                                              <Form.Group
                                                as={Row}
                                                className="mb-3"
                                                controlId="formHorizontalEmail"
                                              >
                                                <Form.Label style={getLanguageBasedAlignmentTable()} column sm={4}>
                                                  {translate("Country")}{" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Col sm={8}>
                                                  <Form.Select
                                                    aria-label="Default select example"
                                                    value={Country}
                                                    disabled
                                                  >
                                                    <option value="">
                                                      {translate(
                                                        "Open this select menu"
                                                      )}
                                                    </option>
                                                    {countryOptions?.map(
                                                      (country) => (
                                                        <option
                                                          value={country?.name}
                                                        >
                                                          {country?.name} (
                                                          {country?.alpha2Code})
                                                        </option>
                                                      )
                                                    )}
                                                  </Form.Select>
                                                </Col>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                as={Row}
                                                className="mb-3"
                                                controlId="formHorizontalPassword"
                                              >
                                                <Form.Label style={getLanguageBasedAlignmentTable()} column sm={4}>
                                                  {translate("Timezone")}{" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Col sm={8}>
                                                  <Form.Select
                                                    aria-label="Default select example"
                                                    value={TimeZone}
                                                    onChange={(e) =>
                                                      setTimeZone(
                                                        e.target.value
                                                      )
                                                    }
                                                    disabled
                                                  >
                                                    <option value="">
                                                      {translate(
                                                        "Open this select menu"
                                                      )}
                                                    </option>
                                                    {timezoneOptions?.map(
                                                      (timezone) => (
                                                        <option
                                                          value={timezone}
                                                        >
                                                          {timezone}
                                                        </option>
                                                      )
                                                    )}
                                                  </Form.Select>
                                                </Col>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                as={Row}
                                                className="mb-3"
                                                controlId="formHorizontalPassword"
                                              >
                                                <Form.Label style={getLanguageBasedAlignmentTable()} column sm={4}>
                                                  {translate("Hour Format")}{" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Col sm={8}>
                                                  <Form.Select
                                                    aria-label="Default select example"
                                                    value={HourFormat}
                                                    onChange={(e) =>
                                                      setHourFormat(
                                                        e.target.value
                                                      )
                                                    }
                                                    disabled
                                                  >
                                                    <option value="">
                                                      {translate(
                                                        "Open this select menu"
                                                      )}
                                                    </option>
                                                    <option>
                                                      {translate(
                                                        "24-hour clock"
                                                      )}
                                                    </option>
                                                    <option>
                                                      {translate(
                                                        "12-hour clock"
                                                      )}
                                                    </option>
                                                  </Form.Select>
                                                </Col>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                as={Row}
                                                className="mb-3"
                                                controlId="formHorizontalPassword"
                                              >
                                                <Form.Label style={getLanguageBasedAlignmentTable()} column sm={4}>
                                                  {translate("Distance")}{" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Col sm={8}>
                                                  <Form.Select
                                                    aria-label="Default select example"
                                                    value={Distance}
                                                    onChange={(e) =>
                                                      setDistance(
                                                        e.target.value
                                                      )
                                                    }
                                                    disabled
                                                  >
                                                    <option value="">
                                                      {translate(
                                                        "Open this select menu"
                                                      )}
                                                    </option>
                                                    <option>
                                                      {translate("Meters (m)")}
                                                    </option>
                                                    <option>
                                                      {translate("Meters (m)")}
                                                    </option>
                                                    <option>
                                                      {translate(
                                                        "Millimeters (mm)"
                                                      )}
                                                    </option>
                                                    <option>
                                                      {translate(
                                                        "Kilometers (km)"
                                                      )}
                                                    </option>
                                                    <option>
                                                      {translate(
                                                        "Centimeters (cm)"
                                                      )}
                                                    </option>
                                                  </Form.Select>
                                                </Col>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                as={Row}
                                                className="mb-3"
                                                controlId="formHorizontalPassword"
                                              >
                                                <Form.Label style={getLanguageBasedAlignmentTable()} column sm={4}>
                                                  {translate("Weight")}{" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Col sm={8}>
                                                  <Form.Select
                                                    aria-label="Default select example"
                                                    value={Weight}
                                                    onChange={(e) =>
                                                      setWeight(e.target.value)
                                                    }
                                                    disabled
                                                  >
                                                    <option value="">
                                                      {translate("Open this select menu")}
                                                    </option>
                                                    <option>
                                                      {translate("Kilograms (Kg)")}
                                                    </option>
                                                    <option>
                                                      {translate("Milligram(mg)")}
                                                    </option>
                                                    <option>
                                                      {translate("Centigram(cg)")}
                                                    </option>
                                                    <option>{translate("Gram(g)")}</option>
                                                    <option>
                                                      {translate("Dekagram (dag)")}
                                                    </option>
                                                    <option>
                                                      {translate("Hectogram (hg)")}
                                                    </option>
                                                  </Form.Select>
                                                </Col>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                as={Row}
                                                className="mb-3"
                                                controlId="formHorizontalPassword"
                                              >
                                                <Form.Label style={getLanguageBasedAlignmentTable()} column sm={4}>
                                                  {translate("Volume")} {" "}
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Col sm={8}>
                                                  <Form.Select
                                                    aria-label="Default select example"
                                                    value={Volume}
                                                    onChange={(e) =>
                                                      setVolume(e.target.value)
                                                    }
                                                    disabled
                                                  >
                                                    <option value="">
                                                      {translate("Open this select menu")}
                                                    </option>
                                                    <option>{translate("Liter (L)")}</option>
                                                    <option>
                                                      {translate("Gallon (gal)")}
                                                    </option>
                                                    <option>{translate("Quart (qt)")}</option>
                                                    <option>{translate("Pint (pt)")}</option>
                                                  </Form.Select>
                                                </Col>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                as={Row}
                                                className="mb-3"
                                                controlId="formHorizontalPassword"
                                              >
                                                <Form.Label style={getLanguageBasedAlignmentTable()} column sm={4}>
                                                  {translate("Currency")}
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Col sm={8}>
                                                  <Form.Select
                                                    aria-label="Default select example"
                                                    value={Currency}
                                                    onChange={(e) =>
                                                      setCurrency(
                                                        e.target.value
                                                      )
                                                    }
                                                    disabled
                                                  >
                                                    <option value="">
                                                      {translate("Open this select menu")}
                                                    </option>
                                                    {currencyOptions?.map(
                                                      (currency) => (
                                                        <option
                                                          value={currency.name}
                                                        >
                                                          {currency?.name} (
                                                          {currency?.symbol})
                                                        </option>
                                                      )
                                                    )}
                                                  </Form.Select>
                                                </Col>
                                              </Form.Group>
                                            </Col>
                                          </Row>
                                        </Form>
                                      </Col>
                                      <Col lg={10}>
                                        <Col lg={7}>
                                          <div className="account-info" style={getLanguageBasedAlignmentTable()}>
                                            <h3>{translate("Geofence Radius")}</h3>
                                          </div>
                                        </Col>
                                        <Form className="contract-map-coverage-form">
                                          <Col lg={12}>
                                            <Form.Group
                                              className="align-items-center mb-3"
                                              controlId=""
                                            >
                                              <Form.Label
                                                sm={localStorage.getItem('language') === 'he' ? '12' : "4"}

                                                column
                                                style={getLanguageBasedAlignmentTable()} >
                                                {translate("Enter Adress")}
                                                <span className="require-star">
                                                  *
                                                </span>
                                              </Form.Label>
                                              <Form.Control
                                                type="name"
                                                placeholder="Address 01, Area, City"
                                                disabled
                                                value={Address}
                                              />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={12}>
                                            <Form.Group
                                              className="mb-3"
                                              controlId=""
                                            >
                                              <Form.Label
                                                sm={localStorage.getItem('language') === 'he' ? '12' : "4"}

                                                column
                                                style={getLanguageBasedAlignmentTable()}>
                                                {translate("Cities and zone coverage")}{" "}
                                                <span className="require-star">
                                                  *
                                                </span>{" "}
                                              </Form.Label>
                                              <Form.Control
                                                type="name"
                                                placeholder="Search city or region"
                                                onChange={(e) =>
                                                  handleSearchCityRegion(e)
                                                }
                                                value={CityRegion}
                                                disabled
                                              />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={12}>
                                            <Form.Group
                                              className="align-items-center"
                                              controlId=""
                                            >
                                              <Form.Label style={getLanguageBasedAlignmentTable()} column sm="3">
                                                {translate("Location on Map")}
                                                <span className="require-star">
                                                  *
                                                </span>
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
                                                  <div
                                                    className="map-control"
                                                    style={{ height: "350px" }}
                                                  >
                                                    {selectedOption && (
                                                      <GoogleCityPolygonMap
                                                        option={selectedOption}
                                                        coords={coords}
                                                        address={Address}
                                                        geofenceRadius={
                                                          geofenceRadius
                                                        }
                                                        id="2"
                                                      />
                                                    )}
                                                  </div>
                                                </div>
                                              </div>
                                            </Col>
                                          </Form.Group>
                                          <Row>
                                            <Col lg={5}>
                                              <Form.Group
                                                className="mb-lg-3 align-items-center"
                                                controlId=""
                                              >
                                                <Form.Label style={getLanguageBasedAlignmentTable()}
                                                  column
                                                  sm="4"
                                                  className="w-100"
                                                >
                                                  {translate("Geofence Radius")}
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Form.Select
                                                  aria-label="Default select example"
                                                  value={geofenceRadius}
                                                  disabled
                                                >
                                                  <option value={500}>
                                                    {translate("500 meters")}
                                                  </option>
                                                  <option value={1000}>
                                                    {translate("1000 meters")}

                                                  </option>
                                                  <option value={1500}>
                                                    {translate("1500 meters")}

                                                  </option>
                                                </Form.Select>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={7}>
                                              <p className="form-sub-text" style={getLanguageBasedAlignmentTable()}>
                                                {translate("The geofence radius is used to determine the location entries that are associated to this place.")}

                                              </p>
                                            </Col>
                                          </Row>
                                        </Form>
                                      </Col>
                                      <Col
                                        lg={12}
                                        data-html2canvas-ignore="true"
                                      >
                                        <div className="tab-bottom-btn justify-content-end">
                                          <Button
                                            className="btn-null btn "
                                            variant=""
                                            onClick={() =>
                                              setcontractTab(
                                                "contractMapCoverage"
                                              )
                                            }
                                          >
                                            {translate("Back")}
                                          </Button>
                                          <Button
                                            className="btn-null btn pdf-btn mx-sm-3"
                                            variant=""
                                            style={{ color: "white" }}
                                            onClick={() => printDocument()}
                                            disabled={
                                              contractActionType === "view"
                                            }
                                          >
                                            {translate("Download as PDF")}
                                          </Button>
                                          <Button
                                            className="btn-fill btn save-btn"
                                            variant=""
                                            onClick={() => handleSaveContract()}
                                            disabled={
                                              contractActionType === "view"
                                            }
                                          >
                                            {translate("Save")}
                                          </Button>
                                        </div>
                                      </Col>
                                    </Row>
                                  </Form>
                                </Col>
                              </Row>
                            </div>
                          )}
                        </Tab>
                      </Tabs>
                    </div>
                  </Col>
                )}
              </Row>
            </Container>
          </div>
        </div>
      </div>
      <ToastContainer />
    </LayoutContainer>
  );
}

export default Contracts;
