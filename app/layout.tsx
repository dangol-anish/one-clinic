"use client";

import { Geist, Geist_Mono } from "next/font/google";
import { Urbanist } from "next/font/google";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store, RootState, AppDispatch } from "./store/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";
import { useEffect } from "react";
import { fetchMyClinic } from "./store/slices/clinicSlice";
import { fetchDashboardData } from "./store/slices/dashboardSlice";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
});

function AppInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>();
  const { clinic, status: clinicStatus } = useSelector(
    (state: RootState) => state.clinic
  );
  const { data: dashboardData, status: dashboardStatus } = useSelector(
    (state: RootState) => state.dashboard
  );

  useEffect(() => {
    if (clinicStatus === "idle") {
      dispatch(fetchMyClinic());
    }
  }, [dispatch, clinicStatus]);

  useEffect(() => {
    if (
      clinicStatus === "succeeded" &&
      clinic?.data?.id &&
      dashboardStatus === "idle"
    ) {
      dispatch(fetchDashboardData(clinic.data.id.toString()));
    }
  }, [dispatch, clinicStatus, clinic, dashboardStatus]);

  useEffect(() => {
    if (dashboardStatus === "succeeded" && dashboardData) {
      console.log("Dashboard Data:", dashboardData);
    }
  }, [dashboardData, dashboardStatus]);

  return <>{children}</>;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${urbanist.variable} antialiased`}
      >
        <Provider store={store}>
          <AppInitializer>{children}</AppInitializer>
        </Provider>
        <ToastContainer />
      </body>
    </html>
  );
}
