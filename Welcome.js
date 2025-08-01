import React from 'react';

function Welcome({ setPage }) {
  return (
    <div className="text-center bg-light p-5 rounded shadow">
      <h1 className="mb-4 text-primary">Welcome to University Registration</h1>
      <button className="btn btn-primary" onClick={() => setPage('register')}>
        Go to Registration
      </button>
    </div>
  );
}

export default Welcome;
