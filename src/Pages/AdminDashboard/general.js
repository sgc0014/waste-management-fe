import React from "react";

import {
    Col,
    Row,
    Form,
    Container,

} from "react-bootstrap";

import Agreements from "../../assets/images/Agreements.png";
import ContractRates from "../../assets/images/Contract-Rates.png";
import Contracts from "../../assets/images/Contracts.png";
import CustomFields from "../../assets/images/Custom-Fields.png";
import Header from "../../Components/Header";
import Roles from "../../assets/images/Roles.png";
import "../../Css/AdminDashboard.css";
import WhiteLabel from "../../assets/images/White-Label.png";
import subscription from "../../assets/images/subscription.svg";

import { ToastContainer, toast } from "react-toastify";


const Setup = (props) => {

    return (
        <div className="dashboard-view">
            <Container fluid>
                <Row>
                    <Col lg={12}>
                        <Header />
                    </Col>
                </Row >

                <div className="basic-setup-list">
                    <Row>
                        <Col lg={3}>
                            <Form.Check
                                type="checkbox"
                                id="ServiceLever"
                                label={
                                    <div className="setup-box">
                                        <div className="setup-icon">
                                            <img src={WhiteLabel} alt="" />
                                        </div>
                                        <h3>Service Lever Agreements (SLAs)</h3>
                                    </div>

                                }
                            />

                        </Col>
                        <Col lg={3}>
                            <Form.Check
                                type="checkbox"
                                id="Contracts"
                                label={
                                    <div className="setup-box">
                                        <div className="setup-icon">
                                            <img src={Roles} alt="" />
                                        </div>
                                        <h3>Contracts</h3>
                                    </div>
                                } />
                        </Col>
                        <Col lg={3}>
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
                                } />
                        </Col>
                    </Row>
                </div>

            </Container >

            <ToastContainer />
        </div >
    );
};

export default Setup;
