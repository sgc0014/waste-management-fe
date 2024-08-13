import { Col, Form, Row } from "react-bootstrap"
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect"
import { CheckIsItAccessible } from "../../Helper"
import { useTranslation } from "react-i18next";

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
  const {t:translate} = useTranslation()

  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header">
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div className="filter-body">
        <Row>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <Col lg={12}>
              <Form.Label>{translate("Customer(s)")}</Form.Label>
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
            <Form.Label>{translate("Zone_Type(s)")}</Form.Label>
            <CustomMultiSelect
              options={allZoneType?.results}
              displayValue="name"
              placeholder={translate("Select_Type")}
              selectedValues={ZoneTypeFilter}
              onSelect={(data) => setZoneTypeFilter(data)}
              onRemove={(data) => setZoneTypeFilter(data)}
            />
          </Col>
          <Col lg={12} className="">
            <Form.Label>{translate("Created_By")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={CreatedByFilter}
              onChange={(e) => setCreatedByFilter(e.target.value)}
            >
              <option value="">{translate("Select_Created_By")}</option>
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
            {translate("Cancel")}{" "}
          </button>
          <button type="button" className="btn-fill btn" onClick={applyFilter}>
            {translate("Apply")}
          </button>
        </div>
      </div>
    </div>
  ); 
};