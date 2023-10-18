import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import moment from 'moment';
import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';

import { toast } from 'react-toastify';

import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';

import { CheckIsItAccessible } from '../../Helper';
import { validateLocationTypeDetails } from '../../helpers/Validation';

import { updateSingleLocationTypeDetails } from '../../Redux/Action/locationAction';
import { getAllCustomerNamesList, getAllCustomers } from '../../Redux/Action/userAction';
import { EDIT_LOCATION_TYPE_REQUEST } from '../../Redux/Action/types';
import { translate } from '../../helpers/common';

function EditLocationTypeModal(props) {
  const dispatch = useDispatch();

  const { locationTypeDetails } = props;

  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { successUpdateLocationType } = useSelector((state) => state.locationReducer);

  const [customersOptions, setCustomersOptions] = useState([]);

  const [locationTypeName, setLocationTypeName] = useState("");
  const [locationDescription, setLocationDescription] = useState("");
  const [locationTypeAttribute, setLocationTypeAttribute] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [createdBy, setCreatedBy] = useState("");
  const [vehicleTypeName, setVehicleTypeName] = useState("");
  const [disposalType, setDisposalType] = useState("");
  const [truckMinWeight, setTruckMinWeight] = useState("");
  const [truckMaxWeight, setTruckMaxWeight] = useState("");


  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomerNamesList());
  }, []);

  // useEffect(() => {
  //     setCustomersOptions(allCustomer?.results?.map((data) => ({
  //         id: data.id,
  //         name: data.customer_name,
  //     })));
  // }, [allCustomer]);

  useEffect(() => {
    setLocationTypeName(locationTypeDetails?.name);
    setLocationDescription(locationTypeDetails?.description);
    setLocationTypeAttribute(locationTypeDetails?.attribute || "");
    setCustomerGroups(locationTypeDetails?.customer);
    setCreatedBy(`${locationTypeDetails?.created_by?.username} ${moment(locationTypeDetails?.createdAt).format("DD-MM-YYYY")}`);
  }, [locationTypeDetails]);

  useEffect(() => {
    if (successUpdateLocationType) {
      toast.success("Location_Type_Updated_Successfully.");
      dispatch({ type: EDIT_LOCATION_TYPE_REQUEST, payload: false });
      props.onSave()
    }
  }, [successUpdateLocationType]);

  function generateLocationTypeDetailsJson(locationTypeDetailsProps = {}) {
    const {
      locationTypeName,
      locationDescription,
      customerIds,
    } = locationTypeDetailsProps;

    return {
      name: locationTypeName,
      description: locationDescription,
      customer: customerIds,
    }

  }


  function handleSaveLocationTypeDetails() {
    const isValidLocationTypeDetails = validateLocationTypeDetails({ locationTypeName, locationTypeAttribute });

    const customerIds = customerGroups?.map((customerGroup) => customerGroup?.id);
    const locationTypeDetailsJson = generateLocationTypeDetailsJson({
      locationTypeName,
      locationTypeAttribute,
      locationDescription,
      customerIds
    });

    if (isValidLocationTypeDetails) {
      dispatch(updateSingleLocationTypeDetails(locationTypeDetails?.id, locationTypeDetailsJson));
    }
  }

  function handleDeleteLocationTypeDetails() {
    props.onDelete()
  }

  function handleCancelLocationTypeDetailsEdit() {
    props.onCancel()
  }

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Edit_Location_Type")} </Modal.Title>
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
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate("Created_by")}</Form.Label>
                <Form.Control type="text" value={createdBy} disabled />
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <div className="model-footer-left">
          <Button
            className="btn-null"
            variant=""
            onClick={handleCancelLocationTypeDetailsEdit}
          >
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          <Button
            className="btn-outline"
            variant=""
            onClick={handleDeleteLocationTypeDetails}
          >
            {translate("Delete")}
          </Button>
          <Button
            className="btn-fill"
            variant=""
            onClick={handleSaveLocationTypeDetails}
          >
            {translate("Save")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default EditLocationTypeModal;