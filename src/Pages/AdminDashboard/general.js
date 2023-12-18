import React from "react";
import { Col, Row, Form, Container } from "react-bootstrap";
import Header from "../../Components/Header";
import Roles from "../../assets/images/Roles.png";
import "../../Css/AdminDashboard.css";
import WhiteLabel from "../../assets/images/White-Label.png";
import subscription from "../../assets/images/subscription.svg";

import { ToastContainer } from "react-toastify";
import LayoutContainer from "../../Containers/LayoutContainer";

const General = () => {
  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>

          <div className="basic-setup-list basic-setup-list-custom">
            <Row>
            <Col lg={3} md={3} sm={6} xs={6}>
                <Form.Check
                  type="checkbox"
                  id="ServiceLever"
                  label={
                    <div className="setup-box">
                      <div className="setup-icon">
                        <img src={WhiteLabel} alt="" />
                      </div>
                      <h3>White Label</h3>
                    </div>
                  }
                />
              </Col>
              <Col lg={3} md={3} sm={6} xs={6}>
                <Form.Check
                  type="checkbox"
                  id="Contracts"
                  label={
                    <div className="setup-box">
                      <div className="setup-icon">
                        <img src={Roles} alt="" />
                      </div>
                      <h3>Roles</h3>
                    </div>
                  }
                />
              </Col>
              <Col lg={3} md={3} sm={6} xs={6}>
                <Form.Check
                  type="checkbox"
                  id="Subscription"
                  label={
                    <div className="setup-box">
                      <div className="setup-icon">
                        <img src={subscription} alt="" />
                      </div>
                      <h3>Subscription</h3>
                    </div>
                  }
                />
              </Col>
            </Row>
          </div>
        </Container>

        <ToastContainer />
      </div>
    </LayoutContainer>
  );
};

export default General;
