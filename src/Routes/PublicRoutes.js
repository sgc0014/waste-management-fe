import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export const PublicRoute = ({ isLoggedIn }) => {
  return !isLoggedIn ? <Outlet /> : <Navigate to="/dashboard" />;
};
