import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import Navbar from "../components/UI/Navbar.tsx";
import "react-toastify/dist/ReactToastify.css";
import AuthProvider from "@/context/AuthProvider.tsx";

const RootLayout = () => {
  return (
    <AuthProvider>
      <ToastContainer position="bottom-left" autoClose={1500} theme="colored" />
      <Navbar />
      <Outlet />
    </AuthProvider>
  );
};

export default RootLayout;
