import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import { Form } from 'react-bootstrap';
import CustomMultiSelect from './../../Components/CustomMultiSelect/CustomMultiSelect';
import { getAllCustomers } from '../../Redux/Action/userAction';
import { getAllCreatedByLocationTypes } from '../../Redux/Action/locationAction';

export default function FilterLocationTypeModel(props) {
    const dispatch = useDispatch();

    const { allCustomer } = useSelector((state) => state.userReducer);
    const { createdByLocationTypeList } = useSelector((state) => state.locationReducer);

    const [customersOptions, setCustomersOptions] = useState([]);

    useEffect(() => {
        dispatch(getAllCustomers());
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
        <div
            className="filter-model filter-model-detail"
            show={props.visibility}
        >
            <div className="filter-header">
                <h3>Filter Options</h3>
            </div>
            <div className="filter-body">
                <Row>
                    <Col lg={12}>
                        <Form.Label>Customer(s)</Form.Label>
                        <CustomMultiSelect
                            options={customersOptions}
                            displayValue="name"
                            selectedValues={props.selectedCustomers}
                            onSelect={(data) => props.onCustomerSelect(data)}
                            onRemove={(data) => props.onCustomerSelect(data)}
                        />
                    </Col>

                    <Col lg={12}>
                        <Form.Label>Created By</Form.Label>
                        <Form.Select
                            aria-label="Default select example"
                            value={props.selectedCreatedBy}
                            onChange={(e) => props.onCreatedBySelect(e.target.value)}
                        >
                            <option value=""> Select Created By </option>
                            {createdByLocationTypeList?.map((data, key) => (
                                <option key={key} value={data?.id}>
                                    {data?.username}
                                </option>
                            ))}
                        </Form.Select>
                    </Col>



                    <Col lg={12}>
                        <Form.Label>Attribute</Form.Label>
                        <Form.Select
                            value={props.selectedAttributes}
                            onChange={(e) => props.onAttributeSelect(e.target.value)}
                        >
                            <option value="">Select Attribute</option>
                            <option value="STARTING POINT">Starting Point</option>
                            <option value="ENDING POINT">Ending Point</option>
                            <option value="DUMPING STATION">Dumping Station</option>
                        </Form.Select>
                    </Col>
                </Row>
            </div>
            <div className="filter-footer modal-footer">
                <div className="model-footer-left"></div>
                <div className="model-footer-right">
                    <button
                        type="button"
                        className="btn-null btn"
                        onClick={props.onCancel}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        className="btn-fill btn"
                        onClick={props.onApply}
                    >
                        Apply
                    </button>
                </div>
            </div>
        </div >
    );
}