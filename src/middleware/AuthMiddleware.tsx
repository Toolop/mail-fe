import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

import logoApp from "/LogoApp.png";

const AuthMiddleware = () => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const auth = localStorage.getItem("auth");

    if (token && auth) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="w-screen h-screen flex items-center justify-center">
        <div className="w-[100px] animate-pulse">
          <img
            src={logoApp}
            className={`h-full w-fit text-primary dark:text-darkprimary block `}
          />{" "}
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default AuthMiddleware;
