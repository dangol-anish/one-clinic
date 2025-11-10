"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePatientAuthToken } from "@/app/hooks/usePatientAuthToken";

interface PatientPrivateRouteProps {
  children: React.ReactNode;
}

const PatientPrivateRoute: React.FC<PatientPrivateRouteProps> = ({ children }) => {
  const router = useRouter();
  const token = usePatientAuthToken();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (token === null) {
      router.replace("/login");
    } else if (token) {
      setChecking(false);
    }
  }, [token, router]);

  return <>{children}</>;
};

export default PatientPrivateRoute;


