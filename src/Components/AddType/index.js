import React, { useState, useMemo, useEffect } from 'react';
import { Col, Row, Form, Button, Nav, Modal } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import {
  saveLocationType,
  getLocationTypesList,
  setInitialVal,
} from '../../Redux/Action/locationAction.js';
import { CheckIsItAccessible } from "../../Helper.js";
import addLocation from "../../assets/images/add_location.svg";
import { getAllCustomers } from "../../Redux/Action/userAction";
import CustomMultiSelect from '../CustomMultiSelect/CustomMultiSelect.js';
import { useTranslation } from 'react-i18next';

const AddType = (props) => {
  const { show, handleClose, handleAddLocation } = props;
  const { allCustomer } = useSelector((state) => state.userReducer);
  const { successAddLocationType } = useSelector(
    (state) => state.locationReducer
  );
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const [nameLocationType, setnameLocationType] = useState('');
  const [locationTypeAttribute, setlocationTypeAttribute] = useState('');
  const [descriptionLocationType, setdescriptionLoationType] = useState('');
  const [buttonType, setbuttonType] = useState('');
  const [errors, setErrors] = useState({});
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [CustomerGroups, setCustomerGroups] = useState([]);

  // ======================Start Add Location Type Handle==================================

  const createLocationTypes = (type) => {
    setbuttonType(type);
    let requiredCheck = false;
    if (nameLocationType === '') {
      toast.error('Please Enter Name.');
      requiredCheck = true;
    }
    if (locationTypeAttribute === '') {
      toast.error('Please Enter Attribute.');
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }

    let tempCustomers = [];
    CustomerGroups && CustomerGroups?.map((data) => tempCustomers.push(data.id));

    const locationtypeData = {
      name: nameLocationType,
      attribute: locationTypeAttribute,
      description: descriptionLocationType,
      customers: tempCustomers
    };
    dispatch(saveLocationType(locationtypeData));
  };

  useEffect(() => {
    if (successAddLocationType?.status === 201) {
      toast.success('Location Type Added Successfully.');
      if (buttonType === 'save&add') {
        setnameLocationType('');
        setlocationTypeAttribute('');
        setdescriptionLoationType('');
        props.onSaveAndAdd();
      } else {
        handleClose();
        dispatch(getLocationTypesList());
        props.onSave();
        // handleAddLocation();
      }
      dispatch(setInitialVal());
    } else if (
      successAddLocationType?.status === 400 ||
      successAddLocationType?.status === 500) {
      toast.error(successAddLocationType?.data?.detail || 'Something went wrong');
      dispatch(setInitialVal());
    }
  }, [successAddLocationType]);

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
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Col lg={12}>
        <Modal className="new-wastemgmt-model" show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Add First LocationType</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Location Type Name <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder={translate("Name_Here")}
                      onChange={(e) => setnameLocationType(e.target.value)}
                      value={nameLocationType}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className=" " controlId="">
                    <Form.Label>
                      Location Type Attribute{' '}
                      <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      onChange={(e) => setlocationTypeAttribute(e.target.value)}
                      value={locationTypeAttribute}
                    >
                      <option>Select Attribute </option>
                      <option value="STARTING POINT">
                        Starting Point
                      </option>
                      <option value="ENDING POINT">Ending Point</option>
                      <option value="DUMPING STATION">
                        Dumping Station
                      </option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Description {' '}
                    </Form.Label>
                    <FloatingLabel controlId="floatingTextarea2">
                      <Form.Control
                        as="textarea"
                        placeholder="Short_Description_Here_(50_words)"
                        style={{ height: '150px' }}
                        onChange={(e) =>
                          setdescriptionLoationType(e.target.value)
                        }
                        value={descriptionLocationType}
                      />
                    </FloatingLabel>
                  </Form.Group>
                </Col>
                {CheckIsItAccessible("assignCustomer", "location_type") && (
                  <Col lg={12} className="my-3">
                    <Form.Label>Assign Customer(s)</Form.Label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={CustomerGroups}
                      onSelect={(data) => setCustomerGroups(data)}
                      onRemove={(data) => setCustomerGroups(data)}
                    />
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
                className="btn-outline"
                variant=""
                onClick={() => createLocationTypes('save&add')}
              >
                Save & Add Another
              </Button>
              <Button
                className="btn-fill"
                variant=""
                onClick={() => createLocationTypes('save')}
              >
                {/* Same as */}
                Save
              </Button>
            </div>
          </Modal.Footer>
        </Modal>
      </Col>
    </>
  );
};

export default AddType;
