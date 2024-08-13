import { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from "../../Helper";
import {
  getAllCustomerNamesList,
  getAllCustomerUsers,
} from "../../Redux/Action/userAction";
import { useTranslation } from "react-i18next";

export const FilterUserModal = ({
  onHide,
  PageSize,
  CreatedByFilter,
  RoleByFilter,
  setCreatedByFilter,
  setRoleByFilter,
  CustomersFilter,
  setCustomersFilter,
  queryString,
  setQueryString,
}) => {
  const {t:translate} = useTranslation()

  const { getAllCreatedByUser, allRoles, allCustomerNamesList } = useSelector(
    (state) => state.userReducer
  );
  const dispatch = useDispatch();

  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") &&
      dispatch(getAllCustomerNamesList());
  }, []);
  const applyFilter = () => {
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += "&created_by=" + CreatedByFilter;
    }
    if (RoleByFilter !== "") {
      queryString += "&role=" + RoleByFilter;
    }
    let customerIds = "";
    if (CustomersFilter?.length) {
      CustomersFilter?.forEach((item, index) => {
        const temp = customerIds + item?.id;
        customerIds = temp + (CustomersFilter.length - 1 !== index ? "," : "");
      });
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
        <h3>{translate("Filter Options")}</h3>
      </div>
      <div className="filter-body">
        <Row>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <Col lg={12}>
              <Form.Label>{translate("Customers")}</Form.Label>
              <CustomMultiSelect
                options={allCustomerNamesList}
                displayValue="customer_name"
                selectedValues={CustomersFilter}
                onSelect={(data) => setCustomersFilter(data)}
                onRemove={(data) => setCustomersFilter(data)}
              />
            </Col>
          )}
          <Col lg={12} className="">
            <Form.Label>{translate("Created By")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={CreatedByFilter}
              onChange={(e) => setCreatedByFilter(e.target.value)}
            >
              <option value="">{translate("Select Created By")}</option>
              {getAllCreatedByUser?.map((data) => (
                <option value={data?.id}>{data?.username}</option>
              ))}
            </Form.Select>
          </Col>
          <Col lg={12}>
            <Form.Group className=" " controlId="">
              <Form.Label>
                {translate("Role")}
                <span className="require-star">*</span>{" "}
              </Form.Label>
              <Form.Select
                aria-label="Default select example"
                defaultValue={RoleByFilter}
                onChange={(e) => setRoleByFilter(e.target.value)}
              >
                <option value="">{translate("Select Role")} </option>
                {allRoles?.results?.map((data) => (
                  <option value={data?.id}>{translate(data?.name)}</option>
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
            {translate("Cancel")}
          </button>
          <button type="button" className="btn-fill btn" onClick={applyFilter}>
            {translate("Set Filters")}
          </button>
        </div>
      </div>
    </div>
  );
};
