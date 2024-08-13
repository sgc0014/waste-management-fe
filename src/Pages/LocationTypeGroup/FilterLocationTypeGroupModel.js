import { getAllCreatedByLocationGroup, getAllLocationWithLimitedData } from './../../Redux/Action/locationAction';
import { getAllCustomers } from './../../Redux/Action/userAction';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { useEffect } from 'react';
import { Row, Col, Form, Button } from 'react-bootstrap';
import CustomMultiSelect from './../../Components/CustomMultiSelect/CustomMultiSelect';
import { CheckIsItAccessible } from './../../Helper';
import { useTranslation } from 'react-i18next';

function FilterLocationTypeGroupModel(props) {
    const dispatch = useDispatch();
    const {t:translate} = useTranslation()

    const [locationList, setLocationList] = useState([]);
    const { Locations, createdByLocationGroupList } = useSelector(
      (state) => state.locationReducer
    );
    const [customerList, setCustomerList] = useState([]);
    const { allCustomer } = useSelector((state) => state.userReducer);

    useEffect(() => {
        Locations.length === 0 && dispatch(getAllLocationWithLimitedData());
        CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
        dispatch(getAllCreatedByLocationGroup());
    }, []);

    useEffect(() => {
      Locations.length > 0 && setLocationList(Locations);
    }, [Locations]);

    useEffect(() => {
        setCustomerList(allCustomer?.results?.map((data) => ({ id: data.id, name: data.customer_name })));
    }, [allCustomer]);

    return (
      <div
        className="filter-model filter-model-detail"
        show={props.visibility.toString()}
      >
        <div className="filter-header">
          <h3>{translate("Filter_Options")}</h3>
        </div>
        <div className="filter-body">
          <Row>
            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12}>
                <Form.Label>{translate("Customer(s)")}</Form.Label>
                <CustomMultiSelect
                  options={customerList}
                  displayValue="name"
                  selectedValues={props.selectedCustomers}
                  onSelect={(data) => props.onSelectCustomers(data)}
                  onRemove={(data) => props.onSelectCustomers(data)}
                />
              </Col>
            )}
            <Col lg={12}>
              <Form.Group className="location-label" controlId="">
                <Form.Label>{translate("Location")}</Form.Label>
                <CustomMultiSelect
                  options={locationList}
                  displayValue="name"
                  selectedValues={props.selectedLocations}
                  onSelect={(data) => props.onSelectLocations(data)}
                  onRemove={(data) => props.onSelectLocations(data)}
                />
              </Form.Group>
            </Col>
            <Col lg={12}>
              <Form.Label>{translate("Created_By")}</Form.Label>
              <Form.Select
                aria-label="Default select example"
                defaultValue={props.selectedCreatedBy}
                onChange={(e) => props.onSelectCreatedBy(e.target.value)}
              >
                <option value="">{translate("Select_Created_By")}</option>
                {createdByLocationGroupList?.map((data, key) => (
                  <option key={key} value={data?.id}>
                    {data?.username}
                  </option>
                ))}
              </Form.Select>
            </Col>
          </Row>
        </div>
        <div className="filter-footer modal-footer">
          <div className="model-footer-left"></div>
          <div className="model-footer-right d-flex">
            <Button className="btn-null" variant="" onClick={props.onCancel}>
              {translate("Cancel")}
            </Button>
            <Button className="btn-fill" variant="" onClick={props.onApply}>
              {translate("Apply")}
            </Button>
          </div>
        </div>
      </div>
    );
}

export default FilterLocationTypeGroupModel;