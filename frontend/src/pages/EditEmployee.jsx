import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import EmployeeForm from '../components/EmployeeForm';
import { getEmployee, updateEmployee } from '../api/employeeApi';
import { getErrorMessage } from '../utils/errorMessage';

function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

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

    const handleSubmit = async (data) => {
        await updateEmployee(id, data);

        navigate('/employees', {
            replace: true,
            state: {
                message: 'Employee updated successfully.'
            }
        });
    };

    if (loading) {
        return (
            <main className="page-container">
                <p role="status">Loading employee...</p>
            </main>
        );
    }

    if (error || !employee) {
        return (
            <main className="page-container">
                <p className="error-message" role="alert">
                    {error || 'Employee not found.'}
                </p>

                <Link to="/employees">
                    Back to Employees
                </Link>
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
                    <h1>Edit Employee</h1>
                    <p className="muted">
                        Update the employee's information.
                    </p>
                </div>
            </div>

            <EmployeeForm
                key={employee._id}
                employee={employee}
                onSubmit={handleSubmit}
                buttonText="Save Changes"
            />
        </main>
    );
}

export default EditEmployee;
