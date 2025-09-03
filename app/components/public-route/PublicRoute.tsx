"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Loader from "../shared/loader/Loader";

interface PublicRouteProps {
  children: React.ReactNode;
}

const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const router = useRouter();
  const [checkingToken, setCheckingToken] = useState(true);

  useEffect(() => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (token) {
      router.replace("/dashboard"); // Redirect authenticated user
    } else {
      setCheckingToken(false); // Show public page
    }
  }, [router]);

  if (checkingToken) return <Loader />;

  return <>{children}</>;
};

export default PublicRoute;
