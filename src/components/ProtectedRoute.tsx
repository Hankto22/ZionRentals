import React from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../auth/auth";

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = auth.getUser();
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};