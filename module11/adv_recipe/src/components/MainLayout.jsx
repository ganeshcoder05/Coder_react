import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <>
    <nav>
      <Link to = "/">Home</Link>
      <Link to = "/favorites">Home</Link>
      <Link to = "/login">Login</Link>
    </nav>
    <Outlet/>
    </>
  );
}

export default MainLayout;
