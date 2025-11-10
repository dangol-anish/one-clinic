"use client";
import { useState, useEffect } from "react";

export const usePatientAuthToken = () => {
  const [token, setToken] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    const savedToken =
      localStorage.getItem("patientToken") ||
      sessionStorage.getItem("patientToken");
    setToken(savedToken);

    const handleStorageChange = () => {
      const updatedToken =
        localStorage.getItem("patientToken") ||
        sessionStorage.getItem("patientToken");
      setToken(updatedToken);
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return token;
};


