import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { getEmployee } from '../api/employeeApi';
import { getErrorMessage } from '../utils/errorMessage';
import { formatSalary, formatDate } from '../utils/formatters';
import ProfilePicture from '../components/ProfilePicture';

import '../styles/employees.css';

function EmployeeDetails() {
    const { id } = useParams();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        const loadEmployee = async () => {
            setLoading(true);
            setError('');

            try {
                const data = await getEmployee(id);

                if (active) {
                    setEmployee(data);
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

        loadEmployee();

        return () => {
            active = false;
        };
    }, [id]);

    if (loading) {
        return (
            <main className="page-container">
                <p role="status">Loading employee details...</p>
            </main>
        );
    }

    if (error || !employee) {
        return (
            <main className="page-container">
                <p className="error-message" role="alert">
                    {error || 'Employee not found.'}
                </p>

                <Link to="/employees">Back to Employees</Link>
            </main>
        );
    }

    return (
        <main className="page-container">
            <Link to="/employees" className="back-link">
                &larr; Back to Employees
            </Link>

            <div className="page-header">
                <div>
                    <h1>Employee Details</h1>
                    <p className="muted">
                        View employee information.
                    </p>
                </div>

                <Link
                    to={`/employees/${id}/edit`}
                    className="primary-button action-link"
                >
                    Edit Employee
                </Link>
            </div>

            <section className="content-card details-card">
                <div className="employee-profile">
                    <ProfilePicture
                        key={employee.profile_picture}
                        employee={employee}
                        large
                    />

                    <div>
                        <h2>
                            {employee.first_name} {employee.last_name}
                        </h2>

                        <p>{employee.position}</p>

                        <span className="department-label">
                            {employee.department}
                        </span>
                    </div>
                </div>

                <div className="details-grid">
                    <div className="detail-item">
                        <label>First Name</label>
                        <p>{employee.first_name}</p>
                    </div>

                    <div className="detail-item">
                        <label>Last Name</label>
                        <p>{employee.last_name}</p>
                    </div>

                    <div className="detail-item">
                        <label>Email Address</label>
                        <p>{employee.email}</p>
                    </div>

                    <div className="detail-item">
                        <label>Position</label>
                        <p>{employee.position}</p>
                    </div>

                    <div className="detail-item">
                        <label>Department</label>
                        <p>{employee.department}</p>
                    </div>

                    <div className="detail-item">
                        <label>Annual Salary</label>
                        <p>{formatSalary(employee.salary)}</p>
                    </div>

                    <div className="detail-item">
                        <label>Date of Joining</label>
                        <p>{formatDate(employee.date_of_joining)}</p>
                    </div>

                    <div className="detail-item">
                        <label>Last Updated</label>
                        <p>{formatDate(employee.updated_at)}</p>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default EmployeeDetails;
