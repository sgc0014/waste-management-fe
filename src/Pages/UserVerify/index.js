import React, { useState } from "react";
import { Row, Col, Container, Form, Button } from "react-bootstrap";
import loginImage from "../../assets/images/login-bg.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../Css/UserVerify.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
// import axios from "axios";
import Modal from 'react-bootstrap/Modal';
import offlinepin from "../../assets/images/offline_pin.svg";
import {
  getSingleUser,
  postChangePasswordeDetails,
  VerifyUserPassword,
  setInitialVal
} from "../../Redux/Action/userAction.js";
import { useEffect } from "react";

function UserVerify() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  //   const { LoginError, isLoggedIn } = useSelector((state) => state.authReducer);
  const params = useParams();
  const [password, setPassword] = useState("");
  const [cnfpassword, setCnfPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(-4);
  const [termsCheck, setTermsCheck] = useState(true);
  const [modalShow, setModalShow] = React.useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [enablePasswordStrength, setenablePasswordStrength] = useState(false);

  const { singleUser, successVerifyPassword } = useSelector((state) => state.userReducer);

  useEffect(() => {
    dispatch(getSingleUser(params.id));
  }, []);

  useEffect(() => {
    if (window.location.href.indexOf("verify") !== -1) {
      if (singleUser.password_complexity) {
        setenablePasswordStrength(true);
      }
      else {
        setenablePasswordStrength(false);
      }
    }
    else if (window.location.href.indexOf("reset") !== -1) {
      setenablePasswordStrength(true);
    }
  }, [singleUser]);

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
          <Button onClick={() => navigate("/login")}>Ok, got it</Button>
        </Modal.Body>
      </Modal>
    );
  }

  function checkStrength(password) {
    let strength = 0;
    //If password contains both lower and uppercase characters
    if (enablePasswordStrength) {
      if (password.match(/([a-z].*[A-Z])|([A-Z].*[a-z])/)) {
        strength += 1;
      } else {
        strength -= 1;
      }
      //If it has numbers and characters
      if (password.match(/([0-9])/)) {
        strength += 1;
      } else {
        strength -= 1;
      }
      //If it has one special character
      if (password.match(/([!,%,&,@,#,$,^,*,?,_,~])/)) {
        strength += 1;
      } else {
        strength -= 1;
      }
      //If password is greater than 7
      if (password.length > 7) {
        strength += 1;
      } else {
        strength -= 1;
      }
      // }
      setPasswordStrength(strength);
    }
  }

  const handlePassowrdChange = (event) => {
    let password = event.target.value;
    setPassword(password);
    checkStrength(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (enablePasswordStrength && passwordStrength < 3) {
      toast.error("Please enter a strong password.");
      return;
    }
    if (!termsCheck) {
      toast.error("Please accept Terms and conditions.");
      return;
    }
    if (password !== cnfpassword) {
      toast.error("The password and its confirm are not the same.");
      return;
    }
    let changePasswordPayload = {
      user_id: params.id,
      password: password,
      confirm_password: cnfpassword,
    };
    dispatch(VerifyUserPassword(changePasswordPayload, window.location.href.indexOf("verify") !== -1));
    dispatch(setInitialVal());
  };

  useEffect(() => {
    if (successVerifyPassword) {
      if (successVerifyPassword.status === 200 || successVerifyPassword.status === 201) {
        setModalShow(true);
      }
      else if (successVerifyPassword.status === 400 || successVerifyPassword.status === 500) {
        toast.error("Something went wrong while updating your password.");
      }
    }
  }, [successVerifyPassword]);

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
                      <p>
                        Have you already reset the password ? <Link>Sign in</Link>{" "}
                      </p>
                    </div>
                    <Form id="NewPassword" onSubmit={handleSubmit}>
                      <Form.Group as={Col} className="mb-3">
                        <Form.Control
                          type="password"
                          id="exampleInputPassword1"
                          placeholder=""
                          onChange={(event) => handlePassowrdChange(event)}
                        />
                        {enablePasswordStrength &&
                          <><div className="password-status">
                            <div
                              className={
                                passwordStrength >= -2 ? "status-strong1" : ""
                              }
                            ></div>
                            <div
                              className={
                                passwordStrength >= 0 ? "status-strong2" : ""
                              }
                            ></div>
                            <div
                              className={
                                passwordStrength >= 2 ? "status-strong3" : ""
                              }
                            ></div>
                            <div
                              className={
                                passwordStrength >= 4 ? "status-strong4" : ""
                              }
                            ></div>
                          </div>
                            <Form.Text className="password-instruction">
                              Use 8 or more characters with a mix of letters, numbers &
                              symbols.
                            </Form.Text></>
                        }
                      </Form.Group>
                      <Form.Group as={Col} className="mb-3">
                        <Form.Control
                          type="password"
                          className="form-control"
                          id="exampleInputPassword1"
                          placeholder=""
                          onChange={(event) => setCnfPassword(event.target.value)}
                        />
                        {/* {password !== cnfpassword && (
                          <Form.Text className="password-error">
                            The password and its confirm are not the same.
                          </Form.Text>
                        )} */}
                      </Form.Group>
                      <Form.Check
                        type="checkbox"
                        id="custom-switch"
                        className="Terms-conditions-check"
                        onClick={() => setTermsCheck(!termsCheck)}
                        checked={termsCheck}
                        label={
                          <p>
                            I Agree & <Link>Terms and conditions</Link>
                          </p>
                        }
                      />
                      <Button
                        // onClick={() => setModalShow(true)}
                        type="submit"
                        className="btn btn-submit"
                        variant=""
                        disabled={
                          // password !== cnfpassword ||
                          !termsCheck
                        }
                      >
                        Submit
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
            <Col md={6} className=" d-none d-md-block px-0">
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
