import { Col, Form, Row } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCities } from "../../Redux/Action/cityAction";
import { translate } from "../../helpers/common";
import { getAllContainers } from "../../API/Container/Container";
import { GET_ALL_CONTAINER_SUCCESS } from "../../Redux/Action/types";
import { toast } from "react-toastify";

export const FilterContainerDialog = ({
  onHide,
}) => {
  const dispatch = useDispatch();
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const { allContainerType, allContainerUser } = useSelector(
    (state) => state.containerReducer
  );
  const [selectedCustomer,setSelectedCustomer]=useState([]);
  const [selectedContainerType, setSelectedContainerType] = useState("");
  const [createdBy, setCreatedBy]= useState("");
  
  const handleApply = () => {
    const customerIds = selectedCustomer.map(
      (selectedWasteFractionsDetails) => selectedWasteFractionsDetails.id
    );
    getAllContainers(
      1,
      10,
      customerIds.join(","),
      selectedContainerType,
      createdBy
    )
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };
  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header">
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div className="filter-body">
        <Row>
          <Col lg={12} className="">
            <Form.Label>{translate("Container_Type")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={selectedContainerType}
              onChange={(e) => setSelectedContainerType(e.target.value)}
            >
              <option value="">{translate("Select_Container_Type")}</option>
              {allContainerType?.results?.map((data) => (
                <option value={data?.id}>{data?.name}</option>
              ))}
            </Form.Select>
          </Col>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <Col lg={12}>
              <Form.Label>{translate("Customer(s)")}</Form.Label>
              <CustomMultiSelect
                options={AllCustomer?.results}
                displayValue="customer_name"
                selectedValues={selectedCustomer}
                onSelect={(data) => setSelectedCustomer(data)}
                onRemove={(data) => setSelectedCustomer(data)}
              />
            </Col>
          )}
          <Col lg={12} className="">
            <Form.Label>{translate("Created_By")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={createdBy}
              onChange={(e) => setCreatedBy(e.target.value)}
            >
              <option value="">{translate("Select_Created_By")}</option>
              {allContainerUser?.map((data) => (
                <option value={data?.id}>{data?.email}</option>
              ))}
            </Form.Select>
          </Col>
        </Row>
      </div>
      <div className="filter-footer modal-footer">
        <div className="model-footer-left"></div>
        <div className="model-footer-right">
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
