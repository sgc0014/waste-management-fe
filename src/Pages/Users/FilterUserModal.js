import { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from "../../Helper";
import { getAllCustomerNamesList, getAllCustomerUsers } from "../../Redux/Action/userAction";

export const FilterUserModal = ({ onHide, PageSize, CreatedByFilter, RoleByFilter, setCreatedByFilter, setRoleByFilter, CustomersFilter ,setCustomersFilter }) => {

  const { getAllCreatedByUser, allRoles,allCustomerNamesList } = useSelector(
    (state) => state.userReducer
  );
  const dispatch = useDispatch();
  const [queryString, setQueryString] = useState("");
  useEffect(()=> {
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomerNamesList());
  },[])
  const applyFilter = () => {
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += "&created_by=" + CreatedByFilter;
    }
    if (RoleByFilter !== "") {
      queryString += "&role=" + RoleByFilter;
    }
    let customerIds = '';
    if(CustomersFilter?.length){
      CustomersFilter?.forEach((item,index) => {
        const temp = customerIds + item?.id
        customerIds = temp + ((CustomersFilter.length - 1 !== index) ? ',' : '' );
      })
    }
    if (customerIds !== "") {
      queryString += "&customer=" + customerIds;
    }
    setQueryString(queryString);
    dispatch(getAllCustomerUsers(1, PageSize, queryString));
    onHide();
  };
  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header">
        <h3>Filter Options</h3>
      </div>
      <div className="filter-body">
        <Row>
        {
            CheckIsItAccessible("assignCustomer", "customer") &&
            <Col lg={12}>
              <Form.Label>Customer(s)</Form.Label>
              <CustomMultiSelect
                options={allCustomerNamesList}
                displayValue="customer_name"
                selectedValues={CustomersFilter}
                onSelect={(data) => setCustomersFilter(data)}
                onRemove={(data) => setCustomersFilter(data)}
              />
            </Col>
          }
          <Col lg={12} className="">
            <Form.Label>Created By</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={CreatedByFilter}
              onChange={(e) => setCreatedByFilter(e.target.value)}
            >
              <option value="">Select Created By</option>
              {getAllCreatedByUser?.map((data) => (
                <option value={data?.id}>{data?.username}</option>
              ))}
            </Form.Select>
          </Col>
          <Col lg={12}>
            <Form.Group className=" " controlId="">
              <Form.Label>
                Role
                <span className="require-star">*</span>{" "}
              </Form.Label>
              <Form.Select
                aria-label="Default select example"
                defaultValue={RoleByFilter}
                onChange={(e) => setRoleByFilter(e.target.value)}
              >
                <option value="">Select Role </option>
                {allRoles?.results?.map((data) => (
                  <option value={data?.id}>{data?.name}</option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      </div>
      <div className="filter-footer modal-footer">
        <div className="model-footer-left"></div>
        <div className="model-footer-right">
          <button type="button" className="btn-null btn" onClick={onHide}>
            Cancel
          </button>
          <button type="button" className="btn-fill btn" onClick={applyFilter}>
            Save Place
          </button>
        </div>
      </div>
    </div>
  );
};