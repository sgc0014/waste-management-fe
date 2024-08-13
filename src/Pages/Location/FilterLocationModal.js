import { Col, Form, Row } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from './../../Helper';
import { getLanguageBasedAlignmentTable,  } from "../../helpers/common";
import { useTranslation } from "react-i18next";

export default function FilterLocationModel(props) {
  const {t:translate} = useTranslation()

  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header" style={getLanguageBasedAlignmentTable()}>
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div className="filter-body">
        <Row>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Customer(s)")}</Form.Label>
              <CustomMultiSelect
                options={props?.allCustomerNamesList}
                displayValue={"customer_name"}
                selectedValues={props?.CustomersFilter}
                onSelect={(data) => props?.setCustomersFilter(data)}
                onRemove={(data) => props?.setCustomersFilter(data)}
              />
            </Col>
          )}
          <Col lg={12} style={getLanguageBasedAlignmentTable()}>
            <Form.Label>{translate("Location_Type")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={props?.LocationTypeFilter}
              onChange={(e) => props?.setLocationTypeFilter(e.target.value)}
            >
              <option value="">{translate("Select_Type")}</option>
              {props?.allLocationType?.results?.map((data, index) => {
                return (
                  <option key={index} value={data.id}>
                    {data.name}
                  </option>
                );
              })}
            </Form.Select>
          </Col>
          <Col lg={12} style={getLanguageBasedAlignmentTable()}>
            <Form.Label>{translate("Created_By")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={props?.CreatedByFilter}
              onChange={(e) => props?.setCreatedByFilter(e.target.value)}
            >
              <option value="">{translate("Select_Created_By")}</option>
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
        <div className="model-footer-left" style={localStorage.getItem('language') === 'he' ? { gap: '10px' } : { width: '100%', justifyContent: 'end', gap: '10px' }}>
          <button
            type="button"
            className="btn-null btn"
            onClick={() => props?.resetFilter()}
          >
            {translate("Cancel")}
          </button>
          <button
            type="button"
            className="btn-fill btn"
            onClick={() => props?.applyFilter()}
          >
            {translate("Apply")}
          </button>
        </div>
      </div>
    </div>
  );
}
