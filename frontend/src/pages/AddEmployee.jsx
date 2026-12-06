import { Link, useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { createEmployee } from '../api/employeeApi';

function AddEmployee() {
    const navigate = useNavigate();

    const handleSubmit = async (data) => {
        await createEmployee(data);

        navigate('/employees', {
            replace: true,
            state: {
                message: 'Employee added successfully.'
            }
        });
    };

    return (
        <main className="page-container">
            <Link to="/employees" className="back-link">
                &larr; Back to Employees
            </Link>

            <div className="page-header">
                <div>
                    <h1>Add Employee</h1>
                    <p className="muted">
                        Enter the information for your new employee.
                    </p>
                </div>
            </div>

            <EmployeeForm
                onSubmit={handleSubmit}
                buttonText="Add Employee"
            />
        </main>
    );
}

export default AddEmployee;
