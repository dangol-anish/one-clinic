// components/auth/PrivateRoute.tsx
"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Loader from "../loader/Loader";
import { useAuthToken } from "@/app/hooks/useAuthToken";

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const router = useRouter();
  const token = useAuthToken();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (token === null) {
      router.replace("/login");
    } else if (token) {
      setChecking(false);
    }
  }, [token, router]);

  if (checking) return <Loader />;

  return <>{children}</>;
};

export default PrivateRoute;
