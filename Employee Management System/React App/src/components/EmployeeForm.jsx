import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  addEmployee,
  getEmployeeById,
  updateEmployeeDetails,
} from '../services/employeeService';
import AlertBanner from './AlertBanner';

export default function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    empName: '',
    empAge: '',
    empEmail: '',
    empPhone: '',
    empDept: '',
  });
  const [alert, setAlert] = useState({ message: '', type: 'success' });

  useEffect(() => {
    if (!isEdit) return;

    getEmployeeById(id)
      .then((res) => {
        const { empName, empAge, empEmail, empPhone, empDept } = res.data;
        setForm({
          empName: empName || '',
          empAge: empAge ?? '',
          empEmail: empEmail || '',
          empPhone: empPhone || '',
          empDept: empDept || '',
        });
      })
      .catch(() => {
        setAlert({ message: 'Employee record not found.', type: 'error' });
      });
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      empName: form.empName.trim(),
      empAge: Number(form.empAge),
      empEmail: form.empEmail.trim(),
      empPhone: form.empPhone.trim(),
      empDept: form.empDept.trim(),
    };

    try {
      if (isEdit) {
        await updateEmployeeDetails(id, payload);
        setAlert({ message: 'Employee details updated successfully.', type: 'success' });
      } else {
        await addEmployee(payload);
        setAlert({ message: 'New employee added successfully.', type: 'success' });
      }
      setTimeout(() => navigate('/'), 800);
    } catch {
      setAlert({
        message: isEdit
          ? 'Failed to update employee details.'
          : 'Failed to add employee.',
        type: 'error',
      });
    }
  };

  return (
    <div className="container form-container">
      <h2>{isEdit ? 'Edit Employee Details' : 'Add New Employee'}</h2>

      <AlertBanner
        message={alert.message}
        type={alert.type}
        onClose={() => setAlert({ message: '', type: 'success' })}
      />

      <form className="employee-form" onSubmit={handleSubmit}>
        <label>
          Employee Name
          <input
            type="text"
            name="empName"
            value={form.empName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Age
          <input
            type="number"
            name="empAge"
            value={form.empAge}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="empEmail"
            value={form.empEmail}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Phone
          <input
            type="text"
            name="empPhone"
            value={form.empPhone}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Department
          <input
            type="text"
            name="empDept"
            value={form.empDept}
            onChange={handleChange}
            required
          />
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEdit ? 'Update' : 'Submit'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}