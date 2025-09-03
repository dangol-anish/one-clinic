// components/auth/PublicRoute.tsx
"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Loader from "../loader/Loader";
import { useAuthToken } from "@/app/hooks/useAuthToken";

interface PublicRouteProps {
  children: React.ReactNode;
}

const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const router = useRouter();
  const token = useAuthToken();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (token) {
      router.replace("/dashboard/admin/home");
    } else if (token === null) {
      setChecking(false);
    }
  }, [token, router]);

  if (checking) return <Loader />;

  return <>{children}</>;
};

export default PublicRoute;
