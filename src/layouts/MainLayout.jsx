import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

const MainLayout = ({ user, setUser }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar user={user} setUser={setUser} />
      <main className="flex-1 p-6 bg-gray-100 dark:bg-gray-800">
        <Outlet />
      </main>
      <footer className="text-center text-gray-400 py-4 border-t border-gray-200 dark:border-gray-700">
        © {new Date().getFullYear()} SKa — All rights reserved.
      </footer>
    </div>
  );
};

export default MainLayout;
