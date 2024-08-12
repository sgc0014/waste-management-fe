import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useEffect, useState } from "react";
import {
  AddCustomerUser,
  InviteCustomerUser,
  getAllCustomerNamesList,
  getCustomerByContract,
  getPermittedRolestoAdd,
  updateSingleUser,
} from "../../Redux/Action/userAction";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import validator from "validator";
import { getAllCitiesWithLimitedData } from "../../Redux/Action/cityAction";
import { getRegionList } from "@/Redux/Action/regionAction";
import { fetchSiteDefault } from "@/Redux/Action/siteAction";
import { getAllZones, getZoneList } from "@/Redux/Action/zoneAction";
import { useTranslation } from "react-i18next";

export const AddAndEditUserModal = ({
  visibility,
  onHide,
  ActionType,
  ActionId,
  singleUserForEdit,
}) => {
  const {t:translate} = useTranslation()

  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [Role, setRole] = useState("");
  const [ChangePassword, setChangePassword] = useState(false);
  const [PasswordComplexity, setPasswordComplexity] = useState(false);
  const [Customer, setCustomer] = useState([]);
  const [city, setCity] = useState([]);
  const [contract, setContract] = useState("");
  const [customerID, setCustomerID] = useState();
  const { permittedRoles, allCustomerNamesList } = useSelector(
    (state) => state.userReducer
  );
  const [customerOptionList, setCustomerOptionList] = useState([]);
  const { allSite } = useSelector((state) => state.siteReducer);
  const { allRegion } = useSelector((state) => state.regionReducer);
  const { allContracts } = useSelector((state) => state.contractReducer);
  const { Cities: cityData, zones } = useSelector((state) => state.cityReducer);
  const { allZone } = useSelector((state) => state.zoneReducer);
  const [linkType, setLinkType] = useState([]);
  const [linkCity, setLinkCity] = useState([]);
  const [linkZone, setLinkZone] = useState([]);
  const [linkRegion, setLinkRegion] = useState([]);
  const [linkSite, setLinkSite] = useState([]);
  const linkTypeData = [
    { id: "Account", name: "Account" },
    { id: "City", name: "City" },
    { id: "Zone", name: "Zone" },
    { id: "Region", name: "Region" },
    { id: "Site", name: "Site" },
  ];

  console.log("linktype", linkType);

  useEffect(() => {
    if (localStorage.getItem("is_admin") === "true") {
      if (contract) setCustomerOptionList(allCustomerNamesList);
    } else {
      setCustomerOptionList(allCustomerNamesList);
    }
  }, [allCustomerNamesList]);



  useEffect(() => {
    dispatch(getRegionList());
    dispatch(fetchSiteDefault());
    dispatch(getAllCustomerNamesList());
    dispatch(getAllCitiesWithLimitedData());
    dispatch(getZoneList(1, 99999999));
    setLinkCity([]);
    setLinkZone([]);
    setLinkSite([]);
    setLinkRegion([]);
  }, []);

  useEffect(() => {
    if (singleUserForEdit) {
      setFirstName(singleUserForEdit.first_name);
      setLastName(singleUserForEdit.last_name);
      setEmail(singleUserForEdit.email);

      setPasswordComplexity(singleUserForEdit.password_complexity);
      setChangePassword(singleUserForEdit.change_password);
      let customerData = [];
      customerData.push(singleUserForEdit?.customer);
      customerData = customerData.filter((element) => {
        return element !== undefined && element !== null;
      });
      setCity(singleUserForEdit.cities);
      setLinkCity(singleUserForEdit?.cities);
      setLinkRegion(singleUserForEdit?.regions);
      setLinkSite(singleUserForEdit?.sites);
      setLinkZone(singleUserForEdit?.zones);
      let editType =
        singleUserForEdit?.cities?.length > 0
          ? "City"
          : singleUserForEdit.zones?.length > 0
            ? "Zone"
            : singleUserForEdit.sites?.length > 0
              ? "Site"
              : singleUserForEdit.regions?.length > 0
                ? "Region"
                : "Account";
      setLinkType(editType);
      setCustomer(customerData);
      if (localStorage.getItem("is_admin") === "true") {
        let contractData = [];
        contractData.push(singleUserForEdit?.contract);
        contractData = contractData.filter((element) => {
          return element !== undefined && element !== null;
        });
        setContract(contractData);
        if (!!contractData.length && contractData[0] && contractData[0]?.id)
          dispatch(getCustomerByContract(contractData[0].id));

      }
      setCustomerID(
        singleUserForEdit?.customer?.id && singleUserForEdit?.customer?.id
      );
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleUserForEdit,]);
  useEffect(() => {
    if (singleUserForEdit && permittedRoles?.allowedRoles) {

      let finalRole = singleUserForEdit?.role?.id
      let selectedRole = null
      const currentRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.find(d => d?.roles__priority === singleUserForEdit?.role?.id)
      if (currentRole && currentRole?.roles__name.toLowerCase().includes('places')) {
        if (currentRole && currentRole?.roles__name.toLowerCase().includes('admin')) {

          selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => !d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('admin'))

        } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('service')) {

          selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => !d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('service'))

        } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('reporter')) {

          selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => !d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('reporter'))


        } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('operator')) {

          selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('operator'))

        }
        if (selectedRole) {
          finalRole = selectedRole?.roles__priority
        }
        console.log('selectedRole', selectedRole, finalRole)
      }
      setRole(finalRole);

    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleUserForEdit, permittedRoles]);

  const dispatch = useDispatch();

  function isValidInput(inputValue) {
    const regex = /^[a-zA-Z0-9_.@-]+$/;
    return regex.test(inputValue);
  }
  const handleCreateUser = () => {
    if (containsForbiddenSymbols(FirstName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    if (containsForbiddenSymbols(LastName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    let requiredCheck = false;
    if (!FirstName) {
      toast.error("Please Enter First Name");
      requiredCheck = true;
    }
    if (!LastName) {
      toast.error("Please Enter Last Name");
      requiredCheck = true;
    }
    if (!Email) {
      toast.error("Please Enter Email");
      requiredCheck = true;
    }
    if (Email && !validator.isEmail(Email)) {
      toast.error("Please Enter Valid Email!");
      return requiredCheck;
    }
    console.log(isValidInput(Email));
    if (Email && !isValidInput(Email)) {
      toast.error("Invalid special character.");
      return requiredCheck;
    }
    if (ActionType === "add" && !Password) {
      toast.error("Please Enter Password");
      requiredCheck = true;
    }
    if (!Role) {
      toast.error("Please select role");
      requiredCheck = true;
    }
    if (localStorage.getItem("is_admin") === "true") {

      if (contract.length === 0) {
        toast.error("Please select Contract");
        requiredCheck = true;
      }

      if (Customer.length === 0) {
        toast.error("Please select Customer");
        requiredCheck = true;
      }

    }
    console.log('linkType', linkType, linkCity)
    if (!linkType || linkType === "link type") {
      toast.error("Please select link type");
      requiredCheck = true;
    }
    if (linkType !== "link type") {
      if (linkType === "City") {
        if (!linkCity || linkCity.length === 0) {
          toast.error("Please select city");
          requiredCheck = true;

        }
      }
      if (linkType === "Zone") {
        if (!linkZone || linkZone.length === 0) {
          toast.error("Please select zone");
          requiredCheck = true;


        }
      }
      if (linkType === "Site") {
        if (!linkSite || linkSite.length === 0) {
          toast.error("Please select site");
          requiredCheck = true;


        }
      }
      if (linkType === "Region") {
        if (!linkRegion || linkRegion.length === 0) {
          toast.error("Please select region");
          requiredCheck = true;


        }
      }

    }
    if (requiredCheck) {
      return false;
    }
    let finalRole = Role;

    if (linkType !== 'Account') {
      const currentRole = permittedRoles?.allowedRoles.find(d => d?.roles__priority === Role)
      let selectedRole = ''
      if (currentRole && currentRole?.roles__name.toLowerCase().includes('admin')) {

        selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('admin'))

      } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('service')) {

        selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('service'))

      } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('reporter')) {

        selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('reporter'))


      } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('operator')) {

        selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('operator'))

      }
      console.log('selectedRole', selectedRole, currentRole)

      if (selectedRole) {
        finalRole = selectedRole?.roles__priority
      } else {
        toast.error("Not valid role to create user");
        return true
      }


    }
    const createData = {
      first_name: FirstName,
      last_name: LastName,
      email: Email,
      customer: Customer.length > 0 ? Customer?.[0]?.id : null,
      password: Password,
      role: finalRole,
      change_password: ChangePassword ? true : false,
      place_type: linkType,
      password_complexity: PasswordComplexity ? true : false,
      cities: linkCity && linkCity?.length ? linkCity?.map((el) => el?.id) : [],
      zones: linkZone && linkZone?.length ? linkZone?.map((el) => el?.id) : [],
      regions:
        linkRegion && linkRegion?.length ? linkRegion?.map((el) => el?.id) : [],
      sites:
        linkSite && linkSite?.length > 0 ? linkSite?.map((el) => el?.id) : [],
    };
    if (localStorage.getItem("is_admin") === "true") {
      if (contract.length > 0) {
        createData["contract"] = contract?.[0]?.id;
      }
    }
    if (city?.length > 0) {
      let cityData = [];
      city?.map((item) => {
        cityData.push(item?.id);
      });
      createData["cities"] = cityData.length > 0 && cityData;
    }

    if (ActionType === "invite") {
      dispatch(InviteCustomerUser(createData));
    } else {
      dispatch(AddCustomerUser(createData));
      setLinkCity([]);

      setLinkZone([]);
      setLinkSite([]);
      setLinkRegion([]);
    }
  };

  const handleUpdateUser = () => {
    if (containsForbiddenSymbols(FirstName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return
    }
    if (containsForbiddenSymbols(LastName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return
    }
    let requiredCheck = false;
    if (!FirstName) {
      toast.error("Please Enter First Name");
      requiredCheck = true;
    }
    if (!LastName) {
      toast.error("Please Enter Last Name");
      requiredCheck = true;
    }
    if (!Email) {
      toast.error("Please Enter Email");
      requiredCheck = true;
    }
    if (Email && !validator.isEmail(Email)) {
      toast.error("Please Enter Valid Email!");
      return requiredCheck;
    }

    if (!Role) {
      toast.error("Please select role");
      requiredCheck = true;
    }
    console.log('linkType', linkType)
    if (!linkType || linkType === "link type") {
      toast.error("Please select link type");
      requiredCheck = true;
    }
    if (linkType) {
      if (linkType === "City") {
        if (!linkCity || linkCity.length === 0) {
          toast.error("Please select city");
          requiredCheck = true;

        }
      }
      if (linkType === "Zone") {
        if (!linkZone || linkZone.length === 0) {
          toast.error("Please select zone");
          requiredCheck = true;


        }
      }
      if (linkType === "Site") {
        if (!linkSite || linkSite.length === 0) {
          toast.error("Please select site");
          requiredCheck = true;


        }
      }
      if (linkType === "Region") {
        if (!linkRegion || linkRegion.length === 0) {
          toast.error("Please select region");
          requiredCheck = true;


        }
      }

    }
    if (localStorage.getItem("is_admin") === "true") {

      if (contract.length === 0) {
        toast.error("Please select Contract");
        requiredCheck = true;
      }

      if (Customer.length === 0) {
        toast.error("Please select customer");
        requiredCheck = true;
      }

    }


    if (requiredCheck) {
      return false;
    }
    let finalRole = Role;

    if (linkType !== 'Account') {
      const currentRole = permittedRoles?.allowedRoles.find(d => d?.roles__priority === Role)
      let selectedRole = ''
      if (currentRole && currentRole?.roles__name.toLowerCase().includes('admin')) {

        selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('admin'))

      } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('service')) {

        selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('service'))

      } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('reporter')) {

        selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('reporter'))


      } else if (currentRole && currentRole?.roles__name.toLowerCase().includes('operator')) {

        selectedRole = permittedRoles?.allowedRoles && permittedRoles?.allowedRoles.filter(d => d?.roles__name.toLowerCase().includes('places')).find(el => el?.roles__name.toLowerCase().includes('operator'))

      }
      console.log('selectedRole', selectedRole, currentRole)

      if (selectedRole) {
        finalRole = selectedRole?.roles__priority
      } else {
        toast.error("Not valid role to create user");
        return true
      }


    }


    const createData = {
      first_name: FirstName,
      last_name: LastName,
      email: Email,
      // password: Password,
      place_type: linkType,
      role: finalRole,
      change_password: ChangePassword,
      password_complexity: PasswordComplexity,
      cities: linkCity?.map((el) => el?.id),
      zones: linkZone?.map((el) => el?.id),
      sites: linkSite?.map((el) => el?.id),
      regions: linkRegion?.map((el) => el?.id),
    };
    if (Customer.length > 0) {
      createData["customer"] = Customer?.[0]?.id;
    }
    if (city.length > 0) {
      let cityData = [];
      city?.map((item) => {
        cityData.push(item?.id);
      });
      if (Role === 3) {
        createData["cities"] = cityData.length > 0 && cityData;
      } else {
        createData["cities"] = [];
      }
    }
    if (localStorage.getItem("is_admin") === "true") {
      if (contract.length > 0) {
        createData["contract"] = contract?.[0]?.id;
      }
    }
    dispatch(updateSingleUser(ActionId, createData));
    onHide();
    setLinkCity([]);

    setLinkZone([]);
    setLinkSite([]);
    setLinkRegion([]);
  };

  useEffect(() => {
    if (Customer.length > 0) {
      dispatch(getPermittedRolestoAdd(true));
    }
    if (Customer.length === 0) {
      dispatch(getPermittedRolestoAdd(false));
    }
  }, [Customer]);

  const setLinkData = (data, type) => {
    if (type === "City") {
      setLinkCity(data);

      setLinkZone([]);
      setLinkSite([]);
      setLinkRegion([]);
    }
    if (type === "Zone") {
      setLinkZone(data);
      setLinkSite([]);
      setLinkCity([]);
      setLinkRegion([]);
    }
    if (type === "Site") {
      setLinkZone([]);
      setLinkSite(data);
      setLinkCity([]);
      setLinkRegion([]);
    }
    if (type === "Region") {
      setLinkZone([]);
      setLinkSite([]);
      setLinkCity([]);
      setLinkRegion(data);
    }
  };

  console.log("checkres", linkCity, linkZone, linkRegion, linkSite);
  return (
    <Modal
      show={visibility}
      className="invite-new-user-model invite-new-user-model-custom"
      onHide={onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {ActionType === "invite"
            ? translate("Invite New User")
            : ActionType === "edit"
              ? translate("Edit User")
              : translate("Add New User")}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <Form className="model-user-fild">
          <Row>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("First Name")}{" "}
                  <span className="require-star">*</span>{" "}
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder={translate("First Name")}
                  value={FirstName}
                  onChange={(e) => {
                      if (containsForbiddenSymbols(e.target.value)) {
                        toast.error(
                          translate(
                            "Forbidden symbol detected in name. Please remove it"
                          )
                        );
                      }
                    setFirstName(e.target.value)}}
                />
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Last Name")}{" "}
                  <span className="require-star">*</span>{" "}
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder={translate("Last Name")}
                  value={LastName}
                  onChange={(e) => {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                    }
                    setLastName(e.target.value)}}
                />
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Email")} <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder={translate(" Email")}
                  value={Email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>
            </Col>
            {ActionType !== "invite" && ActionType !== "edit" ? (
              <Col lg={6}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>
                    {translate("Password")}{" "}
                    <span className="require-star">*</span>
                  </Form.Label>
                  <Form.Control
                    type="password"
                    name="nameLocationType"
                    placeholder={translate(" Password")}
                    value={Password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Group>
              </Col>
            ) : (
              ""
            )}
            {localStorage.getItem("is_admin") === "true" && (
              <Col lg={12} className="my-3">
                <Form.Label>{translate("Contract")}</Form.Label>
                <CustomMultiSelect
                  singleSelect
                  options={allContracts?.contracts}
                  displayValue="contract_name"
                  selectedValues={contract}
                  onSelect={(data) => {
                    setContract(data);
                    dispatch(getCustomerByContract(data[0].id));

                  }}
                  onRemove={(data) => {
                    setContract(data);
                    setCustomerOptionList([]);
                    setCustomer([]);
                  }}
                />
              </Col>
            )}

            {
              //for admin check if contract is selected too but for other only check if customer permission
              (localStorage.getItem("is_admin") === "true" ?
                !!contract.length &&
                CheckIsItAccessible("assignCustomer", "customer") : CheckIsItAccessible("assignCustomer", "customer")) && (
                <Col lg={12} className="my-3">
                  <Form.Label>{translate("Customer")}</Form.Label>
                  <CustomMultiSelect
                    disabled={localStorage.getItem("is_admin") === "true" ? contract?.length > 0 ? false : true : false}
                    singleSelect
                    options={customerOptionList}
                    displayValue="customer_name"
                    selectedValues={Customer}
                    onSelect={(data) => {
                      setCustomer(data);
                    }}
                    onRemove={(data) => {
                      setCustomer(data);
                    }}
                  />
                </Col>
              )}
            {CheckIsItAccessible("view", "role") && (
              <>
                <Col lg={12}>
                  <Form.Group className="" controlId="">
                    <Form.Label>
                      {translate("Role")}{" "}
                      <span className="require-star">*</span>
                    </Form.Label>
                  </Form.Group>
                </Col>
                <Col lg={12}>{console.log('permittedRoles', permittedRoles)}
                  <div className="new-user-role-list-box">
                    {permittedRoles?.allowedRoles
                      ?.filter((data) => data?.roles__name)
                      ?.filter((data) => !data?.roles__name?.toLowerCase().includes('places'))
                      ?.map((data) => {
                        return (
                          <>
                            <Row style={{ alignItems: "end" }}>
                              <Col sm={5}>
                                <div className="new-user-role-list">
                                  <div className="new-user-role-check">
                                    <Form.Check
                                      inline
                                      type="checkbox"
                                      id="accountAdmin"
                                      checked={Role === data?.roles__priority}
                                      onChange={() =>
                                        setRole(data?.roles__priority)
                                      }
                                      style={{
                                        marginLeft: localStorage.getItem('language') === 'he' ? '10px' : '0'
                                      }}
                                    />
                                  </div>
                                  <div className="new-user-role-title">
                                    <Form.Group>
                                      <Form.Label htmlFor="accountAdmin">
                                        {Role === data?.roles__priority
                                          ? `${linkType === "link type" || data?.roles__name?.toLowerCase().includes('operator')
                                            ? ""
                                            : linkType &&
                                            translate(linkType)
                                          } ${translate(
                                            `${data?.roles__name}`
                                          )}`
                                          : translate(`${data?.roles__name}`)}
                                      </Form.Label>
                                      <p>
                                        {translate(
                                          "Best for business owners and company administrators"
                                        )}
                                      </p>
                                    </Form.Group>
                                  </div>
                                </div>
                              </Col>
                              {Role === data.roles__priority && !data?.roles__name?.toLowerCase().includes('operator') && (
                                <>
                                  <Col sm={3} style={{
                                    paddingBottom: '16px'

                                  }}>
                                    <Form.Group className=" ">
                                      <Form.Select
                                        aria-label="Default select example"
                                        style={{ marginBottom: "0px" }}
                                        value={linkType}
                                        onChange={(e) => {

                                          setLinkType(e.target.value)

                                        }
                                        }
                                      >
                                        <option disabled={true}>
                                          {translate("Link type")}
                                        </option>
                                        {linkTypeData.map((data, index) => {
                                          return (
                                            <option key={index} value={data.id}>
                                              {translate(`${data.name}`)}
                                            </option>
                                          );
                                        })}
                                      </Form.Select>
                                    </Form.Group>
                                  </Col>

                                  {linkType &&
                                    linkType?.length > 0 &&
                                    linkType !== "link type" && linkType !== "Account" ? (
                                    <Col
                                      sm={4}
                                      className=""
                                      style={{
                                        marginTop: "-18px",
                                        borderLeft: "1px solid #F5F8FA",
                                        paddingBottom: '16px'

                                      }}
                                    >
                                      <Form.Label>
                                        {translate("Link")}{" "}
                                        {linkType && translate(linkType)}
                                      </Form.Label>

                                      <CustomMultiSelect
                                        options={
                                          linkType === "City"
                                            ? cityData?.map((el) => ({
                                              id: el?.id,
                                              name: el?.name,
                                            }))
                                            : linkType === "Zone"
                                              ? allZone?.results?.map((el) => ({
                                                id: el?.id,
                                                name: el?.name,
                                              }))
                                              : linkType === "Region"
                                                ? allRegion?.results?.map((el) => ({
                                                  id: el?.id,
                                                  name: el?.name,
                                                }))
                                                : linkType === "Site"
                                                  ? allSite?.results?.map((el) => ({
                                                    id: el?.id,
                                                    name: el?.name,
                                                  }))
                                                  : ""
                                        }
                                        displayValue="name"
                                        selectedValues={
                                          linkType === "City"
                                            ? linkCity
                                            : linkType === "Zone"
                                              ? linkZone
                                              : linkType === "Site"
                                                ? linkSite
                                                : linkType === "Region"
                                                  ? linkRegion
                                                  : []
                                        }
                                        Placeholder={""}
                                        onSelect={(data) => {
                                          setLinkData(data, linkType);
                                        }}
                                        onRemove={(data) => {
                                          setLinkData(data, linkType);
                                        }}
                                        onIt={true}
                                        isUserPage={true}
                                      />
                                    </Col>
                                  ) : (
                                    <Col sm={4}></Col>
                                  )}
                                </>
                              )}
                            </Row>
                          </>
                        );
                      })}
                  </div>
                </Col>
              </>
            )}

            <Col lg={12}>
              <Form.Group className="security-options-heading" controlId="">
                <Form.Label>{translate("Security Options")} </Form.Label>
              </Form.Group>
            </Col>
            <Col lg={12} >
              <div className="security_options">
                <div className="table-check-box">
                  <Form.Check
                    style={{ marginRight: localStorage.getItem('language') === 'he' ? '18px' : '0', }}
                    inline
                    label={translate(
                      "User can change password on first time login"
                    )}
                    type="checkbox"
                    id="changePassword"
                    checked={ChangePassword}
                    onChange={(e) => setChangePassword(e.target.checked)}
                  />
                </div>
              </div>
              <div className="security_options">
                <div className="table-check-box">
                  <Form.Check
                    style={{ marginRight: localStorage.getItem('language') === 'he' ? '18px' : '0', }}

                    inline
                    label={translate("Password complexity")}
                    type="checkbox"
                    id="complexity"
                    checked={PasswordComplexity}
                    onChange={(e) => setPasswordComplexity(e.target.checked)}
                  />
                </div>
              </div>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <div className="model-footer-left">
          <Button variant="" className="btn-null" onClick={onHide}>
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          <button
            type="button"
            className="zone-btn-save btn"
            onClick={() => {
              if (
                ActionType === "add" ||
                ActionType === "" ||
                ActionType === "invite"
              ) {
                handleCreateUser();
              } else if (ActionType === "edit") {
                handleUpdateUser();
              }
            }}
          >
            {ActionType === "invite"
              ? translate("Invite")
              : ActionType === "edit"
                ? translate("Update")
                : translate("Create")}
          </button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};
