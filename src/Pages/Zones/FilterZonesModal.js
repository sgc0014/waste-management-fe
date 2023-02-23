import { Col, Form, Row } from "react-bootstrap"
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect"
import { CheckIsItAccessible } from "../../Helper"

export const Filter = ({
  CustomersOptions,
  CustomersFilter,
  setCustomersFilter,
  allZoneType,
  ZoneTypeFilter,
  setZoneTypeFilter,
  CreatedByFilter,
  setCreatedByFilter,
  createdByOfZoneList,
  setZoneFilterModal,
  applyFilter,
}) => {
  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header">
        <h3>Filter Options</h3>
      </div>
      <div className="filter-body">
        <Row>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <Col lg={12}>
              <Form.Label>Customer(s)</Form.Label>
              <CustomMultiSelect
                options={CustomersOptions}
                displayValue="customer_name"
                selectedValues={CustomersFilter}
                onSelect={(data) => setCustomersFilter(data)}
                onRemove={(data) => setCustomersFilter(data)}
              />
            </Col>
          )}
          <Col lg={12}>
            <Form.Label>Zone Type(s)</Form.Label>
            <CustomMultiSelect
              options={allZoneType?.results}
              displayValue="name"
              selectedValues={ZoneTypeFilter}
              onSelect={(data) => setZoneTypeFilter(data)}
              onRemove={(data) => setZoneTypeFilter(data)}
            />
          </Col>
          <Col lg={12} className="">
            <Form.Label>Created By</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={CreatedByFilter}
              onChange={(e) => setCreatedByFilter(e.target.value)}
            >
              <option value="">Select Created By</option>
              {createdByOfZoneList?.map((data) => (
                <option value={data?.id}>{data?.created_by}</option>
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
            onClick={() => setZoneFilterModal(false)}
          >
            {" "}
            Cancel{" "}
          </button>
          <button type="button" className="btn-fill btn" onClick={applyFilter}>
            Apply
          </button>
        </div>
      </div>
    </div>
  ); 
};