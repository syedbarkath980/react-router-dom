import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      {/*Using LINK to not the page reloads again and again*/}

      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/dashboard">Dashboard</Link>
    </nav>
  );
};

export default Navbar;
