import React, { useEffect, useState } from "react";
import { Row, Col, Container, Form, Button, Nav } from "react-bootstrap";
import Logo from "../../assets/images/logo.png";
import ProjaxLogo from "../../assets/images/projaxlogo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../Css/Login.css";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  setInitialVal,
  handleForgotPassword
} from "../../Redux/Action/userAction.js";
import { login } from "../../Redux/Action/authAction";
import {
  handleShowLoader,
} from "../../Redux/Action/contractAction.js";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {
  browserName,
  browserVersion,
  osName,
  osVersion,
  deviceType,
} from "react-device-detect";
import { LOGIN_FAIL } from "../../Redux/Action/types";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { LoginError, isLoggedIn } = useSelector((state) => state.authReducer);
  const { successForgotPassword } = useSelector((state) => state.userReducer);
  const {
    showLoader,
    successValidateEmail,
    successResetPassword
  } = useSelector((state) => state.contractReducer);
  const isLoading = showLoader;
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  // const [passwordError, setpasswordError] = useState("");
  // const [emailError, setemailError] = useState("");
  const [IPinfo, setIPinfo] = useState({});
  const [ForgotPassword, setForgotPassword] = useState(false);

  const handleValidation = () => {
    let formIsValid = true;

    if (email === "") {
      formIsValid = false;
      toast.error("Please enter email.");
      return;
    }

    if (password === "" && !ForgotPassword) {
      formIsValid = false;
      toast.error("Please enter password.");
      return;
    }

    var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!email.match(mailformat)) {
      formIsValid = false;
      toast.error("Enter valid email address!");
      return;
    }
    return formIsValid;
  };

  const loginSubmit = (e) => {
    e.preventDefault();
    if (handleValidation()) {
      if (!ForgotPassword) {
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
      else {
        const forgotData = {
          email: email,
        };
        dispatch(handleShowLoader(true));
        dispatch(handleForgotPassword(forgotData));
      }
    };
  }

  useEffect(() => {
    if (successForgotPassword.status === 200) {
      toast.success(successForgotPassword.data.success);
      // dispatch(setInitialVal());
      dispatch(handleShowLoader(false));
      setEmail("");
    }
    else if (successForgotPassword?.status === 400) {
      toast.error(successForgotPassword?.data?.detail);
      // dispatch(setInitialVal());
      dispatch(handleShowLoader(false));
    }
  }, [successForgotPassword])
  useEffect(() => {
    if (isLoggedIn) {
      const token = localStorage.getItem("token");
      if (token && token != null) {
        navigate("/dashboard");
      }
    } // eslint-disable-next-line react-hooks/exhaustive-deps
    else if (!isLoggedIn && LoginError?.detail) {
      toast.error(LoginError?.detail);
      dispatch({ type: LOGIN_FAIL , payload: {}});
    }
  }, [isLoggedIn, LoginError]);

  // useEffect(() => {
  //   if (LoginError?.errors) {
  //     LoginError?.errors.non_field_errors.forEach((data) => {
  //       toast.error(data);
  //     });
  //     // dispatch(setInitialVal());
  //   } // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [LoginError]);

  const getIPData = async () => {
    const res = await axios.get("https://geolocation-db.com/json/");
    setIPinfo(res.data);
  };

  useEffect(() => {
    getIPData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="Login-page">
        {isLoading ? (
          <div className="loader-box">
            <div className="loader"></div>
          </div>
        ) : null}
        <Container>
          <Row className="justify-content-center">
            <Col lg={4} className="col-pagelogin">
              <img src={window.location.hostname.indexOf("genio") !== -1 ? Logo : ProjaxLogo} alt="Logo" style={{ width: "50%" }} />
              <h1 className="page-title">{ForgotPassword ? "Forgot Password" : "Login"}</h1>
              <Form id="loginform" onSubmit={loginSubmit}>
                <Form.Group as={Col} className="mb-3">
                  <Form.Label>
                    Email <span className="require-star">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    className="form-control"
                    id="EmailInput"
                    name="EmailInput"
                    aria-describedby="emailHelp"
                    placeholder="Enter email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                  {/* <small id="emailHelp" className="text-danger form-text">
                    {emailError}
                  </small> */}
                </Form.Group>
                {!ForgotPassword &&
                  <Form.Group as={Col} className="mb-3">
                    <Form.Label>
                      Password <span className="require-star">*</span>
                    </Form.Label>
                    <Form.Control
                      type="password"
                      className="form-control"
                      id="exampleInputPassword1"
                      placeholder="Password"
                      onChange={(event) => setPassword(event.target.value)}
                    />
                    {/* <small id="passworderror" className="text-danger form-text">
                    {passwordError}
                  </small> */}
                  </Form.Group>}
                <div className="forgot-password my-3">
                  {!ForgotPassword && <Nav.Link onClick={() => setForgotPassword(true)}>Forgot Password</Nav.Link>}
                </div>
                <Button
                  type="submit"
                  className="btn btn-fill btn-login"
                  variant=""
                >
                  {ForgotPassword ? "Submit" : "Login"}
                </Button>
                <div className="forgot-password my-3">
                  {ForgotPassword && <Nav.Link onClick={() => setForgotPassword(false)}>Back</Nav.Link>}
                </div>
                <div className="forgot-password mt-3">
                  <p>
                    Don't have an account
                    <Nav.Link onClick={() => navigate("/register")}>
                      Sign Up
                    </Nav.Link>
                  </p>
                </div>
              </Form>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
      </div>
    </>
  );
}

export default Login;
