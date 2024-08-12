import React, { useState, useEffect } from "react";
import { Col, Row, Form, Container, Button, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import "../../Css/UserList.css";
import { ToastContainer, toast } from "react-toastify";
import {
  getAllRoles,
  deleteSingleUser,
  setInitialVal,
  getCompanyDetail,
  UpdateCompanyDetails,
  addCompanyDetails,
} from "../../Redux/Action/userAction.js";
import {
  getMyContractDetails,
  getCountryInfo,
  GetContractMapCoverage,
  GetContractGeneralSetting,
  getStateByCountryInfo,
  getCityByStateInfo,
} from "../../Redux/Action/contractAction.js";
import { useNavigate } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import { getProfileDetails } from "../../Redux/Action/authAction";
import { useTranslation } from "react-i18next";

const GeneralSettings = () => {
  const {
    successDeleteUser,
    successUpdateUser,
    companyDetails,
    successUpdateCompanyDetails,
    addedCompanyDetails,
    currentAction,
  } = useSelector((state) => state.userReducer);
  const {
    MyContracts,
    countryData,
    stateData,
    cityData,
    GeneralSettingByContract,
    MapCoverageByContract,
  } = useSelector((state) => state.contractReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {t:translate} = useTranslation()

  const { AuthData, userProfile } = useSelector((state) => state.authReducer);
  const { user_id } = AuthData;
  // const [InviteUserShow, setShow] = useState(false);
  // const [FirstName, setFirstName] = useState("");
  // const [LastName, setLastName] = useState("");
  // const [Email, setEmail] = useState("");
  // const [Role, setRole] = useState("");
  // const [ActionType, setActionType] = useState("edit");
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [userId, setuserId] = useState("");
  const [CompanyName, setCompanyName] = useState("");
  const [CompanyCountry, setCompanyCountry] = useState("");
  const [CompanyState, setCompanyState] = useState("");
  const [CompanyCity, setCompanyCity] = useState("");
  const [CompanyAddress, setCompanyAddress] = useState("");
  const [countryOptions, setCountryOptions] = useState([]);
  const [CompanyTimezone, setCompanyTimezone] = useState("");
  const [timezoneOptions, setTimezoneOptions] = useState([]);
  const [companyData, setCompanyData] = useState({});
  const [stateOptions, setStateOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);
  const [intial, setInitial] = useState(true);
  const isAdmin = localStorage.getItem("role") === "admin";

  const deleteModalHandleClose = () => deleteModaSetShow(false);

  useEffect(() => {
    setuserId(user_id);
    dispatch(getAllRoles());
    dispatch(getProfileDetails(user_id));
    dispatch(getCompanyDetail(user_id));
    if (!isAdmin) dispatch(getMyContractDetails());
    dispatch(getCountryInfo());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (CompanyCountry) {
      dispatch(getStateByCountryInfo(CompanyCountry));
    }
  }, [CompanyCountry]);

  useEffect(() => {
    setCountryOptions(countryData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryData]);

  useEffect(() => {
    if (CompanyState) {
      dispatch(getCityByStateInfo(CompanyState, CompanyCountry));
    }
  }, [CompanyState]);

  useEffect(() => {
    if (stateData && stateData.length) {
      setStateOptions(stateData);
    }
  }, [stateData]);

  useEffect(() => {
    if (cityData && cityData.length) {
      setCityOptions(cityData);
    }
  }, [cityData]);

  useEffect(() => {
    let selectedCity = countryData?.find((x) => x.name === CompanyCountry);
    if (selectedCity) {
      const timezone = [...selectedCity?.timezones];
      if (!selectedCity?.timezones?.includes(CompanyTimezone))
        timezone.push(CompanyTimezone);
      setTimezoneOptions(timezone);
    }
  }, [CompanyCountry, countryData]);

  useEffect(() => {
    if (Object.keys(MyContracts).includes("id") && intial) {
      !isAdmin && setCompanyName(MyContracts?.contract_name);
      dispatch(GetContractGeneralSetting(MyContracts.id));
      // dispatch(GetContractMapCoverage(MyContracts.id));
      setInitial(false);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [MyContracts]);

  useEffect(() => {
    if (GeneralSettingByContract) {
      setCompanyCountry(GeneralSettingByContract.country);
      setCompanyTimezone(GeneralSettingByContract.timezone);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [GeneralSettingByContract]);

  useEffect(() => {
    if (MapCoverageByContract) {
      setCompanyAddress(MapCoverageByContract.address);
    }
  }, [MapCoverageByContract]);

  useEffect(() => {
    if (companyDetails) {
      let { address, city, company_name, country, state, time_zone } =
        companyDetails || {};
      setCompanyAddress(address);
      setCompanyCity(city);
      isAdmin && setCompanyName(company_name);
      setCompanyCountry(country);
      setCompanyState(state);
      setCompanyTimezone(time_zone);
      setCompanyData(companyDetails);
    }
  }, [companyDetails]);

  const handleDeleteUser = () => {
    dispatch(deleteSingleUser(userId));
  };

  useEffect(() => {
    if (successDeleteUser === 204) {
      deleteModalHandleClose();
      dispatch(setInitialVal());
      toast.success("User deleted successfully.");
      navigate("/users");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteUser]);

  // const handleUpdateUser = () => {
  //   let requiredCheck = false;
  //   if (FirstName === "") {
  //     toast.error("Please Enter First Name");
  //     requiredCheck = true;
  //   }
  //   if (LastName === "") {
  //     toast.error("Please Enter Last Name");
  //     requiredCheck = true;
  //   }
  //   if (Email === "") {
  //     toast.error("Please Enter Email");
  //     requiredCheck = true;
  //   }
  //   if (Role === "") {
  //     toast.error("Please select role");
  //     requiredCheck = true;
  //   }
  //   if (requiredCheck) {
  //     return false;
  //   }
  //   const createData = {
  //     first_name: FirstName,
  //     last_name: LastName,
  //     email: Email,
  //     role: Role,
  //     change_password: singleUser.change_password,
  //     password_complexity: singleUser.password_complexity,
  //   };
  //   dispatch(updateSingleUser(userId, createData));
  // };

  useEffect(() => {
    if (successUpdateUser === 200) {
      dispatch(setInitialVal());
      toast.success("User updated successfully.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdateUser]);

  const handleUpdateCompanyDetails = () => {
    if (CompanyName === "") {
      toast.error("Please Enter Company Name");
      return;
    }
    if (CompanyCountry === "") {
      toast.error("Please Enter Country");
      return;
    }
    if (CompanyState === "") {
      toast.error("Please Enter State");
      return;
    }
    if (CompanyCity === "") {
      toast.error("Please Enter City");
      return;
    }
    if (CompanyAddress === "") {
      toast.error("Please Enter Address ");
      return;
    }
    if (CompanyTimezone === "") {
      toast.error("Please Enter Timezone");
      return;
    }

    let apiPayload = {
      company_name: CompanyName,
      country: CompanyCountry,
      state: CompanyState,
      city: CompanyCity,
      address: CompanyAddress,
      time_zone: CompanyTimezone,
      user: userId,
    };

    if (companyDetails?.id) {
      dispatch(UpdateCompanyDetails(apiPayload));
      return;
    }

    dispatch(addCompanyDetails(apiPayload));
  };

  useEffect(() => {
    if (currentAction === "POST_ADD_COMPANY_DETAILS") {
      if (
        addedCompanyDetails.status === 201 ||
        addedCompanyDetails.status === 200
      ) {
        toast.success("Company Details Added Successfully");
      }
    }
    if (currentAction === "SUCCESS_UPDATE_COMPANY_SETTING") {
      if (
        successUpdateCompanyDetails.status === 201 ||
        successUpdateCompanyDetails.status === 200
      ) {
        toast.success("Company Details Updated Successfully");
      }
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);
  const setInVal = () => {
    let { address, city, company_name, country, state, time_zone } =
      companyData;
    setCompanyAddress(address);
    setCompanyCity(city);
    isAdmin && setCompanyName(company_name);
    setCompanyCountry(country);
    setCompanyState(state);
    setCompanyTimezone(time_zone);
    setCompanyData(companyDetails);
  };
  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Row>
              <Col lg={6}>
                <div className="add-contact my-4">
                  <p className="tab-title">{translate("Company Details")}</p>
                </div>
              </Col>
            </Row>
            <Row>
              <Col lg={12}>
                <div className="dashboard-table-box mt-0 setting-control ">
                  <Form>
                    <Row className="mb-3">
                      <Col lg={6} xs={12}>
                        <Form.Label column sm={4}>
                          {translate("Company Name")}
                        </Form.Label>
                        <Col xl={9} xs={12}>
                          <Form.Control
                            type="text"
                            placeholder=""
                            value={CompanyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            disabled={!isAdmin}
                          />
                        </Col>
                      </Col>
                    </Row>
                    <Form.Group
                      as={Row}
                      className="mb-0"
                      controlId="formHorizontalEmail"
                    >
                      <Col lg={6} xs={12}>
                        <Form.Label column sm={4}>
                          {translate("Country")}
                        </Form.Label>
                        <Col xl={9} xs={12}>
                          <Form.Select
                            aria-label="Default select example"
                            value={CompanyCountry}
                            onChange={(e) => {
                              setCompanyCountry(e.target.value);
                              setCompanyState("");
                              setStateOptions([]);
                              setCompanyCity("");
                              setCityOptions([]);
                            }}
                            disabled={localStorage.getItem("role") !== "admin"}
                          >
                            <option value="">Open this select menu</option>
                            {countryOptions?.map((country, index) => (
                              <option
                                value={country?.name}
                                selected={index === CompanyCountry}
                              >
                                {country?.name} ({country?.alpha2Code})
                              </option>
                            ))}
                          </Form.Select>
                        </Col>
                      </Col>
                    </Form.Group>
                    <Form.Group
                      as={Row}
                      className="mb-0"
                      controlId="formHorizontalEmail"
                    >
                      <Col lg={6} xs={12}>
                        <Form.Label column sm={4}>
                          {translate("State/Province")}
                        </Form.Label>
                        <Col xl={9} xs={12}>
                          <Form.Select
                            aria-label="company name"
                            value={CompanyState}
                            onChange={(e) => setCompanyState(e.target.value)}
                            disabled={!isAdmin}
                          >
                            <option>
                              {translate("Select State/Province")}
                            </option>
                            {stateOptions?.map((state, index) => (
                              <option
                                value={state}
                                selected={index === CompanyState}
                              >
                                {state}
                              </option>
                            ))}
                          </Form.Select>
                        </Col>
                      </Col>
                    </Form.Group>
                    <Form.Group
                      as={Row}
                      className="mb-0"
                      controlId="formHorizontalEmail"
                    >
                      <Col lg={6} xs={12}>
                        <Form.Label column sm={4}>
                          {translate("City")}
                        </Form.Label>
                        <Col xl={9} xs={12}>
                          <Form.Select
                            aria-label="company name"
                            value={CompanyCity}
                            onChange={(e) => setCompanyCity(e.target.value)}
                            disabled={!isAdmin}
                          >
                            <option>{translate("Select City")}</option>
                            {cityOptions?.map((city, index) => (
                              <option
                                value={city}
                                selected={index === CompanyCity}
                              >
                                {city}
                              </option>
                            ))}
                          </Form.Select>
                        </Col>
                      </Col>
                    </Form.Group>

                    <Form.Group
                      as={Row}
                      className="mb-3 "
                      controlId="formHorizontalEmail"
                    >
                      <Col lg={6} xs={12}>
                        <Form.Label column sm={4}>
                          {translate("Address111")}
                        </Form.Label>
                        <Col xl={9} xs={12}>
                          <Form.Control
                            type="name"
                            value={CompanyAddress}
                            onChange={(e) => setCompanyAddress(e.target.value)}
                            placeholder=""
                            disabled={!isAdmin}
                          />
                        </Col>
                      </Col>
                    </Form.Group>
                    <Form.Group
                      as={Row}
                      className="mb-4"
                      controlId="formHorizontalEmail"
                    >
                      <Col lg={6} xs={12}>
                        <Form.Label column sm={4}>
                          {translate("Time Zone")}
                        </Form.Label>
                        <Col xl={9} xs={12}>
                          <Form.Select
                            aria-label="Default select example"
                            value={CompanyTimezone}
                            onChange={(e) => setCompanyTimezone(e.target.value)}
                            disabled={!isAdmin}
                          >
                            <option value="">Open this select menu</option>
                            {timezoneOptions?.map((timezone) => (
                              <option value={timezone}>{timezone}</option>
                            ))}
                          </Form.Select>
                        </Col>
                      </Col>
                    </Form.Group>
                  </Form>
                  {localStorage.getItem("role") === "admin" && (
                    <div className="profile_page_button setting-page-btn">
                      <button
                        type="button"
                        className="zone-btn-save btn"
                        onClick={() => handleUpdateCompanyDetails()}
                      >
                        {translate("Save")}
                      </button>
                      {/* <button type="button" className="delete_profile_button btn" onClick={() => deleteModaSetShow(true)}>Delete</button> */}
                      {/* <Button variant="" className="btn-delete-settings">
                      Delete
                    </Button> */}
                      <Button
                        variant=""
                        className="btn-null"
                        onClick={() => setInVal()}
                      >
                        {translate("Cancel")}
                      </Button>
                    </div>
                  )}
                </div>
              </Col>
            </Row>
          </Row>
          <Row>{/* <DataTable /> */}</Row>
        </Container>
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={deleteModalHandleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>{translate("Delete User")}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {translate("Are you sure you want to delete this User?")}
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={deleteModalHandleClose}
            >
              {translate("Cancel")}
            </Button>

            <Button variant="" className="delete" onClick={handleDeleteUser}>
              {translate("Delete")}
            </Button>
          </Modal.Footer>
        </Modal>
        <ToastContainer />
      </div>
    </LayoutContainer>
  );
};

export default GeneralSettings;
