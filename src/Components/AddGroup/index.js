import React, { useState, useEffect } from "react";
import { Col, Row, Form, Button, Modal } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import addLocation from "../../assets/images/add_location.svg";
import {
  getLocationDetail,
  saveLocationGroup,
  getLocationGroupsList,
  setInitialVal,
} from "../../Redux/Action/locationAction.js";

import { CheckIsItAccessible } from "../../Helper.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import CustomMultiSelect from "../CustomMultiSelect/CustomMultiSelect";
import { translate } from "../../helpers/common";

const AddGroup = (props) => {
  const { show, handleClose } = props;
  const { allLocation, successAddLocationGroup } = useSelector(
    (state) => state.locationReducer
  );
  const { allCustomer } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();

  const [buttonType, setbuttonType] = useState("");
  const [location, setLocation] = useState([]);
  const [locationTypeGroupName, setLocationTypeGroupName] = useState("");
  const [locationTypeGroupDescription, setLocationTypeGroupDescription] =
    useState("");
  const [locationTypeGroupLocation, setLocationTypeGroupLocation] = useState(
    []
  );
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);

  useEffect(() => {
    let temp = [];
    allLocation?.results?.forEach((data) => {
      temp.push({ id: data.id, name: data.name, address: data.address });
    });
    setLocation(temp);
  }, [allLocation]);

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
    if (successAddLocationGroup.status === 201) {
      toast.success("Location_Group_Added_Sucessfully.");
      if (buttonType === "save") {
        handleClose(false);
        setLocationTypeGroupName("");
        setLocationTypeGroupLocation([]);
        setLocationTypeGroupDescription("");
      } else {
        setLocationTypeGroupName("");
        setLocationTypeGroupLocation([]);
        setLocationTypeGroupDescription("");
      }
      dispatch(getLocationGroupsList());
      dispatch(setInitialVal());
    } else if (
      successAddLocationGroup.status === 400 ||
      successAddLocationGroup.status === 500
    ) {
      toast.error(successAddLocationGroup?.data?.detail || "Server Error");
      dispatch(setInitialVal());
    }
  }, [successAddLocationGroup]);

  useEffect(() => {
    dispatch(getLocationDetail());
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createLocationTypeGroup = (e) => {
    setbuttonType(e.target.name);
    let tempLocation = [];
    locationTypeGroupLocation &&
      locationTypeGroupLocation?.forEach((data) => tempLocation.push(data.id));
    let requiredCheck = false;
    if (locationTypeGroupName === "") {
      toast.error("Please_Enter_Name");
      requiredCheck = true;
    }
    if (tempLocation.length <= 0) {
      toast.error("Please_Select_Location.");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    Customers && Customers?.map((data) => tempCustomers.push(data.id));
    const requestData = {
      name: locationTypeGroupName,
      description: locationTypeGroupDescription,
      location: tempLocation,
      customer: tempCustomers,
    };
    dispatch(saveLocationGroup(requestData));
  };

  // const handleRemoveGroupedLocation = (id) => {
  //   setLocationTypeGroupLocation((locationTypeGroupLocation) =>
  //     locationTypeGroupLocation.filter((locationGroupLoc) => {
  //       return locationGroupLoc.id !== id;
  //     })
  //   );
  // };

  return (
    <>
      <Modal className="new-wastemgmt-model " show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{translate("Add_New_Location_Group")}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              {/* <div className="multiple-select-block">
                <span className="badge rounded-pill bg-light">Light</span>
                <span className="badge rounded-pill bg-light">Light</span>
              </div> */}
              <Col lg={6}>
                <Form.Group className="zone-type-name" controlId="">
                  <Form.Label>
                    {translate("Location_Group_Name")}{" "}
                    <span className="require-star">*</span>{" "}
                  </Form.Label>
                  <Form.Control
                    type="name"
                    value={locationTypeGroupName}
                    placeholder={translate("Name_Here")}
                    onChange={(e) => setLocationTypeGroupName(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col lg={12}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>{translate("Description")} </Form.Label>
                  <FloatingLabel controlId="floatingTextarea2">
                    <Form.Control
                      as="textarea"
                      placeholder="Short_Description_Here_(50_words)"
                      value={locationTypeGroupDescription}
                      style={{ height: "100px" }}
                      onChange={(e) =>
                        setLocationTypeGroupDescription(e.target.value)
                      }
                    />
                  </FloatingLabel>
                </Form.Group>
              </Col>
              <Col lg={12} className="hide-option-preview">
                <Form.Group
                  className="mb-3 zone-type-created add-location-field"
                  controlId=""
                >
                  <Form.Label>
                    {translate("Add_Location(s)")}
                    <span className="require-star">*</span>{" "}
                  </Form.Label>
                  <CustomMultiSelect
                    options={location}
                    displayValue="name"
                    selectedValues={locationTypeGroupLocation}
                    onSelect={(data) => setLocationTypeGroupLocation(data)}
                    onRemove={(data) => setLocationTypeGroupLocation(data)}
                  />
                </Form.Group>
              </Col>
              {CheckIsItAccessible("assignCustomer", "location_group") && (
                <Col lg={12} className="my-3">
                  <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
                  <CustomMultiSelect
                    options={CustomersOptions}
                    displayValue="name"
                    selectedValues={Customers}
                    onSelect={(data) => setCustomers(data)}
                    onRemove={(data) => setCustomers(data)}
                  />
                </Col>
              )}
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <div className="model-footer-left">
            <Button className="btn-null" variant="" onClick={handleClose}>
              {translate("Cancel")}
            </Button>
          </div>
          <div className="model-footer-right">
            <Button
              name="saveAdd"
              className="btn-outline"
              variant=""
              onClick={(e) => createLocationTypeGroup(e)}
            >
              {translate("Save_&_Add_Another")}
            </Button>
            <Button
              name="save"
              className="btn-fill"
              variant=""
              onClick={(e) => createLocationTypeGroup(e)}
            >
              {translate("Save")}
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddGroup;
