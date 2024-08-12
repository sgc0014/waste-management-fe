import React, { useState, useMemo, useEffect } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Dropdown,
} from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllCustomerTypes,
  AddCustomerType,
  setInitialVal,
  deleteSelectedCustomerTypes,
  deleteCustomerTypes,
  getSingleCustomerType,
  updateSingleCustomerType,
} from "../../Redux/Action/userAction.js";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper.js";
import { ToastContainer, toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const CustomerType = (props) => {
  const {t:translate} = useTranslation()

  const { show, handleClose, ActionId } = props;
  const dispatch = useDispatch();
  const {
    allCustomerType,
    successAddCustomerType,
    successDeleteSelectedCustomerType,
    successDeleteCustomerType,
    SingleCustomerType,
    successUpdatedCustomerType,
  } = useSelector((state) => state.userReducer);
  const [CustomerTypeName, setCustomerTypeName] = useState("");
  const [CustomerTypeDesc, setCustomerTypeDesc] = useState("");
  const [TypeCreatedBy, setTypeCreatedBy] = useState("");
  const [AddButtonType, setAddButtonType] = useState("");

  useEffect(() => {
    setCustomerTypeName("");
    setCustomerTypeDesc("");
    if (props.ActionType === "edit" || props.ActionType === "view") {
      setCustomerTypeName("");
      setCustomerTypeDesc("");
      dispatch(getSingleCustomerType(ActionId));
    }
  }, [props.show]);

  const handleAddSave = (type) => {
    setAddButtonType(type);
    let requiredCheck = false;
    if (CustomerTypeName === "") {
      toast.error("Please enter customer type name");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const customerData = {
      name: CustomerTypeName,
      description: CustomerTypeDesc,
    };
    dispatch(AddCustomerType(customerData));
  };

  useEffect(() => {
    if (SingleCustomerType?.id && props.ActionType != "add") {
      setCustomerTypeName(SingleCustomerType.name);
      setCustomerTypeDesc(
        SingleCustomerType.description != null
          ? SingleCustomerType.description
          : ""
      );
      setTypeCreatedBy(SingleCustomerType?.created_by?.username + ' ' + moment(SingleCustomerType.createdAt).format(
        "DD-MM-YYYY"
      ));
    }
  }, [SingleCustomerType]);

  useEffect(() => {
    if (successAddCustomerType.status === 201) {
      setCustomerTypeName("");
      setCustomerTypeDesc("");
      if (AddButtonType === "save") {
        handleClose();
      }
    }
    else if (successAddCustomerType.status === 409 || successAddCustomerType.status === 500 || successAddCustomerType.status === 404) {
      toast.error(successAddCustomerType.data.detail);
    }
  }, [successAddCustomerType]);

  /* update custome type start */
  const handleEditSave = (type) => {
    setAddButtonType(type);
    let requiredCheck = false;
    if (CustomerTypeName === "") {
      toast.error("Please enter customer type name");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const customerData = {
      name: CustomerTypeName,
      description: CustomerTypeDesc,
    };
    dispatch(updateSingleCustomerType(ActionId, customerData));
  };

  /* update custome type end */

  return (
    <>
      <Modal className="new-wastemgmt-model" show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {props.ActionType === "edit"
              ? "Edit"
              : props.ActionType === "add"
                ? "Add New"
                : "View"}{" "}
            Customer Type
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col lg={6}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>
                    Customer Type Name
                    <span className="require-star">*</span>
                  </Form.Label>
                  <Form.Control
                    type="name"
                    placeholder={translate("Name_Here")}
                    value={CustomerTypeName}
                    onChange={(e) => {
                      if (containsForbiddenSymbols(e.target.value)) {
                        toast.error(
                          translate(
                            "Forbidden symbol detected in name. Please remove it"
                          )
                        );
                      }
                      setCustomerTypeName(e.target.value)}}
                    readOnly={props.ActionType === "view"}
                  />
                </Form.Group>
              </Col>

              <Col lg={12}>
                <Form.Label>Description</Form.Label>
                <FloatingLabel controlId="floatingTextarea2" className="mb-3">
                  <Form.Control
                    as="textarea"
                    placeholder="Short_Description_Here_(50_words)"
                    style={{ height: "150px" }}
                    value={CustomerTypeDesc}
                    onChange={(e) => setCustomerTypeDesc(e.target.value)}
                    readOnly={props.ActionType === "view"}
                  />
                </FloatingLabel>
              </Col>
              {props.ActionType === "view" || props.ActionType === "edit" ? (
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>Created by</Form.Label>
                    <Form.Control
                      className="custom-input"
                      type="name"
                      placeholder="Admin 23-08-2022"
                      readOnly
                      value={TypeCreatedBy}
                    />
                  </Form.Group>
                </Col>
              ) : (
                ""
              )}
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <div className="model-footer-left">
            <Button className="btn-null" variant="" onClick={handleClose}>
              Cancel
            </Button>
          </div>
          <div className="model-footer-right">
            {props.ActionType === "view" || props.ActionType === "edit" ? (
              CheckIsItAccessible("delete", "customer_type") && (
                <Button
                  className="btn-outline"
                  variant=""
                  onClick={() => props.handleDeleteCustomerType(ActionId)}
                >
                  Delete
                </Button>)
            ) : (
              ""
            )}
            {props.ActionType === "add" ? (
              <Button
                className="btn-outline"
                variant=""
                onClick={() =>{
                  if (containsForbiddenSymbols(CustomerTypeName)) {
                    toast.error(
                      translate(
                        "Forbidden symbol detected in name. Please remove it"
                      )
                    );
                    return;
                  }
                  handleAddSave("save&add")}}
              >
                Save & Add Another
              </Button>
            ) : (
              ""
            )}
            {props.ActionType === "add" || props.ActionType === "edit" ? (
              <Button
                className="btn-fill"
                variant=""
                onClick={() =>
             {
              if (containsForbiddenSymbols(CustomerTypeName)) {
                toast.error(
                  translate(
                    "Forbidden symbol detected in name. Please remove it"
                  )
                );
                return;
              }
              props.ActionType === "add"
                    ? handleAddSave("save")
                    : handleEditSave()}
                }
              >
                Save
              </Button>
            ) : (
              ""
            )}
            {props.ActionType === "view" && CheckIsItAccessible("edit", "customer_type") ? (
              <Button
                className="btn-fill"
                variant=""
                onClick={() => props.actionCustomerOpen(ActionId, "edit")}
              >
                Edit
              </Button>
            ) : (
              ""
            )}
          </div>
        </Modal.Footer>
      </Modal>
      <ToastContainer />
    </>
  );
};

export default CustomerType;
