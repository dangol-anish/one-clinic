// hooks/useAuthToken.ts
"use client";
import { useState, useEffect } from "react";

export const useAuthToken = () => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token") || sessionStorage.getItem("token")
  );

  useEffect(() => {
    const handleStorageChange = () => {
      const updatedToken =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      setToken(updatedToken);
    };

    window.addEventListener("storage", handleStorageChange);

    // Optional: poll every second in case storage event doesn’t fire in same tab
    const interval = setInterval(handleStorageChange, 1000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return token;
};
