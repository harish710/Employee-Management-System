import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getAllEmployees,
  searchEmployeesByName,
  deleteEmployeeById,
  updateEmployeeNameOnly,
} from '../services/employeeService';
import AlertBanner from './AlertBanner';

const extractEmployees = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.content)) return payload.content;
  if (Array.isArray(payload?.employees)) return payload.employees;
  return [];
};

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [searchName, setSearchName] = useState('');
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [editingNameId, setEditingNameId] = useState(null);
  const [quickName, setQuickName] = useState('');

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const res = await getAllEmployees();
      setEmployees(extractEmployees(res.data));
      setAlert({ type: '', message: '' });
    } catch (err) {
      setEmployees([]);
      setAlert({
        type: 'error',
        message:
          err?.response?.data?.message ||
          'Failed to fetch employees. Check Spring Boot server and Vite proxy.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const trimmed = searchName.trim();
    if (!trimmed) {
      loadEmployees();
      return;
    }

    setLoading(true);
    try {
      const res = await searchEmployeesByName(trimmed);
      setEmployees(extractEmployees(res.data));
      setAlert({ type: '', message: '' });
    } catch (err) {
      setEmployees([]);
      setAlert({
        type: 'error',
        message: err?.response?.data?.message || 'Search failed.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEmployeeById(id);
      setAlert({ type: 'success', message: 'Employee deleted successfully.' });
      loadEmployees();
    } catch (err) {
      setAlert({
        type: 'error',
        message: err?.response?.data?.message || 'Failed to delete employee.',
      });
    }
  };

  const startQuickNameEdit = (emp) => {
    setEditingNameId(emp.empId);
    setQuickName(emp.empName ?? '');
  };

  const handleSaveQuickName = async (id) => {
    const trimmed = quickName.trim();
    if (!trimmed) return;
    try {
      await updateEmployeeNameOnly(id, trimmed);
      setEditingNameId(null);
      setQuickName('');
      setAlert({ type: 'success', message: 'Employee name updated.' });
      loadEmployees();
    } catch (err) {
      setAlert({
        type: 'error',
        message: err?.response?.data?.message || 'Failed to update name.',
      });
    }
  };

  const safeEmployees = Array.isArray(employees) ? employees : [];
  const orderedEmployees = [...safeEmployees].sort(
    (a, b) => Number(a.empId) - Number(b.empId)
  );

  return (
    <div className="container">
      <h2>Employee Records</h2>

      <AlertBanner type={alert.type} message={alert.message} />

      <div className="toolbar">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search by employee name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
          <button type="submit" className="btn">
            Search
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setSearchName('');
              loadEmployees();
            }}
          >
            Reset
          </button>
        </form>

        <Link to="/add" className="btn btn-primary">
          + Add Employee
        </Link>
      </div>

      {loading ? (
        <p>Loading employees...</p>
      ) : orderedEmployees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orderedEmployees.map((emp, index) => (
              <tr key={emp.empId}>
                <td>{index + 1}</td>
                <td>
                  {editingNameId === emp.empId ? (
                    <div className="inline-edit">
                      <input
                        type="text"
                        value={quickName}
                        onChange={(e) => setQuickName(e.target.value)}
                      />
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => handleSaveQuickName(emp.empId)}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={() => setEditingNameId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <span>{emp.empName}</span>
                      <button
                        type="button"
                        className="btn btn-sm btn-link"
                        onClick={() => startQuickNameEdit(emp)}
                      >
                        Rename
                      </button>
                    </>
                  )}
                </td>
                <td>{emp.empAge}</td>
                <td>{emp.empEmail}</td>
                <td>{emp.empPhone}</td>
                <td>{emp.empDept}</td>
                <td className="actions">
                  <Link to={`/edit/${emp.empId}`} className="btn btn-sm">
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(emp.empId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}