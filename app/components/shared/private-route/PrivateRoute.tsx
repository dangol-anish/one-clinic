"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Loader from "../loader/Loader";

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const router = useRouter();
  const [checkingToken, setCheckingToken] = useState(true);

  useEffect(() => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!token) {
      router.replace("/login");
    } else {
      // Simulate async check if needed
      setCheckingToken(false);
    }
  }, [router]);

  if (checkingToken) return <Loader />;

  return <>{children}</>;
};

export default PrivateRoute;
