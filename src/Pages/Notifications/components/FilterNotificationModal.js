import { Col, Form, Row } from "react-bootstrap";

export const FilterNotificationModal = ({onHide}) => {
  const applyFilter = () => {
    onHide();
  };
  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header">
        <h3>Filter Options</h3>
      </div>
      <div className="filter-body">
 
        <Row>
          <Col lg={12} className="">
            <Form.Label>Created By</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={"Select"}
            >
              <option value="">Select Created By</option>
              <option value="">Select Created By</option>
              <option value="">Select Created By</option>
              <option value="">Select Created By</option>
              <option value="">Select Created By</option>
            </Form.Select>
          </Col>

          <Col lg={12} className="">
            <Form.Label>Customer</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={"Select "}
            >
              <option value="">Select </option>
              <option value="">Select </option>
              <option value="">Select </option>
              <option value="">Select </option>
              <option value="">Select </option>
            </Form.Select>
          </Col>

          <Col lg={12} className="">
            <Form.Label>City, Zone, Location</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={"Select Customer"}
            >
              <option value="">Select Customer</option>
              <option value="">Select Customer</option>
              <option value="">Select Customer</option>
              <option value="">Select Customer</option>
              <option value="">Select Customer</option>
            </Form.Select>
          </Col>

          <Col lg={12} className="">
            <Form.Label>Severity</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={"Select Customer"}
            >
              <option value="">Select Severity</option>
              <option value="">Select Severity</option>
              <option value="">Select Severity</option>
              <option value="">Select Severity</option>
              <option value="">Select Severity</option>
              <option value="">Select Severity</option>
            </Form.Select>
          </Col>

          <Col lg={12} className="d-flex align-items-center">
            <Form.Label className="me-2">Choose Period</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={"Select Period"}
              className="me-2"
            >
              <option value="">Select Period</option>
              <option value="">Select Period</option>
              <option value="">Select Period</option>
              <option value="">Select Period</option>
            </Form.Select>
          </Col>
        </Row>
      </div>
      <div className="filter-footer modal-footer">
        <div className="model-footer-left"></div>
        <div className="model-footer-right">
          <button type="button" className="btn-null btn">
            Reset
          </button>
          <button type="button" className="btn-fill btn" onClick={applyFilter}>
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};
