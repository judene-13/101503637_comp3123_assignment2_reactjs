import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getEmployees } from '../api/employeeApi';
import { getErrorMessage } from '../utils/errorMessage';
import { formatSalary } from '../utils/formatters';
import ProfilePicture from '../components/ProfilePicture';

import '../styles/employees.css';

function Employees() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const location = useLocation();

    useEffect(() => {
        let active = true;

        const loadEmployees = async () => {
            try {
                const data = await getEmployees();

                if (active) {
                    setEmployees(data);
                }
            } catch (error) {
                if (active) {
                    setError(getErrorMessage(error));
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadEmployees();

        return () => {
            active = false;
        };
    }, []);

    const departmentCount = new Set(
        employees.map((employee) => employee.department)
    ).size;

    return (
        <main className="page-container">
            <div className="page-header">
                <div>
                    <div className="section-label">WORKFORCE MANAGEMENT</div>
                    <h1>Employees</h1>
                    <p className="muted">
                        View and manage your employee directory.
                    </p>
                </div>

                <Link
                    to="/employees/add"
                    className="primary-button action-link"
                >
                    + Add Employee
                </Link>
            </div>

            {location.state?.message && (
                <p className="success-message" role="status">
                    {location.state.message}
                </p>
            )}

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <div className="stats-grid">
                    <div className="stat-card">
                        <p>Total Employees</p>
                        <h2>{employees.length}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Departments</p>
                        <h2>{departmentCount}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Employee Directory</p>
                        <h2 className="stat-status">Active</h2>
                    </div>
                </div>
            )}

            <section className="content-card">
                <div className="card-heading">
                    <h2>Employee Directory</h2>
                    <span>{employees.length} employees</span>
                </div>

                {loading ? (
                    <p className="empty-state" role="status">
                        Loading employees...
                    </p>
                ) : error ? (
                    <div className="empty-state">
                        <p>Unable to load employees.</p>
                        <button
                            className="primary-button"
                            onClick={() => window.location.reload()}
                        >
                            Try Again
                        </button>
                    </div>
                ) : employees.length === 0 ? (
                    <div className="empty-state">
                        <h3>No employees yet</h3>
                        <p>Add your first employee to get started.</p>
                        <Link
                            to="/employees/add"
                            className="primary-button action-link"
                        >
                            Add Employee
                        </Link>
                    </div>
                ) : (
                    <div className="table-wrapper">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Position</th>
                                    <th>Department</th>
                                    <th>Salary</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.map((employee) => (
                                    <tr key={employee._id}>
                                        <td>
                                            <div className="employee-name">
                                                <ProfilePicture
                                                    key={employee.profile_picture}
                                                    employee={employee}
                                                />

                                                <div>
                                                    <strong>
                                                        {employee.first_name}{' '}
                                                        {employee.last_name}
                                                    </strong>
                                                    <small>{employee.email}</small>
                                                </div>
                                            </div>
                                        </td>

                                        <td>{employee.position}</td>

                                        <td>
                                            <span className="department-label">
                                                {employee.department}
                                            </span>
                                        </td>

                                        <td>
                                            {formatSalary(employee.salary)}
                                        </td>

                                        <td>
                                            <div className="table-actions">
                                                <Link
                                                    className="view-link"
                                                    to={`/employees/${employee._id}`}
                                                >
                                                    View
                                                </Link>

                                                <Link
                                                    className="edit-link"
                                                    to={`/employees/${employee._id}/edit`}
                                                >
                                                    Edit
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    );
}

export default Employees;
