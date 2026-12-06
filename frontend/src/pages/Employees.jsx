import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
    getEmployees,
    deleteEmployee,
    searchEmployees
} from '../api/employeeApi';

import { getErrorMessage } from '../utils/errorMessage';
import { formatSalary } from '../utils/formatters';
import ProfilePicture from '../components/ProfilePicture';

import '../styles/employees.css';
import '../styles/forms.css';
import '../styles/search.css';

function Employees() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deleting, setDeleting] = useState(null);

    const [department, setDepartment] = useState('');
    const [position, setPosition] = useState('');
    const [searching, setSearching] = useState(false);

    const location = useLocation();

    const [message, setMessage] = useState(
        location.state?.message || ''
    );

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

    const handleSearch = async (event) => {
        event.preventDefault();

        const filters = {};

        if (department.trim()) {
            filters.department = department.trim();
        }

        if (position.trim()) {
            filters.position = position.trim();
        }

        if (Object.keys(filters).length === 0) {
            setError('Enter a department or position to search.');
            return;
        }

        setLoading(true);
        setError('');
        setMessage('');

        try {
            const data = await searchEmployees(filters);

            setEmployees(data);
            setSearching(true);
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    const handleClear = async () => {
        setDepartment('');
        setPosition('');
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const data = await getEmployees();

            setEmployees(data);
            setSearching(false);
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (employee) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${employee.first_name} ${employee.last_name}?`
        );

        if (!confirmed) {
            return;
        }

        setDeleting(employee._id);
        setError('');
        setMessage('');

        try {
            await deleteEmployee(employee._id);

            setEmployees(current =>
                current.filter(item => item._id !== employee._id)
            );

            setMessage('Employee deleted successfully.');
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setDeleting(null);
        }
    };

    const departmentCount = new Set(
        employees.map(employee => employee.department)
    ).size;

    return (
        <main className="page-container">
            <div className="page-header">
                <div>
                    <div className="section-label">
                        WORKFORCE MANAGEMENT
                    </div>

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

            {message && (
                <p className="success-message" role="status">
                    {message}
                </p>
            )}

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {!loading && !searching && !error && (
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

            <section className="content-card search-card">
                <h2>Search Employees</h2>

                <form
                    className="search-form"
                    onSubmit={handleSearch}
                >
                    <div className="search-field">
                        <label htmlFor="department">
                            Department
                        </label>

                        <input
                            id="department"
                            value={department}
                            onChange={(event) =>
                                setDepartment(event.target.value)
                            }
                            placeholder="e.g. Engineering"
                            maxLength={100}
                        />
                    </div>

                    <div className="search-field">
                        <label htmlFor="position">
                            Position
                        </label>

                        <input
                            id="position"
                            value={position}
                            onChange={(event) =>
                                setPosition(event.target.value)
                            }
                            placeholder="e.g. Developer"
                            maxLength={100}
                        />
                    </div>

                    <div className="search-buttons">
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={loading || deleting !== null}
                        >
                            Search
                        </button>

                        <button
                            type="button"
                            className="secondary-button"
                            onClick={handleClear}
                            disabled={loading || deleting !== null}
                        >
                            Clear
                        </button>
                    </div>
                </form>
            </section>

            <section className="content-card">
                <div className="card-heading">
                    <h2>
                        {searching
                            ? 'Search Results'
                            : 'Employee Directory'}
                    </h2>

                    <span role="status">
                        {employees.length} employees
                    </span>
                </div>

                {loading ? (
                    <p className="empty-state" role="status">
                        Loading employees...
                    </p>
                ) : employees.length === 0 && error ? (
                    <div className="empty-state">
                        <p>Unable to display employees.</p>

                        <button
                            className="primary-button"
                            onClick={handleClear}
                        >
                            Try Again
                        </button>
                    </div>
                ) : employees.length === 0 ? (
                    <div className="empty-state">
                        <h3>
                            {searching
                                ? 'No matching employees'
                                : 'No employees yet'}
                        </h3>

                        <p>
                            {searching
                                ? 'Try searching with different keywords.'
                                : 'Add your first employee to get started.'}
                        </p>

                        {searching ? (
                            <button
                                className="secondary-button"
                                onClick={handleClear}
                            >
                                Clear Search
                            </button>
                        ) : (
                            <Link
                                to="/employees/add"
                                className="primary-button action-link"
                            >
                                Add Employee
                            </Link>
                        )}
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
                                {employees.map(employee => (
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

                                                    <small>
                                                        {employee.email}
                                                    </small>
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

                                                <button
                                                    className="delete-button"
                                                    disabled={deleting !== null}
                                                    onClick={() =>
                                                        handleDelete(employee)
                                                    }
                                                >
                                                    {deleting === employee._id
                                                        ? 'Deleting...'
                                                        : 'Delete'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            <footer className="app-footer">
                EmployeeHub | COMP3123 Assignment 2
            </footer>
        </main>
    );
}

export default Employees;
