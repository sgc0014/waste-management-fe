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
} from "react-bootstrap";
import { useLocation } from "react-router-dom";

import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";

import Header from "../../Components/Header";
import { RiBarChartLine } from "react-icons/ri";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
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
} from "../../Redux/Action/contractAction.js";
import { getAllRoles } from "../../Redux/Action/userAction.js";

function Contracts(props) {
  const { show, handleClose, handleShow } = props;
  const location = useLocation();
  const dispatch = useDispatch();
  const { allRoles } = useSelector((state) => state.userReducer);
  const { successAddedContract, allContracts, successInvitedContract } = useSelector((state) => state.contractReducer);
  const [path, setPath] = useState("");
  const [ContractName, setContractName] = useState("");
  const [ContractType, setContractType] = useState("");
  const [ContractStartDate, setContractStartDate] = useState("");
  const [ContractEndDate, setContractEndDate] = useState("");
  const [NumberOfZones, setNumberOfZones] = useState("");
  const [NumberOfCities, setNumberOfCities] = useState("");
  const [NumberOfVehicles, setNumberOfVehicles] = useState("");
  const [Services, setServices] = useState([]);
  const [ServiceLever, setServiceLever] = useState(1);
  const [contractTab, setcontractTab] = useState("accountInfo");
  const [ContractId, setContractId] = useState(23);
  const [CustomerId, setCustomerId] = useState("");
  const [TotalContactMembersInvited, setTotalContactMembersInvited] = useState(0);
  const [ContactMembers, setContactMembers] = useState([
    { email: "", role: "", invited: false }
  ]);
  const [CurrentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setPath(location?.pathname);
  });

  useEffect(() => {
    dispatch(getAllRoles());
  }, []);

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
    newmember.push({ email: "", role: "", invited: false });
    setContactMembers([...newmember]);
  }

  const RemoveInviteAnotherMember = () => {
    var newcount = TotalContactMembersInvited - 1;
    setTotalContactMembersInvited(newcount);
  }

  const handleSaveContract = (type) => {
    setcontractTab(type);
    if (type == 'accountInfo') {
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
      if (Services.length == 0) {
        toast.error("Please select any services");
        requiredCheck = true;
      }
      if (requiredCheck) {
        return false;
      }

      const contractData = {
        "contract_name": ContractName,
        "contract_type": ContractType,
        "start_date": ContractStartDate,
        "end_date": ContractEndDate,
        "number_of_zones": NumberOfZones,
        "number_of_cities": NumberOfCities,
        "vehicles": NumberOfVehicles,
        "service_level_agreement": ServiceLever,
        "services": Services
      };
      dispatch(AddContract(contractData));
      setcontractTab('contractMembers');
    }
    else if (type == "contractMembers") {
      setcontractTab('generalSettings');
    }
    else if (type == "generalSettings") {
      setcontractTab('contractMapCoverage');
    }
    else if (type == "contractMapCoverage") {
      setcontractTab('review');
    }
  }

  useEffect(() => {
    if (successAddedContract?.status === 201)
      toast.success("Contract created successfully");
    if (successAddedContract?.data?.id) {
      setContractId(successAddedContract?.data?.id);
      // setCustomerId();
    }
    dispatch(getAllContracts());
    dispatch(setInitialVal());
    dispatch(getAllRoles());
  }, [successAddedContract]);

  const handleMemberInvitation = (indx) => {
    setCurrentIndex(indx);
    var newVal = ContactMembers;
    var role = newVal[indx].role;
    var email = newVal[indx].email;
    let requiredCheck = false;
    if (role === "") {
      toast.error("Please select role");
      requiredCheck = true;
    }
    if (email == 0) {
      toast.error("Please enter email");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    var InviteData = {
      email: email,
      role: role,
      contract: ContractId,
      customer: CustomerId
    };
    dispatch(InviteContractMember(InviteData));
  }

  useEffect(() => {
    if (successInvitedContract == 200) {
      toast.success("User invited successfully");
      var newVal = ContactMembers;
      newVal[CurrentIndex].invited = true;
      setContactMembers([...newVal]);
    }
  }, [successInvitedContract]);

  return (
    <>
      <div className="getting-started-wrp">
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
                      <Nav.Link>
                        <RiBarChartLine />
                      </Nav.Link>
                      <Nav.Link>
                        <IoNotificationsSharp />{" "}
                      </Nav.Link>
                      <Button variant="" className="add-btn">
                        <MdOutlineAdd />{" "}
                      </Button>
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
                        Welcome <span>User 1</span>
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
              <Col md={12}>
                <div className="contract-data">
                  <Tabs
                    activeKey={contractTab}
                    defaultActiveKey={contractTab}
                    id="uncontrolled-tab-example"
                    className="mb-3"
                    onSelect={(e) => setcontractTab(e)}
                  >
                    <Tab
                      eventKey="accountInfo"
                      title="Account Info"
                    >
                      <div className="tab-view">
                        <Row className="justify-content-center mt-3">
                          <Col lg={7}>
                            <div className="account-info">
                              <h3>Contract Details</h3>
                              <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                            </div>
                          </Col>
                          <Col lg={7}>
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
                                    <Form.Select aria-label="Default select example" value={ContractType} onChange={(e) => setContractType(e.target.value)}>
                                      <option value="">Select Type</option>
                                      <option value="service_provider">Service Provider</option>
                                      <option value="customer">Direct options</option>
                                    </Form.Select>
                                  </Form.Group>
                                </Col>
                                <Col lg={6}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Contract Start Date <span className="require-star">*</span></Form.Label>
                                    <Form.Control type="date" placeholder="Set Start Date" value={ContractStartDate} onChange={(e) => setContractStartDate(e.target.value)} />
                                  </Form.Group>
                                </Col>
                                <Col lg={6}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Contract End Date <span className="require-star">*</span></Form.Label>
                                    <Form.Control type="date" placeholder="Set End Date" value={ContractEndDate} onChange={(e) => setContractEndDate(e.target.value)} />
                                  </Form.Group>
                                </Col>
                                <Col lg={12}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Select Number of Zones<span className="require-star">*</span></Form.Label>
                                    <div className="select-zone-number">
                                      <a href="javascript:void(0)" onClick={() => setNumberOfZones("1-3")}>
                                        <div className={NumberOfZones == '1-3' ? "zone-number-box active" : "zone-number-box"}>
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                      <a href="javascript:void(0)" onClick={() => setNumberOfZones("3-10")}>
                                        <div className={NumberOfZones == '3-10' ? "zone-number-box active" : "zone-number-box"}>
                                          <p>3-10</p>
                                        </div>
                                      </a>
                                      <a href="javascript:void(0)" onClick={() => setNumberOfZones("10-50")}>
                                        <div className={NumberOfZones == '10-50' ? "zone-number-box active" : "zone-number-box"}>
                                          <p>10-50</p>
                                        </div>
                                      </a>
                                      <a href="javascript:void(0)" onClick={() => setNumberOfZones("50+")}>
                                        <div className={NumberOfZones == '50+' ? "zone-number-box active" : "zone-number-box"}>
                                          <p>50+</p>
                                        </div>
                                      </a>
                                    </div>
                                    <p className="form-sub-text">Customers will see this shortened version of your statement descriptor</p>
                                  </Form.Group>
                                </Col>
                                <Col lg={12}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Select Number of Cities<span className="require-star">*</span></Form.Label>
                                    <div className="select-zone-number">
                                      <a href="javascript:void(0)" onClick={() => setNumberOfCities("1-3")}>
                                        <div className={NumberOfCities == '1-3' ? "zone-number-box active" : "zone-number-box"}>
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                      <a href="javascript:void(0)" onClick={() => setNumberOfCities("3-10")}>
                                        <div className={NumberOfCities == '3-10' ? "zone-number-box active" : "zone-number-box"}>
                                          <p>3-10</p>
                                        </div>
                                      </a>
                                      <a href="javascript:void(0)" onClick={() => setNumberOfCities("10-50")}>
                                        <div className={NumberOfCities == '10-50' ? "zone-number-box active" : "zone-number-box"}>
                                          <p>10-50</p>
                                        </div>
                                      </a>
                                      <a href="javascript:void(0)" onClick={() => setNumberOfCities("50+")}>
                                        <div className={NumberOfCities == '50+' ? "zone-number-box active" : "zone-number-box"}>
                                          <p>50+</p>
                                        </div>
                                      </a>
                                    </div>
                                    <p className="form-sub-text">Customers will see this shortened version of your statement descriptor</p>
                                  </Form.Group>
                                </Col >
                                <Col lg={8}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Number of Vehicles<span className="require-star">*</span></Form.Label>
                                    <Form.Control className="custom-input vehicles-number" type="text" placeholder="" value={NumberOfVehicles} onChange={(e) => setNumberOfVehicles(e.target.value)} />
                                  </Form.Group>
                                  <p className="form-sub-text">Set the accurate number of vehicles</p>
                                </Col>
                                <Col lg={12}>
                                  <Form.Group className="mb-5 services-box" controlId="">
                                    <Form.Label>Service Lever AGREEMENT (Single selection)<span className="require-star">*</span></Form.Label>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3 className="active" >Selection 1</h3>
                                          <p>Use images to enhance your post flow</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group1"
                                          type="radio"
                                          id="service"
                                          value="1"
                                          onChange={(e) => setServiceLever(e.target.value)}
                                          checked={ServiceLever == '1'}
                                        />
                                      </div>
                                    </div>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3>Selection 2</h3>
                                          <p>Use images to enhance your post flow</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group2"
                                          type="radio"
                                          id="service"
                                          value="2"
                                          onChange={(e) => setServiceLever(e.target.value)}
                                          checked={ServiceLever == '2'}
                                        />
                                      </div>
                                    </div>
                                  </Form.Group>
                                </Col>
                                <Col lg={12}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Select Services (multiple selection)<span className="require-star">*</span></Form.Label>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3 className="active">Trial</h3>
                                          <p>Use images to enhance your post flow</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group3"
                                          type="checkbox"
                                          id="service"
                                          value="1"
                                          onChange={(e) => handleCheckboxChange(e)}
                                          checked={Services.indexOf(1) !== -1}
                                        />
                                      </div>
                                    </div>
                                    {/* <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3>Basic</h3>
                                          <p>Use images to your post time</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group4"
                                          type="checkbox"
                                          id="service"
                                          value="2"
                                          onChange={(e) => handleCheckboxChange(e)}
                                          checked={Services.indexOf(2) !== -1}
                                        />
                                      </div>
                                    </div>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3>Premium</h3>
                                          <p>Use images to enhance time travel rivers</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group5"
                                          type="checkbox"
                                          id="service"
                                          value="3"
                                          onChange={(e) => handleCheckboxChange(e)}
                                          checked={Services.indexOf(3) !== -1}
                                        />
                                      </div>
                                    </div> */}
                                  </Form.Group>
                                </Col>
                                <Col lg={12}>
                                  <div className="tab-bottom-btn">

                                    <Button className="btn-null btn" variant="">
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
                        </Row >
                      </div>
                    </Tab >
                    <Tab eventKey="contractMembers" title="Contract Members">
                      <div className="contract-members-tab">
                        <Row className="justify-content-center mt-3">
                          <Col lg={8}>
                            <div className="account-info">
                              <h3>Invite Contract Members <span>(1 invited)</span></h3>
                              <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                            </div>
                          </Col>
                          <Col lg={8}>
                            <Form>
                              <Row>
                                <Col lg={12}>
                                  <Form.Label column sm="4">
                                    Contact Member E mail
                                  </Form.Label>
                                </Col>
                              </Row>
                              {ContactMembers.map((data, index) => {
                                return (
                                  <Row style={{ marginBottom: "8px" }}>
                                    <Col lg={5}>
                                      <Form.Group
                                        className=" align-items-center"
                                        controlId="">
                                        <Form.Control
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
                                        {/* <span className="error-msg">
                                        This field is require
                                      </span> */}
                                      </Form.Group>
                                    </Col>
                                    <Col lg={5}>
                                      <Form.Select className="members-role-select" aria-label="Default select example" value={data.role} disabled={data.invited} onChange={(e) => {
                                        var newVal = ContactMembers;
                                        newVal[index].role = e.target.value;
                                        setContactMembers([...newVal]);
                                      }}>
                                        <option value="">Select Role</option>
                                        {allRoles?.results?.map((val) => (
                                          <option value={val.id}>{val.name}</option>
                                        ))}
                                      </Form.Select>
                                    </Col>
                                    <Col lg={2}>
                                      <div className="invite-btn">
                                        <Button className="btn" variant="" disabled={data.invited} onClick={() => handleMemberInvitation(index)}>{data.invited ? 'Invited' : 'Invite'}</Button>
                                      </div>
                                    </Col>
                                    {(ContactMembers.length - 1) == index ?
                                      <Col lg={12}>
                                        <Form.Text className="text-muted my-2 d-block">
                                          <Nav.Link onClick={() => InviteAnotherMember()}>+invite another member</Nav.Link>
                                        </Form.Text>
                                      </Col> : ''}
                                  </Row>
                                );
                              })}
                              <Row>
                                <Col lg={12}>
                                  <div className="tab-bottom-btn">

                                    <Button className="btn-null btn" variant="">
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
                        </Row>
                      </div>
                    </Tab>
                    <Tab
                      eventKey="generalSettings"
                      title="General Settings">
                      <div className="general-settings-tab">
                        <Row className="justify-content-center mt-3">
                          <Col lg={8}>
                            <div className="account-info">
                              <h3>General Settings</h3>
                              <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                            </div>
                          </Col>
                          <Col lg={6}>
                            <Form>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                <Form.Label column sm={4}>
                                  Country <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={7}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Open this select menu</option>
                                    <option value="1">India(in)</option>
                                    <option value="3">Usa</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>

                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Timezone <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={7}>
                                  <Form.Select aria-label="Default select example">
                                    <option>(GMT+2:00) Athens</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Hour Format <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={7}>
                                  <Form.Select aria-label="Default select example">
                                    <option>24- hour clock</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Distance <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={7}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Meters (m)</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Weight <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={7}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Kilograms (Kg)</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Volume <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={7}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Liter (L)</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Currency<span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={7}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Dollars ($)</option>
                                    <option value="1">One</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Row>
                                <Col lg={12}>
                                  <div className="tab-bottom-btn">
                                    <Button className="btn-null btn" variant="">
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
                        </Row>
                      </div>
                    </Tab>
                    <Tab
                      eventKey="contractMapCoverage"
                      title="Contract Map Coverage"
                    >
                      <div className="contract-map-coverage tab-view">
                        <Row className="justify-content-center mt-3">
                          <Col lg={8}>
                            <Form>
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
                                    placeholder="Address 01, Area, City" />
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
                                    <img
                                      className="img-fluid"
                                      src={mapImage}
                                      alt=""
                                    />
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
                                    <Form.Select aria-label="Default select example">
                                      <option>500 meters</option>
                                      <option value="1">One</option>
                                    </Form.Select>
                                  </Form.Group>
                                </Col>
                                <Col lg={5}>
                                  <p className="form-sub-text">The geofence radius is used to determine the location entries that are associated to this place.</p>
                                </Col>
                              </Row>
                              <Col lg={12}>
                                <div className="tab-bottom-btn">

                                  <Button className="btn-null btn" variant="">
                                    Cancel
                                  </Button>
                                  <Button className="btn-fill btn" variant="" onClick={() => handleSaveContract("contractMapCoverage")}>
                                    Continue {">"}
                                  </Button>
                                </div>
                              </Col>
                            </Form>
                          </Col>

                        </Row>
                      </div>
                    </Tab>
                    <Tab
                      eventKey="review"
                      title="Review">
                      <Row className="justify-content-center">
                        <Col lg={9}>
                          <div class="account-info"><h3>Contract Details</h3><p>If you need more info, please check out <a href="#">Help Page</a> </p></div>
                        </Col>
                      </Row>

                    </Tab>

                  </Tabs >
                </div >
              </Col >
            </Row >
          </Container >
        </div >

      </div >
      <ToastContainer />
    </>
  );
}

export default Contracts;
