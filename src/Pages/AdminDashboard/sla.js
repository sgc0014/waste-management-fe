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
import "../../Css/AdminDashboard.css";

import { ToastContainer, toast } from "react-toastify";

const SLA = (props) => {

    return (
        <div className="dashboard-view">
            <Container fluid>
                <Row>
                    <Col lg={12}>
                        <Header />
                    </Col>
                </Row >

            

            </Container >

            <ToastContainer />
        </div >
    );
};

export default SLA;
