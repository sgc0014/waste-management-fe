import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import moment from 'moment';
import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';

import { toast } from 'react-toastify';

import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';

import { CheckIsItAccessible, containsForbiddenSymbols } from '../../Helper';
import { validateLocationTypeDetails } from '../../helpers/Validation';

import { updateSingleLocationTypeDetails } from './../../Redux/Action/locationAction';
import {
  getAllCustomerNamesList,
  getAllCustomers
} from './../../Redux/Action/userAction';
import { EDIT_LOCATION_TYPE_REQUEST } from '../../Redux/Action/types';
import { useTranslation } from 'react-i18next';

function EditLocationTypeModal(props) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { locationTypeDetails } = props;

  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { successUpdateLocationType } = useSelector(
    (state) => state.locationReducer
  );

  const [customersOptions, setCustomersOptions] = useState([]);

  const [locationTypeName, setLocationTypeName] = useState('');
  const [locationDescription, setLocationDescription] = useState('');
  const [locationTypeAttribute, setLocationTypeAttribute] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [createdBy, setCreatedBy] = useState('');

  useEffect(() => {
    CheckIsItAccessible('assignCustomer', 'customer') &&
      dispatch(getAllCustomerNamesList());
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
    setLocationTypeAttribute(locationTypeDetails?.attribute || '');
    setCustomerGroups(locationTypeDetails?.customer);
    setCreatedBy(
      `${locationTypeDetails?.created_by?.username} ${moment(
        locationTypeDetails?.createdAt
      ).format('DD-MM-YYYY')}`
    );
  }, [locationTypeDetails]);

  useEffect(() => {
    if (successUpdateLocationType) {
      toast.success('Location_Type_Updated_Successfully.');
      dispatch({ type: EDIT_LOCATION_TYPE_REQUEST, payload: false });
      props.onSave();
    }
  }, [successUpdateLocationType]);

  function generateLocationTypeDetailsJson(locationTypeDetailsProps = {}) {
    const { locationTypeName, locationDescription, customerIds } =
      locationTypeDetailsProps;

    return {
      name: locationTypeName,
      description: locationDescription,
      customer: customerIds
    };
  }

  function handleSaveLocationTypeDetails() {
    const isValidLocationTypeDetails = validateLocationTypeDetails({
      locationTypeName,
      locationTypeAttribute,
      customerGroups
    });

    const customerIds = customerGroups?.map(
      (customerGroup) => customerGroup?.id
    );
    const locationTypeDetailsJson = generateLocationTypeDetailsJson({
      locationTypeName,
      locationTypeAttribute,
      locationDescription,
      customerIds
    });

    if (isValidLocationTypeDetails) {
      dispatch(
        updateSingleLocationTypeDetails(
          locationTypeDetails?.id,
          locationTypeDetailsJson
        )
      );
    }
  }

  function handleDeleteLocationTypeDetails() {
    props.onDelete();
  }

  function handleCancelLocationTypeDetailsEdit() {
    props.onCancel();
  }

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate('Edit_Location_Type')} </Modal.Title>
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
      >
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate('Location_Type_Name')}{' '}
                  <span className="require-star">*</span>{' '}
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder={translate("Name_Here")}
                  value={locationTypeName}
                  onChange={(e) => {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                    }
                    setLocationTypeName(e.target.value)}}
                />
              </Form.Group>
            </Col>

            <Col lg={12}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate('Description')} </Form.Label>
                <FloatingLabel controlId="floatingTextarea2">
                  <Form.Control
                    as="textarea"
                    placeholder="Short_Description_Here_(50_words)"
                    style={{ height: '150px' }}
                    value={locationDescription}
                    onChange={(e) => setLocationDescription(e.target.value)}
                  />
                </FloatingLabel>
              </Form.Group>
              {CheckIsItAccessible('assignCustomer', 'customer') && (
                <Col lg={12} className="my-3">
                  <Form.Label>
                    {translate('Assign_Customer(s)')}
                    <span className="require-star">*</span>
                  </Form.Label>
                  <CustomMultiSelect
                    options={allCustomerNamesList}
                    displayValue="customer_name"
                    selectedValues={customerGroups}
                    onSelect={(data) => setCustomerGroups(data)}
                    onRemove={(data) => setCustomerGroups(data)}
                  />
                </Col>
              )}
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate('Created_by')}</Form.Label>
                <Form.Control type="text" value={createdBy} disabled />
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer
        dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
      >
        <div className="model-footer-left">
          <Button
            className="btn-null"
            variant=""
            onClick={handleCancelLocationTypeDetailsEdit}
          >
            {translate('Cancel')}
          </Button>
        </div>
        <div className="model-footer-right">
          <Button
            className="btn-outline"
            variant=""
            onClick={handleDeleteLocationTypeDetails}
          >
            {translate('Delete')}
          </Button>
          <Button
            className="btn-fill"
            variant=""
            onClick={()=>{ 
              if (containsForbiddenSymbols(locationTypeName)) {
                toast.error(
                  translate(
                    "Forbidden symbol detected in name. Please remove it"
                  )
                );
                return;
              }
              handleSaveLocationTypeDetails()}}
          >
            {translate('Save')}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default EditLocationTypeModal;
