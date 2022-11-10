import React from "react";
import { Redirect } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function ProtectedRoute(props) {
  const navigate = useNavigate();
  const Component = props.component;
  const isAuthenticated = localStorage.getItem("token");
  console.log(
    "check isAuthenticated === ",
    isAuthenticated && isAuthenticated != null
  );
  return isAuthenticated && isAuthenticated != null ? (
    <Component />
  ) : (
    // navigate("login")
    <Redirect to={{ pathname: "/login" }} />
  );
}
