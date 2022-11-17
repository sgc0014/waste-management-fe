import React, { useState, useMemo, useEffect } from "react";
import { Col, Row, Form, Button, Nav, Modal } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { Multiselect } from "multiselect-react-dropdown";
import closeIcon from "../../assets/images/close.svg";
import addLocation from "../../assets/images/add_location.svg";

import {
  getLocationDetail,
  saveLocationGroup,
  setInitialVal,
  getLocationGroupsList,
} from "../../Redux/Action/locationAction.js";
import Tooltip from "@material-ui/core/Tooltip";
import { CheckIsItAccessible } from "../../Helper.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import AddLocation from "../AddLocation";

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
    allLocation?.results?.map((data) => {
      temp.push({ id: data.id, name: data.name, address: data.address });
    });
    setLocation(temp);
  }, [allLocation]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.map((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  useEffect(() => {
    if (successAddLocationGroup?.id) {
      toast.success("Location Group Added Sucessfully.");
      if (buttonType === "save") {
        handleClose();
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
    }
  }, [successAddLocationGroup]);

  useEffect(() => {
    dispatch(getLocationDetail());
    dispatch(getAllCustomers());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createLocationTypeGroup = (e) => {
    setbuttonType(e.target.name);
    let tempLocation = [];
    locationTypeGroupLocation &&
      locationTypeGroupLocation?.map((data) => tempLocation.push(data.id));
    let requiredCheck = false;
    if (locationTypeGroupName === "") {
      toast.error("Please Enter Name");
      requiredCheck = true;
    }
    if (tempLocation.length <= 0) {
      toast.error("Please Select Location.");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    Customers &&
      Customers?.map((data) => tempCustomers.push(data.id));
    const requestData = {
      name: locationTypeGroupName,
      description: locationTypeGroupDescription,
      location: tempLocation,
      customer: tempCustomers
    };
    dispatch(saveLocationGroup(requestData));
  };

  const handleRemoveGroupedLocation = (id) => {
    setLocationTypeGroupLocation((locationTypeGroupLocation) =>
      locationTypeGroupLocation.filter((locationGroupLoc) => {
        return locationGroupLoc.id !== id;
      })
    );
  };

  return (
    <>
      <Modal className="new-wastemgmt-model " show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Location Group</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col lg={6}>
                <Form.Group className="zone-type-name" controlId="">
                  <Form.Label>
                    Location Group Name <span className="require-star">*</span>{" "}
                  </Form.Label>
                  <Form.Control
                    type="name"
                    value={locationTypeGroupName}
                    placeholder="Name Here"
                    onChange={(e) => setLocationTypeGroupName(e.target.value)}
                  />
                </Form.Group>
              </Col>

              <Col lg={12}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>Description </Form.Label>
                  <FloatingLabel controlId="floatingTextarea2">
                    <Form.Control
                      as="textarea"
                      placeholder="Short Description Here (50 words)"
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
                    Add Location(s)
                    <span className="require-star">*</span>{" "}
                  </Form.Label>
                  <Multiselect
                    options={location}
                    displayValue="name"
                    selectedValues={locationTypeGroupLocation}
                    onSelect={(data) =>
                      setLocationTypeGroupLocation(data)
                    }
                    onRemove={(data) =>
                      setLocationTypeGroupLocation(data)
                    }

                  />
                  <div className="position-relative"> <a href="#" className="add-location-icon"> <img src={addLocation} className alt="" /> </a> </div>
                </Form.Group>
              </Col>

              {/* <Col lg={6}>
                <Form.Group className="mb-3 zone-type-created" controlId="">
                  <Form.Label>Grouped Locations</Form.Label>
                  <div className="grouped-locations-box">
                    {locationTypeGroupLocation.length > 0 &&
                      locationTypeGroupLocation.map((locadata, index) => (
                        <div className="grouped-locations-list">
                          <h3>{locadata.name}</h3>
                          <Tooltip
                            title={locadata.address}
                            className="mytooltip"
                          >
                            <div className="grouped-address-cite">
                              <span>{locadata.address.substr(0, 10)}</span>
                            </div>
                          </Tooltip>
                          <a
                            href="#"
                            className="location-list-close-icon"
                            onClick={() =>
                              handleRemoveGroupedLocation(locadata.id)
                            }
                          >
                            <img src={closeIcon} alt="remove" />
                          </a>
                        </div>
                      ))}
                  </div>
                </Form.Group>
              </Col> */}
              {CheckIsItAccessible("assignCustomer", "location_group") && (
                <Col lg={12} className="my-3">
                  <Form.Label>Assign Customer(s)</Form.Label>
                  <Multiselect
                    options={CustomersOptions}
                    displayValue="name"
                    selectedValues={Customers}
                    onSelect={(data) => setCustomers(data)}
                    onRemove={(data) => setCustomers(data)}
                  />
                  <div className="position-relative">
                    <a href="#" className="add-location-icon">
                      <img src={addLocation} className alt="" />
                    </a>
                  </div>
                </Col>
              )}
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <div className="model-footer-left">
            <Button className="btn-null" variant="" onClick={handleClose}>
              Cancel
            </Button>
          </div>
          <div className="model-footer-right">
            <Button
              name="saveAdd"
              className="btn-outline"
              variant=""
              onClick={(e) => createLocationTypeGroup(e)}
            >
              Save & Add Another
            </Button>
            <Button
              name="save"
              className="btn-fill"
              variant=""
              onClick={(e) => createLocationTypeGroup(e)}
            >
              Save
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddGroup;
