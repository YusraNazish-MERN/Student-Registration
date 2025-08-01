import React from 'react';

function StudentList({ students, handleDelete, handleEdit, setPage }) {
  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="text-primary">Registered Students</h3>
        <button className="btn btn-primary" onClick={() => setPage('register')}>Add New</button>
      </div>
      <table className="table table-bordered">
        <thead className="table-secondary">
          <tr>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.roll}</td>
              <td>{s.dept}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(i)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(i)}>Delete</button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center text-muted">No students added yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
