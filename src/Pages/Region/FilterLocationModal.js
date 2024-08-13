import { Col, Form, Row } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from '../../Helper';
import { getLanguageBasedAlignmentTable } from "../../helpers/common";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

export default function FilterLocationModel(props) {

  const {t:translate} = useTranslation()

  const { Sites } = useSelector((state) => state.siteReducer);
  const { Locations } = useSelector((state) => state.locationReducer);
  const { Cities } = useSelector((state) => state.cityReducer);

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
                onIt={true}

              />
            </Col>
          )}
          <Col lg={12} style={getLanguageBasedAlignmentTable()}>

            <Form.Label>{translate("City(s)")}</Form.Label>
            <CustomMultiSelect
              options={Cities}
              displayValue="name"
              placeholder={translate("City")}
              selectedValues={props.selectedFilterCity}
              onSelect={(data) => props?.setSelectedFilterCity(data)}
              onRemove={(data) => props?.setSelectedFilterCity(data)}
              onIt={true}

            />
          </Col>
          <Col lg={12} style={getLanguageBasedAlignmentTable()}>

            <Form.Label>{translate("Site(s)")}</Form.Label>
            <CustomMultiSelect
              options={Sites}
              displayValue="name"
              placeholder={translate("Site")}
              selectedValues={props.selectedFilterSites}
              onSelect={(data) => props?.setSelectedFilterSites(data)}
              onRemove={(data) => props?.setSelectedFilterSites(data)}
              onIt={true}

            />
          </Col>

          <Col lg={12} style={getLanguageBasedAlignmentTable()}>

            <Form.Label>{translate("Location(s)")}</Form.Label>
            <CustomMultiSelect
              options={Locations}
              displayValue="name"
              placeholder={translate("Location")}
              selectedValues={props.selectedFilterLocation}
              onSelect={(data) => props?.setSelectedFilterLocation(data)}
              onRemove={(data) => props?.setSelectedFilterLocation(data)}
              onIt={true}

            />
          </Col>
          <Col lg={12} style={getLanguageBasedAlignmentTable()}>
            <Form.Label>{translate("Region_Type")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={props?.LocationTypeFilter}
              onChange={(e) => props?.setLocationTypeFilter(e.target.value)}
            >
              <option value="">{translate("Select_Type")}</option>
              {props?.allLocationType && props?.allLocationType?.results?.map((data, index) => {
                return (
                  <option key={index} value={data.id}>
                    {data.name}
                  </option>
                );
              })}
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
