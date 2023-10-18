import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';

import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';

import { CheckIsItAccessible } from '../../Helper';

import { saveLocationType } from "../../Redux/Action/locationAction";
import { getAllCustomers } from "../../Redux/Action/userAction";
import { validateLocationTypeDetails } from '../../helpers/Validation';
import { toast } from 'react-toastify';
import { setInitialVal } from '../../Redux/Action/locationAction';
import { translate } from '../../helpers/common';

let actionSaveButtonType = "";

function AddLocationTypeModal(props) {
  const dispatch = useDispatch();

  const { allCustomer } = useSelector((state) => state.userReducer);
  const { successAddLocationType } = useSelector((state) => state.locationReducer);

  const [locationTypeName, setLocationTypeName] = useState("");
  const [locationDescription, setLocationDescription] = useState("");
  const [locationTypeAttribute, setLocationTypeAttribute] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [customersOptions, setCustomersOptions] = useState([]);
  const [vehicleTypeName, setVehicleTypeName] = useState("");
  const [disposalType, setDisposalType] = useState("");
  const [truckMinWeight, setTruckMinWeight] = useState("");
  const [truckMaxWeight, setTruckMaxWeight] = useState("");

  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
  }, []);

  useEffect(() => {
    setCustomersOptions(allCustomer?.results?.map((data) => ({
      id: data.id,
      name: data.customer_name,
    })));
  }, [allCustomer]);

  function resetForm() {
    setLocationTypeName("");
    setLocationDescription("");
    setLocationTypeAttribute([]);
    setCustomerGroups([]);
  }

  function createLocationTypes() {
    const isValidLocationTypeDetails = validateLocationTypeDetails({ locationTypeName, locationTypeAttribute });
    if (isValidLocationTypeDetails) {
      const customerIds = customerGroups.map((data) => data.id);

      const locationTypesDetailsJson = {
        name: locationTypeName,
        description: locationDescription,
        customer: customerIds,
      };

      dispatch(saveLocationType(locationTypesDetailsJson));
    }
  }

  useEffect(() => {
    if (successAddLocationType.status === 201) {
      toast.success("Location Type Added Successfully.");
      (actionSaveButtonType == "SAVE") && props.onSave();
      resetForm();
      dispatch(setInitialVal());

    } else if (successAddLocationType.status === 400) {
      toast.error(successAddLocationType?.data?.detail);
      dispatch(setInitialVal());
    } else if (successAddLocationType.status === 500) {
      toast.error("Something went wrong!!");
      dispatch(setInitialVal());
    }
    actionSaveButtonType = "";
  }, [successAddLocationType]);

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Add New Vehicle Type")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <Form>
          <Row>
            <Col lg={12}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Vehicle Type Name")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder="Name_Here"
                  value={vehicleTypeName}
                  readOnly
                />
              </Form.Group>
            </Col>

            <Col lg={12}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Disposal Type")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder="Name_Here"
                  value={disposalType}
                  readOnly
                />
              </Form.Group>
            </Col>

            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Truck min weight:")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="number"
                  name="nameLocationType"
                  placeholder="Name_Here"
                  value={truckMinWeight}
                  readOnly
                />
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Truck max weight:")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder="Name_Here"
                  value={truckMaxWeight}
                  readOnly
                />
              </Form.Group>
            </Col>
            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12} className="my-3">
                <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
                <CustomMultiSelect
                  options={customersOptions}
                  displayValue="name"
                  selectedValues={customerGroups}
                  onSelect={(data) => setCustomerGroups(data)}
                  onRemove={(data) => setCustomerGroups(data)}
                />
              </Col>
            )}
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <div className="model-footer-left">
          <Button className="btn-null" variant="" onClick={props.onCancel}>
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          <Button
            className="btn-outline"
            variant=""
            onClick={() => {
              actionSaveButtonType = "SAVE&ADD";
              createLocationTypes();
            }}
          >
            {translate("Save_&_Add_Another")}
          </Button>
          <Button
            className="btn-fill"
            variant=""
            onClick={() => {
              actionSaveButtonType = "SAVE";
              createLocationTypes();
            }}
          >
            {translate("Save")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default AddLocationTypeModal;