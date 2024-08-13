import { Col, Form, Row } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from "../../Helper";
import { useTranslation } from "react-i18next";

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
  const {t:translate} = useTranslation()

  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header">
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div className="filter-body">
        <Row>
          {CheckIsItAccessible("assignCustomer","customer") && <Col lg={12}>
            <Form.Label>{translate("Customer(s)")}</Form.Label>
            <CustomMultiSelect
              options={CustomersOptions}
              displayValue="customer_name"
              selectedValues={CustomersFilter}
              onSelect={(data) => setCustomersFilter(data)}
              onRemove={(data) => setCustomersFilter(data)}
            />
          </Col>}
          <Col lg={12}>
            <Form.Group className=" " controlId="">
              <Form.Label>{translate("Zone(s)")}</Form.Label>
              <CustomMultiSelect
                options={allZone}
                displayValue="name"
                selectedValues={ZonesFilter}
                onSelect={(data) => setZonesFilter(data)}
                onRemove={(data) => setZonesFilter(data)}
              />
            </Form.Group>
          </Col>
          <Col lg={12}>
            <Form.Label>{translate("Created_By")}</Form.Label>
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
            {translate("Cancel")}
          </button>
          <button
            type="button"
            className="btn-fill btn"
            onClick={() => applyFilter()}
          >
            {translate("Apply")}
          </button>
        </div>
      </div>
    </div>
  );
};
