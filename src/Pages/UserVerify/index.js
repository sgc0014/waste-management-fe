import React, { useEffect, useState } from "react";
import { Row, Col, Container, Form, Button, Nav } from "react-bootstrap";
import Logo from "../../assets/images/logo.png";
import loginImage from "../../assets/images/login-bg.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../Css/UserVerify.css";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { setInitialVal } from "../../Redux/Action/userAction.js";
import { login } from "../../Redux/Action/authAction";
import { useDispatch, useSelector } from "react-redux";
import Modal from 'react-bootstrap/Modal';
import offlinepin from "../../assets/images/offline_pin.svg";
import axios from "axios";
import {
    browserName,
    browserVersion,
    osName,
    osVersion,
    deviceType,
} from "react-device-detect";


function MyVerticallyCenteredModal(props) {
    return (
        <Modal
            {...props}
            size="md"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            className="password-submit-modal"
        >
            <Modal.Body>
                <img src={offlinepin} alt="" />
                <h4>You have successfuly reset your <br />password</h4>
                <Button onClick={props.onHide}>Ok, got it</Button>
            </Modal.Body>
        </Modal>
    );
}


function UserVerify() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { LoginError, isLoggedIn } = useSelector((state) => state.authReducer);
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    // const [passwordError, setpasswordError] = useState("");
    // const [emailError, setemailError] = useState("");
    const [IPinfo, setIPinfo] = useState({});

    const handleValidation = () => {
        let formIsValid = true;

        if (email === "") {
            formIsValid = false;
            toast.error("Please enter email.");
            return;
        }

        if (password === "") {
            toast.error("Please enter password.");
            formIsValid = false;
            return false;
        }

        return formIsValid;
    };

    const loginSubmit = (e) => {
        e.preventDefault();
        if (handleValidation()) {
            const loginData = {
                email: email,
                password: password,
                browser_name: browserName,
                browser_version: browserVersion,
                country_name: IPinfo ? IPinfo?.country_name : "",
                device_type: deviceType,
                IP: IPinfo ? IPinfo?.IPv4 : "",
                os_name: osName,
                os_version: osVersion,
            };
            dispatch(login(loginData));
        }
    };

    useEffect(() => {
        if (isLoggedIn) {
            const token = localStorage.getItem("token");
            if (token && token != null) {
                navigate("/dashboard");
            }
        } // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoggedIn]);

    useEffect(() => {
        if (LoginError?.errors) {
            LoginError?.errors.non_field_errors.forEach((data) => {
                toast.error(data);
            });
            dispatch(setInitialVal());
        } // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [LoginError]);

    const getIPData = async () => {
        const res = await axios.get("https://geolocation-db.com/json/");
        setIPinfo(res.data);
    };

    useEffect(() => {
        getIPData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const [modalShow, setModalShow] = React.useState(false);
    return (
        <>
            <div className="password-page">
                <Container fluid>
                    <Row>
                        <Col md={6}>
                            <div className="new-password-outer">
                                <div className="new-password">
                                    <div className="new-password-inner">
                                        <div className="password-text">
                                            <h1 className="page-title">Setup New Password</h1>
                                            <p>Have you already reset the password ? <Link>Sign in</Link> </p>
                                        </div>
                                        <Form id="NewPassword" onSubmit={loginSubmit}>
                                            <Form.Group as={Col} className="mb-3">
                                                <Form.Control
                                                    type="password"
                                                    id="exampleInputPassword1"
                                                    placeholder=""
                                                    onChange={(event) => setPassword(event.target.value)} />
                                                <div className="password-status">
                                                    <div className="status-strong"></div>
                                                    <div></div>
                                                    <div></div>
                                                    <div></div>
                                                </div>
                                                <Form.Text className="password-instruction">Use 8 or more characters with a mix of letters, numbers & symbols.</Form.Text>
                                            </Form.Group>
                                            <Form.Group as={Col} className="mb-3">
                                                <Form.Control
                                                    type="password"
                                                    className="form-control"
                                                    id="exampleInputPassword1"
                                                    placeholder=""
                                                    onChange={(event) => setPassword(event.target.value)}
                                                />
                                                <Form.Text className="password-error">The password and its confirm are not the same.</Form.Text>
                                            </Form.Group>
                                            <Form.Check
                                                type="checkbox"
                                                id="custom-switch"
                                                className="Terms-conditions-check"
                                                label={
                                                    <p>I Agree & <Link>Terms and conditions</Link></p>} />
                                            <Button
                                                onClick={() => setModalShow(true)}
                                                type="submit"
                                                className="btn btn-submit"
                                                variant="">Submit
                                            </Button>
                                        </Form>
                                    </div>
                                </div>
                                <div className="useful-links">
                                    <a href="#">Terms</a>
                                    <a href="#">Plans</a>
                                    <a href="#">Contact Us</a>
                                </div>
                            </div>
                        </Col>
                        <Col md={6} className="pe-0 d-none d-md-block">
                            <div className="login-image">
                                <img src={loginImage} className="img-fluid" alt="" />
                            </div>
                        </Col>
                    </Row>
                </Container>
                <ToastContainer />
            </div>
            <MyVerticallyCenteredModal
                show={modalShow}
                onHide={() => setModalShow(false)}
            />
        </>
    );
}
export default UserVerify;
