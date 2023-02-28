import { getAllCreatedByLocationGroup, getLocationDetail } from './../../Redux/Action/locationAction';
import { getAllCustomers } from './../../Redux/Action/userAction';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { useEffect } from 'react';
import { Row, Col, Form, Button } from 'react-bootstrap';
import CustomMultiSelect from './../../Components/CustomMultiSelect/CustomMultiSelect';
import { CheckIsItAccessible } from './../../Helper';

function FilterLocationTypeGroupModel(props) {
    const dispatch = useDispatch();

    const [locationList, setLocationList] = useState([]);
    const { allLocation, createdByLocationGroupList } = useSelector((state) => state.locationReducer);
    const [customerList, setCustomerList] = useState([]);
    const { allCustomer } = useSelector((state) => state.userReducer);

    useEffect(() => {
        dispatch(getLocationDetail());
        CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
        dispatch(getAllCreatedByLocationGroup());
    }, []);

    useEffect(() => {
        setLocationList(allLocation?.results?.map((data) => ({ id: data.id, name: data.name, address: data.address })));
    }, [allLocation]);

    useEffect(() => {
        setCustomerList(allCustomer?.results?.map((data) => ({ id: data.id, name: data.customer_name })));
    }, [allCustomer]);

    return (
        <div
            className="filter-model filter-model-detail"
            show={props.visibility.toString()}
        >
            <div className="filter-header">
                <h3>Filter Options</h3>
            </div>
            <div className="filter-body">
                <Row>
                    {
                        CheckIsItAccessible("assignCustomer", "customer") &&
                        <Col lg={12}>
                            <Form.Label>Customer(s)</Form.Label>
                            <CustomMultiSelect
                                options={customerList}
                                displayValue="name"
                                selectedValues={props.selectedCustomers}
                                onSelect={(data) => props.onSelectCustomers(data)}
                                onRemove={(data) => props.onSelectCustomers(data)}
                            />
                        </Col>
                    }
                    <Col lg={12}>
                        <Form.Group
                            className="location-label"
                            controlId=""
                        >
                            <Form.Label>Location</Form.Label>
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
                        <Form.Label>Created By</Form.Label>
                        <Form.Select
                            aria-label="Default select example"
                            defaultValue={props.selectedCreatedBy}
                            onChange={(e) => props.onSelectCreatedBy(e.target.value)}
                        >
                            <option value="">Select Created By</option>
                            {createdByLocationGroupList?.map(
                                (data, key) => (
                                    <option key={key} value={data?.id}>
                                        {data?.created_by}
                                    </option>
                                )
                            )}
                        </Form.Select>
                    </Col>
                </Row>
            </div>
            <div className="filter-footer modal-footer">
                <div className="model-footer-left"></div>
                <div className="model-footer-right d-flex">
                    <Button
                        className="btn-null"
                        variant=""
                        onClick={props.onCancel}
                    >
                        Cancel
                    </Button>
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={props.onApply}
                    >
                        Apply
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default FilterLocationTypeGroupModel;