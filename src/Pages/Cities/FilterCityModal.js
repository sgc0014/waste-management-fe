import { Col, Form, Row } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCities } from "../../Redux/Action/cityAction";

export const FilterCityModal = ({ onHide, PageSize, setPaginationMode }) => {
  const dispatch = useDispatch();
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [queryString, setQueryString] = useState("");
  const { allCustomer } = useSelector((state) => state.userReducer);
  const { createdByOfCityList } = useSelector((state) => state.cityReducer);
  useEffect(() => {
    let temp = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  const applyFilter = () => {
    setPaginationMode("filter");
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += "&created_by=" + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += "&customer=" + tempCustomers.join(",");
    }
    setQueryString(queryString);
    dispatch(getAllCities(1, PageSize, queryString));
    onHide();
  };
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
                displayValue="name"
                selectedValues={CustomersFilter}
                onSelect={(data) => setCustomersFilter(data)}
                onRemove={(data) => setCustomersFilter(data)}
              />
            </Col>
          )}
          <Col lg={12} className="">
            <Form.Label>Created By</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={CreatedByFilter}
              onChange={(e) => setCreatedByFilter(e.target.value)}
            >
              <option value="">Select Created By</option>
              {createdByOfCityList?.map((data) => (
                <option value={data?.id}>{data?.created_by}</option>
              ))}
            </Form.Select>
          </Col>
        </Row>
      </div>
      <div className="filter-footer modal-footer">
        <div className="model-footer-left"></div>
        <div className="model-footer-right">
          <button type="button" class="btn-null btn" onClick={onHide}>
            {" "}
            Cancel{" "}
          </button>
          <button type="button" class="btn-fill btn" onClick={applyFilter}>
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};
