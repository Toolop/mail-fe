import { useEffect } from "react";

import { useNavigate } from "react-router-dom";

export const Middleware = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/login");
  }, []);
};
