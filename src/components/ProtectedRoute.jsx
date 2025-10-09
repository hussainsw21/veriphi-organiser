import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthed } from "../auth/authStorage";

const ProtectedRoute = ({ children }) => {
  if (!isAuthed()) return <Navigate to="/" replace />;
  return children;
};

export default ProtectedRoute;