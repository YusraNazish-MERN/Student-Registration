import React, { useState } from 'react';
import Welcome from './components/Welcome';
import Register from './components/Register';
import StudentList from './components/StudentList';

function App() {
  const [page, setPage] = useState('welcome');
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: '', roll: '', dept: '' });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = formData;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, formData]);
    }
    setFormData({ name: '', roll: '', dept: '' });
    setPage('list');
  };

  const handleDelete = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  const handleEdit = (index) => {
    setFormData(students[index]);
    setEditIndex(index);
    setPage('register');
  };

  return (
    <div className="container mt-5">
      {page === 'welcome' && <Welcome setPage={setPage} />}
      {page === 'register' && (
        <Register
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          setPage={setPage}
        />
      )}
      {page === 'list' && (
        <StudentList
          students={students}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
          setPage={setPage}
        />
      )}
    </div>
  );
}

export default App;
