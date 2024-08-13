import { Button, Row, Col, Form } from "react-bootstrap";
import { HiFilter } from "react-icons/hi";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "./../../Components/CustomMultiSelect/CustomMultiSelect";
import { getLanguageBasedAlignmentTable } from "../../helpers/common";
import { useTranslation } from "react-i18next";

function FilterZoneTypeModal(props) {
  const {t:translate} = useTranslation()

  return (
    <div className="filter-box">
      <Button
        variant=""
        className="btn btn-filter"
        onClick={() => props.setFilterModal(!props.FilterModal)}
      >
        <HiFilter /> {translate("Filter")}
      </Button>
      {props.FilterModal ? (
        <div
          className="filter-model filter-model-detail"
          show={props.FilterModal}
        >
          <div className="filter-header" style={localStorage.getItem('language') === 'he' ? { textAlign: 'right' } : { textAlign: 'left' }}>
            <h3>{translate("Filter_Options")}</h3>
          </div>
          <div className="filter-body">
            <Row>
              {CheckIsItAccessible("assignCustomer", "customer") && (
                <Col lg={12} style={getLanguageBasedAlignmentTable()}>
                  <Form.Label>{translate("Customer(s)")}</Form.Label>
                  <CustomMultiSelect
                    options={props.CustomersOptions}
                    displayValue="customer_name"
                    selectedValues={props.CustomersFilter}
                    onSelect={(data) => props.setCustomersFilter(data)}
                    onRemove={(data) => props.setCustomersFilter(data)}
                  />
                </Col>
              )}
              <Col lg={12} style={getLanguageBasedAlignmentTable()}>
                <Form.Label>{translate("Created_By")}</Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  defaultValue={props.CreatedByFilter}
                  onChange={(e) => props.setCreatedByFilter(e.target.value)}
                >
                  <option value="">{translate("Select_Created_By")}</option>
                  {props.createdByOfZoneTypeList?.map((data) => (
                    <option value={data?.id}>{data?.created_by}</option>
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
                onClick={() => props.setFilterModal(false)}
              >
                {translate("Cancel")}
              </button>
              <button
                type="button"
                className="btn-fill btn"
                onClick={() => props.applyFilter()}
              >
                {translate("Apply")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default FilterZoneTypeModal;
