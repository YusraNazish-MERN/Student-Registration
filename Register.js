import React from 'react';

function Register({ formData, handleChange, handleSubmit, setPage }) {
  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-white">
      <h3 className="mb-4 text-success">Register Student</h3>
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input
          className="form-control"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Roll Number</label>
        <input
          className="form-control"
          name="roll"
          value={formData.roll}
          onChange={handleChange}
          placeholder="Enter roll number"
          required
        />
      </div>
      <div className="mb-4">
        <label className="form-label">Department</label>
        <input
          className="form-control"
          name="dept"
          value={formData.dept}
          onChange={handleChange}
          placeholder="Enter department"
          required
        />
      </div>
      <button className="btn btn-success me-2" type="submit">Save</button>
      <button className="btn btn-secondary" type="button" onClick={() => setPage('list')}>
        View Students
      </button>
    </form>
  );
}

export default Register;
