import React from "react";
import { Col, Row, Form, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Agreements from "../../assets/images/Agreements.png";
import ContractRates from "../../assets/images/Contract-Rates.png";
import adminCust from "../../assets/images/adminCust.png";
import Contracts from "../../assets/images/Contracts.png";
import CustomFields from "../../assets/images/Custom-Fields.png";
import Header from "../../Components/Header";
import "../../Css/AdminDashboard.css";

import { ToastContainer } from "react-toastify";
import LayoutContainer from "../../Containers/LayoutContainer";

const Setup = () => {
  const navigate = useNavigate();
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
                    <div
                      className="setup-box"
                      onClick={() => navigate("/admin/sla")}
                    >
                      <div className="setup-icon">
                        <img src={Agreements} alt="" />
                      </div>
                      <h3>Service Level Agreements (SLAs)</h3>
                    </div>
                  }
                />
              </Col>
              <Col lg={3} md={3} sm={6} xs={6}>
                <Form.Check
                  type="checkbox"
                  id="Contracts"
                 
                  label={
                    <div  onClick={()=>{
                      navigate("/admin/contract/list")
                      
                    }} className="setup-box">
                      <div className="setup-icon">
                        <img src={Contracts} alt="" />
                      </div>
                      <h3>Contracts</h3>
                    </div>
                  }
                />
              </Col>
              <Col lg={3} md={3} sm={6} xs={6}>
                <Form.Check
                  type="checkbox"
                  id="CustomFields"
                  label={
                    <div className="setup-box">
                      <div className="setup-icon">
                        <img src={CustomFields} alt="" />
                      </div>
                      <h3>Custom Fields</h3>
                    </div>
                  }
                />
              </Col>
              <Col lg={3} md={3} sm={6} xs={6}>
                <Form.Check
                  type="checkbox"
                  id="ContractRates"
                  label={
                    <div className="setup-box">
                      <div className="setup-icon">
                        <img src={ContractRates} alt="" />
                      </div>
                      <h3>Contract Rates</h3>
                    </div>
                  }
                />
              </Col>
              <Col lg={3} md={3} sm={6} xs={6}>
                <Form.Check
                  type="checkbox"
                  id="adminCust"
                  label={
                    <div className="setup-box">
                      <div className="setup-icon">
                        <img src={adminCust} alt="" />
                      </div>
                      <h3>Customers</h3>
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

export default Setup;
