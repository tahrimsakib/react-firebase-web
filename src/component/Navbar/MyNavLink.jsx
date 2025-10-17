import React from "react";
import { NavLink } from "react-router";

const MyNavLink = ({ to, className, children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? "text-blue-600 font-semibold" : `${className} font-semibold`
      }
    >
      {children}
    </NavLink>
  );
};

export default MyNavLink;
