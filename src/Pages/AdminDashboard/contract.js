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
import Header from "../../Components/Header";
import "../../Css/AdminDashboard.css";
import { ToastContainer } from "react-toastify";
import leftArrow from "../../assets/images/left-arrow-nav.svg";
import GoogleCityPolygonMap from "../../Components/Map/GoogleCityPolygonMap";
import serviceIcon from "../../assets/images/service.svg";
import LayoutContainer from "../../Containers/LayoutContainer";
import { useTranslation } from "react-i18next";

const AdminContract = () => {
  const [showEditModal, setshowEditModal] = useState(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const [showViewModal, setshowViewModal] = useState(false);
  const handleViewModalClose = () => setshowViewModal(false);
  const {t:translate} = useTranslation()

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
                      <Col lg={8}>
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
                                  Contract Name - Client
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder={translate("Name_Here")}
                                />
                              </Form.Group>
                            </Col>
                         
                          </Row>
                        </Form>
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
