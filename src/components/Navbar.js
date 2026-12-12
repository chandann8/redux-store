import React from 'react';
import { useSelector } from 'react-redux';

function Navbar() {
  const balance = useSelector((state) => state.amount);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <a className="navbar-brand fw-bold" href="/">
        ReduxStore
      </a>

      <div className="ms-auto">
        <button className="btn btn-warning fw-semibold" disabled>
          Your Balance: ₹{balance.toLocaleString()}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;