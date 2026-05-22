import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

export const Header = () => {
  return (
    <nav className="bg-[#FFFAD7] shadow-sm">
      <div className="container mx-auto px-4 py-4">
        {/* Logo/Brand */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-gray-800 hover:text-gray-600 transition-colors"
          >
            CompanyHEHE
          </Link>

          {/* Navigation Links */}
          <div className="flex gap-6 items-center">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
            >
              О нас
            </Link>
            <Link
              to="/contacts"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
            >
              Контакты
            </Link>
            {/* <Link
              to="/sign"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              Авторизоваться
            </Link> */}
          </div>
        </div>
      </div>
    </nav>
  );
};
