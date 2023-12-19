import React, { useState } from "react";

import {
  Col,
  Row,
  Form,
  Container,
  Nav,
  Button,
  Modal,
  FloatingLabel,
} from "react-bootstrap";
import Header from "@/Components/Header";
import "@/Css/AdminDashboard.css";
import { ToastContainer } from "react-toastify";
import leftArrow from "@/assets/images/left-arrow-nav.svg";
import GoogleCityPolygonMap from "@/Components/Map/GoogleCityPolygonMap";
import serviceIcon from "@/assets/images/service.svg";
import LayoutContainer from "@/Containers/LayoutContainer";
import { translate } from "@/helpers/common";

import { Formik, Field } from "formik";

const AdminContract = () => {
  const [showEditModal, setshowEditModal] = useState(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const [showViewModal, setshowViewModal] = useState(false);
  const handleViewModalClose = () => setshowViewModal(false);

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>
          <Row>
            <div className="admin-dashboard-box">
              <div className="edit-contract-box">
                <div className="edit-contract-top-nav">
                  <Nav.Link href="/admin/sla">
                    {" "}
                    <img src={leftArrow} alt="" /> Contract List
                  </Nav.Link>
                  <Nav.Link href="#">Contract 1</Nav.Link>
                </div>
                <div className="contract-data-box">
                  <div className="contract-box-one">
                    <Row>
                      <Col lg={10}>
                        <Formik
                          initialValues={{
                            name: "",
                            type: "",
                            startDate: "",
                            endDate: "",
                            status: "",
                            isTax:false
                          }}
                          onSubmit={(values, { setSubmitting }) => {
                            setTimeout(() => {
                              alert(JSON.stringify(values, null, 2));
                              setSubmitting(false);
                            }, 400);
                          }}
                        >
                          {({
                            values,
                            errors,
                            touched,
                            handleChange,
                            handleBlur,
                            handleSubmit,
                            isSubmitting,
                            setFieldValue,

                            /* and other goodies */
                          }) => (
                            <Form>
                              <Row>
                                <Col lg={8}>
                                  <div className="contract-title">
                                    <h3>Contract Details</h3>
                                  </div>
                                </Col>
                                <Col lg={8}>
                                  <Form.Group
                                    className="mb-3 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="5">
                                      Contract Name
                                      <span className="require-star">*</span>
                                    </Form.Label>
                                    <Form.Control
                                      type="name"
                                      name="name"
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      value={values.password}
                                      placeholder={translate("Bill")}
                                    />
                                  </Form.Group>
                                </Col>
                                <Col lg={8}>
                                  <Form.Group className="mb-3">
                                    <Form.Label column sm="5">
                                      Contract Type
                                      <span className="require-star">*</span>
                                    </Form.Label>
                                    <Field
                                      component="select"
                                      id="type"
                                      name="type"
                                      aria
                                      aria-label="Default select example"
                                      className={"form-select"}
                                    >
                                      <option value="">Select Type</option>
                                      <option value="service_provider">
                                        Service Provider
                                      </option>
                                      <option value="customer">Customer</option>
                                    </Field>
                                  </Form.Group>
                                </Col>
                                <Row>
                                  <Col lg={4}>
                                    <Form.Group className="mb-3" controlId="">
                                      <Form.Label>
                                        Contract Start Date{" "}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Form.Control
                                        value={values.startDate}
                                        onChange={(e) => {
                                          handleChange(e);
                                        }}
                                        name="startDate"
                                        type="date"
                                        placeholder="Set Start Date"
                                      />
                                    </Form.Group>
                                  </Col>
                                  <Col lg={4}>
                                    <Form.Group className="mb-3" controlId="">
                                      <Form.Label>
                                        Contract End Date{" "}
                                        <span className="require-star">*</span>
                                      </Form.Label>
                                      <Form.Control
                                        value={values.startDate}
                                        onChange={(e) => {
                                          handleChange(e);
                                        }}
                                        name="endDate"
                                        type="date"
                                        placeholder="Set End Date"
                                      />
                                    </Form.Group>
                                  </Col>
                                </Row>
                                <Col lg={8}>
                                  <p className="contract-details-title">
                                    Status{" "}
                                    <span className="require-star">*</span>
                                  </p>
                                  <div className="mb-3 contract-status-box">
                                    <Form.Check
                                      inline
                                      label="Active"
                                      name="status"
                                      type="checkbox"
                                      id="active"
                                      value="active"
                                      checked={values.status === "active"}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setFieldValue("status", "active");
                                        } else {
                                          setFieldValue("status", "");
                                        }
                                      }}
                                    />
                                    <Form.Check
                                      inline
                                      label="Default"
                                      name="status"
                                      type="checkbox"
                                      id="default"
                                      value={"default"}
                                      checked={values.status === "default"}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setFieldValue("status", "default");
                                        } else {
                                          setFieldValue("status", "");
                                        }
                                      }}
                                    />
                                  </div>
                                </Col>
                                <Col lg={8}>
                                  <p className="contract-details-title">Tax</p>
                                  <div className="mb-3 contract-tax-box">
                                    
                                    <Form.Check
                                      inline
                                      label="Taxable"
                                      name="isTax"
                                      type="checkbox"
                                      id="active"
                                      value={"default"}
                                      checked={values.isTax}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setFieldValue("isTax", true);
                                        } else {
                                          setFieldValue("isTax", false);
                                        }
                                      }}
                                    />
                                     <Form.Group className="mb-3">
                                  
                                    <Field
                                      component="select"
                                      id="type"
                                      name="type"
                                      aria
                                      aria-label="Default select example"
                                      className={"form-select"}
                                      placeholder='Nothing selected'
                                    >
                                      <option value="">Select Type</option>
                                      <option value="service_provider">
                                        Tax 4 %
                                      </option>
                                      <option value="customer">Customer</option>
                                    </Field>
                                  </Form.Group>
                                  </div>
                                </Col>
                                <Col lg={8}>
                                  <Form.Group className="mb-3">
                                    <Form.Label column sm="5">
                                    Subscription
                                      <span className="require-star">*</span>
                                    </Form.Label>
                                    <Field
                                      component="select"
                                      id="type"
                                      name="subscription"
                                      aria
                                      aria-label="Default select example"
                                      className={"form-select"}
                                    >
                                      <option value="">Select Type</option>
                                      <option value="service_provider">
                                      Some Value

                                      </option>
                                    </Field>
                                  </Form.Group>
                                </Col>
                                <Col lg={8}>
                                  <Form.Group className="mb-3">
                                    <Form.Label column sm="5">
                                    Contract Rate
                                      <span className="require-star">*</span>
                                    </Form.Label>
                                    <Field
                                      component="select"
                                      id="type"
                                      name="subscription"
                                      aria
                                      aria-label="Default select example"
                                      className={"form-select"}
                                    >
                                      <option value="">Nothing Selected</option>
                                      <option value="service_provider">
                                      Some Value

                                      </option>
                                    </Field>
                                  </Form.Group>
                                </Col>
                                <Col lg={8}>
                                  <Form.Group className="mb-3">
                                    <Form.Label column sm="5">
                                    SLA
                                      <span className="require-star">*</span>
                                    </Form.Label>
                                    <Field
                                      component="select"
                                      id="type"
                                      name="subscription"
                                      aria
                                      aria-label="Default select example"
                                      className={"form-select"}
                                    >
                                      <option value="">Select SLA</option>
                                      <option value="service_provider">
                                      Some Value

                                      </option>
                                    </Field>
                                  </Form.Group>
                                </Col>
                             
                               
                                <Col lg={8}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Notes</Form.Label>
                                    <FloatingLabel controlId="floatingTextarea2">
                                      <Form.Control
                                        as="textarea"
                                        name="notes"
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={values.password}
                                        placeholder="Short_Description_Here_(50_words)"
                                        style={{ height: "150px" }}
                                      />
                                    </FloatingLabel>
                                  </Form.Group>
                                </Col>
                              </Row>
                            </Form>
                          )}
                        </Formik>
                      </Col>
                    </Row>
                  </div>
              
                </div>
              </div>
            </div>
          </Row>
        </Container>
       
      </div>
    </LayoutContainer>
  );
};

export default AdminContract;
