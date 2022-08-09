import React, { useState } from "react";
import { Row, Col, Container, Form, Button, Nav } from "react-bootstrap";
import Logo from "../../assets/images/logo.png"
import "bootstrap/dist/css/bootstrap.min.css";
import "../../Css/Login.css"

function Login() {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [passwordError, setpasswordError] = useState("");
    const [emailError, setemailError] = useState("");

    const handleValidation = (event) => {
        let formIsValid = true;

        if (!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) {
            formIsValid = false;
            setemailError("Email Not Valid");
            return false;
        } else {
            setemailError("");
            formIsValid = true;
        }

        if (!password.match(/^[a-zA-Z]{8,22}$/)) {
            formIsValid = false;
            setpasswordError(
                "Only Letters and length must best min 8 Chracters and Max 22 Chracters"
            );
            return false;
        } else {
            setpasswordError("");
            formIsValid = true;
        }

        return formIsValid;
    };

    const loginSubmit = (e) => {
        e.preventDefault();
        handleValidation();
    };

    return (
        <>
            <div className="Login-page">
                <Container>

                    <Row className="justify-content-center">

                        <Col lg={4}>
                            <img src={Logo} />
                            <h1 className="page-title">Login</h1>
                            <Form id="loginform" onSubmit={loginSubmit}>

                                <Form.Group as={Col} controlId="" className="mb-3">
                                    <Form.Label>Email <span class="require-star">*</span></Form.Label>
                                    <Form.Control
                                        type="email"
                                        className="form-control"
                                        id="EmailInput"
                                        name="EmailInput"
                                        aria-describedby="emailHelp"
                                        placeholder="Enter email"
                                        onChange={(event) => setEmail(event.target.value)}
                                    />
                                    <small id="emailHelp" className="text-danger form-text">
                                        {emailError}
                                    </small>
                                </Form.Group>

                                <Form.Group as={Col} controlId="" className="mb-3">
                                    <Form.Label>Password <span class="require-star">*</span></Form.Label>
                                    <Form.Control
                                        type="password"
                                        className="form-control"
                                        id="exampleInputPassword1"
                                        placeholder="Password"
                                        onChange={(event) => setPassword(event.target.value)}
                                    />
                                    <small id="passworderror" className="text-danger form-text">
                                        {passwordError}
                                    </small>
                                </Form.Group >
                                <div className="forgot-password my-3">
                                    <Nav.Link>Forgot Password</Nav.Link>
                                </div>
                                <Button type="submit" className="btn btn-fill btn-login" variant="">
                                    Login
                                </Button>
                                <div className="forgot-password mt-3">
                                    <p>Don't have an account<Nav.Link>Sign Up</Nav.Link></p>
                                </div>
                            </Form>
                        </Col>
                    </Row>
                </Container>

            </div>
            <div className="signup-page">
                <Container>

                    <Row className="justify-content-center">

                        <Col lg={6}>
                            <div className="text-center">
                                <img src={Logo} />
                                <h1 className="page-title">Sign Up</h1>
                            </div>
                            <Form>
                                <Row>
                                    <Col lg={12}>
                                        <Form.Group className="mb-3" controlId="">
                                            <Form.Label>
                                                Email
                                                <span className="require-star">*</span>{" "}
                                            </Form.Label>
                                            <Form.Control type="name" placeholder="" />
                                        </Form.Group>
                                    </Col>
                                    <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                            <Form.Label>
                                                First Name <span className="require-star">*</span>{" "}
                                            </Form.Label>
                                            <Form.Control type="name" placeholder="" />
                                        </Form.Group>
                                    </Col>
                                    <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                            <Form.Label>
                                                Last Name <span className="require-star">*</span>{" "}
                                            </Form.Label>
                                            <Form.Control type="name" placeholder="" />
                                        </Form.Group>
                                    </Col>
                                    <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                            <Form.Label>
                                                Password <span className="require-star">*</span>{" "}
                                            </Form.Label>
                                            <Form.Control type="password" placeholder="" />
                                        </Form.Group>
                                    </Col>
                                    <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                            <Form.Label>
                                                Confirm Password <span className="require-star">*</span>{" "}
                                            </Form.Label>
                                            <Form.Control type="password" placeholder="" />
                                        </Form.Group>
                                    </Col>
                                    <Col lg={12}>
                                        <Button type="submit" className="btn btn-fill btn-signup" variant="">
                                            Sign Up
                                        </Button>
                                        <div className="forgot-password mt-3">
                                            <p>Already have an account <Nav.Link>login here</Nav.Link></p>
                                        </div>
                                    </Col>
                                </Row>

                            </Form>
                        </Col>
                    </Row>
                </Container>

            </div>
        </>
    );
}
export default Login;
