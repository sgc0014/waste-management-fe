import React, { useState, useEffect } from 'react';
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Table,
  Nav,
  Modal,
  Tab,
  FormGroup
} from 'react-bootstrap';
import { countries } from '@/Helper';

import { useDispatch, useSelector } from 'react-redux';
import avatar from '../../assets/images/Frame.svg';
import pencil from '../../assets/images/pen-to-square-regular.svg';
import serviceIcon from '../../assets/images/service.svg';
import GoogleCityPolygonMap from '../../Components/Map/GoogleCityPolygonMap';
import Header from '../../Components/Header';
import '../../Css/UserList.css';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { ToastContainer, toast } from 'react-toastify';
import {
  getAllRoles,
  deleteSingleUser,
  setInitialVal,
  postChangePasswordeDetails,
  postChangePasswordeDetailsResponse,
  getEventLogs
} from '../../Redux/Action/userAction.js';
import {
  getMyContractDetails,
  GetServiceLevel,
  GetServices,
  GetInvitedCustomerAdmin,
  GetInvitedCustomerUser,
  GetContractMapCoverage,
  GetContractGeneralSetting,
  GetInvitedServiceProvider,
  GetInvitedServiceProviderAdmin
} from '../../Redux/Action/contractAction.js';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import LayoutContainer from '../../Containers/LayoutContainer';
import {
  getProfileDetails,
  postUpdateProfileDetails,
  postUpdateProfilePicture
} from '../../Redux/Action/authAction';
import CountrySelect from './countrySelect';
import { useTranslation } from 'react-i18next';

const Profile = (props) => {
  const {t:translate} = useTranslation()

  const {
    successDeleteUser,
    // successUpdateUser,
    // userProfile,
    changePasswordStatus,
    changePasswordMessage,
    eventLogs,
    currentAction
  } = useSelector((state) => state.userReducer);
  const {
    MyContracts,
    ServiceLevelAgreements,
    AllServices,
    allInvitedCustomerUser,
    allInvitedCustomerAdmin,
    GeneralSettingByContract,
    MapCoverageByContract,
    singleInvitedServicreProvider,
    singleInvitedServiceProviderAdmin
  } = useSelector((state) => state.contractReducer);
  const { AuthData, userProfile, successUpdateProfile } = useSelector(
    (state) => state.authReducer
  );
  const [userData, setUserData] = useState({});
  const { user_id,country } = AuthData || {};
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // const [InviteUserShow, setInviteUserShow] = useState(false);
  const [userProfileImage, setUserProfileImage] = useState('');
  const [FirstName, setFirstName] = useState('');
  const [LastName, setLastName] = useState('');
  const [Email, setEmail] = useState('');
  const [Country, setCountry] = useState(null);
  // const [Country, setCountry] = useState("");
  // const [Role, setRole] = useState("");
  const [Phone, setPhone] = useState('');
  const [ActionType] = useState('edit');
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [userId, setuserId] = useState('');
  const [intial, setInitial] = useState(true);
  // const [TimeZone, setTimeZone] = useState("");
  // const [HourFormat, setHourFormat] = useState("");
  // const [Distance, setDistance] = useState("");
  // const [Weight, setWeight] = useState("");
  // const [Volume, setVolume] = useState("");
  // const [Currency, setCurrency] = useState("");
  // const [ContractId, setContractId] = useState("");
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confPassowrd, setConfPassowrd] = useState('');
  const [MyContractDetail, setMyContractDetail] = useState({});
  const [ContractCustomerEmail, setContractCustomerEmail] = useState('');

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  // const InviteUserHandleClose = () => setInviteUserShow(false);
  // const InviteUserHandleShow = () => setInviteUserShow(true);

  useEffect(() => {
    setuserId(user_id);
    dispatch(getProfileDetails(user_id));
    dispatch(getEventLogs(user_id));
    dispatch(getAllRoles());
    dispatch(getMyContractDetails());
    dispatch(GetServiceLevel());
    dispatch(GetServices());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (Object.keys(MyContracts).includes('id') && intial) {
      setMyContractDetail({ ...MyContracts });
      // dispatch(GetInvitedCustomerAdmin(MyContracts.id, MyContracts.contract_type));
      dispatch(GetInvitedCustomerUser(MyContracts.id));
      dispatch(GetContractGeneralSetting(MyContracts.id));
      dispatch(GetContractMapCoverage(MyContracts.id));
      if (
        localStorage.getItem('role') === 'serviceProvider' ||
        localStorage.getItem('role') === 'customerAdmin' ||
        localStorage.getItem('role') === 'customer' ||
        localStorage.getItem('role') === 'serviceProviderAdmin'
      ) {
        dispatch(
          GetInvitedServiceProvider(MyContracts.id, MyContracts.contract_type)
        );
        dispatch(
          GetInvitedServiceProviderAdmin(
            MyContracts.id,
            MyContracts.contract_type
          )
        );
      }
      setInitial(false);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [MyContracts]);

  // useEffect(() => {
  //   if (singleUser) {
  //     setFirstName(singleUser.first_name);
  //     setLastName(singleUser.last_name);
  //     setEmail(singleUser.email);
  //     setRole(singleUser?.role?.id);
  //   }
  // }, [singleUser]);

  useEffect(() => {
    if (userProfile) {
      let { first_name, last_name, email, phone, profile_image} =
        userProfile || {};
      setFirstName(first_name);
      setLastName(last_name);
      setEmail(email);
      setPhone(phone);
      setCountry(country ?countries.find(el => el?.label === country) : null);
      // setRole(role);
      setUserData(userProfile);
      setUserProfileImage(profile_image);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile]);

  const handleDeleteUser = () => {
    dispatch(deleteSingleUser(userId));
  };
  const setInVal = () => {
    let { first_name, last_name, email, phone, profile_image } = userData || {};
    setFirstName(first_name);
    setLastName(last_name);
    setEmail(email);
    setPhone(phone);
    setUserProfileImage(profile_image);
  };
  useEffect(() => {
    if (successDeleteUser === 204) {
      deleteModalHandleClose();
      dispatch(setInitialVal());
      toast.success('User deleted successfully.');
      navigate('/users');
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteUser]);

  const handleUpdateUser = () => {
    let requiredCheck = false;
    if (FirstName === '') {
      toast.error('Please Enter First Name');
      requiredCheck = true;
    }
    if (LastName === '') {
      toast.error('Please Enter Last Name');
      requiredCheck = true;
    }
    if (Email === '') {
      toast.error('Please Enter Email');
      requiredCheck = true;
    }
    // if (Role === "") {
    //   toast.error("Please select role");
    //   requiredCheck = true;
    // }
    if (requiredCheck) {
      return false;
    }
    const createData = {
      id: userId,
      first_name: FirstName,
      last_name: LastName,
      email: Email,
      // role: Role,
      phone: Phone,
      country: Country ? Country?.label : null
      // change_password: singleUser.change_password,
      // password_complexity: singleUser.password_complexity
    };
    // dispatch(updateSingleUser(userId, createData));
    dispatch(postUpdateProfileDetails(createData));
  };

  const handleChangePassword = () => {
    let complexPassRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (currentPassword === '') {
      toast.error('Please Enter Current Password');
      return;
    }
    if (
      !complexPassRegex.test(newPassword) &&
      userProfile?.password_info?.password_complexity
    ) {
      toast.error(
        'Password must contain at least 8 characters, 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
      );
      return;
    }
    if (newPassword === '') {
      toast.error('Please Enter New Password');
      return;
    }
    if (confPassowrd === '') {
      toast.error('Please Enter Confirm Password');
      return;
    }
    if (newPassword !== confPassowrd) {
      toast.error('Password and Confirm password did not match');
      return;
    }
    if (newPassword.trim().length < 6) {
      toast.error('Password must contain at least 6 characters');
      return;
    }
    let changePasswordPayload = {
      cur_password: currentPassword,
      password: newPassword,
      password2: confPassowrd
    };
    dispatch(postChangePasswordeDetails(changePasswordPayload));
  };

  useEffect(() => {
    if (successUpdateProfile === 200) {
      dispatch(setInitialVal());
      toast.success('User updated successfully.');
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdateProfile]);

  useEffect(() => {
    if (changePasswordStatus === 200) {
      toast.success(changePasswordMessage);
    }
    if (changePasswordMessage && changePasswordStatus !== 200) {
      toast.error(changePasswordMessage);
    }
    dispatch(postChangePasswordeDetailsResponse({}));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changePasswordStatus]);

  useEffect(() => {
    if (
      localStorage.getItem('role') === 'serviceProvider' ||
      localStorage.getItem('role') === 'customerAdmin'
    ) {
      dispatch(getMyContractDetails());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (currentAction === 'UPDATE_PROFILE_PICTURE') {
      toast.success('Profile Image Updated Successfully');
      localStorage.setItem('profileImage', userProfile?.profile_image);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);

  const hanldeProfileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      if (!e.target.files[0].type.includes('image')) {
        toast.error('Please select image file');
        return;
      }
      if (e.target.files[0].size / 1000000 > 3) {
        toast.error('Please select image file with size less than 3MB');
        return;
      }
      var profileData = new FormData();
      profileData.append('id', userId);
      profileData.append('profile_image', e.target.files[0]);
      dispatch(postUpdateProfilePicture(profileData));
    }
  };

  const printDocument = () => {
    const input = document.getElementById('printSection');
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      var width = pdf.internal.pageSize.getWidth();
      var height = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'JPEG', 0, 0, width - 30, height - 20);
      // pdf.output('dataurlnewwindow');
      pdf.save('download.pdf');
    });
  };

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <div className="viewUser">
                <div className="city-details-box">
                  <div className="city-details-wrp profile_page_wrp">
                    <div className="profile_img_details">
                      <div className="city-image profile_img ">
                        {/* <p>{singleUser?.first_name?.charAt(0).toUpperCase()}</p> */}
                        <img
                          alt="profileImage"
                          src={
                            userProfileImage
                              ? process.env.REACT_APP_FILE_URL +
                                userProfileImage
                              : avatar
                          }
                        />
                        {/* <img src ={avatar}/> */}
                        <div className="profile_edit_img">
                          <label htmlFor="edit">
                            <img src={pencil} alt="pencilIcon" />
                          </label>
                          <Form.Check
                            accept="image/*"
                            type="file"
                            id="edit"
                            onChange={(e) => hanldeProfileChange(e)}
                          />
                        </div>
                      </div>
                      <div className="city-location-left profile_heading me-4">
                        <h3>
                          {userProfile?.first_name} {userProfile?.last_name}
                        </h3>
                        <p>{userProfile?.role} </p>
                      </div>

                      {localStorage.getItem('role') === 'serviceProvider' && (
                        <>
                          <div className="contracts-box">
                            <h6>{userProfile?.no_of_contracts ?? 0}</h6>
                            <p>{translate('Contracts')}</p>
                          </div>
                          <div className="contracts-box">
                            <h6>{userProfile?.no_of_customers ?? 0}</h6>
                            <p>{translate('Customers')}</p>
                          </div>
                          <div className="contracts-box">
                            <h6>{userProfile?.no_of_vehicles ?? 0}</h6>
                            <p>{translate('Vehicles')}</p>
                          </div>
                        </>
                      )}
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
                            className="city-details-tabs-list"
                          >
                            <Nav.Item>
                              <Nav.Link eventKey="overview">
                                {translate('Details')}
                              </Nav.Link>
                            </Nav.Item>
                            {/* {userProfile?.password_info?.change_password && ( */}
                            <Nav.Item>
                              <Nav.Link eventKey="security">
                                {translate('Security')}
                              </Nav.Link>
                            </Nav.Item>
                            {/* )} */}
                            {(localStorage.getItem('role') ===
                              'serviceProvider' ||
                              localStorage.getItem('role') === 'customer' ||
                              localStorage.getItem('role') ===
                                'serviceProviderAdmin') && (
                              <Nav.Item>
                                <Nav.Link eventKey="MyContract">
                                  {translate('My Contract')}
                                </Nav.Link>
                              </Nav.Item>
                            )}
                            <Nav.Item>
                              <Nav.Link eventKey="EventsLogs">
                                {translate('Event & Logs')}
                              </Nav.Link>
                            </Nav.Item>
                            {/* <Nav.Item>
                            <Nav.Link eventKey="settings">General Settings</Nav.Link>
                          </Nav.Item> */}
                          </Nav>
                        </Col>
                      </Row>
                      <Row>
                        <Col sm={12}>
                          <Tab.Content className="city-details-tabs-data">
                            <Tab.Pane
                              eventKey="overview"
                              id="overview"
                              className="profile_tab_content"
                            >
                              <Row>
                                <Col lg={12}>
                                  <div className="add-contact">
                                    <p>{translate('Edit Details')}</p>
                                  </div>
                                </Col>
                                <Col lg={12}>
                                  <div className="contact-box">
                                    <Row>
                                      <Col lg={6}>
                                        <div className="profilePage_details">
                                          <Row>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate('First Name')}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="name"
                                                  placeholder="Name"
                                                  value={FirstName}
                                                  onChange={(e) =>
                                                    setFirstName(e.target.value)
                                                  }
                                                  readOnly={
                                                    ActionType === 'view'
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate('Last Name')}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="name"
                                                  placeholder="Name"
                                                  value={LastName}
                                                  onChange={(e) =>
                                                    setLastName(e.target.value)
                                                  }
                                                  readOnly={
                                                    ActionType === 'view'
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate('Email')}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="email"
                                                  placeholder="emma@gmail.com"
                                                  value={Email}
                                                  onChange={(e) =>
                                                    setEmail(e.target.value)
                                                  }
                                                  readOnly={
                                                    ActionType === 'view'
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate('Phone')}{' '}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="number"
                                                  placeholder="+69 6958790379"
                                                  value={Phone}
                                                  onChange={(e) =>
                                                    setPhone(e.target.value)
                                                  }
                                                  readOnly={
                                                    ActionType === 'view'
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="security-options-heading"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate('Country')}
                                                  <span className="require-star">
                                                    *
                                                  </span>{' '}
                                                </Form.Label>
                                              </Form.Group>
                                            </Col>
                                            <Col sm={12}>
                                              <CountrySelect
                                                value={Country}
                                                setValue={setCountry}
                                              />
                                            </Col>
                                            <Col lg={12}>
                                              <Form.Group
                                                className="security-options-heading"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate('Role')}
                                                  <span className="require-star">
                                                    *
                                                  </span>{' '}
                                                </Form.Label>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={12}>
                                              <div className="administrator">
                                                <div className="new-user-role-list">
                                                  <div className="new-user-role-check">
                                                    <Form.Check
                                                      inline
                                                      type="checkbox"
                                                      id="accountAdmin"
                                                      checked
                                                      disabled={
                                                        ActionType === 'view'
                                                      }
                                                    />
                                                  </div>
                                                  <div className="new-user-role-title">
                                                    <Form.Group>
                                                      <Form.Label htmlFor="accountAdmin">
                                                        {userProfile?.role}
                                                      </Form.Label>
                                                      <p>
                                                        Best for business owners
                                                        and company
                                                        administrators
                                                      </p>
                                                    </Form.Group>
                                                  </div>
                                                </div>
                                                {ActionType !== 'view' && (
                                                  <div className="profile_page_button mt-5 ">
                                                    <button
                                                      type="button"
                                                      className="zone-btn-save btn"
                                                      onClick={() =>
                                                        handleUpdateUser()
                                                      }
                                                    >
                                                      {translate('Save')}
                                                    </button>
                                                    {/* <button
                                                      type="button"
                                                      className="delete_profile_button btn"
                                                      onClick={() =>
                                                        deleteModaSetShow(true)
                                                      }
                                                    >
                                                      Delete
                                                    </button> */}
                                                    <Button
                                                      variant=""
                                                      className="btn-null"
                                                      onClick={() => setInVal()}
                                                    >
                                                      {translate('Cancel')}
                                                    </Button>
                                                  </div>
                                                )}
                                              </div>
                                            </Col>
                                          </Row>
                                        </div>
                                      </Col>
                                      <Col lg={6}>
                                        {/* <div className="city-location-right text-right">
                                        {ActionType === 'view' && <a onClick={() => deleteModaSetShow(true)} style={{ cursor: "pointer" }}><img src={deleteicon} alt="" /></a>}
                                        <Button className="city-location-btn-delete ms-3" variant="" onClick={() => setActionType('edit')} disabled={ActionType === 'edit'} >Edit</Button>
                                      </div > */}
                                      </Col>
                                    </Row>
                                  </div>
                                </Col>
                              </Row>
                            </Tab.Pane>
                            <Tab.Pane eventKey="security" id="security">
                              <Row>
                                <Col lg={12}>
                                  <div className="add-contact">
                                    <p>{translate('Security')}</p>
                                  </div>
                                </Col>
                                <Col lg={12}>
                                  <div className="contact-box">
                                    <Row>
                                      <Col lg={6}>
                                        <div className="profilePage_details">
                                          <Row>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate(
                                                    'Current Password'
                                                  )}{' '}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="password"
                                                  placeholder={translate(
                                                    'Password'
                                                  )}
                                                  onChange={(e) =>
                                                    setCurrentPassword(
                                                      e.target.value
                                                    )
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}></Col>
                                            <Col lg={6}>
                                              <Form.Group
                                                className="mb-3"
                                                controlId=""
                                              >
                                                <Form.Label>
                                                  {translate('New Password')}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="password"
                                                  placeholder={translate(
                                                    'Password'
                                                  )}
                                                  onChange={(e) =>
                                                    setNewPassword(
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
                                                <Form.Label>
                                                  {translate(
                                                    'Confirm New Password'
                                                  )}
                                                </Form.Label>
                                                <Form.Control
                                                  className=""
                                                  type="password"
                                                  placeholder={translate(
                                                    'Password'
                                                  )}
                                                  onChange={(e) =>
                                                    setConfPassowrd(
                                                      e.target.value
                                                    )
                                                  }
                                                />
                                              </Form.Group>
                                            </Col>
                                          </Row>
                                        </div>
                                      </Col>
                                    </Row>
                                    <div className="profile_page_button">
                                      <button
                                        type="button"
                                        className="zone-btn-save btn"
                                        onClick={handleChangePassword}
                                      >
                                        {translate('Update')}
                                      </button>
                                      <Button variant="" className="btn-null">
                                        {translate('Cancel')}
                                      </Button>
                                    </div>
                                  </div>
                                </Col>
                              </Row>
                            </Tab.Pane>
                            <Tab.Pane eventKey="MyContract">
                              <Row>
                                <Col lg={12}>
                                  <div className="add-contact">
                                    <p>{translate('My Contract')}</p>
                                  </div>
                                </Col>
                                <Col lg={12}>
                                  <div className="mycontract-box">
                                    <Container className="ms-0">
                                      {MyContracts?.detail ? (
                                        <p>{MyContracts?.detail}</p>
                                      ) : (
                                        <Row
                                          id="printSection"
                                          style={{ padding: '30px' }}
                                        >
                                          <Col lg={8}>
                                            <div className="add-contact justify-content-between flex-wrap">
                                              <p>
                                                {translate('Contract Details')}
                                              </p>
                                            </div>
                                          </Col>
                                          <Col lg={4}>
                                            <div
                                              className="add-contact"
                                              style={{ float: 'right' }}
                                            >
                                              <p className="date-add">
                                                Date :{' '}
                                                {moment(
                                                  MyContractDetail?.createdAt
                                                ).format('DD/MM/YYYY')}
                                              </p>
                                            </div>
                                          </Col>
                                          <Col lg={8}>
                                            <Form>
                                              <Row>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-3 align-items-center"
                                                    controlId=""
                                                  >
                                                    <Form.Label column sm="5">
                                                      Contract Name
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="name"
                                                      placeholder="Bill"
                                                      readOnly
                                                      value={
                                                        MyContractDetail?.contract_name
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group className="mb-3">
                                                    <Form.Label column sm="5">
                                                      Contract Type
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="name"
                                                      placeholder="Service Provider"
                                                      readOnly
                                                      value={
                                                        MyContractDetail?.contract_type
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={6}>
                                                  <Form.Group
                                                    className="mb-3"
                                                    controlId=""
                                                  >
                                                    <Form.Label>
                                                      Contract Start Date{' '}
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="date"
                                                      placeholder="Set Start Date"
                                                      readOnly
                                                      value={
                                                        MyContractDetail?.start_date
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={6}>
                                                  <Form.Group
                                                    className="mb-3"
                                                    controlId=""
                                                  >
                                                    <Form.Label>
                                                      Contract End Date{' '}
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    <Form.Control
                                                      type="date"
                                                      placeholder="Set End Date"
                                                      readOnly
                                                      value={
                                                        MyContractDetail?.end_date
                                                      }
                                                    />
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-3"
                                                    controlId=""
                                                  >
                                                    <Form.Label>
                                                      Select Number of Zones
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    <div className="select-zone-number">
                                                      <button>
                                                        <div className="zone-number-box active">
                                                          <p>
                                                            {
                                                              MyContractDetail?.number_of_zones
                                                            }
                                                          </p>
                                                        </div>
                                                      </button>
                                                    </div>
                                                    <p className="form-sub-text">
                                                      Customers will see this
                                                      shortened version of your
                                                      statement descriptor
                                                    </p>
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-5"
                                                    controlId=""
                                                  >
                                                    <Form.Label>
                                                      Select Number of Cities
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    <div className="select-zone-number">
                                                      <button>
                                                        <div className="zone-number-box active">
                                                          <p>
                                                            {
                                                              MyContractDetail?.number_of_cities
                                                            }
                                                          </p>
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
                                                    <Form.Label>
                                                      Number of Vehicles
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    <div className="select-zone-number">
                                                      <button>
                                                        <div className="zone-number-box active">
                                                          <p>
                                                            {
                                                              MyContractDetail?.vehicles
                                                            }
                                                          </p>
                                                        </div>
                                                      </button>
                                                    </div>
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={12}>
                                                  <Form.Group
                                                    className="mb-5 services-box"
                                                    controlId=""
                                                  >
                                                    <Form.Label>
                                                      Service Level AGREEMENT
                                                      (Single selection)
                                                      <span className="require-star">
                                                        *
                                                      </span>
                                                    </Form.Label>
                                                    {ServiceLevelAgreements?.results?.map(
                                                      (data) => {
                                                        if (
                                                          data.id ===
                                                          MyContractDetail
                                                            ?.service_level_agreement
                                                            ?.id
                                                        ) {
                                                          return (
                                                            <div className="services-agreement-box">
                                                              <div className="services-agreement-box-left">
                                                                <div className="services-image">
                                                                  <img
                                                                    src={
                                                                      serviceIcon
                                                                    }
                                                                    alt=""
                                                                  />
                                                                </div>
                                                                <div className="services-text">
                                                                  <h3 className="active">
                                                                    {data.name}
                                                                  </h3>
                                                                  <p>
                                                                    Use images
                                                                    to enhance
                                                                    your post
                                                                    flow
                                                                  </p>
                                                                </div>
                                                              </div>
                                                              <div className="services-agreement-box-right single single-selection-radio">
                                                                <Form.Check
                                                                  name="group1"
                                                                  type="checkbox"
                                                                  id="service"
                                                                  value={
                                                                    data.id
                                                                  }
                                                                  checked={
                                                                    MyContractDetail
                                                                      ?.service_level_agreement
                                                                      ?.id ===
                                                                    data.id
                                                                  }
                                                                />
                                                              </div>
                                                            </div>
                                                          );
                                                        } else return null;
                                                      }
                                                    )}
                                                  </Form.Group>
                                                </Col>
                                                {MyContractDetail?.services
                                                  ?.length > 0 && (
                                                  <Col lg={12}>
                                                    <Form.Group
                                                      className="mb-3"
                                                      controlId=""
                                                    >
                                                      <Form.Label>
                                                        Select Services
                                                        (multiple selection)
                                                        <span className="require-star">
                                                          *
                                                        </span>
                                                      </Form.Label>
                                                      {AllServices?.results?.map(
                                                        (data) => {
                                                          let IsVisible = false;
                                                          MyContractDetail?.services?.forEach(
                                                            (serviceData) => {
                                                              if (
                                                                serviceData.id ===
                                                                data.id
                                                              ) {
                                                                IsVisible = true;
                                                              }
                                                            }
                                                          );
                                                          if (IsVisible) {
                                                            return (
                                                              <div className="services-agreement-box">
                                                                <div className="services-agreement-box-left">
                                                                  <div className="services-image">
                                                                    <img
                                                                      src={
                                                                        serviceIcon
                                                                      }
                                                                      alt=""
                                                                    />
                                                                  </div>
                                                                  <div className="services-text">
                                                                    <h3 className="active">
                                                                      {
                                                                        data.name
                                                                      }
                                                                    </h3>
                                                                    <p>
                                                                      Use images
                                                                      to enhance
                                                                      your post
                                                                      flow
                                                                    </p>
                                                                  </div>
                                                                </div>
                                                                <div className="services-agreement-box-right single single-selection-radio">
                                                                  <Form.Check
                                                                    name="group1"
                                                                    type="checkbox"
                                                                    id="service"
                                                                    value={
                                                                      data.id
                                                                    }
                                                                    checked={
                                                                      IsVisible
                                                                    }
                                                                  />
                                                                </div>
                                                              </div>
                                                            );
                                                          } else return null;
                                                        }
                                                      )}
                                                    </Form.Group>
                                                  </Col>
                                                )}
                                                {singleInvitedServicreProvider.length >
                                                  0 && (
                                                  <Col lg={12}>
                                                    <Form>
                                                      <Row>
                                                        <Col lg={12}>
                                                          <Form.Label
                                                            column
                                                            sm="12"
                                                          >
                                                            {MyContracts.contract_type ===
                                                            'customer'
                                                              ? 'Customer '
                                                              : 'Service Provider '}
                                                            Contract Owner Email
                                                          </Form.Label>
                                                        </Col>
                                                      </Row>
                                                      <Row
                                                        style={{
                                                          marginBottom: '8px'
                                                        }}
                                                      >
                                                        <Col lg={5}>
                                                          <Form.Group
                                                            className=" align-items-center"
                                                            controlId=""
                                                          >
                                                            <Form.Control
                                                              type="email"
                                                              placeholder="email"
                                                              readOnly
                                                              value={
                                                                singleInvitedServicreProvider[0]
                                                                  ?.user?.email
                                                              }
                                                            />
                                                          </Form.Group>
                                                        </Col>
                                                        <Col lg={5}>
                                                          <Form.Control
                                                            disabled
                                                            type="role"
                                                            placeholder="role"
                                                            value="Contract Owner"
                                                            readOnly={true}
                                                          />
                                                        </Col>
                                                        <Col lg={2}>
                                                          <div className="invite-btn">
                                                            <Button
                                                              className="btn"
                                                              variant=""
                                                              disabled
                                                            >
                                                              Invited
                                                            </Button>
                                                          </div>
                                                        </Col>
                                                      </Row>
                                                    </Form>
                                                  </Col>
                                                )}
                                                {singleInvitedServiceProviderAdmin ? (
                                                  <Col lg={12}>
                                                    <Form>
                                                      <Row>
                                                        <Col lg={12}>
                                                          <Form.Label
                                                            column
                                                            sm="12"
                                                          >
                                                            {MyContracts.contract_type ===
                                                            'customer'
                                                              ? 'Customer '
                                                              : 'Service Provider '}{' '}
                                                            Administrator
                                                          </Form.Label>
                                                        </Col>
                                                      </Row>
                                                      <Row
                                                        style={{
                                                          marginBottom: '8px'
                                                        }}
                                                      >
                                                        <Col lg={5}>
                                                          <Form.Group
                                                            className=" align-items-center"
                                                            controlId=""
                                                          >
                                                            <Form.Control
                                                              type="email"
                                                              placeholder="email"
                                                              readOnly
                                                              value={
                                                                MyContracts.contract_type ===
                                                                  'service_provider' &&
                                                                singleInvitedServiceProviderAdmin.length >
                                                                  0
                                                                  ? singleInvitedServiceProviderAdmin[0]
                                                                      ?.user
                                                                      ?.email
                                                                  : singleInvitedServiceProviderAdmin
                                                                      ?.user
                                                                      ?.email
                                                              }
                                                            />
                                                          </Form.Group>
                                                        </Col>
                                                        <Col lg={5}>
                                                          <Form.Control
                                                            disabled
                                                            type="role"
                                                            placeholder="role"
                                                            value="Account Administrator"
                                                            readOnly={true}
                                                          />
                                                        </Col>
                                                        <Col lg={2}>
                                                          <div className="invite-btn">
                                                            <Button
                                                              className="btn"
                                                              variant=""
                                                              disabled
                                                            >
                                                              Invited
                                                            </Button>
                                                          </div>
                                                        </Col>
                                                      </Row>
                                                    </Form>
                                                  </Col>
                                                ) : (
                                                  ''
                                                )}
                                                {allInvitedCustomerUser &&
                                                  allInvitedCustomerUser.length >
                                                    0 && (
                                                    <Col lg={12}>
                                                      <Form>
                                                        <Row>
                                                          <Col lg={12}>
                                                            <Form.Label
                                                              column
                                                              sm="12"
                                                            >
                                                              Contact Member
                                                              Email
                                                            </Form.Label>
                                                          </Col>
                                                        </Row>
                                                        {allInvitedCustomerUser &&
                                                          allInvitedCustomerUser.length >
                                                            0 &&
                                                          allInvitedCustomerUser.map(
                                                            (data) => (
                                                              <Row
                                                                style={{
                                                                  marginBottom:
                                                                    '8px'
                                                                }}
                                                              >
                                                                <Col lg={5}>
                                                                  <Form.Group
                                                                    className=" align-items-center"
                                                                    controlId=""
                                                                  >
                                                                    <Form.Control
                                                                      type="email"
                                                                      placeholder="email"
                                                                      readOnly
                                                                      value={
                                                                        data.email
                                                                      }
                                                                    />
                                                                  </Form.Group>
                                                                </Col>
                                                                <Col lg={5}>
                                                                  <Form.Control
                                                                    type="email"
                                                                    placeholder="email"
                                                                    readOnly
                                                                    value={
                                                                      data.role
                                                                        .name
                                                                    }
                                                                  />
                                                                </Col>
                                                                <Col lg={2}>
                                                                  <div className="invite-btn">
                                                                    <Button
                                                                      className="btn"
                                                                      variant=""
                                                                      disabled
                                                                    >
                                                                      Invited
                                                                    </Button>
                                                                  </div>
                                                                </Col>
                                                              </Row>
                                                            )
                                                          )}
                                                      </Form>
                                                    </Col>
                                                  )}
                                                <Col lg={7}>
                                                  <div className="account-info">
                                                    <h3>General Settings</h3>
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
                                                          <Form.Label
                                                            column
                                                            sm={4}
                                                          >
                                                            Country{' '}
                                                            <span className="require-star">
                                                              *
                                                            </span>
                                                          </Form.Label>
                                                          <Col sm={8}>
                                                            <Form.Control
                                                              type="text"
                                                              placeholder="country"
                                                              readOnly
                                                              value={
                                                                GeneralSettingByContract?.country
                                                              }
                                                            />
                                                          </Col>
                                                        </Form.Group>
                                                      </Col>
                                                      <Col lg={6}>
                                                        <Form.Group
                                                          as={Row}
                                                          className="mb-3"
                                                          controlId="formHorizontalPassword"
                                                        >
                                                          <Form.Label
                                                            column
                                                            sm={4}
                                                          >
                                                            Timezone{' '}
                                                            <span className="require-star">
                                                              *
                                                            </span>
                                                          </Form.Label>
                                                          <Col sm={8}>
                                                            <Form.Control
                                                              type="text"
                                                              placeholder="timezone"
                                                              readOnly
                                                              value={
                                                                GeneralSettingByContract?.timezone
                                                              }
                                                            />
                                                          </Col>
                                                        </Form.Group>
                                                      </Col>
                                                      <Col lg={6}>
                                                        <Form.Group
                                                          as={Row}
                                                          className="mb-3"
                                                          controlId="formHorizontalPassword"
                                                        >
                                                          <Form.Label
                                                            column
                                                            sm={4}
                                                          >
                                                            Hour Format{' '}
                                                            <span className="require-star">
                                                              *
                                                            </span>
                                                          </Form.Label>
                                                          <Col sm={8}>
                                                            <Form.Control
                                                              type="text"
                                                              placeholder="timezone"
                                                              readOnly
                                                              value={
                                                                GeneralSettingByContract?.hour_format
                                                              }
                                                            />
                                                          </Col>
                                                        </Form.Group>
                                                      </Col>
                                                      <Col lg={6}>
                                                        <Form.Group
                                                          as={Row}
                                                          className="mb-3"
                                                          controlId="formHorizontalPassword"
                                                        >
                                                          <Form.Label
                                                            column
                                                            sm={4}
                                                          >
                                                            Distance{' '}
                                                            <span className="require-star">
                                                              *
                                                            </span>
                                                          </Form.Label>
                                                          <Col sm={8}>
                                                            <Form.Control
                                                              type="text"
                                                              placeholder="timezone"
                                                              readOnly
                                                              value={
                                                                GeneralSettingByContract?.distance
                                                              }
                                                            />
                                                          </Col>
                                                        </Form.Group>
                                                      </Col>
                                                      <Col lg={6}>
                                                        <Form.Group
                                                          as={Row}
                                                          className="mb-3"
                                                          controlId="formHorizontalPassword"
                                                        >
                                                          <Form.Label
                                                            column
                                                            sm={4}
                                                          >
                                                            Weight{' '}
                                                            <span className="require-star">
                                                              *
                                                            </span>
                                                          </Form.Label>
                                                          <Col sm={8}>
                                                            <Form.Control
                                                              type="text"
                                                              placeholder="timezone"
                                                              readOnly
                                                              value={
                                                                GeneralSettingByContract?.weight
                                                              }
                                                            />
                                                          </Col>
                                                        </Form.Group>
                                                      </Col>
                                                      <Col lg={6}>
                                                        <Form.Group
                                                          as={Row}
                                                          className="mb-3"
                                                          controlId="formHorizontalPassword"
                                                        >
                                                          <Form.Label
                                                            column
                                                            sm={4}
                                                          >
                                                            Volume{' '}
                                                            <span className="require-star">
                                                              *
                                                            </span>
                                                          </Form.Label>
                                                          <Col sm={8}>
                                                            <Form.Control
                                                              type="text"
                                                              placeholder="timezone"
                                                              readOnly
                                                              value={
                                                                GeneralSettingByContract?.volume
                                                              }
                                                            />
                                                          </Col>
                                                        </Form.Group>
                                                      </Col>
                                                      <Col lg={6}>
                                                        <Form.Group
                                                          as={Row}
                                                          className="mb-3"
                                                          controlId="formHorizontalPassword"
                                                        >
                                                          <Form.Label
                                                            column
                                                            sm={4}
                                                          >
                                                            Currency
                                                            <span className="require-star">
                                                              *
                                                            </span>
                                                          </Form.Label>
                                                          <Col sm={8}>
                                                            <Form.Control
                                                              type="text"
                                                              placeholder="timezone"
                                                              readOnly
                                                              value={
                                                                GeneralSettingByContract?.currency
                                                              }
                                                            />
                                                          </Col>
                                                        </Form.Group>
                                                      </Col>
                                                    </Row>
                                                  </Form>
                                                </Col>
                                                <Col lg={12}>
                                                  <Col lg={7}>
                                                    <div className="account-info">
                                                      <h3>Geofence Radius</h3>
                                                    </div>
                                                  </Col>
                                                  <Form className="contract-map-coverage-form">
                                                    <Col lg={12}>
                                                      <Form.Group
                                                        className="mb-4 align-items-center"
                                                        controlId=""
                                                      >
                                                        <Form.Label
                                                          column
                                                          sm="4"
                                                        >
                                                          Enter Adress
                                                          <span className="require-star">
                                                            *
                                                          </span>
                                                        </Form.Label>
                                                        <Form.Control
                                                          type="name"
                                                          placeholder="Address 01, Area, City"
                                                          value={
                                                            MapCoverageByContract?.address
                                                          }
                                                          disabled
                                                        />
                                                      </Form.Group>
                                                    </Col>
                                                    <Col lg={12}>
                                                      <Form.Group
                                                        className="mb-4 align-items-center"
                                                        controlId=""
                                                      >
                                                        <Form.Label
                                                          column
                                                          sm="6"
                                                        >
                                                          Cities and zone
                                                          coverage{' '}
                                                          <span className="require-star">
                                                            *
                                                          </span>
                                                        </Form.Label>
                                                        <Form.Control
                                                          type="name"
                                                          placeholder=""
                                                          value={
                                                            MapCoverageByContract?.city
                                                          }
                                                          disabled
                                                        />
                                                      </Form.Group>
                                                    </Col>
                                                    <Col lg={12}>
                                                      <Form.Group
                                                        className="align-items-center"
                                                        controlId=""
                                                      >
                                                        <Form.Label
                                                          column
                                                          sm="3"
                                                        >
                                                          Location on Map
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
                                                              style={{
                                                                height: '350px'
                                                              }}
                                                            >
                                                              <GoogleCityPolygonMap
                                                                option={
                                                                  MapCoverageByContract
                                                                    ?.coordinates
                                                                    ?.polygon
                                                                }
                                                                coords={
                                                                  MapCoverageByContract
                                                                    ?.coordinates
                                                                    ?.address
                                                                }
                                                                address={
                                                                  MapCoverageByContract?.address
                                                                }
                                                                geofenceRadius={
                                                                  MapCoverageByContract?.geofence_radius
                                                                }
                                                              />
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </Col>
                                                    </Form.Group>
                                                    <Row>
                                                      <Col lg={5}>
                                                        <Form.Group
                                                          className="mb-4 align-items-center"
                                                          controlId=""
                                                        >
                                                          <Form.Label
                                                            column
                                                            sm="4"
                                                            className="w-100"
                                                          >
                                                            Geofence Radius
                                                            <span className="require-star">
                                                              *
                                                            </span>
                                                          </Form.Label>
                                                          <Form.Control
                                                            type="text"
                                                            placeholder=""
                                                            readOnly
                                                            value={
                                                              MapCoverageByContract?.geofence_radius
                                                            }
                                                          />
                                                        </Form.Group>
                                                      </Col>
                                                      <Col lg={7}>
                                                        <p className="form-sub-text">
                                                          The geofence radius is
                                                          used to determine the
                                                          location entries that
                                                          are associated to this
                                                          place.
                                                        </p>
                                                      </Col>
                                                    </Row>
                                                  </Form>
                                                </Col>
                                                <Col
                                                  lg={12}
                                                  data-html2canvas-ignore="true"
                                                >
                                                  <Button
                                                    className="btn-null btn pdf-btn"
                                                    variant=""
                                                    style={{ color: 'white' }}
                                                    onClick={() =>
                                                      printDocument()
                                                    }
                                                  >
                                                    Download as PDF
                                                  </Button>
                                                </Col>
                                              </Row>
                                            </Form>
                                          </Col>
                                        </Row>
                                      )}
                                    </Container>
                                  </div>
                                </Col>
                              </Row>
                            </Tab.Pane>
                            <Tab.Pane eventKey="EventsLogs" id="EventsLogs">
                              <Row>
                                <Col lg={6}>
                                  <div className="add-contact">
                                    <p className="tab-title">Event & Logs</p>
                                  </div>
                                </Col>
                              </Row>
                              <Row>
                                <Col lg={12}>
                                  <div className="dashboard-table-box mt-0">
                                    <Row>
                                      <Col lg={12}>
                                        <div className="security-options-heading">
                                          <label className="form-label">
                                            {translate('Login Sessions')}
                                          </label>
                                        </div>
                                      </Col>
                                      <Col lg={8}>
                                        <div className="profile_events">
                                          <Table responsive>
                                            <thead>
                                              <tr>
                                                <th>{translate('Location')}</th>
                                                <th>{translate('Device')}</th>
                                                <th>
                                                  {translate('IP Address')}
                                                </th>
                                                <th>{translate('Time')}</th>
                                              </tr>
                                            </thead>
                                            <tbody>
                                              {eventLogs &&
                                                eventLogs.map(
                                                  (event, index) => (
                                                    <tr key={index}>
                                                      <td>{event?.location}</td>
                                                      <td>
                                                        {event?.device} -{' '}
                                                        {event?.os_name}
                                                      </td>
                                                      <td>
                                                        {event?.ip_address}
                                                      </td>
                                                      <td>
                                                        {moment(
                                                          event?.time
                                                        ).fromNow(true)}{' '}
                                                        ago
                                                      </td>
                                                    </tr>
                                                  )
                                                )}
                                            </tbody>
                                          </Table>
                                        </div>
                                      </Col>
                                      <Col lg={12}>
                                        <div className="events">
                                          <div className="e_heading">
                                            <div className="security-options-heading">
                                              <label className="form-label">
                                                {translate('Events')}
                                              </label>
                                            </div>
                                            <div className="downloadReport">
                                              <Button
                                                className="Download_Report_button"
                                                variant=""
                                              >
                                                {translate('Download Report')}{' '}
                                              </Button>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Invoice
                                                <strong>#WER-45670</strong>{' '}
                                                <span className="blue-span">
                                                  In Progress
                                                </span>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Sean Bean has made payment to
                                                <strong>#XRS-45670</strong>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>
                                          <div className="events_d">
                                            <div className="e-details">
                                              <p>
                                                Invoice
                                                <strong>#KIO-45656</strong>
                                                status has changed from{' '}
                                                <span className="pending-status">
                                                  Pending
                                                </span>
                                              </p>
                                            </div>
                                            <div className="events_date">
                                              <p>20 Jun 2022, 9:23 pm</p>
                                            </div>
                                          </div>
                                        </div>
                                      </Col>
                                    </Row>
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
              </div>
            </Col>
          </Row>
          <Row>{/* <DataTable /> */}</Row>
        </Container>
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={deleteModalHandleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete User</Modal.Title>
          </Modal.Header>
          <Modal.Body>Are you sure you want to delete this User?</Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={deleteModalHandleClose}
            >
              Cancel
            </Button>

            <Button variant="" className="delete" onClick={handleDeleteUser}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
        <ToastContainer />
      </div>
    </LayoutContainer>
  );
};

export default Profile;
