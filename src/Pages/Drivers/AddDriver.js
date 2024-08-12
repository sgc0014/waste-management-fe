import { toast } from "react-toastify";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";

import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { useState } from "react";
import {
  getDrivers,
  saveDriver,
  setInitialVal,
  resetCurruntAction,
} from "../../Redux/Action/driverAction";
import { useDispatch, useSelector } from "react-redux";
import validator from "validator";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useEffect } from "react";
import { getAllCustomers } from "../../Redux/Action/userAction";
import {
  getAllVehicleLimited,
  getAllVehicles,
} from "../../Redux/Action/fleetAction";
import { CurrencyInput } from "../../Components/Currency";
import { useTranslation } from "react-i18next";

export const AddDriver = ({ setShowPopup }) => {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const { allCustomer } = useSelector((state) => state.userReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const [DriverVehicle, setDriverVehicle] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleData, setVehicleData] = useState([]);
  const { currentAction, addNewDriverError } = useSelector(
    (state) => state.driverReducer
  );
  const [type, setType] = useState("");
  const [DriverData, setDriverData] = useState({
    email: "",
    first_name: "",
    last_name: "",
    phone: "",
    work_status: "Off Work",
    vehicles: [],
    login_type: "",
    currency: "",
  });
  useEffect(() => {
    VehicleData?.length === 0 && dispatch(getAllVehicleLimited());
    if (
      !allCustomer?.results?.length &&
      CheckIsItAccessible("assignCustomer", "customer")
    )
      dispatch(getAllCustomers());
  }, []);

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
    Vehicles.length > 0 && setVehicleData(Vehicles);
  }, [Vehicles]);

  const showError = (type) => {
    let requiredCheck = true;
    const phoneValidation = new RegExp(/^[0-9]{10}$/);
    if (DriverData.first_name === "" || !DriverData.first_name) {
      toast.error("Please Enter First Name!");
      return requiredCheck;
    }
    if (DriverData.last_name === "" || !DriverData.last_name) {
      toast.error("Please Enter Last Name!");
      return requiredCheck;
    }
    if (DriverData.email === "" || !DriverData.email) {
      toast.error("Please Enter Email!");
      return requiredCheck;
    }
    if (DriverData.email && !validator.isEmail(DriverData.email)) {
      toast.error("Please Enter Valid Email!");
      return requiredCheck;
    }
    if (DriverData.login_type === "") {
      toast.error("Please Select Primary Contact!");
      return requiredCheck;
    }
    if (
      (DriverData.password === "" || !DriverData.password) &&
      type !== "createAndInvite"
    ) {
      toast.error("Please Enter Password!");
      return requiredCheck;
    }
    // if (DriverData.phone === "" || !DriverData.phone) {
    //   toast.error("Please Enter Phone!");
    //   return requiredCheck;
    // }
    // if (DriverData.phone && !phoneValidation.test(DriverData.phone)) {
    //   toast.error("Please Enter valid Phone!");
    //   return requiredCheck;
    // }
    if (DriverData.work_status === "" || !DriverData.work_status) {
      toast.error("Please Select Work Status!");
      return requiredCheck;
    }
    if (DriverData.hourly_cost && !DriverData.currency) {
      toast.error("Please select currency");
      return requiredCheck;
    }
    if (
      !Customers?.length &&
      CheckIsItAccessible("assignCustomer", "customer")
    ) {
      toast.error("Please Select Customer");
      return requiredCheck;
    }
    if (!DriverVehicle?.length) {
      toast.error("Please Select Vehicle");
      return requiredCheck;
    }

    return false;
  };

  const createDriver = (type) => {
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
    setType(type);
    if (showError(type)) {
      return;
    }
    const vehicalId = [];
    DriverVehicle && DriverVehicle?.map((data) => vehicalId.push(data.id));
    DriverData.vehicles = vehicalId;
    let customerId = null;
    Customers ? (customerId = Customers[0]?.id) : (customerId = null);
    if (customerId) {
      DriverData.customer = customerId[0];
    }
    DriverData.is_invited = false;
    dispatch(saveDriver(DriverData, type));
  };

  const resetForm = () => {
    setDriverData({
      email: "",
      first_name: "",
      last_name: "",
      phone: "",
      work_status: "Off Work",
      vehicles: [],
      customer: [],
      currency: "",
    });
    setCustomers([]);
    setDriverVehicle([]);
  };

  useEffect(() => {
    if (currentAction === "ADD_DRIVER_SUCCESS") {
      dispatch(getDrivers(1, 10, ""));
      toast.success("Driver Added Sucessfully.");
      if (type === "saveandadd") {
        resetForm();
      } else {
        setShowPopup(false);
      }
    }
    if (currentAction === "ADD_DRIVER_ERROR") {
      if (addNewDriverError?.data?.hasOwnProperty("detail")) {
        toast.error(addNewDriverError.data.detail);
      } else if (Object.keys(addNewDriverError?.data).length > 0) {
        Object.values(addNewDriverError?.data).forEach((item) => {
          if (Array.isArray(item)) toast.error(item.at(0));
        });
      }
    }
    dispatch(resetCurruntAction());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);

  return (
    <Modal
      className="new-wastemgmt-model"
      show={true}
      onHide={() => {
        setShowPopup(false);
      }}
      dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Add_New_Driver")}</Modal.Title>
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate("First_Name")}</Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("First_Name_Here")}
                  value={DriverData.first_name || ""}
                  onChange={(e) =>
                  {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                    }
                    setDriverData({
                      ...DriverData,
                      first_name: e.target.value,
                    })}
                  }
                />
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate("Last_Name")}</Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("Last_Name_Here")}
                  value={DriverData.last_name || ""}
                  onChange={(e) =>
                   {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                      return;
                    }
                    setDriverData({
                      ...DriverData,
                      last_name: e.target.value,
                    })}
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
                <div className="d-flex" style={{ alignItems: "center" }}>
                  <input type="radio" name="invite" id="email_primary" />
                  <Form.Label
                    style={{
                      marginLeft:
                        localStorage.getItem("language") === "he"
                          ? "0"
                          : "10px",
                      paddingRight:
                        localStorage.getItem("language") === "he"
                          ? "21px"
                          : "0",

                      marginBottom: "0px",
                      fontSize: "12px",
                    }}
                    className={
                      DriverData?.login_type === 0
                        ? "primary-checked-color"
                        : "primary-default-color"
                    }
                    htmlFor="email_primary"
                    onClick={() =>
                      setDriverData({
                        ...DriverData,
                        login_type: 0,
                      })
                    }
                    defaultChecked={DriverData?.login_type === 0}
                  >
                    {" "}
                    {DriverData?.login_type === 1
                      ? translate("Make Primary Contact")
                      : translate("Primary Contact")}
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
                <div className="d-flex" style={{ alignItems: "center" }}>
                  <input type="radio" name="invite" id="phone_primary" />
                  <Form.Label
                    style={{
                      marginLeft:
                        localStorage.getItem("language") === "he"
                          ? "0"
                          : "10px",
                      paddingRight:
                        localStorage.getItem("language") === "he"
                          ? "21px"
                          : "0",

                      marginBottom: "0px",
                      fontSize: "12px",
                    }}
                    className={
                      DriverData?.login_type === 1
                        ? "primary-checked-color"
                        : "primary-default-color"
                    }
                    htmlFor="phone_primary"
                    onClick={() =>
                      setDriverData({
                        ...DriverData,
                        login_type: 1,
                      })
                    }
                    defaultChecked={DriverData?.login_type === 1}
                  >
                    {DriverData?.login_type === 0
                      ? translate("Make Primary Contact")
                      : translate("Primary Contact")}
                  </Form.Label>
                </div>
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate("Password")}</Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("Password_Here")}
                  value={DriverData.password || ""}
                  onChange={(e) =>
                    setDriverData({
                      ...DriverData,
                      password: e.target.value,
                    })
                  }
                />
              </Form.Group>
            </Col>

            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate("Work_Status")}</Form.Label>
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
                  <option value="Off Work">{translate("Off_Work")}</option>
                  <option value="On Duty">{translate("On_Duty")}</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate("Hourly_Cost")}</Form.Label>
                <div className="d-flex">
                  <Col lg={6}>
                    <Form.Control
                      type="number"
                      placeholder={translate("Hourly_Cost_Here")}
                      value={DriverData.hourly_cost}
                      onChange={(e) => {
                        setDriverData({
                          ...DriverData,
                          hourly_cost: Number.parseFloat(e.target.value),
                        });
                      }}
                    />
                  </Col>
                  <Col lg={1} />
                  <Col lg={5}>
                    <CurrencyInput
                      currency={DriverData?.currency}
                      setCurrency={(key, value) =>
                        setDriverData({
                          ...DriverData,
                          [key]: value,
                        })
                      }
                    />
                  </Col>
                </div>
              </Form.Group>
            </Col>
            <Col lg={12}>
              {CheckIsItAccessible("assignCustomer", "customer") && (
                <>
                  <br />
                  <Form.Group className="" controlId="">
                    <Form.Label>
                      {translate("Assign_Customer(s)")}
                      <span className="require-star">*</span>
                    </Form.Label>
                    <CustomMultiSelect
                      singleSelect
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
                  <span className="require-star">*</span>
                </Form.Label>
                <div className="custom-search">
                  <CustomMultiSelect
                    options={VehicleData}
                    displayValue="vehicle_name"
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
      <Modal.Footer
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
        <div className="model-footer-left">
          <Button
            className="btn-null"
            variant=""
            onClick={() => {
              setShowPopup(false);
            }}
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
            onClick={() => createDriver("createAndInvite")}
          >
            {translate("Create & Invite")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};
