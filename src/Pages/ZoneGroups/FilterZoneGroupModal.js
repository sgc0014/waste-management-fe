import { Col, Form, Row } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from "../../Helper";

export const FilterZoneGroupModal = ({
  CustomersOptions,
  CustomersFilter,
  setCustomersFilter,
  allZone,
  ZonesFilter,
  setZonesFilter,
  CreatedByFilter,
  setCreatedByFilter,
  createdByOfZoneGroupList,
  setFilterModal,
  applyFilter,
}) => {
  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header">
        <h3>Filter Options</h3>
      </div>
      <div className="filter-body">
        <Row>
          {CheckIsItAccessible("assignCustomer","customer") && <Col lg={12}>
            <Form.Label>Customer(s)</Form.Label>
            <CustomMultiSelect
              options={CustomersOptions}
              displayValue="name"
              selectedValues={CustomersFilter}
              onSelect={(data) => setCustomersFilter(data)}
              onRemove={(data) => setCustomersFilter(data)}
            />
          </Col>}
          <Col lg={12}>
            <Form.Group className=" " controlId="">
              <Form.Label>Zone(s)</Form.Label>
              <CustomMultiSelect
                options={allZone?.results}
                displayValue="name"
                selectedValues={ZonesFilter}
                onSelect={(data) => setZonesFilter(data)}
                onRemove={(data) => setZonesFilter(data)}
              />
            </Form.Group>
          </Col>
          <Col lg={12}>
            <Form.Label>Created By</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={CreatedByFilter}
              onChange={(e) => setCreatedByFilter(e.target.value)}
            >
              <option value="">Select Created By</option>
              {createdByOfZoneGroupList?.map((data) => (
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
            onClick={() => setFilterModal(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-fill btn"
            onClick={() => applyFilter()}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};
