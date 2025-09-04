"use client";
import { useState, useEffect } from "react";

export const useAuthToken = () => {
  const [token, setToken] = useState<string | null | undefined>(undefined); // undefined = not yet loaded

  useEffect(() => {
    const savedToken =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    setToken(savedToken);

    const handleStorageChange = () => {
      const updatedToken =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      setToken(updatedToken);
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return token; // undefined = loading, null = no token, string = token present
};
