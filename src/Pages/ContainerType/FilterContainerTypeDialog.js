import { Col, Form, Row } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useDispatch, useSelector } from "react-redux";
import { getLanguageBasedAlignmentTable } from "../../helpers/common";
import { useEffect } from "react";
import {
  getAllContainerTypeUser,
  getContainerManufacture,
  getContainerShape,
} from "../../API/Container/ContainerType";
import {
  ALL_CONTAINER_TYPE_USER,
  GET_CONTAINER_MANUFACTURE,
  GET_CONTAINER_SHAPE,
} from "../../Redux/Action/types";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const FilterContainerTypeDialog = ({
  onHide,
  selectedCustomer,
  setSelectedCustomer,
  createdBy,
  setCreatedBy,
  handleApply,
  position,
  setPosition,
  shape,
  setShape,
  manufacture,
  setManufacture,
}) => {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const {
    getAllContainerPosition,
    conatinerManufacture,
    containerShape,
    allContainerTypeUser,
  } = useSelector((state) => state.containerReducer);

  useEffect(() => {
    if (!containerShape?.length) {
      getContainerShape()
        .then((result) => {
          dispatch({
            type: GET_CONTAINER_SHAPE,
            payload: result?.data?.results,
          });
        })
        .catch((error) =>
          toast.error("Something went wrong. Please try again!!")
        );
    }
    if (!conatinerManufacture?.length) {
      getContainerManufacture()
        .then((result) => {
          dispatch({
            type: GET_CONTAINER_MANUFACTURE,
            payload: result?.data?.results,
          });
        })
        .catch((error) =>
          toast.error("Something went wrong. Please try again!!")
        );
    }
    getAllContainerTypeUser()
      .then((result) => {
        dispatch({
          type: ALL_CONTAINER_TYPE_USER,
          payload: result?.data?.results,
        });
      })
      .catch((error) =>
        toast.error("Something went wrong. Please try again!!")
      );
  }, []);
  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header" style={getLanguageBasedAlignmentTable()}>
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div
        className="filter-body"
        style={{ height: "345px", overflowY: "scroll" }}
      >
        <Row>
          <Col lg={12} style={getLanguageBasedAlignmentTable()} className="mb-3">
            <Form.Label>{translate("Container Position")} </Form.Label>
            <CustomMultiSelect
              options={getAllContainerPosition}
              displayValue={"title"}
              selectedValues={position}
              onSelect={(data) => setPosition(data)}
              onRemove={(data) => setPosition(data)}
              singleSelect
            />
          </Col>
          <Col lg={12} style={getLanguageBasedAlignmentTable()} className="mb-3">
            <Form.Label>{translate("Container Shape")}</Form.Label>
            <CustomMultiSelect
              options={containerShape}
              displayValue={"title"}
              selectedValues={shape}
              onSelect={(data) => setShape(data)}
              onRemove={(data) => setShape(data)}
              singleSelect
            />
          </Col>
          <Col lg={12} style={getLanguageBasedAlignmentTable()} className="my-3">
            <Form.Label>{translate("Manufacture")}</Form.Label>
            <CustomMultiSelect
              options={conatinerManufacture}
              displayValue={"title"}
              selectedValues={manufacture}
              onSelect={(data) => setManufacture(data)}
              onRemove={(data) => setManufacture(data)}
              singleSelect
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
              {allContainerTypeUser?.map((data) => (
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
