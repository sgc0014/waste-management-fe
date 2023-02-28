import { Col, Form, Row } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from './../../Helper';

export default function FilterLocationModel(props) {
  return (
    <div className="filter-model filter-model-detail">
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
                options={props?.allCustomerNamesList}
                displayValue="customer_name"
                selectedValues={props?.CustomersFilter}
                onSelect={(data) => props?.setCustomersFilter(data)}
                onRemove={(data) => props?.setCustomersFilter(data)}
              />
            </Col>
          }
          <Col lg={12}>
            <Form.Label>Location Type</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={props?.LocationTypeFilter}
              onChange={(e) => props?.setLocationTypeFilter(e.target.value)}
            >
              <option value="">Select Type</option>
              {props?.allLocationType?.results?.map((data, index) => {
                return (
                  <option key={index} value={data.id}>
                    {data.name}
                  </option>
                );
              })}
            </Form.Select>
          </Col>
          <Col lg={12}>
            <Form.Label>Created By</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={props?.CreatedByFilter}
              onChange={(e) => props?.setCreatedByFilter(e.target.value)}
            >
              <option value="">Select Created By</option>
              {props?.createdByLocationList?.map((data, key) => (
                <option key={key} value={data?.id}>
                  {data?.created_by}
                </option>
              ))}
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
            onClick={() => props?.resetFilter()}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-fill btn"
            onClick={() => props?.applyFilter()}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
