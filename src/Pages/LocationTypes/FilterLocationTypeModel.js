import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import { Form } from 'react-bootstrap';
import CustomMultiSelect from './../../Components/CustomMultiSelect/CustomMultiSelect';
import { getAllCustomers } from '../../Redux/Action/userAction';
import { getAllCreatedByLocationTypes } from '../../Redux/Action/locationAction';
import { CheckIsItAccessible } from './../../Helper';
import { getLanguageBasedAlignmentTable } from '../../helpers/common';
import { useTranslation } from 'react-i18next';

export default function FilterLocationTypeModel(props) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { allCustomer } = useSelector((state) => state.userReducer);
  const { createdByLocationTypeList } = useSelector((state) => state.locationReducer);

  const [customersOptions, setCustomersOptions] = useState([]);

  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
    dispatch(getAllCreatedByLocationTypes());
  }, [])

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

  return (
    <div className="filter-model filter-model-detail" show={props.visibility}>
      <div className="filter-header" style={getLanguageBasedAlignmentTable()}>
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div className="filter-body">
        <Row>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Customer(s)")}</Form.Label>
              <CustomMultiSelect
                options={customersOptions}
                displayValue="name"
                selectedValues={props.selectedCustomers}
                onSelect={(data) => props.onCustomerSelect(data)}
                onRemove={(data) => props.onCustomerSelect(data)}
              />
            </Col>
          )}

          <Col lg={12} style={getLanguageBasedAlignmentTable()}>
            <Form.Label>{translate("Created_By")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              value={props.selectedCreatedBy}
              onChange={(e) => props.onCreatedBySelect(e.target.value)}
            >
              <option value="">{translate("Select_Created_By")}</option>
              {createdByLocationTypeList?.map((data, key) => (
                <option key={key} value={data?.id}>
                  {data?.created_by}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col lg={12} style={getLanguageBasedAlignmentTable()}>
            <Form.Label>{translate("Attribute")}</Form.Label>
            <Form.Select
              value={props.selectedAttribute}
              onChange={(e) => props.onAttributeSelect(e.target.value)}
            >
              <option value="">{translate("Select_Attribute")}</option>
              <option value="STARTING POINT">
                {translate("Starting_Point")}
              </option>
              <option value="ENDING POINT">{translate("Ending_Point")}</option>
              <option value="DUMPING STATION">
                {translate("Dumping_Station")}
              </option>
            </Form.Select>
          </Col>
        </Row>
      </div>
      <div className="filter-footer modal-footer">
        <div className="model-footer-left" style={localStorage.getItem('language') === 'he' ? { gap: '10px' } : { width: '100%', justifyContent: 'end', gap: '10px' }}>
          <button
            type="button"
            className="btn-null btn"
            onClick={props.onCancel}
          >
            {translate("Cancel")}
          </button>
          <button
            type="button"
            className="btn-fill btn"
            onClick={props.onApply}
          >
            {translate("Apply")}
          </button>
        </div>
      </div>
    </div>
  );
}