import React from "react";
import { Redirect } from "react-router-dom";
import { useHistory } from "react-router-dom";

export default function ProtectedRoute(props) {
  const history = useHistory();
  const Component = props.component;
  const isAuthenticated = localStorage.getItem("token");
  console.log(
    "check isAuthenticated == ",
    isAuthenticated && isAuthenticated != null
  );
  return isAuthenticated && isAuthenticated != null ? (
    <Component />
  ) : (
    // history.push("login")
    <Redirect to={{ pathname: "/login" }} />
  );
}
