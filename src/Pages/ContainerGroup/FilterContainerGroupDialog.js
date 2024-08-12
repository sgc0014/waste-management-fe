import { Col, Form, Row } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useSelector } from "react-redux";
import { getLanguageBasedAlignmentTable } from "../../helpers/common";
import { useTranslation } from "react-i18next";

export const FilterContainerGroupDialog = ({
  onHide,
  selectedCustomer,
  setSelectedCustomer,
  selectedContainer,
  setSelectedContainer,
  createdBy,
  setCreatedBy,
  handleApply,
}) => {
  const {t:translate} = useTranslation()

  const { AllCustomer } = useSelector((state) => state.userReducer);
  const { allContainersLimited, allContainerGroupUser } = useSelector(
    (state) => state.containerReducer
  );

  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header" style={getLanguageBasedAlignmentTable()}>
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div className="filter-body">
        <Row>
          <Col lg={12} style={getLanguageBasedAlignmentTable()} className="">
            <Form.Label>{translate("Container")}</Form.Label>
            <CustomMultiSelect
              options={allContainersLimited?.results}
              displayValue="container_id"
              selectedValues={selectedContainer}
              onSelect={(data) => setSelectedContainer(data)}
              onRemove={(data) => setSelectedContainer(data)}
              onIt={true}

            />
          </Col>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Customer(s)")}</Form.Label>
              <CustomMultiSelect
                options={AllCustomer?.results}
                displayValue="customer_name"
                selectedValues={selectedCustomer}
                onSelect={(data) => setSelectedCustomer(data)}
                onRemove={(data) => setSelectedCustomer(data)}
                onIt={true}

              />
            </Col>
          )}
          <Col lg={12} style={getLanguageBasedAlignmentTable()} className="">
            <Form.Label>{translate("Created_By")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={createdBy}
              onChange={(e) => setCreatedBy(e.target.value)}
            >
              <option value="">{translate("Select_Created_By")}</option>
              {allContainerGroupUser?.map((data) => (
                <option value={data?.id}>{data?.email}</option>
              ))}
            </Form.Select>
          </Col>
        </Row>
      </div>
      <div className="filter-footer modal-footer">
        <div className="model-footer-left" style={localStorage.getItem('language') === 'he' ? { gap: '10px' } : { width: '100%', justifyContent: 'end', gap: '10px' }}>
          <button type="button" className="btn-null btn" onClick={onHide}>
            {" "}
            {translate("Cancel")}{" "}
          </button>
          <button type="button" className="btn-fill btn" onClick={handleApply}>
            {translate("Apply")}
          </button>
        </div>
      </div>
    </div>
  );
};
