import React, { useState } from "react";
import { Row, Col, Container, Form, Button } from "react-bootstrap";
import loginImage from "../../assets/images/login-bg.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../Css/UserVerify.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
// import axios from "axios";
import Modal from "react-bootstrap/Modal";
import offlinepin from "../../assets/images/offline_pin.svg";
import { useEffect } from "react";
import { setDriverPassword } from "../../Redux/Action/fleetAction";
import { SET_DRIVER_PASSWORD } from "../../Redux/Action/types";

function SetPassword() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  //   const { LoginError, isLoggedIn } = useSelector((state) => state.authReducer);
  const params = useParams();
  const [password, setPassword] = useState("");
  const [cnfpassword, setCnfPassword] = useState("");
  const [error, setError] = useState("");
  const [termsCheck, setTermsCheck] = useState(true);
  const [modalShow, setModalShow] = React.useState(false);
  const { DriverPassword } = useSelector((state) => state.fleetReducer);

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
          <h4>
            You have successfuly reset your <br />
            password
          </h4>
          <Button onClick={() => navigate("/login")}>Ok, got it</Button>
        </Modal.Body>
      </Modal>
    );
  }

  const handlePassowrdChange = (event) => {
    let password = event.target.value;
    setPassword(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === "" || !password) {
      toast.error("Please enter a password.");
      return;
    }
    if (cnfpassword === "" || !cnfpassword) {
      toast.error("Please enter a confirm password.");
      return;
    }
    if (
      !(
        password.match(/([a-z].*[A-Z])|([A-Z].*[a-z])/) &&
        password.match(/([0-9])/) &&
        password.match(/([!,%,&,@,#,$,^,*,?,_,~])/)
      )
    ) {
      setError(
        "Use 8 or more characters with a mix of letters, numbers & symbols."
      );
      toast.error("Please enter a strong password.");
      return;
    }
    if (!termsCheck) {
      setError("");
      toast.error("Please accept Terms and conditions.");
      return;
    }
    if (password !== cnfpassword) {
      setError("");
      toast.error("The password and its confirm are not the same.");
      return;
    }
    let setPasswordPayload = {
      user_id: params.id,
      password: password,
      confirm_password: cnfpassword,
    };
    dispatch(setDriverPassword(setPasswordPayload));
  };

  useEffect(() => {
    if (Object.keys(DriverPassword).length > 0) {
      
      // navigate("/login");
      window.location.href="http://132.145.156.171/"
      dispatch({ type: SET_DRIVER_PASSWORD, payload: {} });
    }
  }, [DriverPassword]);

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
                      {/* <p>
                        Have you already reset the password ?{" "}
                        <Link>Sign in</Link>{" "}
                      </p> */}
                    </div>
                    <Form id="NewPassword" onSubmit={handleSubmit}>
                      <Form.Group as={Col} className="mb-3">
                        <Form.Control
                          type="password"
                          id="exampleInputPassword1"
                          placeholder=""
                          onChange={(event) => handlePassowrdChange(event)}
                        />
                        {error && (
                          <>
                            <Form.Text className="password-instruction">
                              {error}
                            </Form.Text>
                          </>
                        )}
                      </Form.Group>
                      <Form.Group as={Col} className="mb-3">
                        <Form.Control
                          type="password"
                          className="form-control"
                          id="exampleInputPassword1"
                          placeholder=""
                          onChange={(event) =>
                            setCnfPassword(event.target.value)
                          }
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

export default SetPassword;
